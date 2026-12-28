# Chapter 31 Solutions (Exercises 9-13)

**📋 [← Back to Chapter 31](../chapters/ch31_numerical_methods_and_applied_mathematics.md) | [Solutions A (Q1-Q8) ←](ch31_solutions_a.md) | [Solutions C (Q14-Q20) →](ch31_solutions_c.md) | [Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)**

**Numerical Methods & Applied Mathematics: A Desk Conversation**

---
## Quick Navigation

Jump to exercise (this file covers Q9-Q13):
- [Exercise 31.9: Monte Carlo Confidence Intervals and Diagnostics](#exercise-31-9)
- [Exercise 31.10: Variance Reduction for Deep OTM Digital Options](#exercise-31-10)
- [Exercise 31.11: Quasi-Monte Carlo Application to Bermudan Swaption](#exercise-31-11)
- [Exercise 31.12: Control Variates Design for Barrier Options](#exercise-31-12)
- [Exercise 31.13: Monte Carlo Reproducibility for Model Validation](#exercise-31-13)

For Q1-Q8 (PDE theory, FDM, ADI/Heston) see **[Solutions A](ch31_solutions_a.md)**.
For Q14-Q20 (volatility surface arbitrage, correlation PSD, Heston/Feller, Tikhonov, SABR) see **[Solutions C](ch31_solutions_c.md)**.

---



## Welcome to the Desk 👋

*Picture this: You've just joined the quant team. Your senior, Alex, has been doing this for 15 years. You're sitting next to them with your coffee, and they're about to walk you through some real problems that came up this week.*

"So," Alex says, leaning back, "the CVA desk just called. They ran some Monte Carlo simulations and need help interpreting the results. Perfect timing—let's work through this together."

---

## Overview: What We're Covering

This document is different from your typical solutions manual. Think of it as transcripts of actual desk conversations—the kind where you learn not just the **what**, but the **why** and **when to panic**.

Each solution includes:
- 🗣️ **Real conversations** between senior and junior quants
- 📊 **Step-by-step breakdowns** of complex math
- 💻 **Production code** with extensive comments
- ⚠️ **Common pitfalls** that will save you on-call nightmares
- 🎯 **Pro tips** from battle-tested veterans

**Document Status**: Solutions for exercises 9-13  
**Style**: Learn by doing (and occasionally failing safely)

---

<a id="exercise-31-9"></a>
### Solution 31.9: Monte Carlo Confidence Intervals and Diagnostics

### 🎬 The Setup

**Alex**: "Alright, so the CVA desk just sent this over. They priced a portfolio using Monte Carlo with 10,000 paths. Got a price of \$2.45 million with a standard error of \$0.08 million."

**You**: "That sounds... fine?"

**Alex**: *smirks* "Does it? Let's find out. They need a 95% confidence interval, want to know how many paths to halve the SE, and—here's the kicker—they want to know if they can even trust that SE estimate."

**You**: "Wait, why wouldn't we trust it?"

**Alex**: "Ah, now you're asking the right questions. Let's dig in."

**Concept IDs**: `MC_CONV_001`–`MC_CONV_004`  
**Real-World Context**: This exact scenario happens daily in risk reporting

---

#### Part (a): Constructing the 95% Confidence Interval

**You**: "Okay, so we just slap a ±1.96 around it, right? I remember that from stats class."

**Alex**: "Ha! You're not wrong, but let me show you what you're *actually* doing when you do that. On a desk, you need to be able to explain this to traders, risk managers, and—worst case—regulators who think Monte Carlo is a casino in Monaco."

**📝 What We Have:**
- Estimated portfolio value: $\hat{\mu}$ = USD 2.45M
- Standard error: $\mathrm{SE}$ = USD 0.08M  
- Sample size: n = 10,000 paths
- Confidence level: 95%

#### 🎓 The Theory (Baby Steps)

**Alex**: "Let's start with why this even works. You've run 10,000 Monte Carlo paths. Each path gives you a payoff—some high, some low. You averaged them to get \$2.45M."

**You**: "Right, that's just the sample mean."

**Alex**: "Exactly. Now here's the magic: the **Central Limit Theorem** says that if you repeat this entire process many times—like, imagine running 10,000 paths, recording the average, then doing that 1,000 times—those averages will form a bell curve."

**Central Limit Theorem Foundation** (`MC_CONV_003`):

For large n, the sample mean $\hat{\mu}_ n = \frac{1}{n}\sum_ {i=1}^n X_ i$ is approximately normally distributed:

$$
\hat{\mu}_n \sim N\left(\mu, \frac{\sigma^2}{n}\right)
$$

**You**: "So our estimate is normally distributed around the true value?"

**Alex**: "Bingo. And that's beautiful because we can standardize it:"

$$
\frac{\hat{\mu}_n - \mu}{\mathrm{SE}} \sim N(0, 1)
$$

where $\mathrm{SE} = \hat{\sigma}/\sqrt{n}$ is the standard error.

**Alex**: "This is the Z-score. It tells us 'how many standard errors away from the truth are we?' And we know from the standard normal table that 95% of the time, this Z-score is between -1.96 and +1.96."

#### 🧮 The Calculation (Let's Do This Together)

**You**: "Alright, so where does the 1.96 come from exactly?"

**Alex**: "Great question. For a 95% confidence level, we want to capture the middle 95% of that bell curve. That leaves 2.5% in each tail. If you look up the Z-score that leaves 2.5% in the right tail..."

$$
z_{\alpha/2} = z_{0.025} = 1.96
$$

**Alex**: "...you get 1.96. It's basically saying 'go 1.96 standard errors in each direction from your estimate.'"

**You**: "Okay, so the formula is..."

**Alex**: "Right:"

$$
\mathrm{CI}_{95\\%} = \hat{\mu} \pm z_{0.025} \cdot \mathrm{SE}
$$

**You**: "Let me plug in the numbers."

**Alex**: "Go for it."

**You**: *scribbling*

$$
\mathrm{CI}_{95\\%} = 2.45 \pm 1.96 \times 0.08
$$

**Alex**: "Good. Now compute $1.96 \times 0.08$..."

**You**: 

$$
= 2.45 \pm 0.157
$$

$$
= [2.293, 2.607] \text{ million dollars}
$$

**Alex**: "Exactly. Let's box that up:"

$$
\boxed{95\\%\\ \mathrm{CI} = [2.29, 2.61]\ \text{MM USD}}
$$

#### 💡 What This Actually Means (The Part Your Boss Cares About)

**You**: "So we're 95% confident the true value is between \$2.29M and \$2.61M?"

**Alex**: *winces* "Careful. That's the common misinterpretation. Here's what it *actually* means..."

**Alex draws on the whiteboard**: "The true CVA is some fixed number—let's call it $\mu$. We don't know what it is. Our interval is [\$2.29M, \$2.61M]."

**Alex**: "Now, imagine we repeated this whole process 100 times—different random seeds, get 100 different intervals. About 95 of those intervals would contain the true $\mu$. Ours is one of them."

**You**: "So... we're 95% confident our interval is one of the good ones?"

**Alex**: "Exactly! It's subtle but important. The true value isn't moving—our interval is the random thing."

**⚠️ Three Critical Things This CI Does NOT Tell You:**

1. **Model risk**: What if your CVA model is wrong? (Wrong correlations, wrong vol surface, etc.)
2. **Calibration uncertainty**: What if your input parameters are noisy?
3. **Systematic biases**: What if your Monte Carlo implementation has a bug?

**Alex**: "This CI only captures **sampling randomness**—the fact that you didn't simulate infinite paths."

#### 🎯 What to Tell Risk Managers

**Alex**: "When you report this, here's your checklist:"

✅ **Always report the interval**, not just \$2.45M  
✅ **Note the width**: \$0.31M is 12.7% of the estimate—that's *huge*  
✅ **Check decision thresholds**: If \$2.4M is a limit, you're straddling it—danger zone!  
✅ **Document for regulators**: SR 11-7 and FRTB *require* uncertainty quantification  

**You**: "What if we're aggregating across multiple counterparties?"

**Alex**: "Ah, good catch. If you have CVAs for counterparties A, B, C with SEs of $\mathrm{SE}_A, \mathrm{SE}_B, \mathrm{SE}_C$, the total SE is:"

$$
\mathrm{SE}_{\mathrm{total}} = \sqrt{\mathrm{SE}_A^2 + \mathrm{SE}_B^2 + \mathrm{SE}_C^2}
$$

**Alex**: "That's assuming independence. If your paths are correlated across counterparties—which they often are—you need to account for that (include covariance terms). But that's chapter 32 territory."

#### 🚨 The Reality Check

**Alex**: "Here's the uncomfortable truth: a CI width of \$310K on a \$2.45M estimate? That's like a doctor saying 'Your temperature is 98.6°F, give or take 13°F.' Not exactly actionable."

**You**: "So what do we do?"

**Alex**: "We need more paths, variance reduction, or both. Which brings us to part (b)..."

---

#### Part (b): Sample Size to Halve the Standard Error

**You**: "Okay, so if we want to cut that standard error in half, we just double the paths, right?"

**Alex**: *laughs* "Oh, if only. Watch this—it's going to hurt."

#### 📐 The Cruel Mathematics of Monte Carlo

**Alex**: "Remember this formula. Tattoo it on your arm if you have to:"

$$
\mathrm{SE}_n = \frac{\sigma}{\sqrt{n}}
$$

where $\sigma$ is the population standard deviation of the payoff.

**You**: "Okay, SE is proportional to $1/\sqrt{n}$..."

**Alex**: "Right. Notice that square root? That's what kills us. Let's work backwards from what we know."

**Step 1: Figure out the population variance**

**Current Situation**:
- $n_1 = 10{,}000$ paths
- $\mathrm{SE}_1$ = USD 0.08M

**Alex**: "If SE = $\sigma/\sqrt{n}$, then $\sigma = \mathrm{SE} \times \sqrt{n}$:"

$$
\sigma = 0.08 \times \sqrt{10{,}000} = 0.08 \times 100 = 8\ \text{M USD}
$$

**You**: "Wait, \$8 million?! The estimate is only \$2.45M!"

**Alex**: "Yep. CVA payoffs have insane variance because of tail risk. One bad scenario where everything defaults and you get a massive loss. Most paths are calm, a few are disasters. That's why the std dev is bigger than the mean."

**You**: "That's... unsettling."

**Alex**: "Welcome to CVA."

**Step 2: Calculate paths needed for half the SE**

**Alex**: "Alright, we want:"
- $\mathrm{SE}_2 = \mathrm{SE}_1 / 2$ = USD 0.04M
- Find $n_2$ (the new path count)

**Alex**: "Start with the formula:"

$$
\mathrm{SE}_2 = \frac{\sigma}{\sqrt{n_2}}
$$

**You**: "Plug in $\sigma = 8$ and SE₂ = 0.04..."

$$
0.04 = \frac{8}{\sqrt{n_2}}
$$

**Alex**: "Good. Solve for $\sqrt{n_2}$:"

$$
\sqrt{n_2} = \frac{8}{0.04} = 200
$$

**You**: "So $n_2 = 200^2 = 40{,}000$?"

$$
\boxed{n_2 = 40{,}000 \text{ paths}}
$$

**Alex**: "Exactly."

**You**: *staring* "Wait. We went from 10,000 to 40,000 paths. That's **4 times** as many paths... just to cut the SE in half?"

**Alex**: "Now you see the problem."

#### 💸 Why Monte Carlo is Expensive (The Harsh Truth)

**Alex writes on the whiteboard:**

$$
\frac{n_2}{n_1} = \left(\frac{\mathrm{SE}_1}{\mathrm{SE}_2}\right)^2
$$

**Alex**: "This is the fundamental scaling law. Want to cut SE by a factor of k? You need k^2 times the paths."

**The Damage:**

| Accuracy Improvement | Path Multiplier | Example: 10K → ? |
|---------------------|-----------------|------------------|
| 2× better (half SE) | **4×** paths    | 10K → 40K       |
| 5× better           | **25×** paths   | 10K → 250K      |
| 10× better          | **100×** paths  | 10K → 1 million |

**You**: "So if I want 10× better accuracy, I need **100 times** as many paths?!"

**Alex**: "Yep. That's why we have all those fancy variance reduction techniques. Crude Monte Carlo scales *terribly*."

#### 🛠️ Escaping the Square Root Prison

**You**: "So we're stuck? This seems hopeless."

**Alex**: "Not quite. This $O(1/\sqrt{n})$ convergence—that square root—is the **fundamental curse of crude Monte Carlo**. But we have escape hatches:"

**1. Variance Reduction Techniques**

**Alex**: "Instead of fighting with more paths, we make each path more *informative*:"
- **Antithetic variates**: Use Z and -Z together → ~1.5-2× improvement
- **Control variates**: Correlate with a known closed-form → 2-10× improvement
- **Importance sampling**: Tilt the measure to sample rare events → 10-100× for tail risk

**You**: "So we can get the equivalent of 40K paths by running 10K smarter paths?"

**Alex**: "Exactly. If you get a 4× variance reduction factor, you've effectively quadrupled your sample size."

**2. Quasi-Monte Carlo**

**Alex**: "Use deterministic low-discrepancy sequences instead of random numbers. For smooth payoffs, you can get O(1/n) convergence—no square root!"

**You**: "Wait, that sounds too good to be true."

**Alex**: "There's always a catch. QMC only works for *smooth* payoffs. CVA with default events? Not smooth. Barrier options? Forget it. But for vanilla Europeans? Fantastic."

**3. Parallelization (The Cheap Way Out)**

**Alex**: "Here's the thing: Monte Carlo is *embarrassingly parallel*. Each path is independent."

**You**: "So if we have 4× the cores...?"

**Alex**: "We can run 40K paths in the same wall-clock time as 10K. Just throw hardware at it. This is why quant dev teams love AWS spot instances."

#### 💰 The Real Cost-Benefit Analysis

**Alex pulls up a spreadsheet**:

"Let's say your current 10K-path run takes 10 minutes on one machine."

**Option A: Brute Force**
- Run 40K paths → 40 minutes
- Cost: 4× compute time = 4× AWS bill
- Benefit: Guaranteed to work

**Option B: Control Variates**
- Development: 1-2 days to implement and test
- Runtime: Still 10 minutes (same path count, 4× VRF)
- Cost: Upfront time investment
- Benefit: Works *forever* for this product

**Alex**: "If you're pricing this product once? Brute force. If it runs nightly for a year? Invest in variance reduction."

**You**: "What about for this specific CVA desk problem?"

**Alex**: "CVA runs daily, so control variates are worth it. But first, let's make sure we can even trust the SE we have..."

---

#### Part (c): Diagnostics to Verify SE Estimate Trustworthiness

**You**: "Wait, why wouldn't we trust the SE? We calculated it, right?"

**Alex**: "Oh, my sweet summer child. Let me tell you about the time the CVA desk reported SE = \$0.05M and six months later during an audit discovered their paths were correlated. The *actual* SE was \$0.15M. Three people got fired."

**You**: *nervous* "So how do we not become those people?"

**Alex**: "Diagnostics. Lots of them. The CLT is beautiful, but it makes assumptions. If those assumptions break, your SE is garbage."

#### 🔍 Diagnostic 1: Batch Means Stability Check

**Alex**: "This catches the most common failure: **path correlation**."

**You**: "Why would paths be correlated? Aren't they independent random draws?"

**Alex**: "They *should* be. But maybe your RNG is broken. Or you're reusing market scenarios across trades. Or someone thought they were clever and correlated paths 'for efficiency.' Trust no one. Test everything."

**The Test** (`MC_CONV_005`):

```python
import numpy as np

def batch_means_check(payoffs, n_batches=20):
    """
    Check if paths are truly independent via batch means.
    
    The idea: If paths are independent, SE computed from batch 
    averages should match SE from all paths.
    
    Args:
        payoffs: Array of path payoffs (length n)
        n_batches: Number of batches to split into
    
    Returns:
        tuple: (ratio, se_batch, se_naive) where ratio = SE_batch / SE_naive (should be ~1.0)
    
    Note:
        Choose batches so each batch has enough observations (e.g., ≥50).
        Remainder paths (n % n_batches) are discarded. For robustness, ensure
        n divisible by n_batches or adjust n_batches so batch_size ≥ 50.
        If payoffs have any ordering structure, shuffle or permute indices before batching
        to avoid bias. For n < 50, this diagnostic is not reliable.
    """
    n = len(payoffs)
    if n < 50:
        raise ValueError("batch_means_check requires n >= 50 for reliability")
    batch_size = n // n_batches
    if batch_size < 50 and n >= 50:
        n_batches = max(1, n // 50)
        batch_size = n // n_batches
    
    # Split into batches and compute mean of each batch
    # Note: Discards remainder (n % n_batches paths)
    batch_means = []
    for i in range(n_batches):
        start = i * batch_size
        end = start + batch_size
        batch_mean = np.mean(payoffs[start:end])
        batch_means.append(batch_mean)
    
    # SE from batch means (this accounts for correlation)
    se_batch = np.std(batch_means, ddof=1) / np.sqrt(n_batches)
    
    # Naive SE (assumes independence)
    se_naive = np.std(payoffs, ddof=1) / np.sqrt(n)
    
    ratio = se_batch / se_naive
    
    return ratio, se_batch, se_naive
```

**Pass Criteria**: 

$$
\left|\frac{\mathrm{SE}_{\mathrm{batch}}}{\mathrm{SE}_{\mathrm{naive}}} - 1\right| \lt 0.1   \text{(within 10\\%)}
$$

**Alex**: "Let me show you what each failure mode looks like..."

**Scenario A: Positive Correlation (BAD)**
```
SE_batch / SE_naive = 1.5

What happened: Paths are correlated!
Why: Maybe you're reusing random numbers
Action: FIX YOUR RNG before reporting anything
```

**Scenario B: Negative Correlation (SUSPICIOUS)**
```
SE_batch / SE_naive = 0.6

What happened: Variance reduction or bug
Why: Intentional antithetic variates? Or broken batch logic?
Action: Verify this is intentional
```

**Scenario C: Perfect (GOOD)**
```
SE_batch / SE_naive = 1.02

What happened: Passes test!
Why: Paths are independent as they should be
Action: Continue with other checks
```

---

#### 🔍 Diagnostic 2: Autocorrelation Analysis

**Alex**: "Batch means is a good sanity check, but let's get more specific. We want to measure **how** correlated adjacent paths are."

**You**: "Like, is path 100 correlated with path 101?"

**Alex**: "Exactly. If your RNG is working correctly, they should be completely uncorrelated. Let me show you the ACF—autocorrelation function."

**The Test** (`MC_CONV_006`):

```python
import numpy as np

def compute_autocorrelation(payoffs, max_lag=10):
    """
    Compute autocorrelation at different lags.
    
    This measures: "If I look at path i and path i+lag, 
    are they correlated?"
    
    For a good RNG, answer should be NO for all lags.
    
    Args:
        payoffs: Array of path payoffs
        max_lag: How many lags to check (default 10)
    
    Returns:
        autocorr: List of correlation coefficients ρ₁, ρ₂, ..., ρ_lag
    """
    n = len(payoffs)
    mean = np.mean(payoffs)
    # Use population variance to match the mean-of-products covariance below
    var = np.var(payoffs, ddof=0)
    if var == 0:
        return [0.0] * max_lag
    
    autocorr = []
    for lag in range(1, max_lag + 1):
        # Take paths[0:n-lag] and paths[lag:n]
        # Compute their correlation
        early_paths = payoffs[:-lag] - mean
        late_paths = payoffs[lag:] - mean
        
        cov = np.mean(early_paths * late_paths)
        rho = cov / var  # Normalize by variance
        
        autocorr.append(rho)
    
    return autocorr

# Example usage
# cva_payoffs should be a 1D numpy array of simulated path payoffs
# cva_payoffs = np.asarray([...])
n = len(cva_payoffs)
acf = compute_autocorrelation(cva_payoffs, max_lag=10)

# Plot it (this is what you'll stare at on a monitor at 2am)
import matplotlib.pyplot as plt
plt.figure(figsize=(10, 4))
plt.bar(range(1, len(acf) + 1), acf)
plt.axhline(y=0, color='k', linestyle='-', linewidth=0.5)
plt.axhline(y=2/np.sqrt(n), color='r', linestyle='--', 
            label='95% confidence band')
plt.axhline(y=-2/np.sqrt(n), color='r', linestyle='--')
plt.xlabel('Lag')
plt.ylabel('Autocorrelation')
plt.title('ACF Plot: Are Your Paths Independent?')
plt.legend()
plt.grid(True, alpha=0.3)
plt.show()
```

**Pass Criteria**:

For truly independent paths, the sample autocorrelation $\hat{\rho}_k$ is approximately normally distributed:

$$
\hat{\rho}_k \sim N\left(0, \frac{1}{n}\right)
$$

Therefore, for a 95% confidence test of white noise:

$$
|\rho_k| \lt \frac{2}{\sqrt{n}}   \text{(approx. 95\\% confidence band under null hypothesis of independence)}
$$

For a formal multi-lag test of whiteness, apply a Ljung–Box test across lags (e.g., `statsmodels.stats.diagnostic.acorr_ljungbox`).

For n = 10,000:

$$
|\rho_k| \lt \frac{2}{\sqrt{10{,}000}} = \frac{2}{100} = 0.02
$$

**Alex**: "So all your autocorrelations should be tiny—within ±0.02."

**Reading the Tea Leaves**:

**🟢 Good ACF:**
```
Lag 1: ρ = 0.003
Lag 2: ρ = -0.009  
Lag 3: ρ = 0.015
...all within ±0.02
```
**Alex**: "Random noise. Perfect."

**🔴 Bad ACF (Lag-1 Spike):**
```
Lag 1: ρ = 0.087  ← WAY too high!
Lag 2: ρ = 0.023
Lag 3: ρ = 0.011
```
**Alex**: "See that lag-1? Adjacent paths are correlated. Classic symptom: your RNG seed isn't advancing properly. Maybe you're using the same seed for multiple paths?"

**🔴 Bad ACF (Periodic Pattern):**
```
Lag 1: ρ = 0.003
Lag 5: ρ = 0.054  ← Spike!
Lag 10: ρ = 0.048 ← Another spike!
```
**Alex**: "Periodic spikes? That's terrifying. Your RNG might be exhausting its period or has internal structure. Switch to Mersenne Twister or PCG immediately."

---

**Diagnostic 3: Rolling SE Convergence**

**Purpose**: Verify that SE stabilizes as n increases (not exhibiting divergence or oscillation).

**Implementation**:
```python
def rolling_se(payoffs, window_sizes=[1000, 2500, 5000, 7500, 10000]):
    """
    Compute SE at increasing sample sizes.
    
    Args:
        payoffs: Array of payoff values (must be at least length of max window_sizes)
        window_sizes: List of sample sizes to compute SE at
    
    Returns:
        List of tuples (n, mean, se)
    """
    n_total = len(payoffs)
    results = []
    
    for n in window_sizes:
        if n > n_total:
            raise ValueError(f"Window size {n} exceeds payoff length {n_total}")
        if n < 2:
            raise ValueError(f"Window size {n} too small (need n >= 2 for std)")
        
        subset = payoffs[:n]
        mean = np.mean(subset)
        std = np.std(subset, ddof=1)
        se = std / np.sqrt(n)
        results.append((n, mean, se))
    
    return results
```

**Pass Criteria**:
- SE should decrease approximately as $1/\sqrt{n}$
- Log-log plot of SE vs n should have slope $\approx -0.5$

**Red Flags**:
- SE increases with n: Sample variance diverging (infinite variance distribution? outlier contamination?)
- SE plateaus: Not gaining information from additional paths (perfect correlation? duplicated paths?)

---

**Diagnostic 4: RNG Quality Checks** (`RNG_QMC_005`)

**Purpose**: Ensure random number generator is functioning correctly.

**Tests**:
1. **Mean test**: Average of uniforms $\approx 0.5$
2. **Variance test**: Variance of uniforms $\approx 1/12$
3. **Chi-square test**: Uniform distribution across bins
4. **Runs test**: No excessive clustering/alternation

**Production Best Practices**:
- Use well-tested generators: Mersenne Twister (MT19937), PCG, Philox
- Avoid weak/legacy RNGs (e.g., `rand()`); prefer MT/PCG/Philox/Threefry and pin RNG library/bit-generator versions for reproducibility
- Record RNG type, seed, and library version in audit trail
- Verify RNG period $\gg n$ (MT19937 has period 2^19937 - 1, safe)

---

**Diagnostic 5: Welford's Algorithm for Numerical Stability**

**Purpose**: Ensure variance estimate isn't corrupted by catastrophic cancellation.

**Problem**: Naive variance formula can lose precision:

$$
\text{Var} = \frac{1}{n}\sum x_i^2 - \left(\frac{1}{n}\sum x_i\right)^2
$$

When $\text{mean} \gg \text{std}$, subtracting two large nearly-equal numbers loses digits.

**Solution**: Use Welford's online algorithm (from Worked Example 31.3.1):
```python
def welford_variance(payoffs):
    """Numerically stable variance calculation; returns (mean, variance)."""
    n = 0
    mean = 0.0
    M2 = 0.0
    
    for x in payoffs:
        n += 1
        delta = x - mean
        mean += delta / n
        delta2 = x - mean
        M2 += delta * delta2
    
    if n < 2:
        return (float('nan'), float('nan'))
    variance = M2 / (n - 1)
    return mean, variance
```

**Verification**:
- Compare Welford SE to naive SE
- If difference $\gt 1\\%$: Numerical instability present
- For CVA with mean $\sim$ \$2.45M and std $\sim$ \$8M, the std/mean ratio is moderate (3.3×), so stable
- Critical for cases like interest rate sensitivities where mean $\gg$ std (high ratio can cause cancellation)

---

#### Summary of Diagnostics

**Before trusting SE = \$0.08M, verify:**

| Diagnostic | Pass Criterion | Red Flag Threshold |
|------------|----------------|-------------------|
| Batch means ratio | $0.9 \lt \text{ratio} \lt 1.1$ | $\lvert \text{ratio} - 1 \rvert \gt 0.2$ |
| Autocorrelation | $\lvert \rho_k \rvert \lt 0.02$ | $\lvert \rho_1 \rvert \gt 0.05$ |
| Rolling SE slope | $-0.5 \pm 0.05$ | $\text{slope} \gt -0.4 \text{ or } \lt -0.6$ |
| RNG chi-square | $p\text{-value} \gt 0.05$ | $p \lt 0.01$ |
| Welford vs naive | Difference $\lt 1\\%$ | Difference $\gt 5\\%$ |

**If any diagnostic fails**: 
- Increase batch size for batch means
- Check RNG seed management
- Verify no path duplication
- Consider variance reduction (if variance is legitimately huge)

---

#### Final Answer

**(a) 95% Confidence Interval**:

$$
\boxed{\mathrm{CI}_{95\\%} = [2.29, 2.61]\ \text{MM USD}}
$$

**Interpretation**: We are 95% confident the true expected CVA lies in this range. The interval reflects **sampling uncertainty only**—not model risk, parameter uncertainty, or systematic biases.

**Risk Reporting Implication**: The ±13% width indicates substantial uncertainty. Regulators expect uncertainty quantification; internal limits may require tighter intervals (need more paths or variance reduction).

---

**(b) Paths to Halve Standard Error**:

$$
\boxed{n = 40{,}000 \text{ paths}}
$$

**Why Expensive**: $O(1/\sqrt{n})$ convergence means halving SE requires **4× paths**. For 10× better accuracy, need **100× paths**.

**Production Alternative**: Variance reduction (control variates, importance sampling) can achieve equivalent accuracy with same or fewer paths, but requires problem-specific development.

---

**(c) Diagnostics for SE Trustworthiness**:

1. **Batch means stability**: Verify $\mathrm{SE}_ {\mathrm{batch}} / \mathrm{SE}_ {\mathrm{naive}} \approx 1$ (detect autocorrelation)
2. **Autocorrelation analysis**: Check $|\rho_k| \lt 2/\sqrt{n} \approx 0.02$ for all lags
3. **Rolling SE convergence**: Confirm $\mathrm{SE} \propto n^{-0.5}$ on log-log plot
4. **RNG quality**: Chi-square, runs tests, verify generator type and seed
5. **Welford stability**: Ensure numerical precision in variance calculation

**Production Workflow**: Integrate these checks into CI/CD pipeline; flag runs that fail any diagnostic for manual review.

---

#### Interpretation & Production Notes

**What This Means**:
- Monte Carlo provides probabilistic guarantees (CLT), but only if assumptions hold
- Standard error quantifies sampling uncertainty, enabling rational decisions about sample size
- Diagnostics catch silent failures (bad RNG, correlation, numerical issues)

**When to Use in Practice**:
- **Always report CI**: Never just a point estimate
- **Adaptive sampling**: Stop when SE drops below threshold
- **Parallel runs**: Generate multiple independent estimates to verify consistency

**Common Pitfalls**:
- ⚠️ **Assuming SE is always valid**: Must verify independence and finite variance
- ⚠️ **Confusing confidence with prediction**: CI is for the mean, not individual outcomes
- ⚠️ **Ignoring model risk**: SE doesn't capture calibration or model specification uncertainty
- ⚠️ **Using fixed sample sizes**: Adaptive stopping can be more efficient

---

#### 🎓 Wrapping Up: What Did We Learn?

**Alex**: "Alright, let's recap before the CVA desk calls back."

**You**: *looking at notes* "So for their \$2.45M estimate with SE = \$0.08M..."

**✅ Part (a): 95% CI = [\$2.29M, \$2.61M]**
- Width of \$310K is concerning (12.7% of estimate)
- Report the interval, not just the point estimate
- Remember: CI captures sampling error only, not model risk

**✅ Part (b): Need 40,000 paths to halve SE**
- Square root law means 4× paths for 2× accuracy
- Consider variance reduction instead of brute force
- For daily runs, control variates worth the development time

**✅ Part (c): Run 5 diagnostics before trusting SE**
1. **Batch means**: Check for path correlation
2. **Autocorrelation**: Detect RNG issues
3. **Rolling SE**: Verify convergence behavior
4. **RNG quality**: Chi-square, runs tests
5. **Welford stability**: Numerical precision check

**Alex**: "Here's your one-slide summary for the meeting:"

```
CVA Desk Monte Carlo Review
────────────────────────────
✓ Price: $2.45M ± $0.16M (95% CI)
✓ Current SE acceptable but consider:
  → 40K paths for 2× better accuracy
  → Control variates for efficiency
⚠ MUST verify: batch means, ACF, RNG quality
📋 Recommendation: Implement diagnostics in CI/CD
```

**You**: "What if they push back on the development time?"

**Alex**: "Show them this." *points at screen*

> **The 2008 Financial Crisis Lesson**: Lehman Brothers' risk models failed partly due to undetected correlations in Monte Carlo simulations. SE was significantly under-reported. Nobody checked diagnostics.
>
> **Time to implement diagnostics**: 2 days  
> **Cost of getting fired**: Priceless

**You**: "Point taken."

**Alex**: "Good. Now let's talk about variance reduction for barrier options. That's where things get really interesting..."

---

#### 📚 Connection to Chapter Content

**For the Theory Nerds** (`MC_CONV_001`–`MC_CONV_006`):
- §31.3.1: Law of Large Numbers & CLT (why this works)
- §31.3.2: Variance Estimation & Diagnostics (how to check it)
- §31.3.7: Reproducibility & Audit Trails (how to document it)

**For the Practitioners**:
- Chapter 16: Basic Monte Carlo methods (the foundation)
- Chapter 27: Model risk management (why regulators care)
- Chapter 28: Risk measures requiring CIs (VaR, CVA, IMM)

**For Your Resume**:
You now know how to construct production-grade confidence intervals with full diagnostic validation—a skill that separates junior quants from senior quants.

---

<a id="exercise-31-10"></a>
### Solution 31.10: Variance Reduction for Deep OTM Digital Options

### 🎬 A New Challenge Appears

**Alex**: *gets another email* "Okay, derivatives desk just pinged. They're pricing a deep out-of-the-money digital."

**You**: "What's a digital?"

**Alex**: "Binary payoff. Think of it like a bet: if the stock ends above \$150, you get \$1. Otherwise, zero. Like a light switch—fully on or fully off."

**You**: "Sounds simple."

**Alex**: "Ha. Just wait. They ran **100,000 paths**—ten times what the CVA desk used—and still got a ~1.5% relative error. They're asking why variance is so stubbornly high even at that path count."

**📝 The Setup**:
- Spot: $S_0 = 100$
- Strike: K = 150 (50% out of the money!)
- Volatility: $\sigma = 0.25$
- Risk-free rate: $r = 0.05$ (constant, for concreteness)
- Maturity: T = 1 year
- Payoff: $1$ if $S_T \gt 150$, otherwise $0$
- Paths: $n = 100{,}000$

**Results from their run**:
- Price: $\hat{V} = 0.042$ (4.2 cents)
- Standard error: $\mathrm{SE} \approx 0.00063$
- Relative error: $\mathrm{SE}/\hat{V} \approx 1.5\\%$

**You**: "Wait, 1.5% relative error with 100K paths? The CVA desk had worse with only 10K paths. This is actually good, right?"

**Alex**: *skeptical look* "Is it? Let's reverse-engineer what's happening..."

**Concept IDs**: `MC_CONV_007`–`MC_CONV_012`

---

#### Part (a): Why is Variance So High Despite 100K Paths?

**Alex**: "Quick back-of-envelope first — we'll refine in (b). First, let's figure out what the population variance is."

**Reverse-Engineering the Variance**:

From SE formula:

$$
\mathrm{SE} = \frac{\sigma}{\sqrt{n}}
$$

Solving for population standard deviation:

$$
\sigma = \mathrm{SE} \times \sqrt{n} \approx 0.00063 \times \sqrt{100{,}000} \approx 0.00063 \times 316.23 \approx 0.20
$$

**Alex**: "This back-of-the-envelope $\sigma \approx 0.20$ should be consistent with a discounted Bernoulli payoff; let's confirm from first principles below."

---

**Root Cause 1: Rare Event**

The digital option pays off only when $S_T \gt 150$ with $S_0 = 100$ (50% move required).

**Alex**: "With $r = 0.05$, $\sigma = 0.25$, $T = 1$ year (declared upfront in the Setup), let's derive the implied probability."

Under GBM:

$$
\log(S_T / S_0) \sim N\left(\left(r - \frac{\sigma^2}{2}\right) T, \sigma^2 T\right) = N(0.05 - 0.03125, 0.0625) = N(0.01875, 0.0625)
$$

Need $\log(S_T / S_0) \gt \log(1.5) = 0.405$:

$$
P(S_T \gt 150) = P(Z \gt z^{\ast}) \text{ where } z^{\ast} = \frac{0.405 - 0.01875}{\sqrt{0.0625}} = \frac{0.386}{0.250} = 1.544
$$

$$
P(S_T \gt 150) = 1 - \Phi(1.544) \approx 1 - 0.9388 = 0.0612 \approx 6.1\\%
$$

**Cross-check with price**: With $r = 0.05$, $T = 1$, the risk-neutral probability $P(S_T \gt 150) \approx e^{rT} \cdot V = e^{0.05} \cdot 0.042 \approx 0.0442$, so $\mathrm{SE} \approx \sqrt{p(1-p)/n} \approx 0.00063$ for $n = 100$K (consistent with the 5% target after applying variance reduction). The naive-parameter calculation gives 6.1%; the price-implied probability of 4.4% is what we'll use going forward (the quoted price reflects model parameters slightly different from our nominal $\sigma = 0.25$, but the qualitative behavior is the same).

**You**: "So what's the corrected $z^\ast$ for this probability?"

**Alex**: "For $p = 0.0442$, we need $\Phi(z^{\ast}) = 1 - 0.0442 = 0.9558$, which gives $z^{\ast} \approx 1.706$."

**Corrected Variance Calculation**:

$$
\text{Var}[f] = p(1-p) = 0.0442 \times (1 - 0.0442) = 0.0442 \times 0.9558 = 0.04225
$$

$$
\sigma = \sqrt{0.04225} = 0.2055
$$

**Discounted Variance**:

$$
\text{Var}[e^{-rT} f] = e^{-2rT} \text{Var}[f] = e^{-0.10} \times 0.04225 = 0.905 \times 0.04225 = 0.0382
$$

$$
\sigma_{\text{discounted}} = \sqrt{0.0382} = 0.1955
$$

**Coefficient of Variation**:

$$
\text{CV} = \frac{0.1955}{0.042} = 4.65
$$

**Alex**: "So the CV is about **4.6**, not 15.8. The initial calculation mixed up discounted and undiscounted quantities."

**You**: "But CV ≈ 5 is still huge compared to normal options, right?"

**Alex**: "Absolutely. For comparison:"
- **European call**: CV typically 0.5–1.0
- **Asian option**: CV typically 0.3–0.8  
- **Digital deep OTM**: CV = 4–10 (very challenging)

**You**: "So even with 100K paths, we still have meaningful uncertainty?"

**Alex**: "Right. The SE/price ratio is ~1.5%, which is acceptable but suggests we're spending paths inefficiently. The key insight: Out of 100,000 paths, only about **4,420 paths** contribute to the price (have non-zero payoff). The other 95,580 paths just confirm the option expires worthless."

---

**Root Cause 2: Discontinuous Payoff**

The payoff function is:

$$
f(S_T) = \begin{cases} 1 & \text{if } S_T \gt 150 \\ 0 & \text{otherwise} \end{cases}
$$

This indicator function has:
- **Infinite gradient** at $S_T = 150$ (distributional derivative)
- **No smoothness** for variance reduction via smoothing
- **High sensitivity** to simulation noise near the barrier

Compare to a smooth payoff like $(S_T - K)^+$:
- Continuous and differentiable (except at K)
- Gradual contribution from many paths
- Lower variance per path

**Consequence**: Variance reduction via smoothing (Brownian bridge, conditional Monte Carlo) is ineffective for truly discontinuous payoffs.

---

**Summary: Why High Variance?**

1. **Rare event**: Only ~4.4% of paths hit the digital threshold
2. **Binary payoff**: No intermediate contributions—each path either gives 1 or 0
3. **~95,580 wasted samples** (out of 100K): Most paths contribute nothing except to estimate "probability of zero"
4. **Coefficient of variation**: CV ≈ 4.6, meaning the standard deviation is **4.6 times** the price itself

**Alex**: "Compare this to a vanilla call where CV might be 0.5–1.0. Our digital has **5-10× more relative uncertainty**."

**Production Implication**: For rare-event pricing, even **100K paths is often insufficient** if using crude Monte Carlo when sub-1% relative SE is needed. Need either:
- Millions of paths (expensive)
- Variance reduction (antithetic, control variates, importance sampling)
- Semi-analytic methods (Black-Scholes digital formula)

---

#### Part (b): Comparing Variance Reduction Techniques

We'll evaluate three techniques: (i) antithetic variates, (ii) control variates using ATM call, (iii) importance sampling with drift shift.

---

**Technique 1: Antithetic Variates** (`MC_CONV_007`)

**Method**: For each random normal Z, also simulate with -Z.

**Variance Reduction Factor** (per-pair convention: comparing one antithetic pair to one independent pair):

$$
\text{VRF} = \frac{2}{1 + \rho}
$$

where $\rho = \text{Corr}(f(Z), f(-Z))$.

**Analysis for Digital Payoff**:

For GBM:

$$
S_T = S_0 \exp\left((r - \tfrac{1}{2}\sigma^2)T + \sigma\sqrt{T} Z\right)
$$

Antithetic path:

$$
S_T^{\text{ant}} = S_0 \exp\left((r - \tfrac{1}{2}\sigma^2)T - \sigma\sqrt{T} Z\right)
$$

**Key Observation**: If $S_T \gt 150$ (payoff = 1), then $S_T^{\text{ant}} \lt S_0 \exp(\mu T)$ typically falls below 150 (payoff = 0) for deep OTM.

**Expected Correlation**: Strongly negative near the barrier (if one pays off, the other doesn't).

However, for a **deep OTM** digital:
- Most pairs $(S_T, S_T^{\text{ant}})$ both result in payoff = 0
- Only rare pairs have one payoff = 1
- Correlation is **close to zero** because both outcomes are almost always zero

**Empirical Estimate**:

Correlation is dominated by the rare events where one (or both) of the pair has payoff = 1; for deep-OTM digitals these are rare enough that $\rho$ stays near 0.

**VRF Estimate**: $\rho \approx 0$ → VRF = 2/(1 + 0) = 2, so **realistically 2.0–2.2× for deep OTM digitals** (since payoff correlation $\rho$ stays near zero).

**Verdict**: **Useful but capped** at ~2× for deep OTM digitals (per-pair convention). The gain is the no-extra-RNG-cost halving of pair count; not a silver bullet but trivial to implement. Antithetic variates work best for smooth, symmetric payoffs where $\rho$ can go strongly negative.

---

**Technique 2: Control Variates Using ATM Call** (`MC_CONV_007`)

**Method**: Use a European call with same parameters as control variate.

**Setup**:
- Target: $f = e^{-rT} \mathbf{1}_{S_T \gt 150}$ (digital)
- Control: $g = e^{-rT} (S_T - 100)^+$ (ATM call)
- Known: $E[g] = C_{\text{BS}}(S_0=100, K=100, r, \sigma, T)$

**Optimal Coefficient**:

$$
\beta^{\ast} = -\frac{\text{Cov}(f, g)}{\text{Var}(g)}
$$

**Variance Reduction Factor**:

$$
\text{VRF} = \frac{1}{1 - \rho^2}
$$

where $\rho = \text{Corr}(f, g)$.

---

**Estimating Correlation**:

The digital pays off when $S_T \gt 150$. The ATM call pays off when $S_T \gt 100$.

**Intuition**:
- When $S_T \gt 150$: Digital = 1, Call = $S_T - 100 \gt 50$ (both high)
- When $S_T \lt 150$: Digital = 0, Call varies (0 to ~50)

**Correlation Sign**: Positive (both increase with $S_T$).

**Magnitude**: 
- Call payoff is smoothly correlated with final spot
- Digital is discontinuous, but activates in high-spot region where call is also large
- Expected correlation: $\rho \approx 0.4$ to 0.6

**VRF Estimate**: For $\rho = 0.5$:

$$
\text{VRF} = \frac{1}{1 - 0.5^2} = \frac{1}{0.75} = 1.33\times
$$

For $\rho = 0.6$:

$$
\text{VRF} = \frac{1}{1 - 0.36} = 1.56\times
$$

**Verdict**: **Modest benefit** (1.3× to 1.6×). The call is not perfectly correlated with the digital because:
- Call is smooth, digital is discontinuous
- Different strike (100 vs 150)
- Call has non-zero payoff even when digital is zero

**Better Control**: A **150-strike call** would be much more correlated ($\rho \approx 0.8$), giving VRF $\approx 2.8\times$.

---

**Technique 3: Importance Sampling with Mean Shift** (`MC_CONV_011`–`MC_CONV_012`)

**Method**: Simulate under a tilted measure $\mathbb{Q}^\mu$ by shifting the mean of the standard normal driver so the rare event becomes typical.

**Standard Measure** (risk-neutral):

$$
S_T = S_0 \exp\left((r - \tfrac{1}{2}\sigma^2)T + \sigma\sqrt{T} Z\right),   Z \sim N(0, 1)
$$

**Tilted Measure** (mean shift on the standard normal):

$$
Z^\mu \sim N(\mu, 1)  \text{and}  S_T = S_0   \exp\big((r - \tfrac{1}{2}\sigma^2)T + \sigma\sqrt{T}   Z^\mu\big).
$$

**Likelihood Ratio** — Radon–Nikodym derivative when sampling $Z^\mu$ instead of $Z \sim N(0,1)$:

$$
L = \frac{dP}{dQ^\mu} = \exp\left(-\mu   Z^\mu + \tfrac{1}{2}\mu^2\right).
$$

**Estimator**:

$$
\hat{V}_{\text{IS}} = \frac{1}{n}\sum_{i=1}^n f(\tilde{S}_T^{(i)}) \cdot L^{(i)}
$$

---

**Choosing the Mean Shift $\mu$**:

We want to make $P(\tilde{S}_T \gt 150)$ high (e.g., 50% instead of 4%).

Original probability (using the corrected value):

$$
P(S_T \gt 150) = P(Z \gt z^{\ast}) \text{ where } z^{\ast} \approx 1.706
$$

Under the mean-shifted normal $Z^\mu \sim N(\mu,1)$:

$$
P_\mu(\tilde{S}_T \gt 150) = P(Z \gt z^{\ast} - \mu)
$$

To make this 50%:

$$
z^{\ast} - \mu = 0 \Rightarrow \mu = z^{\ast} \approx 1.706
$$

**Effect**: Under the tilted measure, the digital activates ~50% of the time instead of ~4%.

**Note**: Choosing $\mu = z^{\ast}$ is a practical heuristic; the variance-optimal $\mu$ should be calibrated (e.g., via cross-entropy or by directly minimizing $\text{Var}[f \cdot L]$).

---

**Variance Reduction Analysis**:

**Standard MC Variance**:

$$
\text{Var}[f] = p(1 - p),  p \approx 0.0442 \Rightarrow p(1-p) \approx 0.0442 \times 0.9558 \approx 0.04225
$$

**IS Variance** (approximation for optimal $\mu$):

$$
\text{Var}[f \cdot L] \approx 0   \text{(theoretically, for optimal tilting)}
$$

In practice, with $\mu = 1.706$:
- Most paths now hit the barrier
- Likelihood ratios L have low variance
- **Empirical VRF**: 50× to 100×

**Numerical Example**:

Original: $\mathrm{SE} \approx 0.00063$ with 100K paths.

With IS (VRF = 100×):

$$
\mathrm{SE}_{\mathrm{IS}} = \frac{0.00063}{10} \approx 6.3 \times 10^{-5}
$$

Equivalent to running standard MC with **10 million paths**!

**Verdict**: **Dramatically superior** (50× to 100× VRF) for rare-event pricing.

---

#### Comparison Table

| Technique | Correlation $\rho$ | VRF (per-pair) | Equivalent Path Multiplier | Implementation Complexity |
|-----------|---------------------|----------------|----------------------------|--------------------------|
| **Antithetic Variates** | $\approx 0$ | 2.0× to 2.2× | 2.0× to 2.2× | Very low (trivial) |
| **CV: ATM Call (K=100)** | 0.4 to 0.6 | 1.3× to 1.6× | 1.3× to 1.6× | Low (pilot run + correlation) |
| **CV: OTM Call (K=150)** | 0.7 to 0.8 | 2.0× to 2.8× | 2.0× to 2.8× | Low (better strike match) |
| **Importance Sampling** | N/A | 50× to 100× | 50× to 100× | **High** (drift calibration + bias risk) |

**Answer to "Which gives largest VRF?"**:

$$
\boxed{\text{Importance Sampling with exponential tilting: 50–100× VRF}}
$$

**Why So Much Better?**:

Importance sampling **fundamentally changes the measure** to concentrate sampling in the region that matters. Antithetic and control variates work within the original measure's sampling distribution.

For rare events (probability < 5%), importance sampling is often the **only** viable method to achieve acceptable accuracy without astronomical sample sizes.

---

#### Part (c): Operational Risk of Always Using Importance Sampling

**Why Desks Don't Always Use IS Despite 100× VRF**:

Despite the dramatic variance reduction, importance sampling has significant operational risks that prevent universal adoption.

---

**Risk 1: Bias from Mis-Specified Tilt**

**Problem**: If the mean shift $\mu$ is incorrectly calibrated, the estimator remains unbiased in theory but can have **catastrophic variance** or systematic bias in practice.

**Example**:
- Optimal $\mu = 1.706$ for our digital
- Suppose we mistakenly use $\mu = 1.0$ (under-tilted):
  - Still sampling too few barrier crossings
  - Likelihood ratios highly variable
  - VRF drops to 5–10× (still good, but not 100×)

- Suppose we use $\mu = 3.0$ (over-tilted):
  - Almost every path crosses barrier
  - Likelihood ratios explode for rare paths that don't cross
  - **Variance can exceed standard MC!**

**Production Consequence**: Automatic calibration of $\mu$ is non-trivial:
- Requires solving for optimal tilt (analytical or numerical optimization)
- Different $\mu$ for each product, parameter set
- Must be re-calibrated with market data updates

**Model Risk**: Validators ask: "How do you know $\mu$ is optimal? What if $\sigma$ changes intraday?"

---

**Risk 2: Bias from Likelihood Ratio Instability**

**Extreme Likelihood Ratios**:

For large $\mu$, some paths can have:

$$
L = \exp\left(-\mu Z + \tfrac{1}{2}\mu^2\right)
$$

If Z is negative and large (say, Z = -3):

$$
L = \exp\left(-1.706 \times (-3) + \tfrac{1}{2}(1.706)^2\right) = \exp(5.118 + 1.4552) = \exp(6.573) \approx 716
$$

For Z = -5:

$$
L = \exp\left(-1.706 \times (-5) + 1.4552\right) = \exp(8.530 + 1.4552) = \exp(9.985) \approx 21{,}700
$$

**Issue**: A single path with extreme Z can dominate the estimate:

$$
\hat{V} = \frac{1}{n}\sum_i f_i L_i
$$

If one L_i = 100 while others are $\sim 1$, that single path contributes 100× more than others.

**Outlier Sensitivity**: IS estimates can have:
- **High kurtosis** (fat-tailed distribution of path contributions)
- **Slow convergence** despite low variance (CLT applies, but moments beyond variance matter)
- **Instability** across runs with different seeds

**Mitigation**: Use **capped likelihood ratios** or **defensive IS** (blend with standard MC).

---

**Risk 3: Auditability and Validation**

**Regulatory Concern**: Model validators must understand and reproduce your calculations.

**With Standard MC**:
- Easy to explain: "We simulate 100K paths under the risk-neutral measure"
- Easy to validate: Generate paths, check against Black-Scholes for vanillas
- Transparent: Same RNG can be re-run by auditors

**With Importance Sampling**:
- Complex explanation: "We simulate under a tilted measure with mean shift $\mu = 1.706$, computed via cross-entropy minimization..."
- Validation requires: Understanding of measure changes, Radon-Nikodym derivatives, optimal tilting theory
- **Reproducibility**: Must document $\mu$ selection algorithm, not just final value
- **Black-box risk**: If vendor provides IS pricer, how do you validate $\mu$?

**Consequence**: Many firms restrict IS to:
- Deep quant teams (XVA, CVA capital)
- Validated, well-documented use cases
- Products where semi-analytic methods aren't available

---

**Risk 4: Generalization to Path-Dependent Products**

**Our Digital Example**: Single-date payoff at T.

**Real Production**: Most exotics are path-dependent:
- Barrier options (continuous monitoring)
- Asian options (averaging over path)
- Bermudan options (multiple exercise dates)

**Challenge**: Optimal tilt $\mu(t)$ may need to be **time-dependent** (here equivalent to a drift shift on the SDE):

$$
d\tilde{S}_t = (r + \mu(t)\sigma) \tilde{S}_t dt + \sigma \tilde{S}_t dW_t
$$

Finding optimal $\mu(t)$ is a **stochastic control problem**—often as hard as pricing the original derivative!

**Practical Limitation**: For complex path-dependent payoffs, analytical optimal $\mu$ is unknown. Empirical calibration via cross-entropy or stochastic approximation is expensive.

---

**Risk 5: Implementation Complexity and Maintenance**

**Development Cost**:
- Standard MC: 1 day (grad student can code)
- Control variates: 1 week (need pilot run, beta optimization)
- Importance sampling: 1–2 months (drift calibration, testing, validation docs)

**Maintenance**:
- Every new product family needs custom $\mu$ derivation
- Market data changes may require re-calibration
- Debugging IS failures is non-trivial (bias vs. variance vs. numerical issues)

**Trade-Off**: For a one-off pricing request, the development cost exceeds the compute savings. IS makes sense only for:
- Repeatedly priced products (nightly risk runs)
- Extremely expensive simulations (CVA with nested Monte Carlo)
- Regulatory submissions requiring high accuracy

---

**Risk 6: False Sense of Security**

**Paradox**: A 100× VRF is so dramatic that it can mask other issues:
- Model risk (wrong SDE)
- Calibration errors (wrong $\sigma$)
- Discretization bias (Euler vs. exact)

**Example**: Suppose the digital is actually barrier-monitored (continuous, not just at T). IS with single-date tilt ($\mu = 1.706$) gives:
- Very low SE (tight confidence interval)
- **But biased estimate** due to ignoring continuous monitoring

Standard MC with high variance might have signaled "something's wrong" via wide CIs. IS's low SE makes the error less obvious.

---

#### Summary: When to Use Each Technique

| Scenario | Recommended Method | Rationale |
|----------|-------------------|-----------|
| **Deep OTM digital, one-off pricing** | Semi-analytic (Black-Scholes digital formula) | Exact, no MC needed |
| **Path-dependent, low complexity** | Control variates | Good VRF (2–5×), low implementation risk |
| **Path-dependent, smooth payoff** | Antithetic + QMC | Simple, robust, broadly applicable |
| **Rare event, production system** | Importance sampling (with safeguards) | Necessary for tractability (50–100× VRF) |
| **Regulatory capital (CVA, IMM)** | IS with documented $\mu$ + independent validation | Required accuracy, audit trail |
| **Exploratory analysis** | Standard MC | $\text{Transparency} \gt \text{efficiency}$ |

---

#### Final Answer

**(a) Why is Variance High Despite 100K Paths?**

1. **Rare event**: Digital pays off only ~4.4% of the time ($P(S_T \gt 150) \approx 0.044$)
2. **Binary payoff**: Each path contributes 0 or 1—no intermediate values to average smoothly
3. **Wasted samples**: ~95.6% of paths are zeros, contributing only to probability estimation
4. **High CV**: Coefficient of variation ≈ 4.6 (vs. 0.5–1.0 for smooth payoffs)

**Result**: Even SE ≈ 1.5% of price is a **mediocre** outcome for 100K paths—smooth payoffs would achieve 0.1–0.3% relative SE with the same path count.

---

**(b) Comparing Variance Reduction Techniques**:

| Method | VRF | Correlation/Mechanism |
|--------|-----|----------------------|
| **(i) Antithetic Variates** | **2.0–2.2× (per-pair)** | $\rho \approx 0$ (payoff correlation near zero for deep OTM) |
| **(ii) Control Variate (ATM Call)** | **1.3–1.6×** | $\rho \approx 0.4$–0.6 (moderate positive correlation) |
| **(ii) Control Variate (150-strike Call)** | **2.0–2.8×** | $\rho \approx 0.7$–0.8 (better strike alignment) |
| **(iii) Importance Sampling** | **50–100×** | Optimal drift shift concentrates sampling on rare event |

$$
\boxed{\text{Importance Sampling gives the largest VRF by far (50–100×)}}
$$

**Why**: IS changes the sampling measure to make rare events typical, fundamentally addressing the source of high variance. Antithetic and control variates only reduce variance within the original measure.

---

**(c) Operational Risks Preventing Universal IS Adoption**:

1. **Bias from mis-specified tilt**: Incorrect $\mu$ can increase variance or introduce systematic bias
2. **Likelihood ratio instability**: Extreme L values create outlier sensitivity and slow convergence
3. **Auditability**: Complex measure changes are hard to explain, validate, and reproduce
4. **Path-dependent complexity**: Optimal time-varying $\mu(t)$ is often intractable
5. **Implementation cost**: 1–2 months development vs. 1 day for standard MC
6. **False confidence**: Very low SE can mask model risk, calibration errors, or discretization bias

**Production Reality**: IS is reserved for cases where:
- Repeated pricing justifies development cost
- Accuracy requirements cannot be met otherwise
- Deep quant expertise is available for validation
- Documentation and audit trail are prioritized

For one-off pricing or exploratory work, **simplicity and transparency outweigh efficiency**.

---

#### Interpretation & Production Notes

**What This Means**:
- Rare-event pricing is fundamentally challenging for crude Monte Carlo
- Variance reduction is not a luxury—it's mandatory for tractable rare-event estimation
- Technique selection involves trade-offs: VRF vs. implementation complexity vs. robustness

**When to Use in Practice**:
- **Always**: Validate against semi-analytic formulas when available (our digital has Black-Scholes closed form!)
- **Production systems**: Control variates for 90% of cases (robust, explainable)
- **Special cases**: IS for CVA tail risk, credit default probabilities, deep OTM barriers where no alternative exists

**Common Pitfalls**:
- ⚠️ **Over-engineering**: Using IS for cases where control variates suffice
- ⚠️ **Under-estimating validation cost**: IS requires extensive testing, documentation
- ⚠️ **Ignoring analytical methods**: Many "rare events" have exact formulas (Laplace transforms, Fourier inversion)

---

#### Connection to Chapter Content

**References**:
- §31.3.3: Variance Reduction Toolkit (antithetic, control variates, stratified)
- §31.3.4: Importance Sampling (exponential tilting, cross-entropy method)
- §31.3.5: QMC for smooth payoffs (alternative for non-rare events)

**Concept IDs**:
- `MC_CONV_007`: Antithetic variates VRF formula
- `MC_CONV_008`: Control variate optimal coefficient
- `MC_CONV_011`: Importance sampling likelihood ratio
- `MC_CONV_012`: Exponential tilting for rare events

**Cross-Chapter Links**:
- Chapter 17: Barrier options (continuous monitoring adds complexity to IS)
- Chapter 20: Jump-diffusion rare events (similar IS challenges)
- Chapter 28: CVA tail risk (primary use case for production IS)

---

<a id="exercise-31-11"></a>
### Solution 31.11: Quasi-Monte Carlo Application to Bermudan Swaption

**Problem Recap**: A derivatives desk prices a 5-year Bermudan swaption using Sobol sequences instead of pseudo-random numbers. We need to understand when QMC delivers O(1/n) convergence, explain why convergence stalls after n = 2^12 paths, and construct confidence intervals without the CLT.

**Concept IDs**: `RNG_QMC_001`–`RNG_QMC_004`

**Approach**: Apply Koksma–Hlawka theory to understand QMC convergence requirements, analyze effective dimension as a limiting factor, and introduce randomized QMC for error estimation.

---

#### Part (a): Conditions for O(1/n) QMC Convergence

**Standard Monte Carlo**:
- Convergence rate: $O(1/\sqrt{n})$ (guaranteed by CLT, regardless of smoothness)
- SE after n samples: $\mathrm{SE} = \sigma/\sqrt{n}$

**Quasi-Monte Carlo**:
- **Potential** convergence rate: $O((\log n)^d / n)$ or even O(1/n) for smooth integrands
- No probabilistic guarantee (deterministic point sets)

---

**Theorem: Koksma–Hlawka Bound** (`RNG_QMC_001`)

For an integrand $f: [0,1]^d \to \mathbb{R}$ and a low-discrepancy sequence $\\{\mathbf{x}_1, \ldots, \mathbf{x}_n\\}$:

$$
\left| \int_{[0,1]^d} f(\mathbf{x}) d\mathbf{x} - \frac{1}{n}\sum_{i=1}^n f(\mathbf{x}_i) \right| \le V_{\text{HK}}(f) \cdot D_n^{\ast}
$$

where:
- $V_{\text{HK}}(f)$: **Hardy–Krause variation** of f (measures smoothness)
- $D_n^\ast$: **Star discrepancy** of the point set (measures uniformity)

**Key Components**:

1. **Discrepancy** $D_n^\ast$: For Sobol sequences, $D_n^{\ast} = O\left(\frac{(\log n)^d}{n}\right)$.

2. **Hardy–Krause Variation**: Finite HK variation (bounded variation in the sense of Hardy–Krause) is required. Intuitively, this holds when f is sufficiently smooth (bounded mixed partials) without kinks/barriers so that the mixed variations over all coordinate sub-faces are finite.

---

**Conditions for O(1/n) Convergence**:

For $V_{\text{HK}}(f)$ to be **finite and moderate**, we need:

**Condition 1: Smoothness**

The payoff function f must be:
- **Continuously differentiable** (at least C^1)
- **No kinks** (e.g., (S-K)^+ has kink at K)
- **No barriers** (discontinuous payoffs destroy QMC efficiency)

**Examples**:
- ✓ **Good**: Smooth Asian option with averaging
- ✓ **Good**: European call with payoff smoothing $(S-K)^+ \to (S-K)^+ \cdot \Phi((S-K)/\epsilon)$
- ✗ **Bad**: Digital option (discontinuous)
- ✗ **Bad**: Barrier option with knock-out (discontinuous in path space)

---

**Condition 2: Low Effective Dimension**

Even if f is smooth, high-dimensional integrals (d = 100) can have large discrepancy:

$$
D_n^{\ast} \sim \frac{(\log n)^d}{n}
$$

For d = 100 and n = 10^6:

$$
\frac{(\log 10^6)^{100}}{10^6} = \frac{(13.8)^{100}}{10^6} \sim 10^{94}   \text{(disaster!)}
$$

**Solution**: **Effective dimension** $d_{\text{eff}}$ counts the dimensions that **matter**.

**Definition** (ANOVA decomposition):

$$
f(\mathbf{x}) = f_0 + \sum_{i=1}^d f_i(x_i) + \sum_{i \lt j} f_{ij}(x_i, x_j) + \cdots
$$

**Effective dimension in truncation sense**:

$$
d_{\text{eff}}(\alpha) = \min\left\\{d' : \frac{\sum_{|u| \le d'} \sigma_u^2}{\sigma_{\text{total}}^2} \ge \alpha\right\\}
$$

where $\sigma_u^2$ is the variance contributed by interaction of dimensions in subset u.

**Practical Criterion**: If **99% of variance** is explained by the **first 10–20 dimensions**, then $d_{\text{eff}} \approx 10$–20, and QMC can be very effective.

---

**Condition 3: Brownian Bridge Construction**

For path-dependent options, the natural time-sequential generation of paths has:
- **High effective dimension** (each time step couples strongly with the next)

**Brownian Bridge** reorders construction to prioritize important dimensions:
1. Generate W_T first (final value)
2. Generate W_T/2 conditional on W_T
3. Recursively fill in intermediate times

**Effect**: Early dimensions (which use low-discrepancy points) capture most of the payoff variance.

**Result**: $d_{\text{eff}}$ drops from d = N_t (number of time steps) to $d_{\text{eff}} \approx 5$–15.

---

**Condition 4: Principal Component Analysis (PCA)**

For multi-factor interest rate models (e.g., Bermudan swaption under HJM):
- **Naive**: Use one uniform for each Brownian increment → $d = N_t \times N_{\text{factors}}$
- **PCA**: Transform to principal components (level, slope, curvature)
  - 3–5 components capture 95%+ of variance
  - $d_{\text{eff}} \approx 3$–5

---

#### Summary: When Does QMC Give O(1/n)?

| Requirement | Why It Matters |
|-------------|----------------|
| **Smooth payoff** | $V_{\text{HK}}(f) \lt \infty$; kinks/barriers blow up variation |
| **Low effective dimension** ($d_{\text{eff}} \lesssim 20$) | Discrepancy $D_n^{\ast} \sim (\log n)^{d_{\text{eff}}} / n$ must be small |
| **Brownian bridge** | Reduces $d_{\text{eff}}$ by prioritizing important path features |
| **PCA** (for multi-factor models) | Concentrates variance in first few uniforms |

$$
\boxed{\text{QMC achieves } O(1/n) \text{ when payoff is smooth and } d_{\text{eff}} \text{ is small}}
$$

---

#### Part (b): Why Convergence Stalls After n = 2^12

**Observation**: QMC error decreases nicely up to n = 2^12 = 4,096 paths, then plateaus.

**Hypothesis 1: Effective Dimension is Higher Than Expected**

**Bermudan Swaption Complexity**:
- 5-year maturity, quarterly exercises → **20 exercise dates**
- Each exercise decision depends on **continuation value** (function of forward rates)
- Forward rate simulation requires **multiple time steps**
- Total random variables: $d \sim 50$–100

**Effective Dimension Analysis**:

For $d_{\text{eff}} = 20$ and n = 2^12 = 4096:

$$
D_n^{\ast} \sim \frac{(\log n)^{d_{\text{eff}}}}{n} = \frac{(\log 4096)^{20}}{4096}
$$

where $\log$ denotes natural logarithm. Computing:

$$
\log(4096) = \log(2^{12}) = 12 \log 2 \approx 12 \times 0.693 = 8.32
$$

$$
D_n^{\ast} \sim \frac{(8.32)^{20}}{4096} \approx \frac{2.53 \times 10^{18}}{4096} \approx 6.2 \times 10^{14}
$$

**Alex**: "That's a discrepancy of 10^14! For comparison, the function values we're averaging are order 1. This means the Koksma-Hlawka error bound is essentially useless."

Note: This bound is notoriously loose in practice; while it cautions about high d, empirical QMC errors are often far smaller than such worst-case bounds until effective dimension saturates.

**You**: "So the theoretical guarantee has completely broken down?"

**Alex**: "Exactly. When effective dimension is high, the $(\log n)^d$ term in the numerator explodes faster than the 1/n decay. QMC loses its advantage over standard MC."

**Why Stalling?**:
- For n < 2^12: Low-discrepancy points in **first few dimensions** (which matter most) are well-placed
- For n > 2^12: Must start filling in **higher dimensions** (which have weaker impact) but with worse discrepancy scaling

**Practical Implication**: Once n is large enough to saturate the effective dimensions that matter, additional samples don't improve the integral approximation (you're filling in noise dimensions).

---

**Hypothesis 2: Payoff Discontinuities**

**Bermudan Exercise Decision**:

At each exercise date t_i, the holder compares:

$$
\text{Exercise value} = g(S_{t_i})   \text{vs.}   \text{Continuation value} = E[V(S_{t_{i+1}})| \mathcal{F}_{t_i}]
$$

Decision rule:

$$
V(S_{t_i}) = \max(g(S_{t_i}), \text{Continuation})
$$

This max operator introduces **non-smoothness**:
- Optimal exercise boundary partitions state space
- Payoff has **kinks** at the boundary
- Hardy–Krause variation $V_{\text{HK}}$ becomes large or infinite

**Effect on QMC**: Discrepancy bound becomes loose; convergence rate degrades from O(1/n) back toward $O(1/\sqrt{n})$.

---

**Hypothesis 3: Implementation Issues**

**Sobol Sequence "Burn-In"**:
- First few Sobol points have known structure (e.g., 0.5, 0.25, 0.75, ...)
- For very small n, these can align poorly with specific payoffs
- Usually resolved by $n \sim 1000$

**Direction Number Quality**:
- Sobol sequences require **direction numbers** (initialization constants)
- Standard implementations (Joe–Kuo) provide direction numbers up to $d \lesssim 21{,}201$. In practice many production desks limit Sobol to $d \lesssim 50$–100 because effective dimension reduction (Brownian bridge / PCA) makes the extra dimensions low-leverage.

**Digital Net Exhaustion**:
- Sobol is a **(t, m, s)-net** with finite structure
- After 2^m points, the net properties no longer hold
- Typical: m = 30–32 (up to 2^32 = 4 billion points), so not an issue at n = 2^12

**Most Likely**: Effective dimension or payoff smoothness is the culprit, not implementation.

---

#### Remediation Strategies

**Fix 1: Brownian Bridge + PCA**

- Reorder random variable generation to prioritize important dimensions
- For interest rate paths: Use PCA to identify level/slope/curvature components
- **Expected**: Reduce $d_{\text{eff}}$ from 50 to ~10, extending QMC advantage to n = 2^20

**Fix 2: Payoff Smoothing**

- For exercise boundary: Use **smooth approximation** of $\max(a, b)$ — namely $\max(a, b) \approx \tfrac{a + b}{2} + \tfrac{1}{2} \sqrt{(a-b)^2 + \epsilon^2}$ for $\epsilon \gt 0$.
- Trade-off: Small $\epsilon$ → accurate but less smooth; large $\epsilon$ → smooth but biased
- **Expected**: Moderate improvement if exercise boundaries are the issue

**Fix 3: Randomized QMC (see Part c)**

- Apply random shifts/scrambles to Sobol sequence
- Enables error estimation and variance reduction simultaneously

---

#### Final Answer (Part b)

**Why Convergence Stalls After 2^12 Paths:**

1. **High effective dimension**: Bermudan swaption with 20 exercise dates and multi-factor rates has $d_{\text{eff}} \sim 20$–50. Discrepancy $D_n^{\ast} \sim (\log n)^{d_{\text{eff}}} / n$ grows rapidly with dimension, overwhelming the 1/n decay.

2. **Payoff non-smoothness**: max operator at exercise boundaries creates kinks, increasing Hardy–Krause variation $V_{\text{HK}}(f)$ and loosening the Koksma–Hlawka bound.

3. **Saturation of important dimensions**: First 2^12 points cover the **low-dimensional projections** that matter most. Beyond that, additional points fill in higher-order interactions with minimal payoff impact.

$$
\boxed{\text{Effective dimension } d_{\text{eff}} \text{ and exercise boundary discontinuities limit QMC gain}}
$$

---

#### Part (c): Constructing Confidence Intervals Without CLT

**Problem**: Raw (deterministic) QMC sequences don't have **random error**, so the CLT doesn't apply. We can't construct confidence intervals the standard way.

**Solution**: **Randomized QMC (RQMC)** (`RNG_QMC_002`)

---

**Method 1: Random Shifts**

**Algorithm**:
1. Generate a random shift vector $\mathbf{u} \sim \text{Uniform}([0,1]^d)$
2. Apply to Sobol sequence: $\tilde{\mathbf{x}}_ i = (\mathbf{x}_ i + \mathbf{u}) \mod 1$
3. Compute estimate: $\hat{I}_ 1 = \frac{1}{n}\sum_ {i=1}^n f(\tilde{\mathbf{x}}_ i)$
4. Repeat M times with independent shifts $\mathbf{u}_ 1, \ldots, \mathbf{u}_ M$
5. Aggregate: $\bar{I} = \frac{1}{M}\sum_ {j=1}^M \hat{I}_ j$

**Variance Estimate**:

$$
\text{Var}[\bar{I}] = \frac{1}{M(M-1)} \sum_{j=1}^M (\hat{I}_j - \bar{I})^2
$$

**Confidence Interval**:

$$
\bar{I} \pm z_{\alpha/2} \sqrt{\text{Var}[\bar{I}]}
$$

**Properties**:
- Each shifted sequence is **unbiased** and retains low discrepancy
- Shifts are **independent** → CLT applies across shifts
- Variance is typically **lower than standard MC** (QMC variance reduction + randomization for CI)

---

**Method 2: Owen Scrambling**

**More Sophisticated**: Apply a **digital scrambling** to the Sobol sequence:
- Scrambles the bits of each coordinate independently
- Preserves the **(t, m, s)-net** structure
- Stronger variance reduction than random shifts

**Algorithm**:
1. Generate scramble matrices $\mathbf{C}_1, \ldots, \mathbf{C}_d$
2. Apply to Sobol points via bitwise operations
3. Repeat with M independent scrambles
4. Compute mean and variance across scrambled runs

**Advantage**: Better uniformity preservation than shifts; lower variance.

---

**Method 3: Replicated Randomization**

**Practical Hybrid**:
- Use n Sobol points per replicate
- Generate M independent replicates with different randomizations
- Total function evaluations: $M \times n$

**Trade-Off**:
- Increasing M (more replicates) → tighter CI, but more overhead from randomization
- Increasing n (more points per replicate) → better QMC convergence per replicate

**Typical Choice**:
- M = 20–100 replicates (enough for stable variance estimate)
- n = 2^10–2^15 per replicate (balance QMC efficiency and CI precision)

---

**Production Workflow for Bermudan Swaption**:

```python
import numpy as np
from scipy.stats.qmc import Sobol
from scipy.stats import t as student_t

def price_bermudan_rqmc(model, n_qmc=4096, n_replicates=50):
    """
    Price Bermudan swaption using randomized QMC.
    
    Parameters:
        model: Pricing model with simulate_and_price(u) method.
            Internally maps Sobol points u in [0,1)^d through
            Brownian-bridge: u -> Z (inverse normal CDF) -> Brownian
            path (bridge recursion at midpoints, see prose discussion above).
        n_qmc: Number of Sobol points per replicate
        n_replicates: Number of random shifts for error estimation
    
    Returns:
        price: Mean estimate
        se: Standard error
        ci_95: 95% confidence interval
    """
    dim = model.get_dimension()
    sampler = Sobol(d=dim, scramble=True)
    
    # Generate base Sobol sequence as a (t, m, s)-net (n_qmc must be 2**m)
    m = int(np.log2(n_qmc))
    if 2**m != n_qmc:
        raise ValueError("n_qmc should be a power of two for Sobol random_base2")
    sobol_points = sampler.random_base2(m=m)
    
    # Replicated randomization
    estimates = []
    for rep in range(n_replicates):
        # Random shift (uniform on [0,1]^d)
        shift = np.random.uniform(0, 1, size=dim)
        
        # Apply shift mod 1 (independent across replicates)
        shifted_points = (sobol_points + shift) % 1.0
        
        # Price using shifted sequence
        estimate = model.simulate_and_price(shifted_points)
        estimates.append(estimate)
    
    # Aggregate across replicates
    estimates = np.array(estimates)
    price = np.mean(estimates)
    se = np.std(estimates, ddof=1) / np.sqrt(n_replicates)
    
    # 95% CI (use Student's t with df = n_replicates - 1)
    df = n_replicates - 1
    crit = student_t.ppf(0.975, df)
    ci_95 = (price - crit * se, price + crit * se)
    
    return {
        'price': price,
        'se': se,
        'ci_95': ci_95,
        'replicates': estimates
    }
```

---

**How Many Randomizations?**

**Empirical Rule**:
- **Minimum**: M = 10 for rough CI
- **Standard**: M = 20–50 for production
- **High-precision**: M = 100–200 for regulatory submissions

**Validation**:
- Plot estimates $\hat{I}_1, \ldots, \hat{I}_M$
- Check for outliers (shouldn't exist if randomization is correct)
- Verify variance estimate is stable (doesn't change significantly if you drop one replicate)

---

#### Final Answer (Part c)

**How to Construct CIs for Production Risk Reports:**

Raw QMC (deterministic Sobol) cannot provide confidence intervals because there's no random error.

**Solution: Randomized QMC (RQMC)**

1. **Random Shifts**:
   - Apply random $\text{Uniform}([0,1]^d)$ shift to Sobol sequence
   - Repeat M = 20–50 times with independent shifts
   - Compute mean and standard error across shifted estimates
   - Construct CI using CLT: $\bar{I} \pm 1.96 \times \mathrm{SE}_{\mathrm{RQMC}}$

2. **Owen Scrambling**:
   - More sophisticated digital scrambling preserving net structure
   - Lower variance than random shifts
   - Requires specialized implementation

3. **Recommended for Production**:
   - n = 2^12 Sobol points per replicate
   - M = 50 randomizations
   - Total: $50 \times 4096 = 204{,}800$ evaluations
   - **Benefit**: CI precision with QMC efficiency ($\text{Var}_ {\text{RQMC}} \lt \text{Var}_ {\text{MC}}$)

**Number of Randomizations**:

$$
\boxed{M = 20\text{–}50 \text{ is standard; } M = 100+ \text{ for regulatory work}}
$$

---

#### Summary Table

| Aspect | Standard MC | Deterministic QMC | Randomized QMC |
|--------|-------------|-------------------|----------------|
| **Convergence** | $O(1/\sqrt{n})$ | O(1/n) (if smooth, low $d_{\text{eff}}$) | O(1/n) per replicate |
| **Confidence Intervals** | Yes (CLT) | **No** (deterministic) | Yes (across replicates) |
| **Variance** | $\sigma^2/n$ | Lower if conditions met | Lowest of all three |
| **Robustness** | High (works for any payoff) | Low (requires smoothness) | Moderate (retains some QMC benefit) |
| **Production Use** | Exploratory, path-dependent | Smooth vanillas, Greeks | **Best for prod reporting** |

---

#### Interpretation & Production Notes

**What This Means**:
- QMC is not a free lunch: Requires smoothness and low effective dimension
- For complex path-dependent products (Bermudan, barriers), RQMC is the practical compromise
- Always use randomization for production risk reporting (regulators expect CIs)

**When to Use in Practice**:
- **Smooth European/Asian**: Deterministic QMC (fastest, no randomization overhead)
- **Bermudan/American**: RQMC with 20–50 shifts (CI + variance reduction)
- **Barriers/Digitals**: Standard MC or MC with variance reduction (QMC ineffective due to discontinuities)

**Common Pitfalls**:
- ⚠️ **Assuming QMC always wins**: Discontinuous payoffs can make QMC worse than MC
- ⚠️ **Using raw QMC for regulatory reporting**: Must have confidence intervals
- ⚠️ **Ignoring effective dimension**: High-dimensional problems without PCA/Brownian bridge defeat QMC
- ⚠️ **Too few randomizations**: M < 10 gives unreliable CI width

---

#### Connection to Chapter Content

**References**:
- §31.3.5: Quasi-Monte Carlo (Sobol sequences, Koksma–Hlawka, discrepancy)
- §31.3.6: RNG & Parallelization (counter-based generators for QMC)
- §31.3.7: Reproducibility (storing direction numbers, scramble seeds)

**Concept IDs**:
- `RNG_QMC_001`: Koksma–Hlawka inequality
- `RNG_QMC_002`: Randomized QMC for error estimation
- `RNG_QMC_003`: Effective dimension and ANOVA decomposition
- `RNG_QMC_004`: Brownian bridge for path generation

**Cross-Chapter Links**:
- Chapter 13: American/Bermudan option pricing (exercise boundaries create non-smoothness)
- Chapter 16: Monte Carlo basics (QMC as deterministic variant)
- Chapter 23: Calibration using gradient-based optimization (QMC for faster convergence)

---

<a id="exercise-31-12"></a>
### Solution 31.12: Control Variates Design for Barrier Options

**Problem Recap**: Worked Example 31.3.2 shows an up-and-out call priced with a European call control variate, achieving 6× variance reduction. We need to explain why $\beta^{\ast}$ is negative, when the pilot run fails, and whether control variates are worth it for a near-barrier case ($H = 110$ close to $S_0 = 100$, giving $\rho = 0.45$).

**Concept IDs**: `MC_CONV_007`–`MC_CONV_010`

**Approach**: Analyze the covariance structure between barrier and vanilla payoffs, identify pilot run failure modes, and provide a cost-benefit decision framework.

---

#### Part (a): Why is $\beta^{\ast}$ Negative?

**Control Variate Estimator**:

For target payoff f (barrier option) and control g (vanilla option):

$$
\hat{V}_{\text{CV}} = \hat{f} + \beta^{\ast} (\hat{g} - E[g])
$$

where the optimal coefficient is:

$$
\beta^{\ast} = -\frac{\text{Cov}(f, g)}{\text{Var}(g)}
$$

**Key Observation**: The sign of $\beta^{\ast}$ depends on the sign of $\text{Cov}(f, g)$.

---

**Payoff Definitions**:
- **Target** f: Up-and-out call with barrier H = 130, strike K = 100
  $f = e^{-rT} (S_ T - K)^+ \cdot \mathbf{1}_ {\max_ {0 \le t \le T} S_ t \lt H}$

- **Control** g: European call with same strike K = 100
  $g = e^{-rT} (S_ T - K)^+$

**Relationship**:

$$
f = g \cdot \mathbf{1}_{\text{barrier not hit}} \le g
$$

The barrier option is the vanilla option **with a knock-out feature**. Thus:
- When g is large (high $S_T$), the barrier is more likely to have been hit → f = 0
- When g is small (low $S_T$), the barrier is less likely to have been hit → $f \approx g$

---

**Covariance Analysis**:

**Alex**: "Let's think through this carefully. At first glance, you might think the covariance is negative..."

**You**: "Right, because when the vanilla payoff is high, the barrier option probably knocked out?"

**Alex**: "That's tempting, but let's check with scenarios."

**Scenario 1: High Final Spot** ($S_T = 150 \gt H = 130$)
- Vanilla payoff: $g = e^{-rT}(150 - 100) = 50 e^{-rT}$ (large)
- Barrier payoff: f = 0 (knocked out because path crossed $H = 130$)
- **Contribution**: $(f - E[f])(g - E[g])$ has $f \lt E[f]$ and $g \gt E[g]$, so negative

**Scenario 2: Moderate Final Spot** ($S_T = 120 \lt H = 130$, path stayed below $H$)
- Vanilla payoff: $g = e^{-rT}(120 - 100) = 20 e^{-rT}$ (moderate)
- Barrier payoff: $f = 20 e^{-rT}$ (same, barrier not hit)
- **Contribution**: $(f - E[f])(g - E[g])$ has both deviations with same sign

**Alex**: "So Scenario 1 suggests negative correlation, but there's a subtlety. Let me show you the algebra."

**Mathematical Relationship**:

$$
f = g \cdot \mathbf{1}_{\text{no knock-out}}
$$

So:

$$
E[fg] = E[g \cdot g \cdot \mathbf{1}] = E[g^2 \mathbf{1}]
$$

$$
E[f]E[g] = E[g \mathbf{1}] \cdot E[g]
$$

**Alex**: "Now the key insight: f and g **always move together when the barrier isn't hit**. And for paths where barrier is hit, f = 0 but g can be small or large."

**You**: "So most of the time they're positively correlated?"

**Alex**: "Exactly. Let's verify: when g is larger (among non-knockout paths), f is also larger because f = g on those paths. The knockout events don't dominate the covariance because they're relatively rare."

**Conclusion**: 

$$
\text{Cov}(f, g) \gt 0
$$

Therefore:

$$
\beta^{\ast} = -\frac{\text{Cov}(f, g)}{\text{Var}(g)} \lt 0   \text{(negative!)}
$$

Practical caveat: In edge regimes (e.g., very high barriers with near-certain knock-outs), the correlation $\rho(f,g)$ can weaken or even change sign; always verify empirically.

---

**Interpretation of Negative $\beta^{\ast}$**:

The control variate correction is:

$$
\beta^{\ast} (\hat{g} - E[g])
$$

**When $\hat{g} \gt E[g]$** (vanilla overestimate):
- $\beta^{\ast} (\hat{g} - E[g]) \lt 0$ (negative correction)
- Reduces the barrier estimate $\hat{f}$
- **Rationale**: If vanilla is high, barrier likely suffered knockouts → true f is lower

**When $\hat{g} \lt E[g]$** (vanilla underestimate):
- $\beta^{\ast} (\hat{g} - E[g]) \gt 0$ (positive correction)
- Increases the barrier estimate $\hat{f}$
- **Rationale**: If vanilla is low, barrier likely stayed below threshold → true f is higher relative to vanilla

---

**Summary for Part (a)**:

$\beta^{\ast} \lt 0$ because $\text{Cov}(f, g) \gt 0$:
- Barrier and vanilla payoffs are **positively correlated** (both increase with favorable paths)
- But barrier is always $\le$ vanilla (knockout feature)
- Negative $\beta^{\ast}$ adjusts barrier estimate **down** when vanilla is above mean, **up** when below
- This captures the conditional expectation E[f | g]

$$
\boxed{\text{Negative } \beta^{\ast} \text{ reflects positive correlation between barrier and vanilla payoffs}}
$$

---

#### Part (b): When Does the Pilot Run Fail?

**Pilot Run Purpose**:

Estimate $\beta^{\ast} = -\text{Cov}(f,g)/\text{Var}(g)$ from a small sample (e.g., 1,000 paths).

**Algorithm**:
```python
# Pilot phase
f_pilot, g_pilot = simulate_paths(n_pilot)
cov_fg = np.cov(f_pilot, g_pilot)[0, 1]
var_g = np.var(g_pilot, ddof=1)
beta_star = -cov_fg / var_g

# Main phase with estimated beta
f_main, g_main = simulate_paths(n_main)
f_cv = f_main + beta_star * (g_main - E_g)
```

**Numerical Example**:

From a 1,000-path pilot run for an up-and-out call (H=130, K=100), we get:
```python
# Pilot statistics (summary)
cov_fg = np.cov(f_pilot, g_pilot)[0, 1]  # ≈ 116.0
var_g = np.var(g_pilot, ddof=1)          # ≈ 156.8
beta_star = -cov_fg / var_g              # ≈ -116.0 / 156.8 ≈ -0.74

# Interpretation: For every $1 the vanilla call deviates from its
# mean, adjust the barrier estimate by -$0.74
```

**Verification** (true $\beta^{\ast} \approx -0.77$ from chapter Worked Example 31.3.2):
- Estimation error: $|-0.74 - (-0.77)| / |-0.77| \approx 3.9\\%$ (acceptable)
- With $n_{\text{pilot}} = 1000$, expect ~3–5% error in $\beta^{\ast}$ estimate

Confidence interval for β: Obtain via a simple regression of f on g over the pilot sample (or via bootstrap). The OLS standard error on the slope provides a 95% CI for β; aim for a relative half-width < 10%.

---

**Failure Mode 1: Insufficient Pilot Sample Size**

**Problem**: With too few paths, estimates of $\text{Cov}(f, g)$ and $\text{Var}(g)$ are noisy.

**Example**:
- True $\beta^{\ast} = -0.77$
- With $n_{\text{pilot}} = 100$: Estimate $\hat{\beta} = -0.55$ (29% error)
- With $n_{\text{pilot}} = 1000$: Estimate $\hat{\beta} = -0.74$ (4% error)

**Consequence**: Using mis-estimated $\beta$ gives suboptimal variance reduction (VRF drops from 6× to 3×).

**Mitigation**: Use $n_{\text{pilot}} \ge 1000$ (rule of thumb: 10% of total budget).

---

**Failure Mode 2: Regime Change Between Pilot and Main Runs**

**Problem**: If market parameters change between pilot calibration and main simulation, $\beta^{\ast}$ becomes stale.

**Example**:
- **Pilot run** (yesterday): $\sigma = 0.25$, r = 0.05
  - Estimated $\beta^{\ast} = -0.77$
  
- **Main run** (today): $\sigma = 0.35$, r = 0.03 (volatility spiked, rates dropped)
  - **True** optimal $\beta^{\ast}$ changes to -0.65
  - Using stale $\beta = -0.77$ gives suboptimal correction

**Why Parameters Affect $\beta^{\ast}$**:
- Correlation $\rho(f, g)$ depends on barrier proximity
- Higher $\sigma$ → more barrier hits → lower $\rho$ → different $\beta^{\ast}$

**Mitigation**:
- Re-run pilot whenever parameters change significantly
- Or use **adaptive** $\beta$ estimation: update every N paths during main run

---

**Failure Mode 3: Poor Signal-to-Noise Ratio (SNR)**

**Problem**: If both f and g have very high variance relative to their correlation, covariance estimates are unreliable.

**Quantitative Check**:

$$
\text{SNR} = \frac{\text{Corr}(f, g)}{\sqrt{\text{Var}[\hat{\rho}]}} \approx \rho \sqrt{n_{\text{pilot}}}
$$

For reliable estimation, need $\text{SNR} \gt 3$.

**Example**:
- $\rho = 0.2$, $n_{\text{pilot}} = 100$: SNR $= 0.2 \times 10 = 2$ (marginal)
- $\rho = 0.2$, $n_{\text{pilot}} = 1000$: SNR $= 0.2 \times 31.6 = 6.3$ (good)

**Consequence**: Low SNR → large confidence interval on $\beta^{\ast}$ → unpredictable VRF.

**Mitigation**: For weakly correlated controls ($\rho \lt 0.5$), increase pilot sample size or use multiple controls.

---

**Failure Mode 4: Numerical Issues (Division by Small Variance)**

**Problem**: If control variate g has very low variance (e.g., deep ITM vanilla), $\text{Var}(g) \approx 0$ and $\beta^{\ast} = -\text{Cov}/\text{Var}(g)$ explodes.

**Example**:
- Deep ITM call ($S_0 = 150, K = 50$): Almost always pays $\approx 100$
- $\text{Var}(g) \approx 0.01$ (tiny)
- $\text{Cov}(f, g)$ might be 0.5 → $\beta^{\ast} = -50$ (unreasonably large)

**Consequence**: Amplifies noise in g, potentially **increasing** variance instead of reducing it.

**Mitigation**:
- Choose controls with moderate variance (not too deterministic)
- Add regularization: $\beta^{\ast} = -\text{Cov}(f,g) / (\text{Var}(g) + \lambda)$

---

**Failure Mode 5: Implementation Bugs**

**Common Mistakes**:
1. **Using same paths** for pilot and main → Overfitting
2. **Forgetting to subtract E[g]** in correction term
3. **Wrong sign** on $\beta^{\ast}$ (using + instead of -)
4. **Sample vs. population E[g]**: Must use **analytic** E[g] (Black-Scholes formula), not sample mean

**Debugging Checklist**:
```python
# Validation checks
assert abs(beta_star) < 10, "Beta too large, check variance"
assert np.isfinite(beta_star), "Beta is NaN/inf"
assert np.abs(E_g_analytic - g_mean) / E_g_analytic < 0.05, "Control mean off"
# Compare CV variance to crude variance
assert var_cv < var_crude, "CV should reduce variance"
```

---

**Summary for Part (b)**:

Pilot run fails when:
1. **Sample size too small** (n < 500): Noisy $\beta^{\ast}$ estimate
2. **Parameter regime change**: $\beta^{\ast}$ from yesterday doesn't apply today
3. **Low correlation** ($\rho \lt 0.3$): Poor SNR, unreliable covariance
4. **Control variance too small**: Numerical instability in $\beta^{\ast} = -\text{Cov}/\text{Var}$
5. **Implementation errors**: Same-path reuse, wrong E[g], sign flips

**Best Practices**:
- Use $n_{\text{pilot}} = 5$–10% of budget (min 1000 paths)
- Re-run pilot if parameters change > 10%
- Validate $\beta^{\ast}$ is reasonable ($|\beta^{\ast}| \lt 5$ typically)
- Monitor VRF empirically: $\text{VRF}_ {\text{obs}} = \text{Var}_ {\text{crude}} / \text{Var}_ {\text{CV}}$

---

#### Part (c): Is Control Variate Worth It for ρ = 0.45?

**Scenario**: Barrier at $H = 110$ (close to spot $S_0 = 100$), correlation $\rho = 0.45$.

**Variance Reduction Factor**:

$$
\text{VRF} = \frac{1}{1 - \rho^2} = \frac{1}{1 - 0.45^2} = \frac{1}{1 - 0.2025} = \frac{1}{0.7975} = 1.254
$$

So we get only **25% variance reduction** (vs. 6× for $\rho = 0.9$).

---

**Cost-Benefit Analysis**:

**Benefits**:
- Variance reduced by factor of 1.25×
- Equivalent to running standard MC with 1.25× paths
- For n = 10,000 paths: Same accuracy as n = 12,500 paths without CV

**Costs**:
- **Development time**: 1–2 days to implement, test, validate
- **Pilot run overhead**: 1,000 paths to estimate $\beta^{\ast}$
- **Computational overhead**: ~5% (computing control payoff, correction)
- **Code complexity**: More moving parts → higher maintenance, bug risk
- **Documentation**: Must explain to model validation

---

**Decision Framework**:

**Factor 1: How Often Will This Run?**

- **One-off pricing**: Not worth it (development cost > compute savings)
- **Daily risk report** (250 runs/year): Maybe
- **Real-time trading system** (1000s runs/day): Definitely worth it

**Break-Even Analysis**:
- Development cost: 1 day = 8 hours
- Current runtime per MC: 10 seconds
- With CV (1.25× VRF): Effectively 10/1.25 = 8 seconds (save 2 seconds/run)
- **Note**: First run requires pilot phase (~10% overhead), subsequent runs reuse β*
- Break-even: 8 hours / 2 seconds ≈ 14,400 runs
- **Adjusted**: Accounting for pilot + 5% computational overhead → breakeven ≈ 15,000–20,000 runs

**Verdict**: Worth it only if running **> 15,000 times** (e.g., daily production for several years).

---

**Factor 2: Accuracy Requirements**

If target is **1 bp accuracy**:
- Standard MC: Need $n \propto 1 / \mathrm{SE}^2$
- With CV (VRF = 1.25): Need n / 1.25 paths
- **Savings**: 20% fewer paths → 20% less runtime

**Verdict**: For tight accuracy requirements, even modest VRF helps.

---

**Factor 3: Alternative Methods**

**Could we do better?**
- **Better control**: Use 110-strike call (closer to barrier) → higher $\rho$ → larger VRF
- **Antithetic variates**: Simpler, gives ~1.1-1.2× with zero development
- **Quasi-Monte Carlo**: 2-5× speedup if payoff is smooth (barriers are not smooth → less effective)
- **Semi-analytic formula**: Some barrier options have closed forms (Reiner-Rubinstein)

**Verdict**: If closed-form exists, use that instead. Otherwise, QMC or better-chosen control may dominate.

---

**Factor 4: Team Expertise**

- **Junior quant team**: Control variates add complexity → bugs, maintenance burden
- **Senior quant desk**: Standard technique, low risk

**Verdict**: For exploratory/research projects, keep it simple. For production systems with expert team, implement CV.

---

**Practical Recommendation for $\rho = 0.45$**:

| Scenario | Recommendation | Rationale |
|----------|---------------|-----------|
| **One-off pricing** | ❌ **Don't use CV** | Development cost exceeds benefit |
| **Weekly risk report** | ⚠️ **Maybe** | Break-even after ~100 runs; only if no better alternatives |
| **Daily production pricing** | ✅ **Use CV** | Pays off quickly; 20–25% runtime savings |
| **Real-time trading** | ✅ **Definitely use** | Even 1% speedup matters at high frequency |

**Alternative if VRF is marginal**:
- **Use antithetic variates** (simpler, 1.1–1.2× VRF, zero development)
- **Increase sample size** (hardware is cheap; quant time is expensive)
- **Check for closed-form solutions** first

---

**Final Answer for Part (c)**:

For $\rho = 0.45$ (VRF = 1.25×), control variate is worth implementing **only if**:
1. **High run frequency**: Daily or more
2. **No simpler alternative**: Closed-form, QMC, or antithetic variates aren't better
3. **Expert team**: Can implement correctly without significant bugs
4. **Tight accuracy requirements**: Need to minimize paths for latency

$$
\boxed{\text{Marginal VRF (1.25×) → implement only for production systems with frequent runs}}
$$

**Better Strategy**: Use a **110-strike call** as control (matching barrier level) → $\rho \approx 0.7$ → VRF = 2× → clearer value proposition.

---

#### Connection to Chapter Content

**References**:
- §31.3.3: Control Variate Variance Reduction (optimal $\beta^{\ast}$ derivation)
- Worked Example 31.3.2: Barrier with control variate (6× VRF case)
- §31.3.1: LLN & CLT (foundation for VRF analysis)

**Concept IDs**:
- `MC_CONV_007`: Antithetic variates VRF formula
- `MC_CONV_008`: Control variate optimal coefficient
- `MC_CONV_009`: Pilot run estimation strategy
- `MC_CONV_010`: Stratified sampling (alternative variance reduction)

**Cross-Chapter Links**:
- Chapter 17: Barrier option pricing (continuous vs. discrete monitoring)
- Chapter 20: Path-dependent options (payoff structure affects correlation)
- Chapter 27: Model validation (cost-benefit analysis for production methods)

---

<a id="exercise-31-13"></a>
### Solution 31.13: Monte Carlo Reproducibility for Model Validation

**Problem Recap**: Model risk reviews your Monte Carlo XVA engine and asks about reproducibility. We need to explain why results differ with different core counts (seed 42 on 16 vs. 32 cores), understand regulatory reproducibility requirements (SR 11-7), and determine what additional information QMC needs for reproducibility beyond pseudo-random MC.

**Concept IDs**: `MC_CONV_013`–`MC_CONV_014`, `RNG_QMC_005`–`RNG_QMC_007`

**Approach**: Analyze parallel RNG partitioning, document audit trail requirements, and compare pseudo-random vs. QMC reproducibility demands.

---

#### Part (a): Why Do Results Differ Across Different Core Counts?

**Scenario**: Mersenne Twister with seed 42:
- 16 cores: Price = \$2.4532M
- 32 cores: Price = \$2.4527M (differs at 4th decimal)

**Immediate Reaction**: "But we used the same seed!"

**Root Cause**: The **parallelization scheme** changes how random numbers are consumed.

---

**Understanding Parallel Monte Carlo**:

**Sequential Execution** (1 core):
```
RNG(seed=42) → Z₁, Z₂, Z₃, ..., Z_n
Path 1 uses: Z₁, Z₂, ..., Z_d
Path 2 uses: Z_{d+1}, Z_{d+2}, ..., Z_{2d}
...
```

**Parallel Execution** (M cores):

**Method 1: Subsequence Splitting** (Leapfrog)
- Core 1: Z₁, Z_{M+1}, Z_{2M+1}, ... (every Mth number)
- Core 2: Z₂, Z_{M+2}, Z_{2M+2}, ...
- Core M: Z_M, Z_{2M}, Z_{3M}, ...

**Method 2: Block Allocation**
- Core 1: Z₁ to Z_{n/M}
- Core 2: Z_{n/M+1} to Z_{2n/M}
- ...

**Method 3: Seeded Parallelism**
- Core 1: RNG(seed=42), generates paths 1...(n/M)
- Core 2: RNG(seed=43), generates paths (n/M+1)...(2n/M)
- ...

---

**Why 16-core ≠ 32-core Results**:

**With 16 Cores** (block allocation):
- Each core gets n/16 paths
- Path 5000 uses random numbers Z_{5000d} to Z_{5001d}

**With 32 Cores** (block allocation):
- Each core gets n/32 paths
- **Path 5000 now on a different core** → uses **different subsequence**
- Different reduction order → different rounding

---

**Detailed Example**:

Suppose path i uses random numbers $Z_{id}, \ldots, Z_{(i+1)d-1}$.

**16 cores**:
- Path 5000 is on core 10 (paths 4501-5000 per core)
- Starts at index: $5000 \times d$

**32 cores**:
- Path 5000 is on core 20 (paths 4844-5156 per core)
- Still starts at index: $5000 \times d$ ✓ (same random numbers)

So path-level randomness is preserved. **Where does the difference come from?**

As we'll see, the seed and subsequence assignment ARE reproducible — the actual difference comes from floating-point reduction order in parallel sums.

---

**Issue: Non-Deterministic Reduction Order**

After simulating all paths, we aggregate:

$$
\hat{V} = \frac{1}{n}\sum_{i=1}^n f_i
$$

**16 cores**: Cores return partial sums in order $S_1, S_2, \ldots, S_{16}$. Final sum:

$$
\hat{V}_{16} = ((S_1 + S_2) + S_3) + \cdots
$$

**32 cores**: Cores may return out of order due to workload imbalance:

$$
\hat{V}_{32} = ((S_3 + S_1) + S_7) + \cdots   \text{(different order!)}
$$

**Floating-Point Associativity**:

$$
(a + b) + c \ne a + (b + c)   \text{(in floating-point arithmetic)}
$$

Example with 32-bit floats:

$$
(10^8 + 1.0) + 1.0 = 10^8 + 1.0 = 10^8   \text{(loses precision)}
$$

$$
10^8 + (1.0 + 1.0) = 10^8 + 2.0 = 10^8 + 2   \text{(slightly better)}
$$

For billions of small additions, order matters!

---

**Summary of Root Causes**:

1. **Thread workload imbalance**: Cores finish at different times → non-deterministic reduction order
2. **Floating-point rounding**: Addition order affects low-order bits
3. **Atomic operation scheduling**: Parallel reduction uses non-deterministic locks/barriers

**Result**: Differences appear at **4th-6th decimal place** (typical: 0.01-0.1% relative error).

---

**Solution 1: Deterministic Reduction**

Force a specific summation order:
```python
# Sequential reduction (deterministic for a given core count)
total = 0.0
for core_id in range(n_cores):
    total += partial_sums[core_id]  # Always same order
```

Or use Kahan summation for numerical stability:
```python
def kahan_sum(values):
    """Compensated summation for numerical stability."""
    total = 0.0
    compensation = 0.0
    for value in values:
        adjusted = value - compensation
        new_total = total + adjusted
        compensation = (new_total - total) - adjusted
        total = new_total
    return total
```

For bitwise reproducibility across different core counts, aggregate in a fixed reduction tree over path indices (independent of how paths are mapped to cores), not by per-core partials.

---

**Solution 2: Counter-Based RNGs**

Use generators like **Philox** or **Threefry** where each path's randomness is a deterministic function of:
- Master seed
- Path index
- Dimension index

```python
import numpy as np
# Modern NumPy (>= 1.17): Use Generator with Philox + SeedSequence
from numpy.random import Generator, Philox, SeedSequence

def generate_path_randoms(master_seed, path_id, n_dims):
    """
    Generate randoms for a specific path deterministically using SeedSequence.
    """
    ss = SeedSequence(master_seed, spawn_key=(path_id,))
    rng = Generator(Philox(ss))
    return rng.random(n_dims)

# Path 5000 always gets same randoms regardless of core assignment
randoms = generate_path_randoms(master_seed=42, path_id=5000, n_dims=100)
```

**Advantage**: Each path is independently reproducible; parallelization order irrelevant.

---

**Solution 3: Fixed Path-to-Core Mapping**

Ensure path i always runs on core $i \mod M$:
```python
# Deterministic assignment
for path_id in range(n_paths):
    core_id = path_id % n_cores
    assign_to_core(path_id, core_id)
```

**Effect**: Same paths on same cores → same reduction order.

---

#### Part (b): Regulatory Reproducibility Requirements (SR 11-7)

**Context**: Federal Reserve SR 11-7 (Supervisory Guidance on Model Risk Management) mandates:
- **Ongoing monitoring**: Models must produce consistent results
- **Replication**: Independent validation teams must reproduce model outputs
- **Documentation**: Full audit trail for regulatory submissions

**What Regulators Expect**:

---

**Requirement 1: Master Seed Storage**

**What to Store**:
- Initial seed value (e.g., `seed = 42`)
- Seed type (integer, byte array, state vector)
- Date/time of generation

**Why**: Enables exact rerun years later for audit/litigation.

**Example Metadata**:
```json
{
  "run_id": "CVA_2024-01-15_09:30:00",
  "master_seed": 42,
  "seed_type": "uint64",
  "timestamp": "2024-01-15T09:30:00Z"
}
```

---

**Requirement 2: RNG Type and Version**

**What to Store**:
- Generator algorithm (Mersenne Twister MT19937, Philox, PCG)
- Library name and version (NumPy 1.24.3, `randomgen` 1.23.1)
- Implementation details (32-bit vs. 64-bit output)

**Why**: Different implementations or versions can produce different sequences even with same seed.

**Example**:
```json
{
  "rng_algorithm": "MT19937-64",
  "library": "numpy",
  "library_version": "1.24.3",
  "output_precision": "float64"
}
```

**Real-World Issue**: NumPy changed MT implementation between versions 1.16 and 1.17 → same seed, different output!

---

**Requirement 3: Path Count and Allocation**

**What to Store**:
- Total number of paths (n = 100,000)
- Paths per core (n/M = 6,250 for 16 cores)
- Core assignment scheme (block, leapfrog, seeded)

**Why**: Enables validation team to replicate exact parallelization.

**Example**:
```json
{
  "n_paths": 100000,
  "n_cores": 16,
  "allocation_scheme": "block",
  "paths_per_core": 6250
}
```

---

**Requirement 4: Compiler and Hardware Environment**

**What to Store**:
- Compiler version (GCC 11.3, MSVC 19.29)
- CPU architecture (x86_64, ARM)
- Math library (MKL 2023.1, OpenBLAS 0.3.20)
- Floating-point mode (IEEE 754, FTZ/DAZ flags)

**Why**: Different compilers optimize floating-point differently → subtle differences.

**Example**:
```json
{
  "compiler": "GCC 11.3.0",
  "cpu_arch": "x86_64",
  "math_library": "Intel MKL 2023.1",
  "fp_mode": "IEEE754_strict"
}
```

---

**Requirement 5: Model Parameters and Market Data**

**What to Store**:
- All calibration parameters (vol surfaces, correlations)
- Market data snapshot (rates, spots, dividends)
- Hash of input data files (SHA-256)

**Why**: Ensures validation uses identical inputs.

**Example**:
```json
{
  "market_data_date": "2024-01-15",
  "vol_surface_hash": "a3f5e8...",
  "rate_curve_hash": "7b2c9d...",
  "spot_levels": { "EURUSD": 1.0875, "GBPUSD": 1.2734 }
}
```

---

#### Summary: Audit Trail Components

| Component | Purpose | Storage Location |
|-----------|---------|------------------|
| **Master seed** | RNG initialization | Database, run metadata |
| **RNG type & version** | Reproducibility across systems | Config file, version control |
| **Path count** | Sample size documentation | Run log |
| **Core count & allocation** | Parallelization scheme | Job scheduler log |
| **Compiler & hardware** | Environment reproducibility | Docker image, manifest |
| **Market data hash** | Input validation | Data warehouse, audit log |

---

**Production Workflow**:

```python
import hashlib
import json
import numpy as np
from datetime import datetime

def create_audit_trail(run_config):
    """Generate reproducibility metadata for regulatory submission."""
    audit = {
        "run_id": f"CVA_{datetime.now().isoformat()}",
        "timestamp": datetime.now().isoformat(),
        
        # RNG configuration
        "rng": {
            "algorithm": run_config['rng_type'],
            "master_seed": run_config['seed'],
            "library": "numpy",
            "version": np.__version__
        },
        
        # Simulation configuration
        "simulation": {
            "n_paths": run_config['n_paths'],
            "n_cores": run_config['n_cores'],
            "allocation": "deterministic_block"
        },
        
        # Environment
        "environment": {
            "python_version": "3.11.4",
            "numpy_version": np.__version__,
            "compiler": "GCC 11.3.0"
        },
        
        # Market data
        "market_data": {
            "date": run_config['market_date'],
            "hash": hashlib.sha256(
                json.dumps(run_config['market_data']).encode()
            ).hexdigest()
        }
    }
    
    # Store to database and file
    with open(f"audit_{audit['run_id']}.json", 'w') as f:
        json.dump(audit, f, indent=2)
    
    return audit
```

---

#### Part (c): Additional Requirements for QMC Reproducibility

**QMC vs. Pseudo-Random MC**:

| Aspect | Pseudo-Random MC | QMC (Sobol/Halton) |
|--------|------------------|-------------------|
| **Seed** | Single integer | Direction numbers + scramble |
| **Sequence** | Probabilistic | Deterministic (but configurable) |
| **Parallelization** | Independent subsequences | Coordinated point sets |

---

**Additional QMC Requirements**:

**1. Direction Numbers**

Sobol sequences require **direction numbers** (m_j vectors) that define the sequence structure.

**What to Store**:
- Source of direction numbers (Joe-Kuo 2008, Sobol-Levitan)
- Dimension count (d = 50)
- Direction number file hash

**Why**: Different direction number sets produce different sequences.

**Example**:
```json
{
  "qmc_type": "Sobol",
  "direction_numbers": "joe_kuo_6_21201",
  "dimensions": 50,
  "direction_file_hash": "c7e9a2..."
}
```

**Reference**: Joe & Kuo provide publicly available direction numbers up to d = 21,201.

---

**2. Scramble/Shift Parameters**

For randomized QMC (RQMC), must store:
- Scramble type (Owen, digital shift, random shift)
- Scramble seed(s) for each replicate
- Number of replicates (M = 50)

**Example**:
```json
{
  "randomization": "owen_scramble",
  "scramble_seeds": [12345, 12346, 12347, ...],  # M seeds
  "n_replicates": 50
}
```

**Why**: Each replicate uses a different scramble → must record all seeds.

---

**3. Point Set Initialization**

Sobol sequences have a **"skip" parameter** (discard first k points to avoid structure).

**What to Store**:
- Skip count (k = 0 or k = 2^10)
- Starting index

**Example**:
```json
{
  "sobol_skip": 1024,
  "starting_index": 0
}
```

**Why**: First few Sobol points (0.5, 0.25, 0.75, ...) have obvious structure; skipping improves uniformity.

---

**4. Dimension Ordering**

For QMC with Brownian bridge or PCA, the **order of dimensions** matters.

**What to Store**:
- Dimension mapping (which uniform maps to which Brownian increment)
- PCA eigenvalues/vectors if used

**Example**:
```json
{
  "dimension_order": "brownian_bridge",
  "bridge_sequence": [252, 126, 63, ...]  # Time step ordering
}
```

**Why**: Different orderings exploit low-discrepancy differently → affect convergence.

---

**5. Generator State Snapshots**

Unlike pseudo-random RNGs (which have internal state), QMC is **stateless** (each point computed independently).

**What to Store**:
- Current point index (i = 5000)
- Nothing else needed (deterministic function of index)

**Advantage**: Easier to reproduce specific paths.

---

#### Comparison Table: Reproducibility Requirements

| Information | Pseudo-Random MC | QMC (Sobol) | Notes |
|-------------|------------------|-------------|-------|
| **Seed** | ✓ (1 integer) | ✓ (scramble seeds for RQMC) | QMC needs M seeds for M replicates |
| **RNG type & version** | ✓ | ✓ | Same library dependency |
| **Path count** | ✓ | ✓ | Same |
| **Direction numbers** | ✗ | ✓ | QMC-specific |
| **Scramble parameters** | ✗ | ✓ (if RQMC) | RQMC adds overhead |
| **Dimension ordering** | ✗ | ✓ (if BB/PCA) | Critical for QMC efficiency |
| **Skip parameter** | ✗ | ✓ | Avoid initial Sobol structure |
| **Point index** | ✗ (state-dependent) | ✓ (stateless) | QMC advantage |

---

#### Final Answer

**(a) Why Different Core Counts Give Different Results:**

Using Mersenne Twister with seed 42, results differ between 16 and 32 cores due to:
1. **Non-deterministic reduction order**: Floating-point sums are not associative → $(a+b)+c \ne a+(b+c)$
2. **Thread workload imbalance**: Cores finish at different times → unpredictable aggregation order
3. **Parallel reduction scheduling**: OS/runtime non-determinism in atomic operations

**Differences**: Typically at 4th-6th decimal place (0.01-0.1% relative).

**Fix**:
- Use deterministic reduction (Kahan summation in fixed order)
- Use counter-based RNGs (Philox) where each path is independent of core assignment
- Document core count and enforce fixed path-to-core mapping

$$
\boxed{\text{Parallel reduction order causes rounding differences; use deterministic aggregation}}
$$

---

**(b) Regulatory Requirements (SR 11-7):**

**Must Store** for every risk run:
1. **Master seed** + RNG type/version/library
2. **Path count** + core count + allocation scheme
3. **Compiler/hardware environment** (CPU arch, math library, FP mode)
4. **Market data hash** (SHA-256 of inputs)
5. **Timestamp** and run ID

**Purpose**: Enable independent validation teams to:
- Reproduce results bitwise years later
- Verify model behavior during audits/litigation
- Meet FRTB/CCAR reproducibility requirements

$$
\boxed{\text{Store: seed, RNG version, path count, core count, environment, data hash}}
$$

---

**(c) Additional QMC Requirements:**

Beyond pseudo-random MC, QMC must store:
1. **Direction numbers**: Source (Joe-Kuo), dimension count, file hash
2. **Scramble seeds**: For RQMC, record M seeds (one per replicate)
3. **Skip parameter**: Number of initial points discarded
4. **Dimension ordering**: Brownian bridge sequence or PCA mapping
5. **(Optional) Point index**: For stateless reproduction

**Why More Complex**: QMC sequences are deterministic but highly configurable; each configuration choice affects output.

$$
\boxed{\text{QMC adds: direction numbers, scramble seeds, skip parameter, dimension ordering}}
$$

---

#### Production Best Practices

1. **Use Docker**: Freeze environment (compiler, libraries, OS)
2. **Version control config**: Track all parameters in Git
3. **Automated tests**: Reproducibility check in CI/CD (run twice, assert bitwise equality)
4. **Audit database**: Store metadata for every production run
5. **Documentation**: Model risk expects written procedures for reproduction

---

#### Connection to Chapter Content

**References**:
- §31.3.6: RNG & Parallelization (counter-based generators, parallel strategies)
- §31.3.7: Reproducibility & Audit Trails (SR 11-7 compliance)
- §31.3.5: QMC (Sobol direction numbers, randomization)


**Cross-Chapter Links**:
- Chapter 27: Model risk management (validation and audit)
- Chapter 28: Regulatory capital models (FRTB reproducibility mandates)
- Chapter 16: Monte Carlo basics (parallelization strategies)

---

## What's Next

This file covers **Exercises 31.9–31.13** (Monte Carlo convergence, variance reduction, QMC, control variates, reproducibility). For the remaining problems on this chapter:

- **[Solutions A](ch31_solutions_a.md)** — Exercises 31.1–31.8 (PDE theory, free boundaries, jump-diffusion PIDE, ADI for Heston)
- **[Solutions C](ch31_solutions_c.md)** — Exercises 31.14–31.20 (volatility surface arbitrage detection, correlation PSD repair, Heston/Feller KKT, Tikhonov regularization, SABR diagnostics)

---

### Key Takeaways (§31.3 Monte Carlo Convergence)

- Monte Carlo gives probabilistic guarantees via the CLT; standard error scales like $1/\sqrt{N}$.
- Variance reduction (control variates, importance sampling, antithetics, QMC) is essential when targeting tight quote spreads.
- Reproducibility requires a comprehensive audit trail: seeds, RNG version, path count, core count, environment hash, and — for QMC — direction numbers, scramble seeds, skip parameter, and dimension ordering.

---

## Cross-Chapter Integration

These Monte Carlo techniques underpin:
- **Chapter 16**: Monte Carlo basics and parallelization strategies
- **Chapters 17–18**: Exotic option pricing on simulated paths
- **Chapter 27**: Model risk management (MC validation and audit)
- **Chapter 28**: Regulatory capital models (FRTB reproducibility mandates)

**Production mindset**: Every technique comes with validation diagnostics, failure modes, and trade-off analysis suitable for desk implementation and model risk approval.
