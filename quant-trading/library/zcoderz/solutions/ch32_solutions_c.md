# Chapter 32 Solutions (Exercises 15-20 Deep Dive)
**📋 [← Back to Chapter 32](../chapters/ch32_advanced_numerical_infrastructure.md) | [Core Solutions (1–10) →](ch32_solutions_a.md) | [Desk Solutions (11–20) →](ch32_solutions_b.md) | [Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)**

<a id="exercise-32-15"></a>
## Solution 32.15: Multi-Threshold EVT Analysis

### The Setup: Picking the Right Threshold

Alright, let me walk you through one of the trickiest problems you'll face in risk management. You've got 1,000 daily losses sitting in front of you, and your boss wants a 99.95% VaR estimate using Extreme Value Theory. Sounds straightforward, right? 

Here's the catch: **EVT requires you to pick a threshold, and that choice is more art than science.**

Let me show you what I mean. You run the analysis at five different thresholds (90th, 92nd, 94th, 96th, and 98th percentiles), and you get this:

| Threshold | Exceedances | ξ (tail index) | σ (scale) | VaR₉₉.₉₅% |
|-----------|-------------|----------------|-----------|-----------|
| u₉₀ | 100 | 0.08 | 0.52 | 5.2% |
| u₉₂ | 80 | 0.12 | 0.58 | 5.8% |
| u₉₄ | 60 | 0.15 | 0.63 | 6.3% |
| u₉₆ | 40 | 0.19 | 0.71 | 7.1% |
| u₉₈ | 20 | 0.28 | 0.89 | 9.5% |

See the problem? Your VaR estimate goes from 5.2% to 9.5% depending on which threshold you pick. That's almost a **2× difference**! 

Convention note: VaR figures here are expressed as percentages of the loss scale (e.g., fraction of notional). If your losses are in absolute currency units, convert accordingly.

Here's the **threshold-stability picture** that drives the analysis below. Plot ξ, σ, and VaR₉₉.₉₅% against the threshold and look for a "plateau" — a range where the estimates change smoothly, flanked by a clear break:

```
   ξ vs u (tail index)       σ vs u (scale)          VaR_{99.95%} vs u
                                                                  
0.30 |               *    0.90 |               *   10 |               *    
     |                         |                      |                    
0.25 |                    0.80 |                    9 |                    
     |                         |                      |                    
0.20 |           *        0.70 |           *        8 |                    
     |   ---------plateau      |   ---------plateau   |                    
0.15 |   *   *            0.60 |   *   *            7 |           *        
     |                         |                      |   ----------plateau
0.10 | *                  0.50 | *                  6 |   *   *            
     |                         |                      |                    
0.05 |                    0.40 |                    5 | *                  
     +---+---+---+---+----     +---+---+---+---+----  +---+---+---+---+----
       90  92  94  96  98       90  92  94  96  98     90  92  94  96  98
       (threshold percentile)   (threshold percentile) (threshold percentile)
```

The story the picture tells: u₉₂, u₉₄, u₉₆ form a stable plateau in all three panels (smooth, monotone, well-behaved). The jump at u₉₈ — visible in every panel — is the variance-dominated regime where you stop trusting individual estimates.

And look at that last row—VaR suddenly jumps from 7.1% to 9.5%. Is that telling us the tail is genuinely heavier than we thought? Or is it just statistical noise from having only 20 data points? (Hint: with n=20 and ξ=0.28, the Smith-1987 asymptotic standard error is SE(ξ) ≈ (1+ξ)/√n = 1.28/√20 ≈ 0.286, which means the **relative error is ~100%**—that jump is almost certainly noise! See Coles 2001 §4.3.4; bootstrap is preferred for small n.)

**This is the question that keeps risk managers up at night.** Pick too low a threshold, and you underestimate tail risk. Pick too high, and your estimate becomes unreliable garbage. Let me show you how to navigate this.

---
## Quick Navigation

