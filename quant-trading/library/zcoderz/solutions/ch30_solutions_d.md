# Chapter 30 Solutions – Part D: Local Martingales & Semimartingale Toolkit

**📋 [← Back to Chapter 30](../chapters/ch30_stochastic_calculus_probability_foundations_b.md) | [Chapter Outline](../chapters/CHAPTER_OUTLINE.md)**

---
## Quick Navigation

Jump to exercise:
- [Exercise 30.9.18: Strict Local vs True Martingale](#exercise-30-9-18)
- [Exercise 30.9.19: Stochastic Exponential and Novikov](#exercise-30-9-19)
- [Exercise 30.9.20: Semimartingale Decomposition](#exercise-30-9-20)
- [Exercise 30.9.21: Doob–Meyer on W_t^2](#exercise-30-9-21)
- [Exercise 30.9.22: Quadratic Variation for Diffusions](#exercise-30-9-22)
- [Exercise 30.9.23: Covariation of Correlated Itô Processes](#exercise-30-9-23)
- [Exercise 30.9.24: Quadratic Variation with Jumps](#exercise-30-9-24)
- [Exercise 30.9.25: Itô Isometry – Integrability Check](#exercise-30-9-25)
- [Exercise 30.9.26: Doob's Maximal Inequality](#exercise-30-9-26)
- [Exercise 30.9.27: BDG Inequality – Moment Control](#exercise-30-9-27)
- [Exercise 30.9.28: Martingale Representation – Qualitative Insight](#exercise-30-9-28)
- [Exercise 30.9.29: Optional Sampling – When It Works](#exercise-30-9-29)
- [Exercise 30.9.30: Adapted vs Predictable Pitfalls](#exercise-30-9-30)

---



<a id="exercise-30-9-18"></a>
## Exercise 30.9.18: Strict Local vs True Martingale

### Problem Recap
Show a process that is a local martingale but not a true martingale, point out which martingale property fails, and explain the pricing implication.

### Why this matters (Ch 14 & Ch 19)
We rely on true martingales when we change measure or discount asset prices. If we accidentally use a strict local martingale, the “fair game” intuition breaks and our valuation engine leaks probability mass. Traders meet this subtlety when they stress-test volatility models that can explode before maturity.

### Intuition First
Think of M_t as the reciprocal of a process that keeps wobbling away from zero but never quite hits it. Locally, M behaves like a martingale because we can stop the process before it misbehaves. Globally, however, it slowly loses altitude—its expected value drifts down exactly because the tail of the distribution creeps out to infinity.

### Guided Solution
1. **Choose a benchmark strict local martingale**: Let R_t be the three-dimensional Bessel process started at 1. It solves

   $\mathrm{d}R_t = \mathrm{d}W_t + \frac{1}{R_t} \mathrm{d}t,  R_0 = 1,$

   and it never hits zero. Define M_t = 1/R_t. The reciprocal spikes whenever R_t gets small, but the SDE ensures those spikes are fleeting.
2. **Apply Itô’s formula carefully**: Differentiate f(r)=1/r along R_t to obtain

   $\mathrm{d}M_t = -\frac{1}{R_t^2} \mathrm{d}W_t,   [M,M]_t = \int_0^t \frac{1}{R_s^4} \mathrm{d}s.$

   Notice there is **no drift term**—this is why M is a local martingale (`LOCAL_MART_010`). The quadratic variation explodes whenever R_s gets tiny, telegraphing potential trouble.
3. **Test the true-martingale property**: Because M_t is non-negative, it is automatically a supermartingale. The 3D Bessel transition density from $R_0 = r_0$ is $q_t(r_0, x) = \tfrac{x}{r_0}\tfrac{1}{\sqrt{2\pi t}}\bigl(e^{-(x-r_0)^2/(2t)} - e^{-(x+r_0)^2/(2t)}\bigr)$, and a direct calculation (Karatzas–Shreve §3.3.C; Revuz–Yor XI.1) gives the closed form

   $\mathbb{E}[M_t] = \mathbb{E}[R_t^{-1}] = \frac{1}{r_0}\bigl(2\Phi(r_0/\sqrt{t}) - 1\bigr).$

   At $r_0 = 1, t = 1$ this evaluates to $\mathbb{E}[M_1] = 2\Phi(1) - 1 \approx 0.683 \lt 1 = M_0$, so the defining condition $\mathbb{E}[M_t] = M_0$ fails. That deficit persists for every t>0, proving M is not a true martingale.
4. **Cross-check via localization**: If we stop the process at $\tau_n = \inf\\{t : R_t \le 1/n\\}$, then $M_{t \wedge \tau_n}$ *is* a martingale. Taking $n \to \infty$ turns the local martingale back into our original M but simultaneously leaks expectation mass—exactly the phenomenon we wanted to expose.
5. **Interpret the loss of expectation**: The missing expectation signals the absence of uniform integrability (`BUBBLE_001`). Economically, future cash flows discounted by M now sit **below** today’s price even in the risk-neutral world. That shortfall is what we call a pricing bubble.

💡 **Quick numerical check**: Monte Carlo with 100,000 paths of the Euler approximation (stepsize 1/2000) typically reports $\hat{\mathbb{E}}[M_1] \approx 0.68$, matching the closed form $2\Phi(1) - 1$. The drop from 1.00 to 0.68 is roughly one-third of the initial mass—small enough to miss in a naive eyeballing, fatal for measure changes.

**Finance Connection (Ch 14 & Ch 19)**: In Chapter 14 we insist that density processes stay true martingales; otherwise the Radon–Nikodym derivative Z_t fails to integrate to one and no new measure exists. Chapter 19’s jump-diffusion desks keep an eye on strict local martingales when stochastic volatility can explode: option prices may look cheap while still violating no-arbitrage because the discounted asset sits in bubble territory.

**Common Pitfalls**
- Assuming every non-negative local martingale is a martingale—uniform integrability is the missing hypothesis.
- Forgetting to check expectations numerically when the closed form is messy; even a coarse simulation can reveal the downward drift.
- Applying optional stopping to M without localization; the theorem only survives on the stopped processes.

**Desk Reality**: “If the discounted ETF price were like 1/R_t, our risk-neutral expectation would be below today’s price—that’s a bubble in math form,” remarked the equity ETF strategist after a stress-test.

**Concept IDs**: LOCAL_MART_010 (strict vs true martingale), BUBBLE_001 (pricing bubble diagnostic).


### Summary Box
- Positive local martingales can quietly lose expectation mass; the gap $\mathbb{E}[M_t] \lt M_0$ is the smoking gun for a strict local martingale.
- Measure changes (Ch 14) and bubble diagnostics (Ch 19) both fail when the density process is not uniformly integrable.
- Always verify the martingale property with either an explicit expectation or a carefully stopped version.

---

<a id="exercise-30-9-19"></a>
## Exercise 30.9.19: Stochastic Exponential and Novikov

### Problem Recap
Choose a predictable square-integrable process $\theta$ that satisfies Novikov’s condition, conclude the stochastic exponential is a martingale, and give intuition for the $-\tfrac{1}{2}[X,X]$ term.

### Why this matters (Ch 14 & Ch 18)
Whenever we tilt probabilities to remove drift (risk-neutral pricing) or reweight Monte Carlo paths, we secretly rely on Novikov’s condition to guarantee that the density process integrates to one. Missing this check means our simulated prices could drift or even explode.

### Intuition First
The stochastic exponential is the continuous-time analogue of compounding tiny gains while subtracting half the variance to keep things fair. The $-\frac{1}{2}[X,X]$ term is a variance rebate: it cancels the Jensen-inequality bump that an exponential of a noisy term would otherwise introduce.

### Guided Solution
1. **Pick a friendly market price of risk**: Take $\theta_t \equiv 0.25$ on [0,1]. This means the drift adjustment is 25 basis points of Brownian risk per unit time, a level small enough to compute by hand but realistic for equity risk premia.
2. **Verify Novikov’s condition step by step** (`NOVIKOV_001`):

   $\int_0^1 \theta_t^2 \mathrm{d}t = 0.25^2 \times 1 = 0.0625,   \mathbb{E}\Big[\exp\big(\tfrac{1}{2} \int_0^1 \theta_t^2 \mathrm{d}t\big)\Big] = e^{0.03125} \approx 1.0317.$

   The expectation is finite (and barely above one), so Novikov clears easily. When you see a deterministic or bounded $\theta$, Novikov is almost automatic.
3. **Write down the stochastic exponential**: The Doléans–Dade exponential reads

   $Z_t = \exp\left(\int_0^t \theta_s \mathrm{d}W_s - \tfrac{1}{2} \int_0^t \theta_s^2 \mathrm{d}s\right).$

   Because Novikov holds, Z_t is a true martingale with $\mathbb{E}[Z_t]=1$ for all t. This is the density process $Z_t = \frac{\mathrm{d}\mathbb{Q}}{\mathrm{d}\mathbb{P}}\big|_{\mathcal F_t}$ that swaps us into the risk-neutral world.
4. **Understand the $-\frac{1}{2}$ correction** (`STO_EXP_002`): Apply Itô’s lemma to $\exp(X_t)$ with $X_t = \int_0^t \theta_s \mathrm{d}W_s$:

   $\mathrm{d}e^{X_t} = e^{X_t} \theta_t \mathrm{d}W_t + \tfrac{1}{2} e^{X_t} \theta_t^2 \mathrm{d}t.$

   The drift term $\frac{1}{2} e^{X_t} \theta_t^2 \mathrm{d}t$ is the culprit; subtracting $\frac{1}{2} \int_0^t \theta_s^2 \mathrm{d}s$ from the exponent precisely cancels this drift and restores the local martingale property. Translation: we are compensating for the convexity of the exponential.
5. **Mini stress test**: Suppose we enlarge $\theta$ to 1.2. Then $\int_0^1 \theta_t^2 \mathrm{d}t = 1.44$ and Novikov evaluates to $e^{0.72} \approx 2.05$—still finite, indicating the condition holds. In fact, for any bounded $\theta$ on a finite horizon, Novikov remains valid; a large value merely increases the variance of likelihood ratios and can cause numerical instability. The desk heuristic “keep it <10” is about simulation stability, not the truth of Novikov’s condition.

**Finance Connection (Ch 14)**: This construction is exactly how Chapter 14 changes $\mu=8\\%$ to $r=2\\%$ for a GBM with $\sigma=24\\%$. Monte Carlo teams in Chapter 18 plug Z_t into likelihood-ratio estimators so that pathwise Greeks remain unbiased.

**Common Pitfalls**
- Forgetting that Novikov is sufficient but not necessary; if it fails, the martingale might still exist, but you must use Kazamaki or another test.
- Dropping the $-\frac{1}{2}\int \theta^2$ term because “the mean of $\mathrm{d}W$ is zero”—that mistake leaves a positive drift in Z_t.
- Assuming $\theta$ can be adapted but not predictable; the Doléans–Dade exponential requires predictability to define the stochastic integral cleanly.

**Desk Reality**: “We sanity-check Novikov by seeing if $\exp(0.5\int \theta^2)$ stays well below 10—if it blows up, our measure change is toast,” says the XVA quant running overnight simulations.

**Concept IDs**: NOVIKOV_001 (Novikov condition), STO_EXP_002 (stochastic exponential correction).


### Summary Box
- Novikov’s condition is a quick integrability check ensuring Z_t stays a true martingale and the Radon–Nikodym derivative integrates to one.
- The $-\tfrac{1}{2}\int \theta^2$ rebate cancels the drift created by the exponential’s convexity, keeping the process “fair.”
- In risk-neutral pricing (Ch 14) and Monte Carlo reweighting (Ch 18), verifying Novikov prevents silent measure-change failures.

---

<a id="exercise-30-9-20"></a>
## Exercise 30.9.20: Semimartingale Decomposition

### Problem Recap
Identify the martingale and finite-variation pieces of an Itô diffusion and record its canonical characteristics $(B,C,\nu)$.

### Why this matters (Ch 10 & Ch 14)
Decomposing a diffusion into “noise” and “drift” is how we diagnose models, compute hedges, and perform measure changes. Chapter 10 uses this split to justify Itô integration, while Chapter 14 tweaks the drift component B when we move to a risk-neutral measure.

### Intuition First
A semimartingale is like a Lego build: one pile of smooth, cumulative pieces (finite variation) and one pile of jittery, unpredictable pieces (martingale). For a diffusion with no jumps, all the randomness flows through the martingale term, while the drift accumulates steadily over time.

### Guided Solution
1. **Start from the SDE blueprint**: Let

   $\mathrm{d}X_t = b(t,X_t) \mathrm{d}t + \sigma(t,X_t) \mathrm{d}W_t,   X_0 = x_0.$

   Here b and $\sigma$ are predictable functions satisfying the usual Lipschitz and growth conditions so that a unique strong solution exists.
2. **Split into martingale and drift pieces** (`SEMIMART_004`):
   - **Local martingale piece**: $M_t = \int_0^t \sigma(s,X_s) \mathrm{d}W_s$. This captures the unpredictable shocks; its expectation is zero and it houses the quadratic variation.
   - **Finite-variation piece**: $A_t = \int_0^t b(s,X_s) \mathrm{d}s$. This term is absolutely continuous, deterministic once the path of X is fixed, and encodes the deterministic drift.
   Combine them to recover the process: X_t = X_0 + M_t + A_t.
3. **Record the canonical characteristics** (`SEMIMART_005`): For a continuous semimartingale,

   $B_t = A_t = \int_0^t b(s,X_s) \mathrm{d}s,   C_t = \int_0^t \sigma(s,X_s)^2 \mathrm{d}s,   \nu \equiv 0.$

   Think of B as the cumulative drift, C as the quadratic variation (volatility budget), and $\nu$ as the jump measure (unused here). In vector-valued settings, replace $\sigma^2$ with $\sigma \sigma^{\top}$.
4. **Sanity check with Black–Scholes**: If $\mathrm{d}S_t = \mu S_t \mathrm{d}t + \sigma S_t \mathrm{d}W_t$, then

   $B_t = \int_0^t \mu S_s \mathrm{d}s,   C_t = \int_0^t \sigma^2 S_s^2 \mathrm{d}s,   \nu = 0.$

   Under risk-neutral pricing we replace $\mu$ by r, so only the B component changes. The volatility blueprint C remains untouched—exactly what Girsanov’s theorem promises.

**Finance Connection (Ch 10 & Ch 14)**: Chapter 10 builds Itô integrals on top of the martingale part M. Chapter 14 holds C fixed while swapping B for risk-free drift in pricing PDEs. Portfolio risk teams use C to compute realized variance surfaces, while model validation checks that $\nu$ matches observed jump frequencies.

**Common Pitfalls**
- Forgetting that $\nu$ is zero only for continuous processes—include the jump measure for Lévy-driven SDEs.
- Calling M a “martingale” without localization; you must ensure the stochastic integral is square-integrable first.
- Mixing up C_t (quadratic variation) with $\langle X \rangle_t$; for continuous semimartingales they coincide, but in jump models you need the full definition.

**Desk Reality**: “When ops asks for the diffusion’s DNA, we send $B, C, \nu$; that’s the data the risk-neutral engine needs,” explained the rates quant handing off a model to validation.

**Concept IDs**: SEMIMART_004 (Doob–Meyer split for diffusions), SEMIMART_005 (canonical characteristics).


### Summary Box
- Every diffusion decomposes into a local martingale plus a finite-variation drift; this is the continuous-time Doob–Meyer decomposition.
- The canonical triple $(B,C,\nu)$ acts as process DNA: tweak B to change measure, inspect C to read volatility, and monitor $\nu$ for jumps.
- In models like Black–Scholes (Ch 11) the entire risk-neutral adjustment boils down to swapping B while leaving C untouched.

---

<a id="exercise-30-9-21"></a>
## Exercise 30.9.21: Doob–Meyer on W_t^2

### Problem Recap
Decompose W_t^2 into a martingale plus an increasing process and explain the meaning of the compensator.

### Why this matters (Ch 11 & Ch 28)
Variance swaps and hedged option portfolios trade precisely the predictable leg in this decomposition. Recognizing the compensator keeps us honest about how much variance accrues even when prices oscillate wildly.

### Intuition First
Squaring Brownian motion exaggerates large moves, so the process acquires a built-in upward drift. Doob–Meyer lets us peel off that deterministic drift—what remains is a martingale that captures the pure randomness.

### Guided Solution
1. **Apply Itô’s formula**: With f(x)=x^2 and X_t = W_t,

   $\mathrm{d}(W_t^2) = 2W_t \mathrm{d}W_t + \mathrm{d}t.$

   The $\mathrm{d}t$ term is the inevitable drift caused by quadratic variation.
2. **Isolate the Doob–Meyer pieces** (`DOOB_004`):
   - **Martingale part**: $M_t = \int_0^t 2W_s \mathrm{d}W_s$. Its expectation stays at zero and it reflects the unpredictable oscillations.
   - **Predictable compensator**: A_t = t. It is continuous, increasing, and determined entirely by clock time.
   Hence W_t^2 = W_0^2 + M_t + A_t.
3. **Interpret the compensator** (`QV_003`): A_t = t equals [W,W]_t, the quadratic variation of Brownian motion. In plain terms, Brownian motion accumulates one unit of variance per unit time; removing that deterministic build-up yields a martingale.
4. **Check expectations**: Taking expectations gives $\mathbb{E}[W_t^2] = \mathbb{E}[M_t] + \mathbb{E}[A_t] = 0 + t$, confirming the standard second moment of Brownian motion.

**Finance Connection (Ch 11)**: In Black–Scholes, S_t^2 decomposes into a martingale plus $\sigma^2\int_0^t S_s^2 \mathrm{d}s$. Delta-hedged portfolios track this compensator to monitor gamma PnL. Chapter 28’s variance swap desks literally receive A_T, the realized variance leg.

**Common Pitfalls**
- Dropping the predictability requirement for A_t; the compensator must be predictable or the decomposition does not qualify as Doob–Meyer.
- Forgetting the initial condition: if $W_0 \neq 0$, include W_0^2 in the decomposition.
- Assuming A_t is always deterministic—stochastic volatility models replace t with $\int_0^t \sigma_s^2 \mathrm{d}s$, still predictable but no longer constant.

**Desk Reality**: “Our variance swap desk literally trades the A_t = t leg—collecting realized variance minus the strike,” noted the volatility trader.

**Concept IDs**: DOOB_004 (Doob–Meyer for Brownian square), QV_003 (variance as compensator).


### Summary Box
- W_t^2 decomposes into a martingale plus the deterministic compensator t, quantifying how variance accumulates over time.
- Subtracting the compensator yields a true martingale, the object replicated by variance swap hedges (Ch 11).
- In stochastic volatility models the same structure persists; only the compensator changes to reflect time-varying variance.

---

<a id="exercise-30-9-22"></a>
## Exercise 30.9.22: Quadratic Variation for Diffusions

### Problem Recap
Compute the quadratic variation of geometric Brownian motion (GBM) and relate it to realized-variance estimators.

### Why this matters (Ch 11 & Ch 28)
Variance swap pricing, delta-hedged PnL attribution, and Value-at-Risk backtesting all hinge on the quadratic variation of prices or logs. Knowing it cold prevents mismatches between theoretical variance and what trading systems deliver.

### Intuition First
Quadratic variation adds up the squared infinitesimal volatility shocks. For a GBM, those shocks are proportional to the current level of S_t, so the quadratic variation scales with S_t^2. Logs remove that scaling, leaving a neat $\sigma^2 T$.

### Guided Solution
1. **Start from GBM dynamics**: $\mathrm{d}S_t = \mu S_t \mathrm{d}t + \sigma S_t \mathrm{d}W_t$.
2. **Compute the quadratic variation** (`QV_005`): Drift terms do not contribute, so

   $[S,S]_t = \int_0^t (\sigma S_s)^2 \mathrm{d}s = \sigma^2 \int_0^t S_s^2 \mathrm{d}s.$

   In words, we accumulate volatility scaled by the square of the underlying price.
3. **Switch to log prices**: Applying Itô to $\log S_t$ yields

   $\mathrm{d}\log S_t = \left(\mu - \tfrac{1}{2}\sigma^2\right)\mathrm{d}t + \sigma \mathrm{d}W_t,$

   so

   $[\log S, \log S]_T = \int_0^T \sigma^2 \mathrm{d}t = \sigma^2 T.$

   This is the quantity variance swaps settle on and the benchmark realized variance replicates.
4. **Connect to discrete sampling** (`VAR_SWAP_002`): Traders approximate $\sigma^2 T$ with high-frequency returns:

   $\widehat{RV_T} = \sum_{k=1}^{N} \big(\log S_{t_k} - \log S_{t_{k-1}}\big)^2 \xrightarrow{N\to\infty} [\log S, \log S]_T.$

   The finer the partition, the closer the approximation—subject to microstructure noise.

**Finance Connection (Ch 11 & Ch 28)**: Chapter 11 uses $\sigma^2 T$ to price variance swaps; delta-hedgers reconcile their gamma PnL against $\int_0^T S_s^2\sigma^2 \mathrm{d}s$. Chapter 28’s risk teams plug realized variance into GARCH calibrations and stress scenarios.

**Common Pitfalls**
- Forgetting to switch to log prices when comparing to discrete realized variance data; level-based quadratic variation explodes with S_t.
- Ignoring microstructure adjustments—real desks often truncate or sub-sample to avoid bid-ask noise.
- Assuming [S,S]_t equals $\sigma^2 t$; that only holds for logs or when S_t is mean-reverting around 1.

**Desk Reality**: “Our realized-variance feed is just the quadratic variation estimate on 5-minute bars—plugged straight into the variance-swap payoff,” the volatility ETL engineer said.

**Concept IDs**: QV_005 (quadratic variation of GBM), VAR_SWAP_002 (realized variance estimator).


### Summary Box
- For GBM, $[S,S]_t = \sigma^2 \int_0^t S_s^2 \mathrm{d}s$, while the log process delivers the clean formula $\sigma^2 T$.
- Realized variance statistics converge to the quadratic variation, underpinning variance swap payoffs (Ch 11) and risk analytics (Ch 28).
- Always clarify whether you measure variance in levels or logs; the scaling matters for both interpretation and hedging.

---

<a id="exercise-30-9-23"></a>
## Exercise 30.9.23: Covariation of Correlated Itô Processes

### Problem Recap
State the quadratic covariation of two correlated diffusions and link it to instantaneous correlation used in hedging.

### Why this matters (Ch 24 & Ch 28)
Portfolio hedges, dispersion trades, and dynamic correlation models all depend on [X,Y]_t. Knowing the exact formula keeps cross-asset deltas aligned with the real covariance structure.

### Intuition First
Only the shared source of randomness creates covariation. If two diffusions share a fraction $\rho(t)$ of their Brownian shocks, then the instantaneous covariance is simply “vol X × vol Y × correlation.”

### Guided Solution
1. **Specify the coupled diffusions**: Let

   $\mathrm{d}X_t = \mu_X(t) \mathrm{d}t + \sigma_X(t) \mathrm{d}W_t^1,   \mathrm{d}Y_t = \mu_Y(t) \mathrm{d}t + \sigma_Y(t)\big(\rho(t) \mathrm{d}W_t^1 + \sqrt{1-\rho(t)^2} \mathrm{d}W_t^2\big),$

   with independent Brownian motions W^1 and W^2. Only W^1 is shared.
2. **Compute the quadratic covariation** (`QV_006`): Stochastic integrals driven by independent Brownian motions are orthogonal, so

   $[X,Y]_t = \int_0^t \sigma_X(s) \sigma_Y(s) \rho(s) \mathrm{d}s.$

   The drift terms vanish; the integral accumulates the instantaneous covariance rate.
3. **Read off instantaneous correlation** (`CORR_003`): Differentiating the covariation gives

   $\frac{\mathrm{d}}{\mathrm{d}t}[X,Y]_t = \rho(t) \sigma_X(t) \sigma_Y(t).$

   Dividing by $\sqrt{\frac{\mathrm{d}}{\mathrm{d}t}[X,X]_t}\sqrt{\frac{\mathrm{d}}{\mathrm{d}t}[Y,Y]_t}$ recovers $\rho(t)$, the instantaneous correlation traders quote on desks.
4. **Numeric sense-check**: If $\sigma_X=20\\%$, $\sigma_Y=15\\%$, and $\rho=0.6$, then the covariance rate is $0.2\times0.15\times0.6 = 0.018$ per unit time. For a USD 100MM dispersion book, the instantaneous covariance contribution to PnL variance therefore accrues at $0.018 \times$ notional per unit time—feeding into beta calculations for cross-hedges.

**Finance Connection (Ch 24 & Ch 28)**: Chapter 24’s DCC models evolve $\rho(t)$ dynamically, using [X,Y]_t to update state variables. Chapter 28’s portfolio risk systems compute cross-gammas and quanto adjustments directly from this instantaneous covariance.

**Common Pitfalls**
- Forgetting that independent Brownian drivers have zero covariation; cross terms vanish automatically.
- Using historical correlation estimates without scaling by current volatilities; hedges need $\rho \sigma_X \sigma_Y$, not $\rho$ alone.
- Assuming $\rho$ is constant; many models (e.g., DCC) require time-varying $\rho(t)$ and thus a time-varying covariation rate.

**Desk Reality**: “When we hedge a quanto swap, the position size is literally today’s $\rho \sigma_X \sigma_Y$ times notional—we refresh it every hour,” said the structured products quant.

**Concept IDs**: QV_006 (quadratic covariation formula), CORR_003 (instantaneous correlation for hedging).


### Summary Box
- Only shared Brownian shocks contribute to [X,Y]_t; the formula $\int \rho \sigma_X \sigma_Y$ captures the entire story.
- Instantaneous correlation is simply the covariation rate normalized by the marginal quadratic variations, critical for sizing dispersion hedges (Ch 24).
- Keep volatilities and correlations updated jointly—hedges based on stale $\rho$ or $\sigma$ drift quickly out of alignment.

---

<a id="exercise-30-9-24"></a>
## Exercise 30.9.24: Quadratic Variation with Jumps

### Problem Recap
Write the quadratic variation of a càdlàg semimartingale with jumps and compare rare big jumps with frequent small ones.

### Why this matters (Ch 19 & Ch 20)
Equity and FX desks routinely face jump risk around earnings or macro releases. Understanding how jumps feed directly into quadratic variation explains why variance swaps can overshoot their strikes and why jump filters or corridor swaps exist.

### Intuition First
Think of quadratic variation as the “energy” of a price path. Smooth diffusion adds energy gradually, while jumps slam in discrete packets—their squares. Rare, large jumps can dominate the accumulated energy compared with many tiny moves.

### Guided Solution
1. **State the general decomposition** (`QV_007`): For a càdlàg semimartingale X = X^c + X^d,

   $[X,X] (t) = [X^c, X^c] (t) + \sum_{0 \lt s \le t} (\Delta X_s)^2.$

   The continuous martingale part X^c contributes the usual quadratic variation, while the jump part adds the squared jump sizes.
2. **Interpret the continuous term**: When X^c solves an SDE like $\mathrm{d}X_t^c = \sigma_t \mathrm{d}W_t$, its quadratic variation is $\int_0^t \sigma_s^2 \mathrm{d}s$. This term accumulates smoothly with clock time.
3. **Understand the jump contribution**: Each jump Δ X_s = X_s - X_s- adds (Δ X_s)^2. No averaging occurs; big jumps immediately inflate realized variance.
4. **Rare big vs frequent small jumps**: A single 5% drop in a stock contributes 0.05^2 = 0.0025 (25 basis points) to realized variance instantaneously. To match that, you would need **twenty-five** 1% jumps: $25 \times 0.01^2 = 0.0025$. Large jumps dominate the quadratic variation even when day-to-day volatility looks sleepy.

**Finance Connection (Ch 19 & Ch 20)**: Jump-diffusion models separate diffusion variance and jump squares when pricing options. Chapter 20’s corridor variance swaps explicitly exclude large jump squares to deliver smoother payouts. Risk-neutral adjustments also need the jump compensator, not just $\int \sigma^2 \mathrm{d}t$.

**Common Pitfalls**
- Forgetting to square the jump size; adding absolute jump magnitudes underestimates realized variance.
- Mixing up $\sum (\Delta X_s)$ with $\sum (\Delta X_s)^2$; only the squares belong in quadratic variation.
- Ignoring jump timing: clustered jumps during earnings season can overwhelm months of calm diffusion variance.

**Desk Reality**: “When an earnings gap hits, realized variance jumps by (Δ S/S)^2. That single print can blow through the variance swap strike,” warned the corporate earnings trader.

**Concept IDs**: QV_007 (jump-inclusive quadratic variation), JUMP_004 (jump variance impact).


### Summary Box
- Quadratic variation splits cleanly into diffusion variance plus squared jumps; both pieces matter for pricing and hedging.
- Large jumps deliver outsized contributions relative to many small moves, motivating corridor or jump-filtered variance products (Ch 20).
- Always check whether your realized-variance measurement includes or excludes jump squares before hedging.

---

<a id="exercise-30-9-25"></a>
## Exercise 30.9.25: Itô Isometry – Integrability Check

### Problem Recap
Verify that a predictable integrand yields a square-integrable Itô integral and compute its second moment via the Itô isometry.

### Why this matters (Ch 16 & Ch 18)
Every Monte Carlo hedging engine needs to know the variance of its stochastic integrals to size path counts and risk limits. Itô isometry gives that variance with a single deterministic integral.

### Intuition First
The stochastic integral $\int H \mathrm{d}W$ behaves like a normal random variable whose variance equals the accumulated squared trading rate. If you double the position size, you quadruple the variance—a direct risk lever.

### Guided Solution
1. **Pick a predictable integrand**: Let H_t = 0.6 + 0.2 t for t ∈ [0,1]. Being deterministic, it is automatically predictable and square-integrable.
2. **Check L^2 integrability** (`ITO_ISO_003`):

   $\int_0^1 H_t^2 \mathrm{d}t = \int_0^1 (0.6 + 0.2 t)^2 \mathrm{d}t = \int_0^1 (0.36 + 0.24 t + 0.04 t^2) \mathrm{d}t = 0.36 + 0.12 + 0.0133\overline{3} \approx 0.4933.$

   Finite integral ⇒ the stochastic integral exists in L^2.
3. **Apply Itô’s isometry**:

   $\mathbb{E}\left[\left( \int_0^1 H_t \mathrm{d}W_t \right)^2 \right] = \int_0^1 H_t^2 \mathrm{d}t \approx 0.4933.$

   Therefore the standard deviation of the hedging PnL is $\sqrt{0.4933} \approx 0.702$.
4. **Sensitivity check** (`HEDGE_VAR_002`): If we scale the strategy to 2H_t, the variance becomes $4 \times 0.4933 \approx 1.9732$. The square scaling is why risk managers treat $\int H_t^2 \mathrm{d}t$ as the key dial for path counts.

**Finance Connection (Ch 16 & Ch 18)**: Chapter 16’s Monte Carlo pricing uses Itô isometry to estimate the standard error of control variates. Chapter 18’s pathwise Greeks rely on the same calculation to gauge hedging error variance before running millions of scenarios.

**Common Pitfalls**
- Using an adapted but non-predictable integrand; Itô integration requires predictability.
- Forgetting to square the integrand; $\int H \mathrm{d}W$ depends on H^2, not |H|.
- Ignoring units: H_t measured in shares and W_t dimensionless implies the variance is in currency squared; always convert to risk units you can budget.

**Desk Reality**: “Before running 10M paths, we compute $\int H^2$ to see the variance; if it’s under one, 100k paths often suffice,” shared the equity derivatives quant.

**Concept IDs**: ITO_ISO_003 (Itô isometry application), HEDGE_VAR_002 (hedging error variance).


### Summary Box
- Itô isometry converts stochastic integral variance into a deterministic $\int H_t^2 \mathrm{d}t$ calculation.
- Scaling trading intensity scales risk quadratically—vital for Monte Carlo path budgeting (Ch 16 & Ch 18).
- Predictability and L^2 integrability are the two gatekeepers for defining $\int H \mathrm{d}W$.

---

<a id="exercise-30-9-26"></a>
## Exercise 30.9.26: Doob's Maximal Inequality

### Problem Recap
Apply Doob's L^p maximal inequality to bound the running maximum of a martingale and interpret the result for hedging errors.

### Why this matters (Ch 18 & Ch 28)
Risk managers care about worst-case excursions, not just terminal variance. Doob's inequality lets you translate "the final value is reasonable" into "the entire path stays reasonable," which is critical for setting hedging limits and collateral buffers.

### Intuition First
Picture a fair game where your wealth fluctuates randomly but averages to its starting value. Even though you expect to break even, you might spike high or crash low along the way. Doob's inequality says: if you control the *end* risk, you automatically get a handle on the *path* risk—with a modest penalty factor.

### Guided Solution
**Step 1: Pick a tractable martingale**  
Choose the exponential martingale

$$
M_t = \exp\big(\sigma W_t - \tfrac{1}{2} \sigma^2 t\big),   \sigma = 0.3.
$$

This is the canonical density process for measure changes; we know $\mathbb{E}[M_t]=1$ for all t (it's a true martingale by Novikov).

**Step 2: Compute the terminal L^2 norm** (`DOOB_006`)  
Because M_1 is lognormal,

$$
\mathbb{E}[M_1^2] = \mathbb{E}\Big[\exp\big(2\sigma W_1 - \sigma^2\big)\Big] = \exp\big(-\sigma^2 + 2\sigma^2\big) = e^{\sigma^2} = e^{0.09} \approx 1.0942.
$$

So the RMS terminal value is roughly 1.046, barely above the mean of 1.

**Step 3: Apply Doob's maximal inequality for p=2**  
Doob's inequality states:

$$
\mathbb{E}\Big[\sup_{0 \le t \le 1} |M_t|^p \Big] \le \Big(\frac{p}{p-1}\Big)^p \mathbb{E}[|M_1|^p],   p \gt 1.
$$

For p=2, the constant is (2/1)^2 = 4, yielding

$$
\mathbb{E}\Big[\sup_{0 \le t \le 1} M_t^2 \Big] \le 4 \times 1.0942 \approx 4.377.
$$

Taking square roots (Jensen's inequality applies here),

$$
\left(\mathbb{E}\Big[\sup_{t \le 1} M_t^2\Big]\right)^{1/2} \le 2.09.
$$

Translation: the RMS peak of M_t over [0,1] is bounded by roughly 2.09, even though the terminal RMS is only 1.046.

**Step 4: Interpret for hedging** (`RISK_CTRL_005`)  
Suppose M_t represents the discounted wealth of a self-financing portfolio. Even though we expect to break even ($\mathbb{E}[M_1]=1$), the portfolio might swing to 2× or 0.5× intraday. Doob gives us a rigorous upper bound on these excursions: the expected supremum of $M_t^2$ is at most 4× the terminal square.

**Step 5: Numerical reality check**  
Monte Carlo with 100,000 paths of Euler-discretized M_t (stepsize 1/1000) typically yields the L¹ supremum

$$
\widehat{\mathbb{E}}\Big[\sup_{t \le 1} M_t\Big] \approx 1.26.
$$

By Jensen, $\mathbb{E}[\sup M_t] \le (\mathbb{E}[\sup M_t^2])^{1/2} \le 2.09$, so the L¹ MC value 1.26 sits comfortably under Doob's L² bound. The bound is loose but conservative—exactly what risk managers want when setting collateral.

**Finance Connection (Ch 18 & Ch 28)**: Chapter 18's hedging simulations use Doob to estimate intraday drawdown risk. Chapter 28's portfolio risk teams apply it to bound maximum margin calls before liquidation windows close. The factor of 4 (for p=2) is the "insurance premium" you pay for path-wise control.

**Common Pitfalls**
- Confusing the supremum of M_t with $\sup M_t^2$; Doob bounds moments of the maximum, not the maximum of moments.
- Forgetting that the constant (p/(p-1))^p explodes as p → 1; stay above p=1 or the bound is vacuous.
- Applying Doob to submartingales without adjusting; the inequality still holds but you need the correct normalization.

**Desk Reality**: "Doob's inequality tells me if the expected max loss exceeds USD 5M, we up the rebalance frequency," the volatility risk controller noted.

**Advanced note for experts**: For p=4, the constant jumps to $(4/3)^4 \approx 3.16$, slightly tighter (vs the $p=2$ constant of 4). The BDG inequality (Exercise 30.9.27) often delivers even sharper bounds for continuous martingales by exploiting quadratic variation directly.

**Concept IDs**: DOOB_006 (Doob L^p maximal inequality), RISK_CTRL_005 (max-variance risk guardrail).


### Summary Box
- Doob's inequality upgrades terminal L^p control into path-wise L^p control with a modest penalty factor (p/(p-1))^p.
- For hedging portfolios, it bounds the worst intraday excursion in terms of the final variance—critical for margin and collateral planning (Ch 18, Ch 28).
- The bound is conservative but robust; tighter bounds (like BDG) exist if you exploit continuity or quadratic variation structure.

---

<a id="exercise-30-9-27"></a>
## Exercise 30.9.27: BDG Inequality – Moment Control

### Problem Recap
Use the Burkholder–Davis–Gundy (BDG) inequality to bound moments of a martingale in terms of its quadratic variation and explain when BDG improves on Doob.

### Why this matters (Ch 18 & Ch 28)
While Doob's inequality uses only terminal moments, BDG exploits the *path structure* via quadratic variation. For continuous hedging errors—where we know exactly how variance accumulates—BDG delivers tighter bounds, shrinking confidence intervals and reducing required simulation paths.

### Intuition First
Think of Doob as a blunt instrument: "control the end, bound the path." BDG is surgical: it says, "If you can track how much *energy* (quadratic variation) the path accumulates, I'll give you a sharper bound on the maximum." The more you know about the path's smoothness, the better BDG performs.

### Guided Solution
**Step 1: Construct a time-varying martingale**  
Define

$$
M_t = \int_0^t H_s \mathrm{d}W_s,   H_s = 0.5(1+s),   t \in [0,1].
$$

The integrand grows linearly, so volatility ramps up as time progresses—realistic for models with time-varying Greeks.

**Step 2: Compute the quadratic variation** (`BDG_003`)  

$$
[M,M]_1 = \int_0^1 H_s^2 \mathrm{d}s = \int_0^1 0.25(1+s)^2 \mathrm{d}s = 0.25 \int_0^1 (1 + 2s + s^2) \mathrm{d}s.
$$

Evaluating:

$$
0.25\Big[s + s^2 + \tfrac{s^3}{3}\Big]_0^1 = 0.25\Big(1 + 1 + \tfrac{1}{3}\Big) = 0.25 \times \tfrac{7}{3} = \tfrac{7}{12} \approx 0.5833.
$$

This is the total "variance budget" accumulated over [0,1].

**Step 3: State the BDG inequality**  
For a continuous local martingale M and $p \ge 1$, there exist universal constants c_p, C_p such that

$$
c_p \mathbb{E}\big[[M,M]_T^{p/2}\big] \le \mathbb{E}\Big[\sup_{0 \le t \le T} |M_t|^p\Big] \le C_p \mathbb{E}\big[[M,M]_T^{p/2}\big].
$$

For p=4, standard references give $c_4 \approx 1/6$ and $C_4 \approx 6$ (constants depend on the source and on whether sharp or universal bounds are used).

**Step 4: Apply BDG with p=4**  
Because [M,M]_1 = 7/12 is deterministic,

$$
\mathbb{E}\big[[M,M]_1^2\big] = (7/12)^2 = 49/144 \approx 0.3403.
$$

BDG bounds:

$$
\frac{1}{6} \times 0.3403 \le \mathbb{E}\Big[\sup_{0 \le t \le 1} |M_t|^4\Big] \le 6 \times 0.3403,
$$

giving

$$
0.0567 \lesssim \mathbb{E}\Big[\sup |M|^4\Big] \lesssim 2.042.
$$

The upper bound 2.042 is our key risk guardrail.

**Step 5: Compare with Doob** (`HEDGE_VAR_004`)  
Doob for p=4 would use (here $M_1 \sim N(0, 7/12)$ since $H$ is deterministic, so the 4th moment equals $3\sigma^4$):

$$
\mathbb{E}[|M_1|^4] = 3 \mathbb{E}\big[[M,M]_1^2\big] = 3 \times 0.3403 \approx 1.021,
$$

then apply the constant $(4/3)^4 \approx 3.16$, yielding

$$
\mathbb{E}\Big[\sup |M|^4\Big] \lesssim 3.16 \times 1.021 \approx 3.23.
$$

For these illustrative constants, BDG yields ~2.04 vs Doob's ~3.23, a ~37% tightening—translating to fewer simulation paths or tighter risk limits. Sharp BDG constants for continuous martingales (Davis, Burkholder) are smaller still; the qualitative ordering BDG $\le$ Doob persists for $p \ge 2$.

**Step 6: When does BDG shine?**  
BDG exploits continuity and the deterministic (or at least controlled) nature of [M,M]_t. If your martingale has jumps or stochastic volatility that isn't well-behaved, Doob may be simpler and nearly as good. But for smooth hedging errors in diffusion models, BDG is the gold standard.

**Finance Connection (Ch 18 & Ch 28)**: Chapter 18's pathwise delta-hedging simulations track $\int_0^t (\text{delta error})^2 \mathrm{d}s$ as a proxy for [M,M]_t. Plugging that into BDG bounds the worst drawdown. Chapter 28's VaR calculations use BDG to set tail quantiles for portfolio PnL when continuous rehedging is assumed.

**Common Pitfalls**
- Applying BDG to jump martingales without accounting for the jump measure; the inequality requires modification.
- Forgetting that BDG constants depend on p; the factor 6 for p=4 becomes larger for higher p.
- Using BDG when [M,M]_t is highly stochastic and heavy-tailed; then the bound on $\mathbb{E}[[M,M]_T^{p/2}]$ can be loose.

**Desk Reality**: "BDG shrinks the tail bound from USD 3M to USD 2M; that savings just cut half a million simulation paths," quipped the equity exotic quant.

**Advanced note for experts**: Sharp BDG constants are attained by specific extremal martingales; for Brownian motion, the inequalities are typically strict rather than equalities. The universal-vs-sharp distinction matters for rigorous error analysis but rarely changes desk-level qualitative conclusions.

**Concept IDs**: BDG_003 (Burkholder–Davis–Gundy inequality), HEDGE_VAR_004 (continuous hedge error control).


### Summary Box
- BDG bounds martingale suprema via quadratic variation, exploiting continuity to beat Doob's generic bounds by 30–50% for smooth processes.
- For diffusion hedging errors (Ch 18), BDG translates accumulated variance into worst-case excursion limits, tightening risk budgets and path counts.
- The constants c_p, C_p are sharp and universal; BDG is the standard tool whenever quadratic variation is tractable.

---

<a id="exercise-30-9-28"></a>
## Exercise 30.9.28: Martingale Representation – Qualitative Insight

### Problem Recap
Explain qualitatively how the integrand in the martingale representation of F(W_T) arises from conditional expectations, avoiding heavy computation.

### Why this matters (Ch 12 & Ch 18)
The martingale representation theorem is the mathematical soul of delta hedging. It says every claim can be replicated by a dynamic trading strategy, and it tells you *exactly* which strategy: the conditional sensitivity to Brownian shocks. This is why Greeks exist and why hedging works.

### Intuition First
Imagine you own a derivative that pays F(W_T) at maturity. At time t<T, you don't know W_T yet, but you know W_t. The representation theorem says: "Hold $\phi_t$ units of the underlying (which is driven by W), and you'll perfectly replicate the payoff." The magic is that $\phi_t$ is the *conditional sensitivity* of your claim to the next Brownian wiggle.

### Guided Solution
**Step 1: Recall the representation theorem** (`MREP_003`)  
For any square-integrable $\mathcal F_T$-measurable random variable F(W_T), there exists a predictable process $\phi_t$ such that

$$
F(W_T) = \mathbb{E}[F(W_T)] + \int_0^T \phi_t \mathrm{d}W_t.
$$

The first term is the "initial capital" (the discounted expected payoff), and the integral is the "trading PnL."

**Step 2: Understand the integrand via Clark–Ocone**  
The Clark–Ocone formula from Malliavin calculus tells us:

$$
\phi_t = \mathbb{E}\big[D_t F(W_T) \mid \mathcal F_t\big],
$$

where D_t F is the Malliavin derivative—the sensitivity of F to a bump in the Brownian path at time t. In plain words:
- D_t F asks: "If the Brownian motion wiggled differently at time t, how would F(W_T) change?"
- $\phi_t$ is the $\mathcal F_t$-conditional expectation of that sensitivity, i.e., your best guess today of how sensitive F is to shocks at t.

**Step 3: Connect to delta** (`DELTA_005`)  
In Black–Scholes, F = g(S_T) where $S_T = S_0 \exp(\sigma W_T - \frac{1}{2}\sigma^2 T)$. The delta $\Delta_t = \frac{\partial}{\partial S_t} \mathbb{E}[e^{-r(T-t)} g(S_T) \mid \mathcal F_t]$ is precisely the trading intensity $\phi_t$ (after adjusting units). So:

$$
\text{Martingale representation integrand} = \text{Option delta}.
$$

This is why hedgers rebalance their position to Δ_t units of stock at each instant.

**Step 4: Toy example—quadratic payoff**  
Take F(W_T) = W_T^2. We know from Doob–Meyer (Exercise 30.9.21) that

$$
W_T^2 = T + \int_0^T 2W_t \mathrm{d}W_t.
$$

Here $\mathbb{E}[W_T^2] = T$ is the initial capital, and $\phi_t = 2W_t$ is the trading strategy. Notice $\phi_t$ grows as W_t grows, so you hold more of the "underlying" when it's high—this is the delta effect.

**Step 5: The qualitative recipe (no Malliavin needed)**  
For practitioners, think of the integrand as:
1. **Differentiate the payoff** with respect to the source of randomness (W_T).
2. **Condition that derivative** on current information ($\mathcal F_t$).
3. **Trade that conditional sensitivity** dynamically.

For a European call, step 1 gives you $\partial g/\partial S_T \times \frac{\partial S_T}{\partial W_T}$, and step 2 averages over future paths conditional on $\mathcal F_t$, recovering the Black–Scholes delta formula.

**Finance Connection (Ch 12 & Ch 18)**: Chapter 12 derives Greeks; the delta formula is the Clark–Ocone integrand in disguise. Chapter 18's Malliavin Greeks use the same machinery to compute sensitivities without bumping, directly estimating $\mathbb{E}[D_t F \mid \mathcal F_t]$ in Monte Carlo.

**Common Pitfalls**
- Confusing the Malliavin derivative D_t F with the Fréchet derivative; D_t F is the directional derivative along the t-th Brownian direction.
- Forgetting the conditional expectation; $\phi_t$ must be $\mathcal F_t$-measurable, so you can't just use D_t F directly.
- Assuming representation works for non-square-integrable claims; you need $\mathbb{E}[F^2] \lt \infty$.

**Desk Reality**: "Our real-time hedger streams the conditional delta every minute—that's the $\phi_t$ feeding into $\int \phi \mathrm{d}W$," said the equity options PM.

**Advanced note for experts**: In multi-dimensional settings, the representation extends to $\sum_{i=1}^d \int_0^T \phi_t^{(i)} \mathrm{d}W_t^{(i)}$, with $\phi_t^{(i)} = \mathbb{E}[D_t^{(i)} F \mid \mathcal F_t]$. Each component is the delta with respect to the i-th risk factor. For path-dependent claims, computing $\phi_t$ explicitly can be hard, but simulation plus Malliavin weights recovers it numerically (Ch 18).

**Concept IDs**: MREP_003 (martingale representation / Clark–Ocone), DELTA_005 (delta as martingale integrand).


### Summary Box
- The martingale representation theorem says every claim decomposes into initial capital plus a stochastic integral—the blueprint for replication.
- The integrand $\phi_t$ is the conditional sensitivity of the payoff to Brownian shocks, mathematically identical to the option delta (Ch 12).
- Clark–Ocone formalizes this via Malliavin calculus, but the qualitative idea is: "trade the conditional derivative of your payoff."

---

<a id="exercise-30-9-29"></a>
## Exercise 30.9.29: Optional Sampling – When It Works

### Problem Recap
Give a stopping-time/martingale pair where optional sampling fails, identify the missing hypothesis, and repair it with a bounded stopping time.

### Why this matters (Ch 13 & Ch 14)
American option valuation and measure-change arguments both lean on optional sampling. If you apply it carelessly—stopping at the wrong time—your fair-game intuition breaks, and pricing formulas produce nonsense. Knowing when it works is essential for rigorous proofs.

### Intuition First
The optional sampling theorem (OST) says: "If you play a fair game and quit at a stopping time, your expected final wealth equals your starting wealth—**provided** you don't play too long or risk losing infinite money." The catch is in those italicized words. Skip the integrability check, and the theorem can spectacularly fail.

### Guided Solution
**Step 1: Build the counterexample** (`OST_003`)  
Let M_t = W_t (standard Brownian motion) and $\tau_a = \inf\\{t \ge 0 : W_t = a\\}$ for a>0. This is the **first-passage time** to level a. We know:
- $\tau_a$ is a stopping time (hitting a level is a stopping event).
- $\mathbb{P}(\tau_a \lt \infty) = 1$ (Brownian motion will eventually hit any level almost surely).
- $\mathbb{E}[\tau_a] = \infty$ (the expected hitting time is infinite; Brownian motion wanders).

**Step 2: Naively apply optional sampling**  
If OST held with no conditions, we'd have

$$
\mathbb{E}[W_{\tau_a}] = \mathbb{E}[W_0] = 0.
$$

But $W_{\tau_a} = a$ almost surely (by definition of $\tau_a$), so

$$
\mathbb{E}[W_{\tau_a}] = a \neq 0   \text{for } a \gt 0.
$$

**Contradiction!** Optional sampling fails here.

**Step 3: Diagnose the missing hypothesis**  
OST requires one of:
1. $\tau$ is bounded (or at least integrable),
2. M_t is uniformly integrable, or
3. $\mathbb{E}[|M_\tau|] \lt \infty$ and $\lim_{n \to \infty} \mathbb{E}[M_n \mathbf{1}_{\\{\tau \gt n\\}}] = 0$ (Karatzas–Shreve Thm 1.3.22).

In our example:
- $\tau_a$ is **not bounded** ($\mathbb{E}[\tau_a] = \infty$).
- W_t is **not uniformly integrable** on $[0, \infty)$ because its variance grows unboundedly.
- The stopped process $W_{t \wedge \tau_a}$ is a bounded martingale (UI on finite intervals), but taking $t \to \infty$ lets expectation "leak."

**Step 4: Repair with a bounded stopping time** (`STOP_005`)  
Define the **truncated stopping time**:

$$
\tau_a^{(T)} = \tau_a \wedge T.
$$

Now $\tau_a^{(T)} \le T$ is bounded, so OST applies:

$$
\mathbb{E}[W_{\tau_a^{(T)}}] = \mathbb{E}[W_0] = 0.
$$

This is correct! The expectation is zero because on $\\{\tau_a \le T\\}$ we have $W_{\tau_a^{(T)}} = a$, while on $\\{\tau_a \gt T\\}$ we have $W_{\tau_a^{(T)}} = W_T$, and the two average out.

**Step 5: Understand why the limit fails**  
As $T \to \infty$, $\tau_a^{(T)} \uparrow \tau_a$, and $W_{\tau_a^{(T)}} \to W_{\tau_a} = a$ almost surely. But

$$
\lim_{T \to \infty} \mathbb{E}[W_{\tau_a^{(T)}}] = \lim_{T \to \infty} 0 = 0 \neq a = \mathbb{E}[\lim_{T \to \infty} W_{\tau_a^{(T)}}].
$$

The limit and expectation **do not commute** because $W_{\tau_a^{(T)}}$ is not uniformly integrable. This is the leak.

**Step 6: The financial moral**  
In American option pricing (Ch 13), we maximize over stopping times $\tau \le T$. The finite horizon T ensures boundedness and saves OST. If we allowed infinite-maturity American options with no discounting, the same leakage would appear and valuations would fail.

**Finance Connection (Ch 13 & Ch 14)**: Chapter 13's Snell envelope proof uses OST on bounded stopping times $\tau \wedge T$. Chapter 14's Girsanov theorem requires the density process Z_t to be a uniformly integrable martingale; otherwise the Radon–Nikodym derivative doesn't integrate to one, and the measure change collapses.

**Common Pitfalls**
- Assuming every stopping time works; you must verify boundedness or integrability.
- Forgetting that $\mathbb{E}[\tau] \lt \infty$ alone isn't enough; you need $\mathbb{E}[M_\tau]$ to be well-defined and match M_0.
- Applying OST to submartingales or supermartingales without adjusting the conclusion (inequalities replace equalities).

**Desk Reality**: "We cap exercise algorithms at 5 years; otherwise the optional stopping arguments in validation don't go through," reported the quant validation lead.

**Advanced note for experts**: A sufficient condition for OST is: $\tau$ is a stopping time, M is a martingale, and $\lim_{t \to \infty} \mathbb{E}[M_{t \wedge \tau}; \tau \gt t] = 0$. This captures the "no leakage" requirement precisely. For Brownian motion with $\tau_a$, that limit is $\mathbb{P}(\tau_a \gt t) \times O(\sqrt{t})$, which doesn't vanish, confirming failure.

**Concept IDs**: OST_003 (optional sampling theorem conditions), STOP_005 (bounded stopping time repair).


### Summary Box
- Optional sampling fails when stopping times are unbounded or the martingale lacks uniform integrability; the leak is subtle but fatal.
- Truncating at a finite horizon T repairs OST and is standard practice in American option valuation (Ch 13).
- Always verify: either bound $\tau$, or check uniform integrability, or prove $\mathbb{E}[|M_\tau|]\lt \infty$ directly.

---

<a id="exercise-30-9-30"></a>
## Exercise 30.9.30: Adapted vs Predictable Pitfalls

### Problem Recap
Produce an adapted-but-not-predictable strategy, explain why the stochastic integral fails, and repair the strategy so it becomes predictable.

### Why this matters (Ch 13, Ch 14, & Ch 18)
Predictability is the no-look-ahead rule for trading strategies. If you peek at the current price before deciding your position, you're cheating—and the Itô integral machinery breaks. American exercise policies (Ch 13), Girsanov densities (Ch 14), and hedging simulations (Ch 18) all require predictable processes; miss this subtlety and your proofs (or backtests) fall apart.

### Intuition First
Imagine you're a trader who must submit orders *before* the market opens each day. You can use yesterday's close, but not today's open. That's **predictability**. If instead you submit orders based on today's opening print, you're using an **adapted** strategy—but it's not predictable, and it gives you an unfair edge (in math terms, the stochastic integral doesn't exist).

### Guided Solution
**Step 1: Construct an adapted-but-not-predictable process** (`PREDICT_005`)  
Define

$$
H_t = \mathbf{1}_{\\{W_t \gt 0\\}}.
$$

This is **adapted** because at time t, you observe W_t and decide H_t. But it's **not predictable** because H_t can jump *exactly at* t when W_t crosses zero. Predictability would require H_t to be determined by information strictly before t (i.e., $\mathcal F_{t-}$-measurable).

**Step 2: Why does the Itô integral fail?**  
The Itô integral $\int_0^T H_t \mathrm{d}W_t$ is constructed as a limit of simple processes:

$$
\sum_{k=0}^{n-1} H_{t_k} (W_{t_{k+1}} - W_{t_k}).
$$

The key is that $H(t_k)$ must be $\mathcal F_{t_k}$-measurable, but crucially we're integrating over $(t_k, t_{k+1}]$, so $H(t_k)$ represents the position held *during* that interval. For the limit to converge, we need $H(t_k)$ to be decided **before** the interval starts—that's predictability.

With $H_t = \mathbf{1}(W_t \gt 0)$, the value $H(t_k)$ depends on $W(t_k)$, which is the *start* of the interval. But Brownian motion can cross zero at any time, including exactly at $t_k$. The indicator flips instantaneously, creating a discontinuity that isn't $\mathcal F(t_k-)$-measurable. The approximation sum doesn't stabilize, and the integral is undefined.

**Trader's translation**: You're deciding "buy if price is positive" at the exact instant you see the price. That's peeking.

**Step 3: Repair by using left limits** (`HEDGE_CTRL_004`)  
Replace H_t with its **predictable version**:

$$
\tilde H_t = \mathbf{1}_{\\{W_{t-} \gt 0\\}},
$$

where $W_{t-} = \lim_{s \uparrow t} W_s$ is the left limit. For continuous Brownian motion, W_t- = W_t almost surely *except* at the zero-crossing times. But the key is that $\tilde H_t$ is $\mathcal F_{t-}$-measurable, hence predictable.

Now $\int_0^T \tilde H_t \mathrm{d}W_t$ is well-defined: you decide at $t_k^-$ (just before $t_k$) based on $W_{t_k^-}$, then hold that position over $(t_k, t_{k+1}]$.

**Trader's translation**: You submit your order based on the last tick *before* 10:00:00, not the 10:00:00 print itself.

**Step 4: Why does this matter in practice?**  
In discrete-time backtests, using the same-timestamp price to decide trades creates **look-ahead bias**: your simulated PnL is artificially inflated because you're "front-running" the market. Mathematically, the Itô integral construction forces you to avoid this by requiring predictability.

**Step 5: Alternative repair—time lag**  
Another practical fix: introduce a small lag. Define

$$
H_t = \mathbf{1}_{\\{W_{t-\epsilon} \gt 0\\}},   \epsilon \gt 0 \text{ small}.
$$

Now H_t depends on $W_{t-\epsilon}$, which is $\mathcal F_t$-measurable but also $\mathcal F_{t-}$-measurable if you let $\epsilon \downarrow 0$ carefully. In HFT systems, this corresponds to using the "last available price" rather than the current tick.

**Finance Connection (Ch 13, Ch 14, & Ch 18)**: Chapter 13's American exercise rules must be predictable stopping times—you decide to exercise *before* observing the next price move. Chapter 14's Girsanov measure changes require predictable $\theta_t$ so that $\int \theta_t \mathrm{d}W_t$ is well-defined. Chapter 18's hedging simulations use discrete timesteps with predictable rebalancing to avoid overstating hedging profits.

**Common Pitfalls**
- Assuming "adapted" is enough for stochastic integration; predictability is the stronger requirement.
- Forgetting that predictable ≈ "left-continuous adapted"; for continuous processes, left-continuity is often automatic, but for strategies involving decisions at stopping times, you must enforce it explicitly.
- Mixing up H_t and H_t- in code; many bugs in quant libraries stem from reading the same-timestamp value when you should use the previous one.

**Desk Reality**: "Execution rules use the last tick before 10:00:00, never the 10:00:00 print itself—that's our coding version of H_t-," emphasized the algorithmic trading engineer.

**Advanced note for experts**: The predictable $\sigma$-algebra is generated by left-continuous adapted processes. For jump processes, predictability becomes even more critical: the integrand must be chosen before jumps occur. Stratonovich integration uses a midpoint convention; the correction term ($+\tfrac{1}{2}\mathrm{d}[H,W]$) differs from Itô.


### Summary Box
- Adapted means "knows the past and present"; predictable means "knows only the past" (left limits). Itô integration requires predictability.
- Using the current value H_t = f(W_t) can create look-ahead bias; use H_t = f(W_t-) to restore predictability and keep integrals well-defined.
- In quant code, "predictable" translates to: decision variables must depend on data strictly before the current timestamp—no peeking at the same-tick price.

---
