# Chapter 21: Stochastic Volatility Models - Solutions

**Navigation**:
- **Back to Chapter**: [Chapter 21: Stochastic Volatility Models →](../chapters/ch21_stochastic_volatility_models.md)
- **Next Part**: [Chapter 21 Solutions Part B →](ch21_solutions_b.md) (if needed)
- **Chapter Outline**: [Complete Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)

---
## Quick Navigation

Jump to exercise:
- [Exercise 21.1: Volatility Clustering and Leverage Effect](#exercise-21.1)
- [Exercise 21.2: Mean Reversion vs Random Walk](#exercise-21.2)
- [Exercise 21.3: Feller Condition and Practical Implications](#exercise-21.3)
- [Exercise 21.4: Interpreting Heston Parameters](#exercise-21.4)
- [Exercise 21.5: Black-Scholes as Heston Limit](#exercise-21.5)
- [Exercise 21.6: Evaluate Heston Characteristic Function](#exercise-21.6)
- [Exercise 21.7: Euler vs Milstein with Common Random Numbers](#exercise-21.7)
- [Exercise 21.8: Apply Dupire with Stable Finite Differences](#exercise-21.8)
- [Exercise 21.9: Local Variance as Conditional Expectation](#exercise-21.9)
- [Exercise 21.10: Detect Butterfly Arbitrage from Quotes](#exercise-21.10)

---

<a id="exercise-21.1"></a>
## Exercise 21.1: Volatility Clustering and Leverage Effect

**Learning objective**: Explain why equity ρ is typically negative and how this shapes skew

**Solution**:

💡 **Key intuition**: With leverage, equity is a residual claim. When the stock price falls, leverage rises, equity becomes riskier, and volatility tends to rise. In a stochastic-vol model this shows up as **negative spot–vol correlation** ($\rho \lt 0$), which produces **left (put) skew**.

### (1) Toy leverage example

Take a firm with stock price $S_0=100$ and debt $D=60$. Equity is $E_0=S_0-D=40$, so leverage $D/E_0=1.5$.

If the stock drops 10% to $S_1=90$, equity becomes $E_1=90-60=30$ and leverage becomes $D/E_1=2.0$. So a $-10$% move in the asset translates into $(E_1-E_0)/E_0=(30-40)/40=-25$% for the equity claim — a magnification factor of $2.5$, which is exactly $S_0/E_0=100/40$. Equity-return volatility scales by the same factor: $\sigma_E \approx (S/E) \sigma_S$. Higher leverage means a given asset move creates a larger percentage move in equity, which is a simple mechanism for “spot down → vol up”.

### (2) Connection to Heston and skew sign

In Heston, the correlation is modeled by $dW^S dW^v=\rho dt$. When $\rho \lt 0$, negative spot shocks tend to coincide with higher variance, which increases prices of downside options relative to Black–Scholes and shows up as **higher implied vols for low strikes** (put skew).

**Conclusion**: $\rho \lt 0$ is a concise way to encode the leverage-effect intuition and its implication: **left skew**.

---

<a id="exercise-21.2"></a>
## Exercise 21.2: Mean Reversion vs Random Walk

**Learning objective**: Contrast mean reversion in variance with GBM for price

**Solution**:

Variance mean reversion is encoded by the drift term $\kappa(\theta-v_t)$: when variance is above $\theta$ it is pulled down, and when it is below $\theta$ it is pushed up. This keeps variance fluctuations “anchored” around a long-run level, unlike a pure diffusion with no drift.

### (a) Why mean reversion?
- A model without mean reversion (e.g., setting $\kappa=0$) has no restoring force: variance can wander for long periods.
- Mean reversion introduces a time scale $1/\kappa$ and a long-run level $\theta$, which is useful both for intuition and for calibration.

### (b) Limit κ → 0
Using the deterministic mean path for the drift part,
```
v(t) = θ + (v₀ - θ)e^{-κt},
```
we have $e^{-\kappa t}\approx 1-\kappa t$ for small $\kappa$, hence
```
v(t) ≈ v₀ + κ(θ - v₀)t.
```
So over moderate horizons the mean reversion is very weak and the dynamics look closer to a random walk (diffusion-dominated).

### (c) Limit κ → ∞
For any fixed $t \gt 0$, $e^{-\kappa t}\to 0$, so the *mean* path satisfies $\mathbb E[v_t]\to\theta$ quickly. Intuitively, very fast mean reversion drags variance back to $\theta$ on short time scales.

**Caveat — variance is not deterministic at finite $\kappa$.** With $\kappa\to\infty$ and $\xi$ held *fixed*, $v_t$ is not pinned to $\theta$. The stationary variance of the CIR process is

$$
\mathrm{Var}_\infty(v_t) = \frac{\xi^2 \theta}{2\kappa},
$$

which goes to $0$ only as $\kappa\to\infty$ at fixed $\xi$. So $v_t$ fluctuates around $\theta$ with a $1/\sqrt\kappa$-scale standard deviation — small but nonzero — and the vol-of-vol $\xi$ does **not** vanish in this limit. As a consequence Heston in this regime is *closer* to, but not equal to, Black–Scholes with $\sigma=\sqrt\theta$: there is still spot–vol noise (and skew via $\rho$) coming from the residual stochasticity of $v$.

The clean Black–Scholes limit is the **$\xi\to 0$ limit** of Exercise 21.5, where vol-of-vol is sent to zero directly and $v_t$ becomes a deterministic function of time.

**Check**: $\kappa\to0$ → weak pullback (random-walk-like); $\kappa\to\infty$ with $\xi$ fixed → $\mathbb E[v_t]\to\theta$ but $v_t$ still fluctuates; $\xi\to 0$ → genuine Black–Scholes limit. ✓

---

<a id="exercise-21.3"></a>
## Exercise 21.3: Feller Condition and Practical Implications

**Learning objective**: Evaluate positivity of the CIR variance

**Solution**:

⚠️ **Mistake**: Violating the Feller condition can lead to numerical instability and biased simulation results.

**Part (a): Test 2κθ ≥ ξ²**

Given: κ = 2.0, θ = 0.04, ξ = 0.3

Feller condition: 2κθ ≥ ξ²
- Left side: 2 × 2.0 × 0.04 = 0.16
- Right side: 0.3² = 0.09
- Check: 0.16 ≥ 0.09 ✓ **Satisfied**

**Part (b): Simulation implications if violated**

If 2κθ < ξ² (violated):
- The CIR variance can reach 0 (the boundary is accessible), so behavior near 0 matters.
- In continuous time (when θ>0), the boundary is not absorbing: diffusion vanishes at 0 while the drift pushes the process back up.
- The practical issue is numerical: naive Euler updates can produce negative values of $v$. Use a CIR-aware scheme (e.g., full truncation / QE / exact-transition variants) and validate by time-step refinement.

**Part (c): Find max ξ that satisfies Feller**

From 2κθ ≥ ξ²: ξ_max = √(2κθ)
- ξ_max = √(2 × 2.0 × 0.04) = √0.16 = 0.4

**Verification**: 2κθ = 0.16, ξ_max² = 0.16, so 2κθ = ξ_max² (boundary case)

**Practical Implications**:
- **Satisfied (current case)**: Variance stays positive with probability 1
- **Violated**: Variance can reach 0; discretization needs care near the boundary
- **Boundary**: ξ = 0.4 is the maximum vol-of-vol for these κ, θ

**Check**: 2·2·0.04 = 0.16 ≥ 0.09 → satisfied; ξ_max = 0.4 ✓

---

<a id="exercise-21.4"></a>
## Exercise 21.4: Interpreting Heston Parameters

**Learning objective**: Relate κ and ξ to dynamics and horizon choice

**Solution**:

🎯 **Application**: Parameter choice depends on the option maturity and market regime you're modeling.

**Part (a): Half-life t_{1/2} = ln 2 / κ**

Model A: κ = 1.0 → t_{1/2}^A = ln 2 / 1.0 = 0.693 years
Model B: κ = 4.0 → t_{1/2}^B = ln 2 / 4.0 = 0.173 years

**Part (b): Compare volatility of volatility**

Model A: ξ = 0.4 (higher vol-of-vol)
Model B: ξ = 0.2 (lower vol-of-vol)

Higher ξ means more volatile volatility, creating fatter smile dynamics.

**Part (c): Choose for 5-year options with justification**

**Model B (κ = 4.0, ξ = 0.2) is better for 5-year options**

**Reasoning**:
1. **Stability**: Higher κ means faster mean reversion → variance stays closer to θ
2. **Long-term behavior**: For T = 5 years, we want variance to be well-behaved
3. **Lower vol-of-vol**: ξ = 0.2 reduces extreme volatility swings
4. **Half-life**: 0.173 years means variance returns to θ quickly after shocks

**Model A problems for long-dated options**:
- κ = 1.0 → slow mean reversion (0.693 year half-life)
- ξ = 0.4 → high vol-of-vol creates extreme swings
- Risk: Variance could stay elevated for years

**Financial intuition**: For 5-year options, you want stable, predictable volatility dynamics, not wild swings.

**Check**: t_{1/2}^A ≈ 0.693; t_{1/2}^B ≈ 0.173 years; pick B for long-dated stability ✓

---

<a id="exercise-21.5"></a>
## Exercise 21.5: Black-Scholes as Heston Limit

**Learning objective**: Recognize BS as a special case of Heston

**Solution**:

As the volatility-of-volatility goes to zero ($\xi\to0$), the variance becomes effectively deterministic and Heston collapses to a lognormal model.

1. **Variance becomes deterministic**: with $\xi=0$,
   ```
   dv_t = κ(θ - v_t)dt
   ```
   so
   ```
   v(t) = θ + (v₀ - θ)e^{-κt}.
   ```

2. **Spot becomes GBM with (approximately) constant volatility**: if you treat $v_t$ as deterministic, then
   ```
   dS_t = (r-q)S_t dt + √v_t S_t dW_t
   ```
   is a GBM with time-dependent volatility $\sqrt{v_t}$. In the special case where $v_t\approx\theta$ (e.g., when mean reversion has acted over the horizon), this reduces to standard Black–Scholes with $\sigma_{BS}=\sqrt{\theta}$.

3. **Characteristic-function viewpoint**: the Heston characteristic function has affine form $\phi(u)=\exp(C(u,\tau)+D(u,\tau) v_0)$. The $\xi\to 0$ limit of this closed form is **not** recovered by naive substitution: the prefactor $\kappa\theta/\xi^2$ in $C(u,\tau)$ diverges as $\xi\to 0$ while the bracketed log-term simultaneously vanishes. A careful expansion is required. To leading order one has

$$
d = \sqrt{(\kappa-\rho\xi i u)^2 + \xi^2(u^2+iu)} = (\kappa-\rho\xi i u) + O(\xi^2),
\qquad g = \frac{\kappa-\rho\xi i u - d}{\kappa-\rho\xi i u + d} = O(\xi^2),
$$

   so $C$ and $D$ must be expanded in $\xi^2$ *before* the limit is taken. The $O(\xi)$ piece of $d$ is purely imaginary and carries the spot–vol coupling for $\rho\ne 0$, but it cancels in the numerator of $g$, leaving $g=O(\xi^2)$ and forcing the $\xi^2$-Taylor step in $C,D$. The resulting exponent collapses to the Black–Scholes/lognormal exponent built from the deterministic variance path $v(t)$ of step 1, yielding the Black–Scholes characteristic function with effective integrated variance $\int_0^\tau v(s) ds$.

**Check**: $\xi\to0$ removes smile dynamics and recovers Black–Scholes behavior with effective variance $\int_0^T v_s ds$ (or $\theta T$ if $v\approx\theta$). ✓

---

<a id="exercise-21.6"></a>
## Exercise 21.6: Evaluate Heston Characteristic Function

**Learning objective**: Compute φ(u) components and understand parameter sensitivity

**Solution**:

Use the chapter’s definitions (21.4)–(21.7). With $\tau=T=0.5$ and $u=0.5$, compute
```
d(u) = √{ (κ - ρξiu)² + ξ²(u² + iu) }
g(u) = (κ - ρξiu - d) / (κ - ρξiu + d)
```
then evaluate $C(u,\tau)$ and $D(u,\tau)$ and finally the characteristic function $\phi(u)=\exp(C(u,\tau)+D(u,\tau) v_0)$.

Using principal-branch complex arithmetic for $\sqrt{\cdot}$ and $\log(\cdot)$, we get:

- For $\rho=-0.7$:
  - $d \approx 2.0062167 + 0.1158898 i$
  - $g \approx -0.0016965 - 0.0026247 i$
  - $C \approx -0.0009471 - 0.0018249 i$
  - $D \approx -0.0412592 - 0.0780737 i$
  - $\phi(u) \approx 0.9973937 - 0.0049350 i$

- For $\rho=-0.3$:
  - $d \approx 2.0058964 + 0.0560847 i$
  - $g \approx -0.0015408 - 0.0027282 i$
  - $C \approx -0.0009317 - 0.0018330 i$
  - $D \approx -0.0402812 - 0.0785924 i$
  - $\phi(u) \approx 0.9974479 - 0.0049640 i$

**Branch-cut caveat (Heston "Little Trap")**: the textbook form of $C(u,\tau)$ uses the principal complex logarithm and is known to suffer discontinuities for longer maturities or certain $(u,\rho)$ regimes — the "Little Heston Trap" identified by Albrecher–Mayer–Schoutens–Tistaert (2007) and analyzed by Lord–Kahl. At the parameters above ($\tau=0.5$, moderate $u$) the principal branch happens to be safe and matches the rotated form, but production implementations should use the rotated branch (equivalently the "$-d$" formulation) for numerical stability across the full $(u,\tau)$ grid used by FFT/COS pricers.

**Checks**:
- $\phi(0)=1$ (always).
- $|\phi(u)| \le 1$ for real $u$ (characteristic-function property).
- Intermediate $C,D$ can be sensitive to complex-log branch handling; use continuity checks in production implementations.

---

<a id="exercise-21.7"></a>
## Exercise 21.7: Euler vs Milstein with Common Random Numbers

**Learning objective**: Compare discretization bias robustly

**Solution**:

Use common random numbers so that the difference between schemes is dominated by discretization, not Monte Carlo noise.

1. **Euler (full truncation)**:
   ```
   v_{n+1} = v_n + κ(θ - v_n^+)Δt + ξ√(v_n^+)√Δt Z_n,   v_n^+=max(v_n,0).
   ```

2. **Milstein (full truncation)**:
   ```
   v_{n+1} = v_n + κ(θ - v_n^+)Δt + ξ√(v_n^+)√Δt Z_n + (ξ²/4)Δt(Z_n² - 1).
   ```

3. **What to report**:
   - Sample mean of $v_T$ under each scheme.
   - Frequency of negative raw updates before truncation (a diagnostic for time-step adequacy).

4. **Exact mean for a sanity check**:
   ```
   E[v_T] = θ + (v₀ - θ)e^{-κT}.
   ```
   Here $v_0=\theta=0.04$, so $E[v_T]=0.04$ for any $T$.

5. **Simulation (100 paths, common $Z$, fixed seed)**

   Parameters from the chapter: $v_0=0.04$, $\kappa=2.0$, $\theta=0.04$, $\xi=0.3$, $T=1$, $\Delta t=1/252$ (so $N_{\text{steps}}=252$, $N_{\text{paths}}=100$, $25{,}200$ Brownian increments per scheme). Note that with $v_0=\theta$ the analytic mean is $\mathbb E[v_T]=0.04$ exactly. Feller is satisfied ($2\kappa\theta=0.16 \gt \xi^2=0.09$), so raw-negative events should be rare even before truncation.

   ```python
   import numpy as np

   np.random.seed(42)
   v0, kappa, theta, xi = 0.04, 2.0, 0.04, 0.3
   T, dt, N_paths = 1.0, 1.0/252, 100
   N = int(T/dt)
   Z = np.random.standard_normal((N_paths, N))      # common across schemes
   sdt = np.sqrt(dt)

   def simulate(use_milstein):
       v = np.full(N_paths, v0)
       neg_raw = 0
       for n in range(N):
           vp = np.maximum(v, 0.0)
           dv = kappa*(theta - vp)*dt + xi*np.sqrt(vp)*sdt*Z[:, n]
           if use_milstein:
               dv = dv + (xi**2 / 4.0) * dt * (Z[:, n]**2 - 1.0)
           v_raw = v + dv
           neg_raw += int(np.sum(v_raw < 0))
           v = v_raw                                  # full truncation applied at next step
       return v, neg_raw

   v_e, neg_e = simulate(use_milstein=False)
   v_m, neg_m = simulate(use_milstein=True)
   E_vT = theta + (v0 - theta)*np.exp(-kappa*T)        # = 0.04 here
   ```

   Output:

   | Scheme | Mean $v_T$ | Std $v_T$ | Raw-negative updates | Bias vs. $\mathbb E[v_T]=0.04$ |
   |---|---|---|---|---|
   | Analytic | 0.040000 | — | — | 0 |
   | Euler (full truncation) | 0.039980 | 0.027841 | 1 / 25200 (0.004%) | $-2.0\times 10^{-5}$ |
   | Milstein (full truncation) | 0.040150 | 0.027757 | 0 / 25200 (0.000%) | $+1.5\times 10^{-4}$ |

   Both schemes match the analytic mean to within the Monte Carlo standard error $\sigma/\sqrt{N_{\text{paths}}} \approx 0.028/10 \approx 2.8\times 10^{-3}$ — i.e., the apparent biases here are well inside one MC standard error and are not statistically resolvable from $N=100$ paths. The simulator-level diagnostic that *does* discriminate is the raw-negative count: at these (Feller-satisfied) parameters Milstein produced no negative pre-truncation values; Euler produced exactly one. Under parameters that violate Feller (e.g., raising $\xi$ toward 0.5 or beyond) this count grows quickly for Euler and full-truncation bias becomes visible.

**Expected qualitative outcome**: Euler + truncation can introduce bias; Milstein usually reduces it, but both can misbehave near the boundary. Use this exercise as a convergence check (refine $\Delta t$ and see whether results stabilize).

---

<a id="exercise-21.8"></a>
## Exercise 21.8: Apply Dupire with Stable Finite Differences

**Learning objective**: Implement a numerically stable local vol point

**Solution**:

Compute the derivatives by centered differences and plug into the chapter’s Dupire formula (21.11):
```
σ²(K,T) = [∂C/∂T + (r-q)K∂C/∂K + qC] / [½ K² ∂²C/∂K²].
```

1. **Time derivative** (with $h_T=0.25$):
   ```
   ∂C/∂T ≈ [C(100,0.75) - C(100,0.25)] / (0.50) = (9.00 - 5.20)/0.50 = 7.60.
   ```

2. **Strike derivatives** (with $h_K=5$, at $T=0.50$):
   ```
   ∂C/∂K ≈ [C(105,0.50) - C(95,0.50)] / (10) = (5.10 - 10.15)/10 = -0.505,
   ∂²C/∂K² ≈ [C(95) - 2C(100) + C(105)] / 25 = (10.15 - 14.70 + 5.10)/25 = 0.022.
   ```

3. **Assemble** (with $r-q=0.03$, $q=0.02$, $K=100$, $C(100,0.50)=7.35$):
   - Numerator:
     ```
     7.60 + 0.03·100·(-0.505) + 0.02·7.35 = 7.60 - 1.515 + 0.147 = 6.232.
     ```
   - Denominator:
     ```
     ½·100²·0.022 = 110.
     ```
   - Local variance and volatility:
     ```
     σ² = 6.232/110 ≈ 0.0566545,  σ ≈ 0.2380 = 23.8%.
     ```

**Checks**: denominator $\gt 0$ (no butterfly violation at this point) and $\sigma$ is in a plausible range for an equity-like example.

---

<a id="exercise-21.9"></a>
## Exercise 21.9: Local Variance as Conditional Expectation

**Learning objective**: Connect local and stochastic volatility

**Solution**:

### (a) Compute E[v_T]
For CIR/Heston variance,
```
E[v_T] = θ + (v₀ - θ)e^{-κT}.
```
Here $v_0=\theta=0.04$, so $\mathbb E[v_T]=0.04$.

### (b) Explain σ_loc^2(K,T) = E[v_T | S_T = K]
Intuition: local variance at strike $K$ and maturity $T$ is the **average variance among paths that end at $S_T=K$** (under $\mathbb Q$). Conditioning reweights paths: if the market has left skew, paths ending far below spot tend to be higher-variance paths, which yields higher conditional variance and therefore higher local vol on the left wing.

### (c) Why σ_loc^2(K,T) → v0 as T → 0
For small $T$, $v_T\to v_0$ in probability. **Near the money** (i.e., $K\to S_0$), conditioning on $S_T=K$ carries little information because there is not enough time for variance to evolve, so the conditional expectation tends to $v_0$. Away from the money the limit is more subtle: for $K \ne S_0$ the conditioning event becomes rare as $T\to 0$ and short-maturity asymptotics (BBF / Berestycki–Busca–Florent) give a non-trivial limit driven by harmonic averages along geodesics — not simply $v_0$. The clean " $\to v_0$ " statement is therefore the **at-the-money** ($K=S_0$) limit.

**Check**: As $T\to0$ at $K=S_0$, $\sigma_{loc}^2\to v_0$. ✓

---

<a id="exercise-21.10"></a>
## Exercise 21.10: Detect Butterfly Arbitrage from Quotes

**Learning objective**: Run a fast no-arbitrage check on a strike slice

**Solution**:

At a fixed maturity, European call prices satisfy basic static no‑arbitrage constraints (in strike):
- **Monotonicity**: if $K_1 \lt K_2$, then $C(K_1)\ge C(K_2)$.
- **Convexity**: discrete second differences should be non‑negative:
  ```
  C(K-h) - 2C(K) + C(K+h) ≥ 0.
  ```

### Step 1: Monotonicity check

From the quotes,
```
C(5,100)=45  <  C(5,200)=50,
```
so monotonicity fails, which already implies a static arbitrage.

### Step 2: Exhibit the arbitrage (vertical spread)

Trade:
- Buy 1 call at $K_1=5{,}100$ (pay 45)
- Sell 1 call at $K_2=5{,}200$ (receive 50)

Upfront cashflow:
```
50 - 45 = +5.
```

Expiry payoff:
```
(S_T-5,100)^+ - (S_T-5,200)^+
= 0                        , S_T < 5,100
= S_T-5,100 ≥ 0            , 5,100 ≤ S_T < 5,200
= 5,200-5,100 = 100        , S_T ≥ 5,200.
```
The payoff is non‑negative in every state and the initial cashflow is positive → arbitrage.

### Step 3 (optional): Convexity / butterfly check

Second differences on the grid are:
```
C(4,800) - 2C(4,900) + C(5,000) = 245 - 330 + 95 = 10 ≥ 0
C(4,900) - 2C(5,000) + C(5,100) = 165 - 190 + 45 = 20 ≥ 0
C(5,000) - 2C(5,100) + C(5,200) =  95 -  90 + 50 = 55 ≥ 0
```
So convexity passes at these nodes even though monotonicity fails: you must check both.

### Pitfalls / sanity checks
- Use executable bid/ask (mid quotes can violate constraints even when the book does not).
- Ensure you are comparing like‑for‑like contracts (same maturity/settlement conventions and consistent discounting/dividend inputs).
- For Dupire/local‑vol construction (Section 21.2), repair static arbitrage first; otherwise strike‑derivative inputs can imply negative local variance.

---

**Navigation**: Continue to [Chapter 21 Solutions Part B →](ch21_solutions_b.md) for remaining exercises.