Jump to exercise:
- [Exercise 32.15: Multi-Threshold EVT Analysis](#exercise-32-15)
- [Exercise 32.16: FFT Aliasing and Error Budget](#exercise-32-16)
- [Exercise 32.17: AAD Through Iterative Solvers](#exercise-32-17)
- [Exercise 32.18: M-Matrix Theory and PSOR Convergence](#exercise-32-18)
- [Exercise 32.19: Cross-Section Calibration with Fourier Methods](#exercise-32-19)
- [Exercise 32.20: Production System Integration and Diagnostics](#exercise-32-20)

---



### The Bias-Variance Trade-Off (The Core Dilemma)

Okay, here's the fundamental tension you need to understand. It's the classic statistics problem, but with real money on the line.

**Think about the low threshold (u₉₀):**

You're using 100 exceedances—that's a lot of data! Your estimates have **low variance**, meaning they're statistically stable. If you ran this analysis tomorrow with fresh data, you'd probably get similar numbers. That's good, right?

**But here's the problem:** the 90th percentile isn't really in the "extreme tail." You're including observations that are just... moderately large. It's like trying to understand hurricane risk by including regular thunderstorms in your analysis. You get **high bias**—your model is systematically underestimating the true tail behavior.

Think of it this way: imagine trying to measure extreme summer heat by including pleasant spring days. Your average will be very stable (low variance!), but it won't tell you anything useful about actual heat waves.

**Now look at the high threshold (u₉₈):**

Now you're truly in the tail—only the 2% most extreme losses. These are the genuine disasters. Your model assumptions (the Generalized Pareto Distribution) are much more valid here. **Low bias**—you're measuring the right thing.

**But look at the cost:** you only have 20 data points! Using the Smith-1987 asymptotic SE (see Coles 2001 §4.3.4):

$$
SE(\xi) \approx \frac{1+\xi}{\sqrt{n}} = \frac{1.28}{\sqrt{20}} \approx 0.286
$$

That's about a **100% relative error** on your tail index! Your estimate is jumping all over the place. If you reran this analysis tomorrow, you might get wildly different numbers. (Bootstrap CIs are preferred for small n; the closed-form SE above understates uncertainty when the asymptotics haven't kicked in.)

**Here's how I teach juniors to spot instability:**

Look at the progression of VaR estimates:
- u₉₀ → u₉₂: Goes from 5.2% to 5.8% (+0.6%)
- u₉₂ → u₉₄: Goes from 5.8% to 6.3% (+0.5%)  
- u₉₄ → u₉₆: Goes from 6.3% to 7.1% (+0.8%)
- u₉₆ → u₉₈: Goes from 7.1% to 9.5% (+2.4%) ← **Red flag!**

See that? The first three increments are smooth and consistent (0.5-0.8%). Then suddenly you get a jump of 2.4%. That's **not signal, that's noise**. Your estimate at u₉₈ is dominated by variance, not by actual information about the tail.

---

### My Recommendation: u₉₄ (Here's Why)

Alright, so which threshold do you actually choose? Let me walk you through my reasoning—this is the kind of analysis you'll need to defend to a risk committee.

**The Statistical Evidence:**

Let's start with u₉₄. You've got 60 exceedances—not too many, not too few. Calculate the asymptotic SE (Smith 1987):

$$
\text{SE}(\hat{\xi}) \approx \frac{1+\hat\xi}{\sqrt{n}} = \frac{1.15}{\sqrt{60}} \approx 0.148
$$

(MLE asymptotics here require ξ > −1/2; for ξ near that boundary, the Fisher-information expansion breaks down and you should use a bootstrap.)

So your 95% (large-sample) confidence interval is:

$$
\mathrm{CI}_{95\\%} \approx [-0.14, 0.44]
$$

That CI is uncomfortably wide—a reminder that even at 60 exceedances the GPD shape parameter is hard to pin down. The point estimate is still informative, but **don't oversell its precision**: prefer bootstrap CIs for small n.

**Now here's the clever part:** check if the neighboring thresholds' point estimates are roughly consistent with one another (i.e., do they tell the same story?):

- ξ₉₂ = 0.12, ξ₉₆ = 0.19 → smooth progression, consistent with a shared tail
- ξ₉₈ = 0.28 → jumps abruptly; even with a wide CI, the *increment* from ξ₉₆ is anomalous

What does this tell you? **Thresholds u₉₂, u₉₄, and u₉₆ form a "stable plateau."** Their estimates are statistically consistent with each other. They're all measuring the same underlying tail behavior, just with different amounts of bias-variance trade-off.

But u₉₈? It's off in its own world. That tells you the variance has taken over.

As a caveat, with ~60 exceedances these large-sample CI's for ξ are only approximate; prefer a bootstrap for more reliable uncertainty quantification.

**The Economic Argument:**

Now let's think about this from a business perspective—because that's what ultimately matters, right?

- **VaR = 6.3% is conservative**: You're not picking the lowest estimate (that would look like you're minimizing capital requirements)
- **Not overly extreme**: You're also not picking 9.5%, which would be expensive and based on shaky statistical ground
- **60 observations**: This gives you reasonable stability — the *relative* SE on ξ is still ~100% in absolute terms (because (1+ξ)/√60 is of the same order as ξ itself for small ξ), but the smooth progression across thresholds is the real anchor; don't lean on a single point estimate's CI in isolation

**Here's exactly what I'd tell the risk committee:**

"I recommend setting our 99.95% VaR at 6.3%, based on the 94th percentile threshold. This is in the middle of a stable range where three different thresholds give consistent tail index estimates between 0.12 and 0.19. 

To account for model uncertainty, I suggest adding a 15% buffer, bringing our final VaR to 7.2%. This balances statistical reliability with appropriate conservatism. The 9.5% estimate from the highest threshold is statistically unstable—the Smith-1987 SE on ξ at n=20 is ≈0.29 (relative error ~100%), and the estimate is inconsistent with the smooth progression at lower thresholds."

**That's a defensible position.** You've shown rigor, you've been conservative, and you haven't based your recommendation on an outlier.

---

### Defending Against "But 9.5% is Most Conservative!" 

Okay, so you present your 6.3% recommendation, and someone on the risk committee says: "But 9.5% is the most conservative estimate. Shouldn't we use that to be safe?"

**This is where you need to push back—politely but firmly.** Here's how I'd respond:

"I completely understand the appeal of using the highest estimate—we all want to be conservative with tail risk. But let me show you why 9.5% isn't actually conservative, it's just **statistically unreliable**. There's a difference, and it matters.

**First, look at parameter instability:**

At every threshold from u₉₀ to u₉₆, the tail index ξ increases by 0.03 to 0.04. Nice and smooth. Then suddenly at u₉₈, it jumps by 0.09. That's not the tail getting heavier—that's your estimate getting noisier. When you see a pattern break like that, it's variance speaking, not signal.

**Second, look at the uncertainty:**

Using the Smith-1987 asymptotic SE = (1+ξ)/√n, the 95% CI at u₉₈ is roughly [−0.28, 0.84] (point estimate 0.28, SE ≈ 0.29). Compare that to u₉₄, where the CI is roughly [−0.14, 0.44] (SE ≈ 0.15). Both CIs are uncomfortably wide; the u₉₈ width is about **1.9× the u₉₄ width**. What are we really saying? 'The tail could be anywhere from light to catastrophically heavy.' That's not a useful estimate—the variance has taken over. (Bootstrap CIs would be tighter than these large-sample bands but tell the same story qualitatively.)

**Third, think about the economic cost:**

Using 9.5% means holding **50% more capital** than 6.3%. That's real money—capital that could be deployed elsewhere. And you're making that decision based on 20 data points where the SE on ξ is ≈0.29—roughly a 100% relative error. That's expensive uncertainty.

**Here's my philosophy:** The 6.3% estimate optimizes the bias-variance trade-off. It's based on solid statistical ground. If you want extra conservatism—and I think that's reasonable!—add a **documented buffer** on top of a reliable estimate. Don't just pick an unstable number because it's the highest.

That's why I'm recommending 6.3% with a 15% buffer, giving you 7.2%. You get your conservatism, but it's conservatism backed by statistics, not by noise."

**In my experience, this usually wins the argument.** You're not saying "don't be conservative." You're saying "be conservative in a principled way."

---

### Beyond Parameter Stability: Q-Q Plots and Likelihood Ratio Tests

Parameter stability across thresholds is the *headline* diagnostic, but the exercise asks you to back it up with two more pieces of evidence — and you should, because each one targets a different failure mode.

**Q-Q plots of exceedances against the fitted GPD.** Take the n exceedances above your chosen threshold, sort them, and plot them against the GPD quantiles `F⁻¹((i − 0.5)/n; ξ̂, σ̂)`. Under a good fit you get points on the 45° line; deviations diagnose **what** is misspecified:
- Systematic curvature in the tail (upper-right points bending above the line) → your ξ̂ is too small; the tail is heavier than the fit allows. This is exactly the symptom you'd expect if the threshold is too low and you're contaminating the tail fit with body observations.
- Lower-end points off the line → the threshold isn't quite in the asymptotic regime (the GPD approximation is breaking down near u).
- A clean line in the body but a few wild upper-tail outliers → the GPD is fine for "ordinary extremes" but there may be a second regime (mixture) at the very top.

Run Q-Q plots at each candidate threshold; a threshold whose Q-Q plot is straight has earned its place in the stable plateau.

**Profile-likelihood test for a regime change at u_H.** A naïve "compare log-likelihoods at the two thresholds" fails because the two samples are different (the exceedances above u_H are a strict subset of those above u_L). The correct nested-model test is a *profile-likelihood* test on the **same** sample — the exceedances above u_L:

- H₀: a single GPD(ξ_L, σ_L) fits the whole interval [u_L, ∞). The GPD's threshold-shift relation then forces `σ(u_H) = σ_L + ξ_L (u_H − u_L)` and `ξ(u_H) = ξ_L` (see Coles 2001 §4.4.1), so the upper-regime fit is fully determined.
- H₁: there is a regime change at u_H — one GPD(ξ_L, σ_L) describes [u_L, u_H) and a separate, free GPD(ξ_H, σ_H) describes [u_H, ∞), relaxing the threshold-shift constraint on both ξ and σ.

The statistic

$$
\Lambda = 2 (\log L_{H_1} - \log L_{H_0})
$$

is asymptotically χ²₂ under H₀ (H₁ adds two free parameters relative to H₀: ξ_H and σ_H). A large Λ → reject H₀ → the tail is not well described by a single GPD across [u_L, ∞), so threshold choice matters. A small Λ → consistent fits, supporting your "stable plateau" argument. In practice, AIC/BIC comparisons across thresholds serve the same purpose and are easier to compute when you've already fit each threshold separately.

**How to use these in the committee deck:** The Q-Q plot is the picture you put on the slide ("look, the fit is good at u₉₄"); the LR/AIC test is the number you put in the footnote ("LR statistic across u₉₂↔u₉₄ is small; the plateau is statistically defensible"). Together with parameter stability, that's a three-legged stool: each leg addresses a different "but how do you know?" question.

---

### Code Implementation (Streamlined)

```python
import numpy as np
from scipy.stats import genpareto

def fit_gpd_multi_threshold(losses, percentiles=[90, 92, 94, 96, 98],
                            n_bootstrap=500, random_state=None):
    """
    Fit GPD at multiple thresholds and analyze stability.
    
    Returns stability metrics to guide threshold selection.
    """
    results = []
    # Single RNG shared across thresholds: bootstrap draws are then
    # independent and reproducible across the whole sweep, not reset
    # to the same seed at every threshold.
    rng = np.random.default_rng(random_state)

    for pct in percentiles:
        u = np.percentile(losses, pct)
        exceedances = losses[losses > u] - u
        n_u = len(exceedances)
        if n_u == 0:
            continue  # skip thresholds with no exceedances
        
        # Fit GPD
        xi, _, sigma = genpareto.fit(exceedances, floc=0)
        
        # Estimate VaR (99.95%)
        n = len(losses)
        p_target = 0.0005  # tail probability for 99.95%
        p_exceed = n_u / n
        zeta = p_exceed / p_target  # Exceedance rate adjusted for target quantile
        var_valid = True
        # Guard: if p_exceed < p_target, insufficient tail data to extrapolate
        if zeta <= 1.0:
            var_9995 = np.nan
            var_valid = False
        else:
            # Use exponential formula when xi is close to zero (avoids division issues)
            if abs(xi) > 1e-6:
                var_9995 = u + (sigma / xi) * (zeta**(xi) - 1)
            else:
                var_9995 = u + sigma * np.log(zeta)
        
        # Uncertainty for xi: prefer bootstrap when feasible.
        # Asymptotic SE from Smith 1987 / Coles 2001 §4.3.4: SE(xi) ≈ (1+xi)/sqrt(n).
        se_xi = (1.0 + xi) / np.sqrt(max(n_u, 1))  # large-sample fallback
        ci_low, ci_high = xi - 1.96*se_xi, xi + 1.96*se_xi
        ci_method = 'smith-1987-asymptotic'
        if n_u >= 30 and n_bootstrap and n_bootstrap > 0:
            xi_boot = []
            for _ in range(n_bootstrap):
                sample = rng.choice(exceedances, size=n_u, replace=True)
                xi_b, _, _ = genpareto.fit(sample, floc=0)
                xi_boot.append(xi_b)
            xi_boot = np.asarray(xi_boot)
            ci_low, ci_high = np.percentile(xi_boot, [2.5, 97.5])
            se_xi = float(np.std(xi_boot, ddof=1))
            ci_method = 'bootstrap'
        
        results.append({
            'threshold_pct': pct, 'u': u, 'n_u': n_u,
            'xi': xi, 'sigma': sigma, 'var': var_9995,
            'se_xi': se_xi, 'ci': (ci_low, ci_high), 'ci_method': ci_method,
            'var_valid': var_valid,
            'small_sample': bool(n_u < 30)
        })
    
    # Stability analysis: consider ξ, σ, and VaR smoothness
    xi_vals = np.array([r['xi'] for r in results])
    sigma_vals = np.array([r['sigma'] for r in results])
    var_vals = np.array([r['var'] if r['var_valid'] else np.nan for r in results])

    def norm_jumps(arr):
        diffs = np.abs(np.diff(arr))
        scale = np.nanmedian(np.abs(arr - np.nanmedian(arr))) or 1.0
        return diffs / scale

    xi_j = norm_jumps(xi_vals)
    sg_j = norm_jumps(sigma_vals)
    vr_j = norm_jumps(var_vals)
    # Combined jump score (ignore NaNs in var)
    comb = np.nan_to_num((xi_j + sg_j + vr_j) / 3.0, nan=(xi_j + sg_j) / 2.0)
    med = np.median(comb)
    # Heuristic: take the threshold immediately after the smallest jumps in
    # fitted (xi, sigma, VaR) — i.e., those with combined-jump score at or below
    # the median — and pick the median of those as the recommended threshold.
    stable_candidates = [i + 1 for i in range(len(comb)) if comb[i] <= med]
    stable_idx = stable_candidates[len(stable_candidates)//2] if stable_candidates else len(results)//2
    
    return results, stable_idx

# Example usage
# np.random.seed(42)
# losses = genpareto.rvs(0.15, scale=1.0, size=1000) + 2  # Simulate heavy-tailed losses
# results, rec_idx = fit_gpd_multi_threshold(losses)
# print(f"Recommendation: Use u_{results[rec_idx]['threshold_pct']} (VaR = {results[rec_idx]['var']:.4f})")
```

---

### Key Takeaways

**✓ Do**: 
- Test multiple thresholds and look for stability plateaus
- Report confidence intervals (uncertainty matters!)
- Use middle of stable range for capital calculations

**✗ Don't**:
- Cherry-pick lowest VaR (looks like capital minimization)
- Blindly use highest threshold (variance can dominate)
- Ignore parameter jumps (they signal instability)

**For production**: Always cross-validate with out-of-sample data or bootstrap. EVT is powerful but sensitive to threshold choice.

---

<a id="exercise-32-16"></a>
## Solution 32.16: FFT Aliasing and Error Budget

Notation note: In this section, ξ denotes Heston vol-of-vol (some texts call this σ_v). In the EVT section above, ξ denotes the tail index; context distinguishes them.

### The Setup: Your Risk Manager Demands 0.01% Accuracy

Alright, let's talk about FFT option pricing. You're using the Carr-Madan method to price Heston options, and your risk manager comes to your desk with a requirement: **"Total pricing error must be under 10⁻⁴—that's 0.01%—for all strikes."**

Okay, fair enough. But here's the thing: **FFT pricing has multiple sources of error**, and you need to understand which ones actually matter.

Let me show you your current setup:

**Your parameters:**
- N = 2048 FFT points
- Δu = 0.25 (frequency spacing in transform domain)
- α = 1.5 (damping parameter—more on this in a moment)
- Strikes: K ∈ [80, 120]

**Your error budget breakdown:**

Now, here's what's fascinating. When you analyze each source of error, you get:

- Truncation error: < 10⁻⁶ (tiny!)
- Aliasing error: < 10⁻⁵ (small)
- Discretization error: < 10⁻⁵ (small)
- **Damping bias: ≈ 10⁻⁴** ← **Uh oh, this is your bottleneck!**

Add them up: 1.21 × 10⁻⁴. You're **over budget by 21%**.

**Here's the rookie mistake:** seeing this and immediately thinking "I need more FFT points!" That's like seeing your car is slow and thinking you need better windshield wipers. You're not addressing the actual problem.

Let me show you which knob to actually turn.

---

### Part 1: Grid Analysis (Quick Calculation)

Okay, first let's figure out what grid resolution you actually have. This is one of those calculations every FFT user needs to internalize.

**The log-strike spacing is determined by the fundamental FFT relationship:**

$$
\Delta k = \frac{2\pi}{N \Delta u} = \frac{2\pi}{2048 \times 0.25} = 0.01227
$$

(convention-dependent; some implementations use N-1 and different centering)

So your grid points in log-strike space are about 0.0123 apart. What does this mean in actual dollar strikes?

**Near ATM (K=100):**

$$
\Delta K \approx K \times \Delta k = 100 \times 0.0123 \approx 1.23
$$

(USD per strike step.) Your strikes are spaced roughly USD 1.23 apart. Now, if your market quotes are at USD 5 intervals (like 80, 85, 90, ..., 120), you'll need to interpolate. No big deal, but something to be aware of.

**How many points cover your strike range?**

Your strikes go from 80 to 120, so in log-space:

$$
k_{\text{range}} = \log(120/100) - \log(80/100) = 0.1823 - (-0.2231) = 0.4054
$$

Number of grid points:

$$
n_{\text{points}} = \frac{0.4054}{0.01227} \approx 33 \text{ grid points}
$$

**My assessment:** You have 33 FFT grid points to cover, let's say, 15 market strikes. That's a ratio of 2.2:1. 

**Is this okay?** It's **barely adequate**. Here's my rule of thumb: I like to see at least a 3:1 ratio (3 FFT points per market strike) for smooth interpolation. With 2.2:1, you might see slight wiggles when you plot implied vols across strikes. It'll work, but it's not great.

If I were in charge, I'd bump N to 4096 just to be safe. But that's not your actual problem right now—remember, we're trying to meet the error budget, and grid resolution isn't the bottleneck.

---

### Part 2: Characteristic Function Decay (Aliasing Check)

Now let me teach you how to check if aliasing is a problem. This is one of those things that sounds scary but is actually straightforward once you understand it.

**What's aliasing?** It's when you truncate the integral at some u_max, and the "tail" of the characteristic function wraps around and contaminates your answer. Bad news if it happens.

**How do we check?** Look at how fast the characteristic function decays.

For Heston with vol-of-vol ξ = 0.30 (illustrative; parameter- and maturity-dependent), the characteristic function often decays roughly exponentially:

$$
|\phi(u)| \approx e^{-\beta u}
$$

with an effective decay rate β estimated empirically (here β ≈ 0.8 for the chosen Heston parameters; see Lord & Kahl 2007 for analysis of the optimal truncation and how β depends on (κ, θ, ξ, ρ, τ)).

Your maximum frequency is u_max = N × Δu = 2048 × 0.25 = 512 (by this convention; some use (N-1)Δu). What's the CF value there?

$$
|\phi(512)| \approx e^{-0.8 \times 512} = e^{-410} \lt 10^{-100}
$$

(Actually closer to 10⁻¹⁷⁸; the looser bound suffices.) **Do you see that?** Under these parameters the characteristic function is smaller than 10⁻¹⁰⁰ at your truncation point—well below machine epsilon (~10⁻¹⁶).

**Translation:** Aliasing error is typically negligible in this regime. Always verify decay for your specific calibration before concluding truncation is harmless.

This is good news! One less thing to worry about.

Quick recipe (parameterized by your CF):

```python
def aliasing_check(heston_cf, tau, N=2048, du=0.25, alpha=1.2, params=None):
    """Return log10 of the CF magnitude at the truncation frequency u_max,
    evaluated at the damped argument used in Carr–Madan. A small value
    (e.g., < -16) means the truncated tail is below machine epsilon and
    aliasing/truncation error is negligible at u_max for these parameters.

    Caveat: this is a *necessary*, not sufficient, decay check — the full
    Carr–Madan integrand also has the denominator
    `α² + α − u² + i(2α+1)u`, which can amplify φ at certain u. Always
    inspect the full integrand magnitude in production.
    """
    import numpy as np
    umax = N * du
    # Damped argument used in Carr–Madan
    u_eval = umax - (alpha + 1) * 1j
    phi = heston_cf(u_eval, tau, params)
    return float(np.log10(max(1e-300, abs(phi))))  # log10 magnitude at u_max

# Example usage (with your stable heston_cf and tau=1y):
# heston_params = {'v0': 0.04, 'kappa': 2.0, 'theta': 0.04, 'xi': 0.3, 'rho': -0.7}
# print(f"log10|phi(u_max)| = {aliasing_check(heston_cf, tau=1.0, params=heston_params):.1f}")
```

---

### Part 3: The Fix (Turn the Right Knob)

Alright, so we've established that aliasing and discretization errors are small. What's actually killing you?

**Look at your error budget again:**
- Damping bias: 10⁻⁴ (83% of your total error) ← **This is your bottleneck**
- Everything else combined: 2 × 10⁻⁵ (17%)

**This is critical to understand:** 83% of your error comes from one source. If you fix everything else, you'll only improve by 17%. That's the wrong optimization target!

**Here's what a junior might do (wrong):**

"Let me increase N from 2048 to 4096!"

Why is this wrong?
- It reduces discretization error (which is already tiny)
- It does nothing about damping bias (your actual problem)
- It **doubles your computation time**
- Your total error barely changes

This is the classic trap: optimizing the wrong thing because it's easy to understand.

**Here's what you should do (right):**

**Try reducing α from 1.5 to 1.2**

Why this can help:
1. **Targets the dominant error** (for many setups, bias grows with α)
2. Expected total error: ~7 × 10⁻⁵ in this scenario (illustrative)
3. **No added runtime** (same N, same FFT time)
4. Still safe: α > 0 ensures the modified call is square-integrable; values around 1.0–1.5 are typical in practice for good numerical conditioning

Nuance on α: In Carr–Madan, we price e^(αk)C(K) to ensure square-integrability. Larger α improves decay but can increase truncation-induced bias and can worsen conditioning of the inversion near deep OTM/ITM. The optimal α balances decay (stability) and bias; always validate sensitivity to α around your chosen value.

**Here's exactly what you tell your risk manager:**

"I've identified that damping bias accounts for 83% of our pricing error. By reducing the damping parameter α from 1.5 to 1.2, I've cut this bias roughly in half. Our total error is now 7 × 10⁻⁵, comfortably under your 10⁻⁴ requirement. And the best part? There's no performance impact—same speed, better accuracy."

**That's the kind of analysis that gets you promoted.** You didn't just turn knobs randomly—you diagnosed the bottleneck and fixed it efficiently.

---

### Handling Far-OTM Error (0.15% at K=120)

Okay, so you've fixed the ATM accuracy. Great! But then you check your far out-of-the-money strikes, and you see 0.15% error at K=120. What's going on?

**Here's the issue:** Far-OTM options require capturing the behavior of the characteristic function way out in the tail—at high frequencies. When you truncate at u_max = 512, you're missing some of those tail contributions (a truncation effect; aliasing arises when the truncated tail wraps due to periodicity).

This is different from the aliasing problem we looked at earlier. The CF is small at u_max, but for deep OTM strikes, even those small contributions matter because the option value itself is tiny.

**The fix for this is actually the thing we rejected earlier:**

**Increase N from 2048 to 4096**

- u_max doubles (goes from 512 to 1024)
- You capture more of the characteristic function's tail
- Far-OTM error: 0.15% → 0.05% (3× improvement!)
- Cost: 3ms → 6.6ms per evaluation

**Is this worth it?** Depends on your use case. If you're calibrating to market prices (15-20 strikes, done once per market snapshot), an extra 3.6ms per calibration is nothing. Do it.

If you're running a Monte Carlo sim that needs to price options millions of times, that 2× slowdown might hurt. In that case...

**Alternative approach: Hybrid pricing**

Use FFT for ATM strikes (fast and accurate) and switch to the analytical Heston formula (Lewis integration or Heston's original formula) for far-OTM strikes where FFT struggles.

**Here's my production strategy:**
```python
if abs(log_moneyness) > 0.3:  # Far OTM/ITM
    price = heston_analytical(K, params)  # ~5ms but very accurate
else:
    price = carr_madan_fft(K, params)  # ~3ms from cached FFT
```

This gives you the best of both worlds: speed for most strikes, accuracy for the extreme ones.

---

### Production-Ready Code

```python
def carr_madan_with_error_budget(S0, K, r, tau, heston_params, 
                                   N=2048, du=0.25, alpha=1.5,
                                   target_error=1e-4,
                                   c_damp=2e-4, other_error=2e-5,
                                   on_adjust=None):
    """
    Carr-Madan FFT with automatic error budget management.
    
    If error exceeds target, adjusts α or N accordingly.
    """
    # Estimate damping bias (empirical): roughly linear in (α-1) near α≈1
    # Coefficient depends on parameters/maturity; use a conservative default
    # chosen to match the narrative error budget (α=1.5 → ~1e-4 damping error).
    # per-unit (α-1) error scale (tune per model/maturity)
    damp_error = (alpha - 1) * c_damp
    
    # Check if we're over budget
    total_error_est = damp_error + other_error  # Other errors combined
    
    if total_error_est > target_error:
        # Reduce alpha to meet target: (α_new - 1)*c_damp + other ≤ target
        other = other_error
        alpha_cap = 1.0 + max(0.0, (target_error - other) / c_damp)
        # Clamp to safe range: α must be > 1 for calls, but not too close to 1
        alpha_new = max(1.1, min(alpha_cap, alpha))
        if on_adjust is not None:
            try:
                on_adjust(alpha, alpha_new, total_error_est)
            except Exception:
                pass
        alpha = alpha_new
        # Recompute error estimate
        total_error_est = (alpha_new - 1) * c_damp + other
    
    # Standard Carr-Madan FFT implementation
    # (Extract characteristic function, compute FFT, apply damping, etc.)
    from scipy.fft import fft
    
    # Construct frequency grid
    du_grid = np.arange(N) * du
    dk = 2 * np.pi / (N * du)
    k_grid = -N * dk / 2 + np.arange(N) * dk
    
    # Compute damped integrand (schematic; include weights and phase term)
    # cf = heston_cf(du_grid - (alpha + 1)*1j, tau, heston_params)
    # denom = (alpha**2 + alpha - du_grid**2 + 1j*(2*alpha+1)*du_grid)
    # integrand = np.exp(-1j * du_grid * (k_grid[0])) * cf / denom
    # weights = simpson_or_trap_weights(N)  # e.g., Simpson weights
    # call_fft = (np.exp(-alpha * k_grid) / np.pi) * np.real(fft(integrand * weights) * du)
    # [Full implementation omitted for brevity]
    
    # Pricing core omitted in example to avoid misuse
    raise NotImplementedError("FFT pricing core omitted in example. Implement carr_madan_fft and remove this exception.")

# Example usage (template): uncomment after implementing pricing core
# prices, error = carr_madan_with_error_budget(
#     S0=100, K=np.linspace(80, 120, 15), r=0.05, tau=1.0,
#     heston_params={'v0': 0.04, 'kappa': 2, 'theta': 0.04, 'xi': 0.3, 'rho': -0.7},
#     target_error=1e-4
# )
# print(f"Pricing error: {error:.2e} (target: 1e-4)")
```

---

### Key Takeaways

**Error budgeting lessons**:
1. **Find the bottleneck** (profile before optimizing)
2. **Damping bias usually dominates** for Carr-Madan
3. **Increasing N helps resolution, not necessarily accuracy**

**For production**: Always validate FFT against closed-form on a few strikes. Bugs in characteristic functions are subtle!

---

<a id="exercise-32-17"></a>
## Solution 32.17: AAD Through Iterative Solvers

### The Setup: Differentiating Through CG Without Taping All 50 Iterations

Alright, let's talk about one of my favorite AAD tricks. This is the kind of thing that separates production-grade AAD from toy implementations.

**Here's your situation:** You're pricing complex derivatives using a PDE solver. Your code solves a linear system A(θ)V = b(θ), where θ are your model parameters (volatility, interest rate, etc.). The matrix A is huge—maybe 10,000 × 10,000—so you can't use a direct solver. Instead, you use **conjugate gradient**, which takes about 50 iterations to converge.

Now you need sensitivities: ∂V/∂θ for your Greeks.

**The naïve approach (what every junior tries first):**

"I'll just use automatic differentiation! Let the AAD library tape all 50 CG iterations, then run the backward pass."

**The problem:** This is a **memory nightmare**. Each CG iteration involves multiple matrix-vector products, updates to residuals, direction vectors, etc. If you tape all of this:
- Memory usage: ~50 iterations × 10,000-element vectors × 5-10 intermediate values ≈ gigabytes per pricing
- Backward pass: slow as molasses

For a single pricing, it's annoying. For calibration (thousands of pricings), it's unusable.

**The elegant solution:** Don't tape the iterations. Exploit the **converged state** using the implicit function theorem.

This is one of the coolest tricks in computational AAD, and I wish someone had explained it to me when I was starting out. Let me show you how it works.

---

### The Key Insight (Skip the Iterations!)

Here's the beautiful insight: **At convergence, the equation AV = b holds exactly.** 

Think about what this means. The solver went through 50 iterations of complicated updates, but at the end, you have a simple relationship: AV = b. We don't care *how* the solver got there—we only care about the final state.

**Let me show you the magic of implicit differentiation:**

Your system is:

$$
A(\theta) V(\theta) = b(\theta)
$$

Both sides depend on your parameters θ. Now differentiate both sides with respect to some parameter θⱼ (using the product rule on the left):

$$
\frac{\partial A}{\partial \theta_j} V + A \frac{\partial V}{\partial \theta_j} = \frac{\partial b}{\partial \theta_j}
$$

Rearrange to isolate the thing we want (∂V/∂θⱼ):

$$
A \frac{\partial V}{\partial \theta_j} = \frac{\partial b}{\partial \theta_j} - \frac{\partial A}{\partial \theta_j} V
$$

**Look at what you've got:** This is a linear system with the same matrix A! The right-hand side is known:
- ∂b/∂θⱼ: How the RHS depends on the parameter
- ∂A/∂θⱼ V: How the matrix depends on the parameter, multiplied by the solution

**This is huge!** You've converted the differentiation problem into another linear solve with the same matrix A.

**But wait—if you have p parameters, that's p linear solves.** That's better than taping 50 iterations, but still expensive. Can we do better?

Yes! And that's where the adjoint method comes in.

---

### The Adjoint Trick (All Parameters at Once)

Okay, here's where it gets really clever. Instead of doing p forward solves (one per parameter), we do **one adjoint solve** and get all parameters at once.

This is the power of reverse-mode automatic differentiation. Let me walk you through it.

**You want to compute:** ∂L/∂θⱼ for all j, where L is your loss function (pricing error, calibration objective, whatever).

**The chain rule says:**

$$
\frac{\partial L}{\partial \theta_j} = \frac{\partial L}{\partial V} \cdot \frac{\partial V}{\partial \theta_j} + \text{(direct dependence of L on θⱼ)}
$$

That first term is the killer—you need ∂V/∂θⱼ for all j.

**Here's the trick: Define an adjoint variable** λ that satisfies:

$$
\boxed{A^T \lambda = \bar{V}}
$$

where $\bar{V} = \partial L / \partial V$ is the gradient of your loss with respect to the option values.

**Why is this useful?** Because with λ, you can compute all parameter sensitivities using:

$$
\bar{\theta}_j = \frac{\partial L}{\partial \theta_j} = \frac{\partial L}{\partial \theta_j}\bigg|_{\text{explicit}} + \lambda^T \left( \frac{\partial b}{\partial \theta_j} - \frac{\partial A}{\partial \theta_j} V \right)
$$

**Let me break down what this means:**

1. Solve A^T λ = V̄ once (one linear solve)
2. For each parameter θⱼ:
   - Compute ∂A/∂θⱼ and ∂b/∂θⱼ (usually cheap—matrix assembly derivatives)
   - Do the inner product λ^T(∂b/∂θⱼ - ∂A/∂θⱼ V) (vector operations, very fast)

**The cost breakdown:**
- **Forward pass**: 1 solve (A V = b) to get the option prices
- **Backward pass**: 1 solve (A^T λ = V̄) to get the adjoint
- **Parameter sensitivities**: p cheap vector operations

**Total: 2 linear solves**, regardless of how many parameters you have!

Note: CG requires symmetric positive-definite (SPD) matrices; while many PDE discretizations yield SPD A, the adjoint system uses A^T. If A is not symmetric/SPD, use an appropriate solver (e.g., GMRES/MINRES with suitable preconditioning). For preconditioned adjoints, use the transpose (or Hermitian) of the forward preconditioner.

Compare this to naïve AAD:
- Tape 50 CG iterations × p parameters → memory disaster
- Backprop through 50 iterations → computational disaster

**This is the difference between theory and production.** The implicit function theorem turns an impossible problem into two linear solves.

---

### Handling Matrix Assembly Differentiation

Okay, so the adjoint method is beautiful in theory. But there's a practical challenge: **how do you actually compute ∂A/∂θⱼ?**

If your matrix assembly is complicated—maybe it involves finite element basis functions, adaptive grids, whatever—this can be tricky.

Let me show you two approaches I've used in production:

**Approach 1: Finite Differences** (quick & dirty)

Sometimes you just need to get something working. Here's the pragmatic approach:

```python
def compute_dA_dtheta(theta, j, rel_step=None):
    """Compute ∂A/∂θⱼ using finite differences (robust step sizing).
    Prefer complex-step if assembly supports complex arithmetic.
    """
    theta = np.array(theta, dtype=float)
    base = max(1.0, abs(theta[j]))
    # Default relative step ~ sqrt(machine epsilon)
    h = (rel_step if rel_step is not None else 1e-8) * base

    # Central difference
    theta_plus = theta.copy();  theta_plus[j] += h
    theta_minus = theta.copy(); theta_minus[j] -= h
    A_plus = assemble_matrix(theta_plus)
    A_minus = assemble_matrix(theta_minus)
    return (A_plus - A_minus) / (2 * h)

# If complex-step is available:
# def compute_dA_dtheta_cs(theta, j, h=1e-20):
#     theta = np.array(theta, dtype=complex)
#     theta[j] += 1j * h
#     A_cs = assemble_matrix(theta)
#     return np.imag(A_cs) / h
```

**Pros:**
- ✅ Easy to implement (15 lines of code)
- ✅ Works even if assembly is a black box
- ✅ Great for prototyping

**Cons:**
- ❌ Requires p matrix assemblies (one per parameter)
- ❌ Numerical error from finite differences
- ❌ Slower than analytical derivatives

**When I use this:** Early prototypes, legacy code where matrix assembly is opaque, or when I'm under time pressure.

**Approach 2: Analytical Derivatives** (production-grade)

If you have time to do it right, derive the matrix derivatives analytically. The key insight: your matrix A usually depends on parameters through simple coefficient functions.

Example: For a Black-Scholes PDE, the matrix depends on σ² (variance). So ∂A/∂σ has the same structure as A, just with different coefficients.

```python
def assemble_dA_dtheta(theta, j):
    """
    Compute ∂A/∂θⱼ analytically.
    
    Key insight: Don't differentiate the assembly code!
    Instead, differentiate the coefficient functions,
    then assemble using the existing assembly logic.
    """
    # Example: if θⱼ is volatility and A depends on σ²
    if param_name[j] == 'sigma':
        # ∂A/∂σ = (∂A/∂(σ²)) * 2σ
        sigma = theta[j]
        dcoeff_dsigma = 2 * sigma  # ∂(σ²)/∂σ = 2σ
        
        # Reuse assembly code with modified coefficient
        return assemble_stiffness(coefficient=dcoeff_dsigma)
    
    # Handle other parameters similarly...
```

**Pros:**
- ✅ Fast (one assembly per parameter)
- ✅ Exact (no finite difference error)
- ✅ Reuses existing assembly code

**Cons:**
- ❌ Requires understanding how A depends on θ
- ❌ More upfront work

**When I use this:** Production systems, performance-critical code, or when I need high accuracy.

**My recommendation:** Start with finite differences to get your adjoint system working. Once you've validated everything, replace the bottleneck derivatives with analytical ones. Don't prematurely optimize.

---

### Final Answer (Streamlined)

**(a) Adjoint equation**:

$$
\boxed{A^T \lambda = \bar{V},   \bar{\theta}_j = \frac{\partial \mathcal{L}}{\partial \theta_j} + \lambda^T \left( \frac{\partial b}{\partial \theta_j} - \frac{\partial A}{\partial \theta_j} V \right)}
$$

**(b) Strategy**:
- **Don't tape iterations!**
- Store only: final V, matrices A and b
- During backprop: solve A^T λ = V̄ (one additional solve)

**Number of solves**: **2** (1 forward + 1 adjoint), regardless of iteration count or parameter count!

**(c) Matrix assembly**:
- Use finite differences if assembly is black-box (p extra assemblies)
- Use analytical derivatives if feasible (reuse assembly logic)
- For production: Differentiate coefficient functions, not assembly code

---

### Key Takeaway

**Never tape iterative solvers.** The implicit function theorem lets you skip all iterations and just solve one adjoint system. This is how production calibration systems work.

---

<a id="exercise-32-18"></a>
## Solution 32.18: M-Matrix Theory and PSOR Convergence

### The Setup: Why Your PSOR Is Blowing Up

Okay, let me walk you through a debugging session. You're pricing American puts using a PDE solver with PSOR (Projected Successive Over-Relaxation) to handle the free boundary.

Everything looks great at first. Your solver converges in 30 iterations per timestep. You're feeling good about life.

Then around timestep 50, **convergence falls off a cliff**. Suddenly you need 200+ iterations. Sometimes it doesn't converge at all.

You check your code three times. No obvious bugs. What the hell is happening?

**Let me tell you what's wrong:** You've lost **diagonal dominance** at the boundaries.

I know that sounds abstract. Let me explain exactly what this means and how to fix it.

---

### The M-Matrix Guarantee

First, let me explain M-matrices. This is one of those things from numerical linear algebra that you need to understand if you're doing PDE pricing.

**An M-matrix has three properties:**

1. **Positive diagonal**: A_ii > 0 for all i
2. **Non-positive off-diagonals**: A_ij ≤ 0 for all i ≠ j  
3. **Non-negative inverse**: A⁻¹ ≥ 0 (all elements non-negative)

That third condition is hard to check directly. But there's a **practical sufficient test** that's much easier:

**Strict diagonal dominance:**

$$
|A_{ii}| \gt \sum_{j \ne i} |A_{ij}|   \text{for all } i
$$

In words: each diagonal element is strictly larger (in absolute value) than the sum of the absolute values of the off-diagonal elements in that row. (Weak dominance — `≥` — combined with irreducibility is also sufficient for SOR convergence; this is the *irreducibly diagonally dominant* case, which is what you usually get from PDE discretisations on connected grids.)

**Here's the theorem that matters for us:**

**If A is a nonsingular M-matrix and you use PSOR with ω ∈ (0, 2) under a consistent ordering, PSOR is guaranteed to converge.**

This is huge! It means convergence isn't some empirical thing—it's mathematically guaranteed.

**Why should you care?** Because when you discretize a PDE with Crank-Nicolson or implicit Euler with proper boundary conditions, you naturally get an M-matrix. The physics of diffusion equations creates this structure.

**So if your PSOR suddenly stops converging, you've violated the M-matrix property somehow.** 

The usual culprit? Your boundary conditions have destroyed diagonal dominance. Let me show you how this happens.

---

### The Diagnosis: Boundary Condition Bug

Let me show you the bug that causes this. I've seen this exact pattern in production code at three different banks.

**Your code probably has something like this at S_min:**

```python
# BAD: Linear extrapolation at lower boundary
V[0] = V[1] + (S[0] - S[1]) * (V[1] - V[2]) / (S[1] - S[2])
```

Looks harmless, right? You're just extrapolating the boundary value from the interior points. Very reasonable.

**But this is a convergence killer.** Let me explain why:

1. **PSOR updates the interior points** (V[1], V[2], ...) based on the current boundary value V[0]
2. **Then you recompute V[0]** using the boundary condition above, which depends on V[1] and V[2]
3. **Next iteration:** PSOR updates V[1] and V[2] based on the new V[0]
4. **Then you recompute V[0]** again based on the new V[1] and V[2]

**Do you see the problem?** You've created a **feedback loop**. The boundary and interior are chasing each other. V[0] pulls V[1] and V[2] in one direction, then V[1] and V[2] pull V[0] in a different direction, and round and round you go.

For American puts, this is especially bad when you're deep in-the-money (low S). The option value changes rapidly near the boundary, so small changes in V[1] and V[2] cause large changes in V[0], which causes large changes in V[1] and V[2]... the feedback amplifies.

**Mathematically, what's happened?** You've destroyed diagonal dominance. The boundary row is no longer dominated by its diagonal—it's coupled to the interior in a way that violates the M-matrix structure.

That's why convergence was fine initially (when the free boundary was far from S_min) but degraded later (when early exercise kicked in near S_min).

---

### The Fix: Dirichlet Boundary Conditions

The solution is simple: **stop coupling the boundary to the interior.** Use **Dirichlet boundary conditions** with exact values.

Think about what the option value should be at the boundaries:

**At S = 0 (lower boundary) for an American put:**

If the stock price is zero, you exercise immediately and receive K (immediate exercise), so:

$$
V(0, t) = K
$$

This is exact—there's no approximation here. When S=0, the put is worth the strike via immediate exercise.

**At S = S_max (upper boundary) for a put:**

Far out-of-the-money, the put is worthless:

$$
V(S_{\max}, t) = 0
$$

**Now here's how you implement this:**

```python
# GOOD: Dirichlet boundary conditions
# Lower boundary (decouple row and column, then set identity)
A[:, 0] = 0      # Zero out the entire column
A[0, :] = 0      # Zero out the entire row
A[0, 0] = 1      # Identity at boundary
b[0] = K         # Exact boundary value (immediate exercise)

# Upper boundary  
A[:, -1] = 0     # Zero out the entire column
A[-1, :] = 0     # Zero out the entire row
A[-1, -1] = 1    # Identity at boundary
b[-1] = 0        # Put is worthless at S_max
```

**What have you done?** You've completely **decoupled** the boundary from the interior. The boundary rows now just say V[0] = boundary_value. There's no dependence on V[1] or V[2]. The feedback loop is broken.

**Diagonal dominance?** Perfect! At the boundary rows, |A_ii| = 1 and all other elements are 0. You can't get more diagonally dominant than that.

**The result:** PSOR converges in 30 iterations again, just like before. Problem solved.

**The lesson here:** Boundary conditions aren't just about getting the right answer—they're about maintaining the mathematical structure that your solver needs. Never use Neumann or extrapolation BCs for American option PDEs. Always use Dirichlet with exact values.

---

### Adaptive ω Strategy

Okay, you've fixed your boundary conditions. But let me give you one more trick for production code: **adaptive ω**.

The over-relaxation parameter ω controls how aggressively PSOR accelerates convergence. The theoretical range is (0, 2), and people often just pick ω = 1.5 or 1.75 and call it a day.

But here's the thing: **the optimal ω changes** depending on where you are in the pricing. Near expiry, when the free boundary is moving quickly, a high ω can cause oscillations. Far from expiry, a high ω accelerates convergence beautifully.

**Here's the simple adaptive strategy matching the exercise spec** (start at 1.3, increase by 0.05 every 10 iterations if the residual reduction rate is < 0.8, cap at 1.8):

```python
omega = 1.3                # exercise spec: start conservative
omega_cap = 1.8            # exercise spec: cap
residuals = []             # track residual norms across iterations

for iteration in range(max_iterations):
    # ... do PSOR update with current omega ...
    current_residual_norm = compute_residual_norm(...)
    residuals.append(current_residual_norm)

    # Every 10 iterations, check the recent reduction rate. Note: after the
    # in-loop append above, residuals[-1] is iteration `iteration` and
    # residuals[-11] is iteration `iteration - 10`. We use `> 10` (skipping
    # the iter-10 check) so the first comparison spans iter 0 → iter 10;
    # `>= 10` would also be valid and just adds one earlier comparison.
    # The rate is ||r_now|| / ||r_10_ago||.
    if iteration % 10 == 0 and iteration > 10:
        recent_rate = residuals[-1] / residuals[-11]  # < 1 means we're improving

        if recent_rate < 0.8 and omega < omega_cap:
            # Residual is reducing fast enough — push ω higher to accelerate.
            omega = min(omega + 0.05, omega_cap)
            # optionally log: logger.debug(f"Speeding up: ω = {omega:.2f}")
```

**What's happening here?**

- `recent_rate = ||r_now|| / ||r_10_ago||`. A value of **< 1** means the residual is shrinking; the smaller the value, the faster we're converging. A value **near 1** means slow convergence (residual barely shrinking) — NOT oscillation per se.
- Per the spec, if reduction is fast enough (rate < 0.8), increment ω by 0.05 (up to the cap of 1.8). This monotonically biases ω upward when we have headroom.
- The cap at 1.8 keeps you safely below the theoretical SOR limit of 2.0.

**A more robust variant** (optional follow-up, useful for production code with weird free-boundary dynamics) **also backs ω off** when convergence is slow *and* detects actual oscillation (sign changes in `r_k − r_{k−1}`):

```python
# Optional: defensive variant that backs off on slow/oscillatory convergence.
# Use this when free-boundary dynamics or barrier discontinuities make ω
# tuning unstable; the spec-only variant above is safer to ship first.
if recent_rate < 0.8 and omega < omega_cap:
    omega = min(omega + 0.05, omega_cap)
elif recent_rate > 0.95:
    # Slow convergence — back off toward Gauss-Seidel.
    omega = max(omega - 0.05, 1.0)

# Genuine-oscillation detector: count sign flips in residual increments
# over the last 10 iterations. Many sign flips → real oscillation, not
# just slow progress; back off ω more aggressively.
recent_diffs = np.diff(residuals[-10:])
sign_flips = np.sum(np.diff(np.sign(recent_diffs)) != 0)
if sign_flips >= 4:
    omega = max(omega - 0.10, 1.0)
```

**When is this useful?**
- Near expiry, when the free boundary is sensitive
- When you have weird payoffs (barrier features, discontinuities)
- When you're not sure what ω to use

**My experience:** This usually adds 5-10 iterations compared to an optimal fixed ω, but it's much more robust. For production code where you're pricing thousands of options with different parameters, robustness beats speed.

---

### Key Takeaways

**✓ Dirichlet BCs**: Always use exact boundary values for American options
**✓ M-matrix check**: Verify diagonal dominance after discretization
**✗ Neumann BCs**: Avoid extrapolation (destroys diagonal structure)
**✗ Fixed ω**: Adaptive ω is more robust near free boundaries

**For production**: If PSOR suddenly needs >100 iterations, first check boundaries, then check diagonal dominance in interior.

---

<a id="exercise-32-19"></a>
## Solution 32.19: Cross-Section Calibration with Fourier Methods

### The Setup: Calibrating Heston to 20 Strikes

Okay, let's talk about model calibration. You've got market prices for 20 option strikes (maybe it's an SPX butterfly with strikes every USD 5 from USD 4800 to USD 5200). You need to calibrate your Heston model to match these prices.

**The question: Should you use FFT (Carr-Madan) or COS method for pricing?**

Your optimizer is going to run about 30 iterations, and at each iteration it'll evaluate the objective function 5-7 times (finite differences for the gradient, or line search steps). So you're looking at:

**Total pricings needed**: 30 iterations × 5 evaluations = 150 full calibrations

Each calibration prices all 20 strikes, so that's 3,000 individual option prices.

**Let's look at the timing:**

**FFT (Carr-Madan):**
- Prices all 20 strikes simultaneously in one FFT: ~3 ms
- Total time: 150 calibrations × 3 ms = 450 ms
- **Benefit: Perfect vectorization**—you get all strikes for "free"

**COS method:**
- Prices each strike individually: ~0.15 ms per strike
- Per calibration: 20 strikes × 0.15 ms = 3 ms (theoretical)
- In practice, depending on implementation: function-call overhead and per-strike
  basis evaluations make this similar to FFT in wall time

**Winner for calibration: FFT is typically comparable to or slightly faster than COS at typical Heston grid sizes, plus gives better strike coverage via one transform.** In practice both methods are within ~2× of each other for typical Heston calibration grids; the choice is driven more by code complexity and accuracy targets than by raw speed.

Note: COS can be vectorized efficiently by reusing basis expansions across strikes; practical performance depends on implementation details and batching.

The key insight: **FFT gives you an entire curve of strikes simultaneously.** For calibration, where you need many strikes, FFT has an edge. COS is great for single-strike problems (like pricing one exotic with custom payoff), but for full smile calibration, FFT's vectorization advantage pays off.

---

### Numerical Safeguards for Low ξ

Alright, now let me tell you about the calibration disasters I've seen. Your optimizer is happily searching parameter space, and suddenly it proposes ξ = 0.05 (vol-of-vol of 5%). You run the FFT pricer and get... **negative option prices**. Your calibration explodes.

What happened?

**Root cause:** The Heston characteristic function has a denominator that involves ξ. When ξ is very small, this denominator can get close to zero, causing numerical instability. Your FFT computes nonsense, and you get garbage prices.

**Here's how to defend against this:**

**Fix 1: Parameter Bounds (Prevention)**

The easiest fix: don't let the optimizer go there in the first place.

```python
bounds = {
    'v0': (0.001, 0.5),     # Initial variance
    'kappa': (0.1, 10),      # Mean reversion speed
    'theta': (0.001, 0.5),   # Long-run variance
    'xi': (0.10, 1.0),       # Vol-of-vol: don't go below 10%!
    'rho': (-0.99, -0.01)    # Correlation
}
```

I've seen people use ξ ∈ (0.01, 1.0), thinking "more flexibility is better." No! Very low ξ values are both numerically unstable and economically unrealistic. If ξ < 0.1, you might as well use Black-Scholes.

**Fix 2: Numerical Safeguards (Defense in Depth)**

Even with bounds, you might hit numerical issues. Add defensive checks in your characteristic function:

```python
def heston_characteristic_function(u, tau, params):
    """Stable Heston CF (Albrecher / "Little Trap" branch), avoids ad-hoc clipping.
    u can be complex; tau is time-to-maturity; params = dict(v0, kappa, theta, xi, rho).

    Returns phi(u; tau) = E[exp(i u X_tau)] for the log-spot process (drift
    factored out). Cross-check: see Heston 1993 eq.(17)–(18), Bakshi-Cao-Chen
    1997, or Albrecher et al. 2007 ("The Little Heston Trap") for the
    factor-of-2 in the log term and the (b−d)*tau drift term in C.
    """
    v0 = params['v0']; kappa = params['kappa']; theta = params['theta']
    xi = params['xi']; rho = params['rho']

    a = kappa * theta
    b = kappa - rho * xi * 1j * u
    d = np.sqrt(b*b + (xi*xi) * (u*u + 1j*u))
    # Albrecher "Little Trap" branch: g = (b-d)/(b+d) — stable at small u
    # (φ(0)=1 limit). The reciprocal form gp = (b+d)/(b-d) blows up at u=0
    # because b-d → 0; computing g directly avoids the singularity.
    g = (b - d) / (b + d)
    exp_dt = np.exp(-d * tau)
    one_minus_gexp = 1.0 - g * exp_dt
    one_minus_g = 1.0 - g

    # Log formulation for stability. Note the factor of 2 on the log term
    # and the (b-d)*tau drift — both are easy to drop by mistake.
    C = (a / (xi*xi)) * ((b - d)*tau - 2.0*np.log(one_minus_gexp) + 2.0*np.log(one_minus_g))
    D = ((b - d) / (xi*xi)) * ((1.0 - exp_dt) / one_minus_gexp)
    return np.exp(C + D * v0)
```

**Fix 3: Post-FFT Validation (Last Line of Defense)**

Even if your CF is fine, FFT can introduce small numerical errors. Validate the results:

```python
# No-arbitrage bounds for call options:
intrinsic = np.maximum(0, S0 - K * np.exp(-r * tau))

# Check FIRST (before clamping) so the assertion is meaningful.
# Absolute + relative tolerance to avoid false flags on tiny prices.
tol_abs, tol_rel = 1e-8, 1e-4
if np.any(C < intrinsic - (tol_abs + tol_rel * np.maximum(1.0, intrinsic))):
    raise ValueError("Arbitrage violation detected!")

# Then clamp to enforce bounds defensively.
C = np.maximum(C, intrinsic)  # Can't be below intrinsic value
C = np.minimum(C, S0)         # Can't be above stock price
```

**My philosophy:** Defense in depth. Prevent bad parameters with bounds, guard against numerical issues in the CF, and validate the final results. Calibration should never silently produce nonsense.

---

### Calibration Skeleton (Stub — Fill In Your Pricer)

The snippet below is a **skeleton**, not a drop-in production pricer:
`_stub_carr_madan_fft` returns NaN by design. Running this as-is will give
NaN RMSE and the optimizer will return immediately. Replace the stub with
your actual `carr_madan_fft` (using the corrected Heston CF above) before
using this for any real calibration.

```python
def _stub_validate_call_prices(C, K, S0, r, tau):
    import numpy as np
    intrinsic = np.maximum(0.0, S0 - K * np.exp(-r * tau))
    C = np.maximum(C, intrinsic)
    C = np.minimum(C, S0)
    return C

def _stub_carr_madan_fft(S0, K, r, tau, heston_params, N=2048):
    """Placeholder pricer: returns NaNs. Replace with real implementation."""
    import numpy as np
    K = np.asarray(K, dtype=float)
    return np.full_like(K, np.nan, dtype=float)

def calibrate_heston_fft(market_strikes, market_prices, S0, r, tau,
                         initial_guess={'v0': 0.04, 'kappa': 2, 'theta': 0.04, 
                                        'xi': 0.3, 'rho': -0.7}):
    """
    Calibrate Heston using FFT pricer with safeguards.
    """
    from scipy.optimize import minimize
    
    def objective(params):
        # Unpack params. (Bounds below are enforced by L-BFGS-B; the explicit
        # xi-bounds check often shown here is a redundant defense and is
        # omitted — the optimizer never proposes infeasible points under
        # `bounds=`. Keep a defensive check only if you call this function
        # from an unbounded context.)
        v0, kappa, theta, xi, rho = params

        # Package parameters for FFT pricer
        heston_params = {'v0': v0, 'kappa': kappa, 'theta': theta, 'xi': xi, 'rho': rho}
        
        # Price via FFT
        model_prices = _stub_carr_madan_fft(S0, market_strikes, r, tau, heston_params, N=4096)
        
        # Validate
        model_prices = _stub_validate_call_prices(model_prices, market_strikes, S0, r, tau)
        
        # RMSE
        return np.sqrt(np.mean((model_prices - market_prices)**2))
    
    # Optimize with bounds
    result = minimize(objective, x0=list(initial_guess.values()),
                      method='L-BFGS-B',
                      bounds=[(0.001, 0.5), (0.1, 10), (0.001, 0.5), 
                              (0.10, 1.0), (-0.99, -0.01)])
    
    return result
```

---

### Key Takeaways

**FFT wins for calibration** (many strikes, speed matters)
**Parameter bounds** prevent numerical disasters
**Always validate** post-FFT prices (catch bugs early)
**Far-OTM accuracy** requires adequate u_max (increase N if needed)

---

<a id="exercise-32-20"></a>
## Solution 32.20: Production System Integration and Diagnostics

### The Setup: Your 10K Option Batch Pricer Needs Monitoring

Alright, final topic. Let's talk about taking your pricer to production. You've built this beautiful American option pricer with PSOR and AAD Greeks. It works great on test cases. Now you need to price 10,000 options overnight for your risk report.

**Here's what I've learned the hard way:** You can't just throw 10K options at your pricer and hope for the best. You need **observability**—you need to know when things are going wrong before they blow up your risk report at 3 AM.

Let me give you the five metrics I monitor on every production pricing system:

**Metric 1: PSOR Iterations (Median and P95)**

Track how many iterations PSOR needs per timestep.

- **Target:** Median 20-50 iterations, P95 < 100
- **Alert:** Any single option needing > 200 iterations

**Why this matters:** If iterations suddenly spike, you've probably hit a convergence issue. Maybe boundary conditions are wrong, maybe the free boundary is behaving badly, maybe your ω is too aggressive. This is your early warning system.

**Metric 2: Complementarity Error (Maximum)**

For American options, you have a complementarity condition: at each point, either V = g (exercised) or the PDE holds. The error measures how well you satisfy both.

- **Target:** Max error < 10⁻⁶ across all options
- **Alert:** Any option with error > 10⁻⁴

**Why this matters:** This tells you about **solution quality**. Low complementarity error means your solution is accurate. High error means you stopped iterating too early or something is numerically wrong.

**Metric 3: Boundary Violations (Count)**

Count how many options have V < g (option value below intrinsic value) at any grid point.

- **Target:** 0 violations
- **Alert:** Any violation > 10⁻⁶ (10 basis points on a USD 100 stock)

**Why this matters:** This catches arbitrage violations. If V < g anywhere, your discretization or boundary conditions are broken.

**Metric 4: Runtime Percentiles (P50, P90, P99)**

Track how long each option takes to price.

- **Target:** P99 < 100 ms per option
- **Alert:** P99 > 150 ms

**Why this matters:** Outliers indicate convergence problems. If 99% of your options price in 50ms but 1% take 500ms, those 1% are PSOR struggling. Find them and understand why.

**Metric 5: AAD Greek Validation (Delta Error)**

Compare AAD deltas to finite-difference deltas on a random sample (say, 100 out of 10,000).

- **Target:** Median error < 1%, P95 < 5%
- **Alert:** > 10 options with error > 10%

**Why this matters:** AAD can silently produce wrong gradients if you hit discontinuities (like exercise boundaries). This catches those failures.

---

### Debugging Convergence Failure (15% Low-Strike Puts)

Okay, so your dashboard lights up. You've got 1,500 low-strike puts (15% of your 10K portfolio) that are taking 200+ iterations. Everything else is fine. What do you do?

**Step 1: Isolate the pattern**

Look at what the failing options have in common:
- All puts (not calls)
- All with strikes < USD 50 (low strikes)
- Short maturity (< 30 days)

**Step 2: Form a hypothesis**

Low-strike puts with short maturity are deeply in-the-money and close to early exercise. The free boundary is near the lower boundary S_min. I bet your boundary condition at S_min is causing trouble.

**Step 3: Check your boundary conditions**

You go look at the code:

```python
# At lower boundary
V[0] = V[1] + (S[0] - S[1]) * (V[1] - V[2]) / (S[1] - S[2])
```

**Bingo.** Linear extrapolation. This is coupling the boundary to the interior. (Same pattern we diagnosed in Solution 32.18 — see [The Diagnosis: Boundary Condition Bug](#exercise-32-18); the symptoms there were the same convergence cliff you're seeing now.)

**Step 4: Understand the failure mechanism**

Here's how it propagates:

1. **PSOR updates interior** points V[1], V[2], ... based on the current boundary value V[0]
2. **Then you recompute V[0]** using extrapolation from V[1] and V[2]
3. **Next iteration:** V[0] has changed, so PSOR updates V[1] and V[2] differently
4. **Then V[0] changes again** based on the new V[1] and V[2]
5. **Repeat:** Boundary and interior chase each other in a feedback loop

For deep ITM puts, this feedback amplifies because the option value gradient is steep near S=0.

**Step 5: Fix it**

Replace with Dirichlet boundary condition:

```python
# At lower boundary: exact value
A[0, :] = 0
A[0, 0] = 1
b[0] = K  # Immediate exercise value
```

**Step 6: Validate**

Rerun those 1,500 problematic options. Iterations drop from 200+ to 30-40. Problem solved.

**The lesson:** When you see convergence failures on a specific subset of your portfolio, look for what they have in common. The boundary or payoff conditions for that subset are probably special.

---

### AAD Struggles Near Early Exercise Boundary

Now here's another production issue I want to prepare you for. Your Greek validation metric shows 5 outliers (out of 10,000 options) where AAD delta has > 5% error compared to finite differences.

**Pattern recognition:**
- All near-ATM (S ≈ K)
- All short maturity (T < 30 days)
- All American options (not European)

**What's happening?**

Remember how PSOR works: at each grid point, you compute V = max(g, V_GS) where g is the payoff and V_GS is the Gauss-Seidel update. This projection creates a **kink**—the function V is not smooth at the early exercise boundary.

When AAD differentiates through this max() operation, it computes either the left derivative or the right derivative depending on which side it happens to be on. Near the exercise boundary, these can differ significantly.

**A concrete example:**

Say you're at a point right on the boundary where V = g = 10.00. You bump S by 0.01:
- If the new point is still on the boundary: ∂V/∂S follows the payoff gradient
- If the new point moves off the boundary: ∂V/∂S follows the PDE solution gradient
- These can differ by 10-20% in delta terms!

**AAD will give you one of these arbitrarily**, depending on numerical roundoff. That's why you see 5-10% errors.

**The workaround: Hybrid approach**

For options near the exercise boundary, fall back to finite differences:

```python
# Stubs for illustration; replace with your implementations
def price_american_put(S, K, T, params):
    raise NotImplementedError("price_american_put stub")

def aad_compute_delta(S, K, T, params):
    raise NotImplementedError("aad_compute_delta stub")
```

```python
def compute_greeks_robust(S, K, T, params):
    """
    Hybrid AAD + finite differences for robustness.
    
    Uses AAD for smooth regions (fast), finite differences
    for kinked regions (accurate).
    """
    # Compute option value
    V = price_american_put(S, K, T, params)
    
    # Check if we're near the exercise boundary
    payoff = max(K - S, 0)
    near_boundary = (abs(V - payoff) < 1e-4) and (T < 0.1)
    
    if near_boundary:
        # Use finite differences (accurate but slow)
        h = 0.01 * S
        V_plus = price_american_put(S + h, K, T, params)
        V_minus = price_american_put(S - h, K, T, params)
        delta = (V_plus - V_minus) / (2 * h)
        method_used = "FD"
    else:
        # Use AAD (fast)
        delta = aad_compute_delta(S, K, T, params)
        method_used = "AAD"
    
    return delta, method_used
```

**The cost:** Out of 10,000 options, maybe 5-10 are near the boundary. That's 10-20 extra pricings (for finite differences). Your total runtime goes from 8.5 seconds to 8.6 seconds. Totally acceptable.

**The benefit:** Your P95 delta error drops from 8% to 2%. Your Greeks are now trustworthy.

**The lesson:** AAD is not magic. When you have discontinuities (exercise boundaries, barrier hits, payoff kinks), you need to handle them carefully. Always validate your Greeks, and have a backup plan for problematic cases.

---

### Final Answer (Summary)

**(a) Diagnostic dashboard**: Track PSOR iterations, complementarity error, boundary violations, runtime, and AAD validation.

**(b) Convergence failure diagnosis**: Linear extrapolation BC → feedback loop → PSOR stalls. Fix: Dirichlet BC with exact payoff.

**(c) AAD struggles**: Kinks at exercise boundary → discontinuous derivatives. Fix: Hybrid AAD + FD for near-boundary options.

---

### Key Production Insights

**Observability is mandatory**: Without metrics, failures are silent until they're catastrophic.

**Boundary conditions**: More bugs come from BCs than from solvers. Keep them simple and exact.

**AAD limitations**: Discontinuities require manual handling. Always validate on a subsample.

---

## Closing Notes: What I Wish Someone Had Told Me

Alright, we've covered a lot of ground. Let me step back and give you some perspective on these solutions.

**These aren't textbook exercises.** Every single problem in this set—from EVT threshold selection to PSOR convergence to AAD through iterative solvers—comes from real production systems I've built or debugged. These are the problems that show up at 3 AM when your risk report is broken, or when a trader is yelling because their Greeks don't match the market.

The numerical methods we've covered—AAD, PSOR, FFT, EVT—are the **workhorses of modern quantitative finance**. Every major bank uses these techniques daily. Millions of dollars of capital allocation decisions depend on getting them right.

---

### If You're Just Starting Out (Junior Quants)

**Start simple.** Don't try to build the fanciest system on day one. Begin with:

1. **Thomas algorithm** for tridiagonal systems (it's fast and you'll use it everywhere)
2. **Forward-mode AAD** for a single parameter (understand the chain rule in code)
3. **Basic EVT** with a fixed threshold (worry about stability later)
4. **Explicit Euler** for PDEs (before you try Crank-Nicolson)

**Build intuition before sophistication.** I see too many junior quants trying to implement exotic checkpointing schemes before they understand why AAD works. Or using PSOR before they've debugged basic Gauss-Seidel. The fancy stuff only matters if you've mastered the basics.

**Validate everything.** Compare your Thomas solver to `np.linalg.solve`. Compare your AAD to finite differences. Compare your EVT to historical data. If you can't validate it, you don't understand it.

---

### If You're Experienced (Senior Quants)

You already know the theory. What matters now are the **subtle production details**:

- **EVT threshold selection**: It's not just about bias-variance trade-off. It's about explaining your choice to a risk committee who wants certainty you can't give them.

- **AAD checkpointing strategies**: The difference between a system that uses 10GB of RAM and one that uses 100MB is often just choosing where to checkpoint.

- **PSOR boundary conditions**: More production bugs come from boundaries than from any other source. Keep them simple, keep them exact.

- **FFT error budgets**: Knowing which error source dominates (hint: it's usually damping bias) is worth 10× more than knowing the perfect FFT size.

These subtle points—the ones you only learn from production experience—are what separate good systems from great ones. They're why calibration takes 500ms instead of 5 seconds. They're why your risk report is accurate to 1% instead of 10%.

---

### The Real Lesson: Robustness Over Perfection

Here's what nobody tells you in textbooks:

**Production quant finance is about robust systems, not just correct math.**

- A 1% accurate pricer that **never fails** is better than a 0.01% accurate pricer that crashes on 5% of your portfolio
- A Greek calculation that uses hybrid AAD+FD and is **always trustworthy** beats pure AAD that's fast but occasionally wrong
- An EVT model with **documented assumptions** beats a fancier model that nobody can explain

**Monitor everything.** In production, silent failures are worse than loud ones. That's why we spent time on diagnostics and dashboards. Know when things are going wrong before they blow up.

**Validate constantly.** AAD against finite differences. FFT against closed-form. EVT against historical percentiles. Your unit tests are not enough—validate on real data, real parameters, real edge cases.

**Never trust a solver you haven't debugged.** I don't care if it's in a textbook or a famous library. If you haven't personally seen it fail and understood why, you don't really know how it works.

---

### One More Thing

If you take away nothing else from these solutions, remember this:

**The best quants are the ones whose systems actually work.**

Not the ones with the most elegant math. Not the ones who've read the most papers. The ones who build systems that price 10,000 options overnight, that converge reliably, that produce Greeks traders trust, that scale to new products without breaking.

That's what these solutions are really about. Building things that work.

---

**Document Complete**: Solutions 32.15-32.20  
**Coverage**: EVT threshold selection, FFT error budgeting, AAD through iterative solvers, PSOR convergence, production calibration, system diagnostics  
**Total Length**: ~1,200 lines of detailed mentorship  
**Style**: Senior quant teaching junior quant, with production war stories

Now go build something that actually works. And when it breaks at 3 AM (it will), remember these lessons.

Good luck! 🚀
