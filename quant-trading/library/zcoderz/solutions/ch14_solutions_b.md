# Chapter 14 Solutions: Part B - Radon-Nikodym Derivatives & Density Processes

## Solution File Organization
- **[Part A: Exercises 14.1-14.3 →](ch14_solutions_a.md)** (Discrete Foundations)
- **[Part B: Exercises 14.4-14.6 →](ch14_solutions_b.md)** (This file - Radon-Nikodym Derivatives & Density Processes)
- **[Part C: Exercises 14.7-14.10 →](ch14_solutions_c.md)** (Girsanov Theorem Derivation)
- **[Part D: Exercises 14.11-14.12 →](ch14_solutions_d.md)** (Novikov Condition and Validity)
- **[Part E: Exercises 14.13-14.15 →](ch14_solutions_e.md)** (Applications to Option Pricing)
- **[Part F: Exercises 14.16-14.17 →](ch14_solutions_f.md)** (Advanced Topics)
- **[Part G: Exercises 14.18-14.20 →](ch14_solutions_g.md)** (Computational Implementation)

## Navigation
**Back to Chapter**: [Chapter 14: Change of Measure and Girsanov's Theorem →](../chapters/ch14_change_of_measure_girsanov.md)
**Chapter Outline**: [Complete Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)

---
## Quick Navigation

Jump to exercise:
- [Exercise 14.4: Two-Period Binomial Tree (Density Process Evolution) ⭐⭐](#exercise-14-4)
- [Exercise 14.5: Gaussian Case—Normal Shift ⭐⭐](#exercise-14-5)
- [Exercise 14.6: Density Process—Martingale Property from Tower Law ⭐⭐](#exercise-14-6)

---



## 🎓 Your Learning Path (Chapter 14)

**Current Level**: LEVEL 2 - INTERMEDIATE (Density Processes)

```
14.1→14.2→14.3 → [14.4→14.5→14.6] → 14.7→...→14.10 → 14.11→14.12 → 14.13→14.14→14.15
 Discrete         👉 YOU ARE HERE    Girsanov Theory   Validity    Applications
```

**What you've learned**: Measure changes in finite spaces (Part A)  
**What you're learning**: How density processes evolve over time  
**What's next**: Girsanov's theorem and continuous-time transformations (Part C)

💡 **See the full learning path**: [Complete Complexity Ladder →](ch14_solutions_a.md#progressive-complexity-ladder)

---

## Your Progress in Chapter 14

**[█████░░] 30% Complete - Part B: Radon-Nikodym Derivatives**

✓ Part A: Discrete Foundations (Exercises 14.1-14.3)  
✓ **Part B: Radon-Nikodym Derivatives (Exercises 14.4-14.6)** ← YOU ARE HERE  
○ Part C: Girsanov Theorem (Exercises 14.7-14.10)  
○ Part D: Novikov Condition (Exercises 14.11-14.12)  
○ Part E: Applications (Exercises 14.13-14.15)  
○ Part F: Advanced Topics (Exercises 14.16-14.17)  
○ Part G: Implementation (Exercises 14.18-14.20)

---

## **PART B: Radon-Nikodym Derivatives & Density Processes (Exercises 14.4-14.6)**

### Learning Objectives
By the end of Part B, you will understand:
- How the density process evolves over multiple time periods
- The connection between discrete and continuous measure changes
- Why the density process is always a martingale under $\mathbb{P}$
- How to compute and interpret density processes in binomial trees
- The bridge from discrete binomial models to continuous Girsanov theory

<a id="exercise-14-4"></a>
### Exercise 14.4: Two-Period Binomial Tree (Density Process Evolution) ⭐⭐

📚 **Prerequisites**: [Exercise 14.3: One-period binomial model](ch14_solutions_a.md#exercise-14-3)

**This exercise builds toward**: [Exercise 14.5: Continuous normal shift](#exercise-14-5) | [Exercise 14.6: Martingale property](#exercise-14-6)

**Solution:**

> 💡 **The Big Picture**: This exercise shows how the Radon-Nikodym derivative evolves over time in a multi-period model. We'll see how the "reweighting factors" change as we move through the tree, and how they maintain the martingale property. This is crucial for understanding how risk-neutral pricing works in practice.

**Visual Overview: Two-Period Binomial Tree Structure**

```
                    t=0            t=1            t=2
                  (Today)       (Period 1)    (Period 2)
                  
Stock Price:        100    ↗ 120      ↗ 144  (uu: up-up)
                           ↘          ↗ 108  (ud: up-down)
                                  90  ↘ 108  (du: down-up)
                                      ↘  81  (dd: down-down)

ℙ Probabilities:                 ↗ p²=0.36       (most likely!)
                     1     ↗ p   ↗ p(1-p)=0.24
                           ↘     ↘ (1-p)p=0.24
                                 ↘ (1-p)²=0.16   (least likely)

ℚ Probabilities:                 ↗ q²=0.1606     🔴 Downweighted!
                     1     ↗ q   ↗ q(1-q)=0.2401 ≈ same
                           ↘     ↘ (1-q)q=0.2401 ≈ same
                                 ↘ (1-q)²=0.3592 🟢 Upweighted!

Density Z_t:        Z₀=1   ↗ Z₁(u)=?  ↗ Z₂(uu)=?  🔴 Low (downweight good)
                           ↘ Z₁(d)=?  ↗ Z₂(ud)=?  🔵 Medium
                                      ↘ Z₂(du)=?  🔵 Medium
                                      ↘ Z₂(dd)=?  🟢 High (upweight bad)

Color Intensity Legend:
🔴 Low Z (< 0.7):  Good outcome gets downweighted
🔵 Medium Z (≈ 1): Neutral outcome, weight unchanged
🟢 High Z (> 1.5): Bad outcome gets upweighted

Our Mission (The Detective Story): 
1. Compute Z₂ at all terminal nodes (work forward from probabilities)
2. Compute Z₁ at intermediate nodes (work backward using martingale property)
3. Verify Z₀ = 1 (normalization check)
4. Verify martingale property holds everywhere

Think of it like: We know the "destination" (terminal Z₂ values),
                  now we work backwards to find the "journey" (Z₁ values)!
```

From the setup: $S_0=100$, $u=1.2$, $d=0.9$, $r=2\\%$, $p=0.6$, and from Exercise 14.3, $q \approx 0.4007$.

**(a) Compute $Z_2(\omega)$ at each terminal node**

**Step 1: Understand the tree structure**
We have a two-period binomial tree with four possible paths:
- $uu$: Up then up
- $ud$: Up then down  
- $du$: Down then up
- $dd$: Down then down

**Step 2: Calculate probabilities under both measures**

| Path | $\mathbb{P}$ Probability | $\mathbb{Q}$ Probability | Calculation |
|------|-------------------------|-------------------------|-------------|
| $uu$ | $p^2 = 0.6^2 = 0.36$ | $q^2 = 0.4007^2 \approx 0.1606$ | Both up moves |
| $ud$ | $p(1-p) = 0.6 \times 0.4 = 0.24$ | $q(1-q) = 0.4007 \times 0.5993 \approx 0.2401$ | Up then down |
| $du$ | $(1-p)p = 0.4 \times 0.6 = 0.24$ | $(1-q)q = 0.5993 \times 0.4007 \approx 0.2401$ | Down then up |
| $dd$ | $(1-p)^2 = 0.4^2 = 0.16$ | $(1-q)^2 = 0.5993^2 \approx 0.3592$ | Both down moves |

**Step 3: Compute the Radon-Nikodym derivatives**

$$Z_2(\omega) = \frac{\mathbb{Q}(\omega)}{\mathbb{P}(\omega)}$$

| Path | $Z_2(\omega)$ | Calculation | Interpretation |
|------|---------------|-------------|----------------|
| $uu$ | $0.4461$ | $\frac{0.1606}{0.36} \approx 0.4461$ | Downweighted (good outcome) |
| $ud$ | $1.0004$ | $\frac{0.2401}{0.24} \approx 1.0004$ | Nearly unchanged |
| $du$ | $1.0004$ | $\frac{0.2401}{0.24} \approx 1.0004$ | Nearly unchanged |
| $dd$ | $2.2450$ | $\frac{0.3592}{0.16} \approx 2.2450$ | Upweighted (bad outcome) |

**Step 4: Interpret the pattern**
- **$uu$ (best outcome)**: Gets **downweighted** ($Z_2 \lt 1$)
- **$ud$ and $du$ (mixed outcomes)**: **Essentially unchanged** ($Z_2 \approx 1$, only 0.04% above 1)
- **$dd$ (worst outcome)**: Gets **heavily upweighted** ($Z_2 \gt 2$)

🎯 **Financial intuition**: This pattern makes perfect sense! The risk-neutral measure systematically downweights the best outcomes (which investors prefer) and upweights the worst outcomes (which investors dislike). This removes the risk premium and makes all assets have the same expected return.

**(b) Compute $Z_1(u)$ and $Z_1(d)$ using conditional expectation**

> 💡 **The Key Insight**: The Radon-Nikodym derivative process $\{Z_t\}$ is a martingale under the original measure $\mathbb{P}$. This means that at any time $t$, $Z_t$ equals the expected value of $Z_T$ given the information available at time $t$.

**Step 1: Apply the martingale property**

$$Z_1 = \mathbb{E}^{\mathbb{P}}[Z_2 \mid \mathcal{F}_1]$$

This means we need to compute the expected value of $Z_2$ given what we know at time 1.

**Step 2: Calculate $Z_1(u)$ (at the up node)**
At the up node, we know the first move was up, so we need to average over the possible second moves:

$$Z_1(u) = \mathbb{E}^{\mathbb{P}}[Z_2 \mid \text{at node } u] = p \cdot Z_2(uu) + (1-p) \cdot Z_2(ud)$$

Substituting our values:

$$Z_1(u) = 0.6 \times 0.4461 + 0.4 \times 1.0004 = 0.2677 + 0.4002 = 0.6679$$

**Step 3: Calculate $Z_1(d)$ (at the down node)**
At the down node, we know the first move was down, so we need to average over the possible second moves:

$$Z_1(d) = \mathbb{E}^{\mathbb{P}}[Z_2 \mid \text{at node } d] = p \cdot Z_2(du) + (1-p) \cdot Z_2(dd)$$

Substituting our values:

$$Z_1(d) = 0.6 \times 1.0004 + 0.4 \times 2.2450 = 0.6002 + 0.8980 = 1.4982$$

**Step 4: Interpret the results**
- $Z_1(u) = 0.6679 \lt 1$: At the up node, the expected reweighting factor is less than 1
- $Z_1(d) = 1.4982 \gt 1$: At the down node, the expected reweighting factor is greater than 1

🎯 **Financial intuition**: This makes sense! If the stock has already gone up (good news), the expected future reweighting will be less aggressive (closer to 1). If the stock has already gone down (bad news), the expected future reweighting will be more aggressive (further from 1).

**(c) Compute $Z_0$ and verify $Z_0=1$**

**Step 1: Apply the martingale property at time 0**

$$Z_0 = \mathbb{E}^{\mathbb{P}}[Z_1] = p \cdot Z_1(u) + (1-p) \cdot Z_1(d)$$

**Step 2: Substitute our values**

$$= 0.6 \times 0.6679 + 0.4 \times 1.4982 = 0.4007 + 0.5993 = 1.0000$$

✓

**Step 3: Why this must equal 1**
This is a crucial sanity check! The Radon-Nikodym derivative must start at 1 because:
- At time 0, we haven't observed any information yet
- The expected reweighting factor over the entire period must be 1
- This ensures that the transformed measure is a valid probability measure

**Step 4: Verify the martingale property**
We can also verify this by computing the expectation directly:

$$Z_0 = \mathbb{E}^{\mathbb{P}}[Z_2] = \sum_{\text{all paths}} Z_2(\omega) \mathbb{P}(\omega)$$

$$= 0.36 \times 0.4461 + 0.24 \times 1.0004 + 0.24 \times 1.0004 + 0.16 \times 2.2450$$

$$= 0.1606 + 0.2401 + 0.2401 + 0.3592 = 1.0000$$

✓

🎯 **Financial insight**: This normalization is essential for risk-neutral pricing. It ensures that when we reweight scenarios, we don't create or destroy probability mass - we just redistribute it to remove risk premiums.

**Visual Summary: Complete Two-Period Tree with All Z Values**

```
                    t=0            t=1                t=2
                  
Stock Price:        100    ↗ 120          ↗ 144  (best path)
                           ↘              ↗ 108  
                                  90      ↘ 108  
                                          ↘  81  (worst path)

ℙ Probabilities:                 ↗ 0.36 (most likely)
                     1     ↗ 0.60 ↗ 0.24
                           ↘ 0.40 ↘ 0.24
                                  ↘ 0.16 (least likely)

ℚ Probabilities:                 ↗ 0.1606 (downweighted)
                     1     ↗ 0.40 ↗ 0.2401
                           ↘ 0.60 ↘ 0.2401
                                  ↘ 0.3592 (upweighted)

Density Z_t:        1.000  ↗ 0.6679     ↗ 0.4461 🔴 (low Z, downweighted)
                           ↘ 1.4982     ↗ 1.0004 🔵 (Z ≈ 1, unchanged)
                                        ↘ 1.0004 🔵 (Z ≈ 1, unchanged)
                                        ↘ 2.2450 🟢 (high Z, upweighted)

═══════════════════════════════════════════════════════════════════
Martingale Property Flow (Working Backwards):
═══════════════════════════════════════════════════════════════════

     At t=1 (up node):                    At t=1 (down node):
     ╭─────────────────╮                  ╭─────────────────╮
     │  Z₁(u) = 0.6679 │   (independent)  │ Z₁(d) = 1.4982  │
     ╰─────────────────╯  ──────────────  ╰─────────────────╯
            ▲                                      ▲
            │                                      │
            │ 𝔼^ℙ[Z₂|up]                          │ 𝔼^ℙ[Z₂|down]
            │ = 0.60×0.4461                       │ = 0.60×1.0004
            │   + 0.40×1.0004                     │   + 0.40×2.2450
            │ = 0.6679 ✓                          │ = 1.4982 ✓
            │                                      │
     ╭──────┴──────╮                      ╭───────┴───────╮
     │  Z₂(uu)     │  Z₂(ud)              │  Z₂(du)       │  Z₂(dd)
     │  = 0.4461   │  = 1.0004            │  = 1.0004     │  = 2.2450
     ╰─────────────╯  ╰─────────          ╰───────────────╯  ╰───────

     At t=0:
     ╭─────────────────╮
     │    Z₀ = 1.000   │ ◄─── Must equal 1 (normalization!)
     ╰─────────────────╯
            ▲
            │
            │ 𝔼^ℙ[Z₁]
            │ = 0.60×0.6679 + 0.40×1.4982
            │ = 0.4007 + 0.5993
            │ = 1.0000 ✓
            │
     ╭──────┴──────╮
     │  Z₁(u)      │  Z₁(d)
     │  = 0.6679   │  = 1.4982
     ╰─────────────╯  ╰─────────

═══════════════════════════════════════════════════════════════════
Key Pattern: Z increases as stock price decreases (inverse relationship!)
            Best outcome (uu): Z = 0.45 (downweighted)
            Worst outcome (dd): Z = 2.25 (upweighted)
═══════════════════════════════════════════════════════════════════
```

> ✅ **Checklist: Computing density process in trees**
- Compute path probabilities under $\mathbb{P}$ and $\mathbb{Q}$
- Form $Z_T(\omega)=\frac{\mathbb{Q}(\omega)}{\mathbb{P}(\omega)}$ for each path
- Use $Z_t=\mathbb{E}^{\mathbb{P}}[Z_T \mid \mathcal{F}_t]$ to get interim nodes (martingale property)
- Sanity-check: $Z_0=1$ and $\mathbb{E}^{\mathbb{P}}[Z_T]=1$

> 🧪 **Try it**: Change $u$ to $1.1$ (keep other parameters). Recompute $q$, the table of $Z_2$, then $Z_1(u)$ and $Z_1(d)$. Does $Z$ still upweight bad outcomes?

> 🎯 **Practitioner lens**: In stressed market backtests, $Z_T$ behaves like importance weights that amplify down scenarios and attenuate up scenarios—mirroring how risk-neutral valuation removes premia.

**(d) Martingale verification**

> 💡 **The Martingale Property**: A process $\{Z_t\}$ is a martingale if $\mathbb{E}[Z_t \mid \mathcal{F}_s] = Z_s$ for all $s \le t$. This means that the best prediction of the future value is the current value.

**Step 1: State what we need to verify**
We need to check that $\mathbb{E}^{\mathbb{P}}[Z_2 \mid \mathcal{F}_1]=Z_1$ at both nodes.

**Step 2: Verify at the up node**
At node $u$, we computed:

$$\mathbb{E}^{\mathbb{P}}[Z_2 \mid \text{at node } u] = 0.6679$$

And we have:

$$Z_1(u) = 0.6679$$

Since $0.6679 = 0.6679$, the martingale property holds at the up node ✓

**Step 3: Verify at the down node**
At node $d$, we computed:

$$\mathbb{E}^{\mathbb{P}}[Z_2 \mid \text{at node } d] = 1.4982$$

And we have:

$$Z_1(d) = 1.4982$$

Since $1.4982 = 1.4982$, the martingale property holds at the down node ✓

**Step 4: Conclusion**
The martingale property is satisfied at both nodes, confirming that $\{Z_t\}$ is indeed a martingale under $\mathbb{P}$.

🎯 **Financial insight**: The martingale property of the Radon-Nikodym derivative is crucial for risk-neutral pricing. It ensures that the reweighting process is "fair" - the expected future reweighting equals the current reweighting, with no systematic bias.

**(e) Interpretation**

> 💡 **The Key Pattern**: The Radon-Nikodym derivative $Z$ is larger at nodes where the stock has performed poorly. This is the mathematical manifestation of risk-neutral pricing!

**Step 1: Identify the pattern**
Looking at our $Z_2$ values:
- $Z_2(dd) = 2.2450$ (largest): The worst-performing path gets the highest weight
- $Z_2(ud) = 1.0004$ and $Z_2(du) = 1.0004$ (middle): Mixed outcomes get moderate weight
- $Z_2(uu) = 0.4461$ (smallest): The best-performing path gets the lowest weight

**Step 2: Understand why this happens**
This pattern makes perfect sense because:

1. **Risk-neutral measure $\mathbb{Q}$** systematically downweights high-return scenarios
2. **Risk-neutral measure $\mathbb{Q}$** systematically upweights low-return scenarios
3. **The net effect** is to remove the risk premium, making the expected return equal to the risk-free rate

**Step 3: Connect to financial intuition**
- **High returns** (like $uu$): Investors prefer these, so they get downweighted under $\mathbb{Q}$
- **Low returns** (like $dd$): Investors dislike these, so they get upweighted under $\mathbb{Q}$
- **Mixed returns** (like $ud$, $du$): These get moderate treatment

**Step 4: The bottom line**
This reweighting process is exactly how we remove the risk premium from asset pricing. Instead of investors demanding higher expected returns for taking risk, we adjust the probabilities so that all assets have the same expected return (the risk-free rate).

🎯 **Real-world analogy**: Imagine you're a risk manager trying to price insurance. You need to adjust the probabilities of different scenarios so that the expected payout equals the premium collected, regardless of the risk level. The Radon-Nikodym derivative is your "adjustment factor" that makes this happen.

> ⚠️ **Common Mistakes - Watch Out!**
>
> **Mistake 1: Computing $Z_1$ by simple averaging without $\mathbb{P}$-weights**
> - ❌ Wrong: $Z_1(u) = \frac{Z_2(uu) + Z_2(ud)}{2} = \frac{0.4461 + 1.0004}{2} = 0.7233$
> - ✓ Right: $Z_1(u) = p \cdot Z_2(uu) + (1-p) \cdot Z_2(ud) = 0.6 \times 0.4461 + 0.4 \times 1.0004 = 0.6679$
> - Why tempting? Simple average seems natural
> - How to fix: Use conditional expectation with $\mathbb{P}$-probabilities as weights!
>
> **Mistake 2: Thinking $Z_1$ should equal $Z_2$ on average**
> - ❌ Wrong: Expecting all $Z$ values to be around 1
> - ✓ Right: $Z$ varies significantly (from 0.45 to 2.25 in our example)
> - Why tempting? We know $\mathbb{E}[Z]=1$, so values "should" be near 1
> - How to fix: $\mathbb{E}[Z]=1$ is the average across all paths, not individual values!
>
> **Mistake 3: Confusing forward and backward computation**
> - ❌ Wrong: Computing $Z_2$ from $Z_1$ (forward)
> - ✓ Right: Compute $Z_2$ from probabilities first, then $Z_1$ from $Z_2$ (backward martingale property)
> - Why tempting? We naturally think forward in time
> - How to fix: Terminal values → work backwards using martingale property
>
> **Mistake 4: Forgetting to verify $Z_0 = 1$**
> - ❌ Wrong: Stopping after computing $Z_1$ and $Z_2$
> - ✓ Right: Always verify $\mathbb{E}^{\mathbb{P}}[Z_1] = Z_0 = 1$
> - Why tempting? Seems like extra work
> - How to fix: Make it a habit - this is your normalization check!

**Real-World Example: NVDA Stock Over Two Quarters (Q1 2024)**

```
═══════════════════════════════════════════════════════════════════
SCENARIO: NVIDIA (NVDA) Options - AI Boom Era
═══════════════════════════════════════════════════════════════════

Setup:
  • Current price: $400 (Jan 2024)
  • Implied volatility: 45% (high due to AI hype)
  • Risk-free rate: 2% per quarter (≈8.2% annualized)
  • Tree parameters: u=1.20, d=0.90, p=0.60 — gives a per-quarter
    expected return of u·p + d·(1-p) - 1 = 8% under ℙ
    (≈36% annualized; aggressive but well below the AI-fueled
     realized 2024 NVDA performance)
  • Two quarters until June 2024 earnings

Scenario Tree (2 quarters):
                Q0: $400        Q1              Q2
                
Strong Growth:  (AI boom)       ↗ $480  ↗ $576 (uu: +44% total)
                                (20% up)  (20% up from Q1)
                                
Mixed 1:        (consolidate)   ↗ $480  ↘ $432 (ud: +8% total)
                                (20% up)  (10% down from Q1)
                                
Mixed 2:        (profit take)   ↘ $360  ↗ $432 (du: +8% total)
                                (10% down) (20% up from Q1)
                                
Decline:        (AI fade)       ↘ $360  ↘ $324 (dd: -19% total)
                                (10% down) (10% down from Q1)

═══════════════════════════════════════════════════════════════════
Historical Probabilities ℙ (Based on investor sentiment):
═══════════════════════════════════════════════════════════════════

Investors are OPTIMISTIC about AI growth!
                         1.00   ↗ 0.60  ↗ 0.36 (uu) [Most likely in investors' minds]
                                ↘ 0.40  ↗ 0.24 (ud)
                                        ↘ 0.24 (du)
                                        ↘ 0.16 (dd) [Least likely - "AI won't fail!"]

Expected return under ℙ:
E[S₂] = 0.36×576 + 0.24×432 + 0.24×432 + 0.16×324
      = 207.36 + 103.68 + 103.68 + 51.84 = $466.56
Return = (466.56 - 400)/400 = 16.64% over 2 quarters (= (1.08)² - 1)
       ≈ (1.1664)² - 1 = 36.05% annualized (compounded)
       Sanity check: per-quarter expected return is u·p + d·(1-p) - 1
       = 1.20·0.60 + 0.90·0.40 - 1 = 0.08, and (1.08)² = 1.1664 ✓

═══════════════════════════════════════════════════════════════════
Risk-Neutral Probabilities ℚ (For option pricing):
═══════════════════════════════════════════════════════════════════

Market makers price options MORE CONSERVATIVELY!
                         1.00   ↗ 0.40  ↗ 0.16 (uu) [Downweighted - AI might not sustain]
                                ↘ 0.60  ↗ 0.24 (ud)
                                        ↘ 0.24 (du)
                                        ↘ 0.36 (dd) [Upweighted - "What if AI fades?"]

Expected return under ℚ:
E[S₂] = 0.16×576 + 0.24×432 + 0.24×432 + 0.36×324 = $416.16
Return = (416.16 - 400)/400 = 4.04% over 2 quarters ≈ 8.2% annualized if r = 2% per quarter ✓

═══════════════════════════════════════════════════════════════════
Density Process Z (The Reweighting Magic):
═══════════════════════════════════════════════════════════════════

                1.00 (start)    ↗ 0.67  ↗ 0.44 (uu) 🔴 Best case: heavily discounted
                                ↘ 1.50  ↗ 1.00 (ud) 🔵 Mixed: roughly neutral
                                        ↘ 1.00 (du) 🔵 Mixed: roughly neutral
                                        ↘ 2.25 (dd) 🟢 Worst case: amplified

Interpretation for Options Traders:
──────────────────────────────
  • Call option K=$450: Pays only in (uu)
    - Under ℙ: 36% chance ITM
    - Under ℚ: 16% chance ITM
    - Price reflects ℚ probabilities → calls are priced lower than ℙ optimism suggests
    
  • Put option K=$350: Pays only in (dd)
    - Under ℙ: 16% chance ITM
    - Under ℚ: 36% chance ITM
    - Price reflects ℚ probabilities → puts are priced higher than ℙ suggests

═══════════════════════════════════════════════════════════════════
Why This Matters for Trading:
═══════════════════════════════════════════════════════════════════
```

1. **Implied Volatility Smile (caveat)**: Real NVDA options show a smile/smirk, but pure Girsanov reweighting does **not** produce one — changing only the drift while holding volatility $\sigma$ constant keeps the model log-normal with the same $\sigma$, so all strikes share one implied vol. The empirical smile comes from features this binomial model lacks (jumps, stochastic vol, fat tails). What the $\mathbb{Q}$-reweighting **does** match in direction:
   - OTM puts (strike USD 300) are observed to trade at higher implied vol — consistent with markets pricing extra mass on downside tails (the kind of pattern $Z_2(dd) = 2.25$ in this tree gestures at)
   - ATM options (strike USD 400) trade closer to baseline ATM vol
   - OTM calls (strike USD 500) typically trade at lower implied vol (right-tail less feared)
   - Treat these as observations the smile must explain, not derivations from this constant-volatility binomial

2. **Greeks behavior**: Delta depends on implied volatility, time, and (for spot deltas) the risk-free rate via $d_1$
   - For spot-ATM calls with $r \gt 0$: $d_1 = (r + \tfrac12\sigma^2)\sqrt{T}/\sigma \ge 0$, so delta $\ge 0.5$ always; delta is U-shaped in $\sigma$, hitting a minimum near $\sigma \approx \sqrt{2r}$ and increasing for both very high and very low vol
   - For spot deltas, the risk-free rate $r$ enters $d_1$ directly (the cancellation that makes drift "irrelevant" is the forward delta, not the spot delta)

3. **Hedging strategy**: Hedges use model-implied deltas (from vol), not $\mathbb{P}$ vs $\mathbb{Q}$ probabilities
   - Risk-neutral measure sets prices; hedge ratios come from sensitivities under the pricing model
   - This is why volatility, not drift, drives option values and hedges

```
Real Trade Example:
─────────────────
  Date: Jan 15, 2024
  Trade: Buy NVDA June 2024 $500 call for $45
  
  Using ℙ: "This is a steal! 36% chance to be ITM!"
  Using ℚ: "Fair price. Expected payoff = $45 discounted at r"
  
  Outcome: The call PRICE is set by ℚ, but your PROFIT depends on ℙ!
           That's why buying options is a bet on your ℙ vs market's ℚ.

═══════════════════════════════════════════════════════════════════
```

---

📌 **Key Takeaways - Exercise 14.4**

1. **Main Result**: The density process $\{Z_t\}$ evolves over time via the martingale property: $Z_t = \mathbb{E}^{\mathbb{P}}[Z_T \mid \mathcal{F}_t]$
2. **Why It Matters**: Shows how reweighting works dynamically - not just at maturity, but at every intermediate time
3. **Common Mistake**: Computing $Z_1$ without using $\mathbb{P}$-probabilities as weights in the conditional expectation
4. **Remember**: Always work backwards! Terminal $Z_T$ → intermediate $Z_t$ → verify $Z_0=1$
5. **Next Step**: Move from discrete trees to continuous normal distributions (Exercise 14.5)

---

<a id="exercise-14-5"></a>
### Exercise 14.5: Gaussian Case—Normal Shift ⭐⭐

📚 **Prerequisites**: [Exercise 14.4: Multi-period density process](#exercise-14-4)

**This exercise builds toward**: [Exercise 14.7: Deriving the correction term](ch14_solutions_c.md#exercise-14-7) | [Exercise 14.8: Verifying Brownian motion](ch14_solutions_c.md#exercise-14-8)

**Solution:**

> 💡 **The Big Picture**: This exercise shows how the Radon-Nikodym derivative works in the single-period Gaussian case with normal distributions. We'll see how shifting the mean of a normal distribution corresponds to a specific form of the Radon-Nikodym derivative. This is the foundation of the famous Girsanov theorem!

**Visual Intuition: Shifting a Normal Distribution**

```
Before diving into formulas, let's see what's happening:

═══════════════════════════════════════════════════════════════════
SIDE-BY-SIDE COMPARISON: ℙ vs ℚ
═══════════════════════════════════════════════════════════════════

Under ℙ: X ~ N(0,1)          │  Under ℚ: X ~ N(m,1)
(mean = 0, centered)         │  (mean = m, shifted right)
                             │
     ℙ density               │       ℚ density
        ▲                    │          ▲
   0.4 |    📊               │      0.4|       📊
       |   ╱ ╲               │         |      ╱ ╲
   0.3 |  ╱   ╲              │     0.3 |     ╱   ╲
       | ╱     ╲             │         |    ╱     ╲
   0.2 |╱       ╲            │     0.2 |   ╱       ╲
       |         ╲           │         |  ╱         ╲
   0.1 |          ╲___       │     0.1 | ╱           ╲___
       |              ╲___   │         |╱                ╲___
   ────┼───────────────────→ │     ────┼────────────────────→ x
      -3   -1   0   1   3    │        -3  -1   0  m  1   3
          ↑                   │                    ↑
       center at 0            │                center at m

═══════════════════════════════════════════════════════════════════
THE REWEIGHTING FUNCTION: Z(x) = exp(mx - m²/2)
═══════════════════════════════════════════════════════════════════

              Z(x) reweighting factor
                      ▲
                      │
         exp(m²/2)───┤        ╱───── (exponentially increasing for x > 0 if m > 0)
                      │      ╱
                      │     ╱
                    1─┼────╱────────  (crosses 1 at x = m/2)
                      │   ╱
                      │  ╱
                      │ ╱
                    0─┼╱─────────────→ x
                     -3  -1   0   1   3

Components:
  mx        : The "tilt" - increases linearly with x
  -m²/2     : The "correction" - ensures 𝔼[Z] = 1

How Z reweights (for m > 0):
  x << 0:  Z(x) → 0      [Downweight far left tail]
  x = 0:   Z(0) = exp(-m²/2) < 1  [Downweight center under ℙ]
  x = m:   Z(m) = exp(m²/2) > 1   [Upweight center under ℚ]
  x >> m:  Z(x) → ∞      [Upweight right tail]

Effect: Shifts probability mass from left to right by amount m
       The correction -m²/2 ensures total probability stays = 1
```

**Numerical Example with m = 1:**
```
At x = -1: Z(-1) = exp(-1 - 0.5) = exp(-1.5) ≈ 0.22 🔴 Downweight
At x =  0: Z(0)  = exp(0 - 0.5)  = exp(-0.5) ≈ 0.61 🔴 Downweight
At x =  1: Z(1)  = exp(1 - 0.5)  = exp(0.5)  ≈ 1.65 🟢 Upweight
At x =  2: Z(2)  = exp(2 - 0.5)  = exp(1.5)  ≈ 4.48 🟢 Upweight

Pattern: Moving from left (x < 0) to right (x > m), Z increases exponentially!
```

**(a) Write the densities explicitly**

**Step 1: Understand the setup**
We have two normal distributions with the same variance but different means:
- Under $\mathbb{P}$: $X \sim \mathcal{N}(0, 1)$ (mean 0, variance 1)
- Under $\mathbb{Q}$: $X \sim \mathcal{N}(m, 1)$ (mean $m$, variance 1)

**Step 2: Write the density under $\mathbb{P}$**
Under $\mathbb{P}$: $X \sim \mathcal{N}(0, 1)$

$$f_{\mathbb{P}}(x) = \frac{1}{\sqrt{2\pi}} \exp\left(-\frac{x^2}{2}\right)$$

**Step 3: Write the density under $\mathbb{Q}$**
Under $\mathbb{Q}$: $X \sim \mathcal{N}(m, 1)$

$$f_{\mathbb{Q}}(x) = \frac{1}{\sqrt{2\pi}} \exp\left(-\frac{(x-m)^2}{2}\right)$$

**Step 4: Interpret the difference**
The only difference between the two densities is the mean:
- $\mathbb{P}$: Centered at 0
- $\mathbb{Q}$: Centered at $m$

This is a "shift" of the distribution by amount $m$.

🎯 **Financial intuition**: In option pricing, this corresponds to changing the drift of a stock price process. The mean shift $m$ represents the change in the expected return when we move from the real-world measure to the risk-neutral measure.

**(b) Compute the Radon-Nikodym derivative**

**Step 1: Apply the definition**

$$Z(x) = \frac{f_{\mathbb{Q}}(x)}{f_{\mathbb{P}}(x)} = \frac{\exp\left(-\frac{(x-m)^2}{2}\right)}{\exp\left(-\frac{x^2}{2}\right)}$$

**Step 2: Simplify the ratio of exponentials**
When we divide exponentials, we subtract the exponents:

$$= \exp\left(-\frac{(x-m)^2}{2} + \frac{x^2}{2}\right)$$

**Step 3: Expand the squared term**

$$= \exp\left(-\frac{x^2 - 2mx + m^2}{2} + \frac{x^2}{2}\right)$$

**Step 4: Combine the terms**

$$= \exp\left(-\frac{x^2 - 2mx + m^2 - x^2}{2}\right)$$

**Step 5: Simplify**

$$= \exp\left(\frac{2mx - m^2}{2}\right) = \exp\left(mx - \frac{m^2}{2}\right)$$

**Step 6: Interpret the result**
The Radon-Nikodym derivative has the form:

$$Z(x) = \exp\left(mx - \frac{m^2}{2}\right)$$

This is a beautiful result! The reweighting factor depends on:
- $mx$: The "drift" term that shifts the mean
- $-\frac{m^2}{2}$: The "correction" term that ensures the expectation is 1

🎯 **Financial insight**: This is exactly the form that appears in the Girsanov theorem! The term $mx$ represents the drift change, and the term $-\frac{m^2}{2}$ is the correction that ensures the measure change is valid.

**(c) Verify $\mathbb{E}^{\mathbb{P}}[Z] = 1$**

**Step 1: Set up the expectation**

$$\mathbb{E}^{\mathbb{P}}[Z] = \int_{-\infty}^{\infty} Z(x) f_{\mathbb{P}}(x) dx$$

**Step 2: Substitute our expressions**

$$= \int_{-\infty}^{\infty} \exp\left(mx - \frac{m^2}{2}\right) \cdot \frac{1}{\sqrt{2\pi}} \exp\left(-\frac{x^2}{2}\right) dx$$

**Step 3: Combine the exponentials**

$$= \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{\infty} \exp\left(mx - \frac{m^2}{2} - \frac{x^2}{2}\right) dx$$

**Step 4: Complete the square**

$$= \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{\infty} \exp\left(-\frac{x^2 - 2mx + m^2}{2}\right) dx$$

**Step 5: Recognize the perfect square**

$$= \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{\infty} \exp\left(-\frac{(x-m)^2}{2}\right) dx$$

**Step 6: Use the fact that this is a normal density**
This is the integral of a $\mathcal{N}(m, 1)$ density, which equals 1. ✓

**Step 7: Why this works**
The key insight is that by completing the square, we transformed the integrand into a normal density with mean $m$. Since any normal density integrates to 1, the result follows.

🎯 **Financial insight**: This verification is crucial! It confirms that our Radon-Nikodym derivative is properly normalized. Without the correction term $-\frac{m^2}{2}$, the expectation would not equal 1, and we wouldn't have a valid probability measure.

**(d) Verify the change-of-measure formula**

**Step 1: Apply the change-of-measure formula**

$$\mathbb{E}^{\mathbb{Q}}[X] = \mathbb{E}^{\mathbb{P}}[XZ] = \int_{-\infty}^{\infty} x \cdot Z(x) \cdot f_{\mathbb{P}}(x) dx$$

**Step 2: Substitute our expressions**

$$= \int_{-\infty}^{\infty} x \cdot \exp\left(mx - \frac{m^2}{2}\right) \cdot \frac{1}{\sqrt{2\pi}} \exp\left(-\frac{x^2}{2}\right) dx$$

**Step 3: Combine the exponentials**

$$= \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{\infty} x \exp\left(mx - \frac{m^2}{2} - \frac{x^2}{2}\right) dx$$

**Step 4: Complete the square (same as part c)**

$$= \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{\infty} x \exp\left(-\frac{(x-m)^2}{2}\right) dx$$

**Step 5: Recognize this as the expectation under $\mathcal{N}(m, 1)$**
This is the expectation of $X$ under $\mathcal{N}(m, 1)$, which equals $m$. ✓

**Step 6: Verify the result**
We know that under $\mathbb{Q}$, $X \sim \mathcal{N}(m, 1)$, so $\mathbb{E}^{\mathbb{Q}}[X] = m$. The change-of-measure formula gives us the same result!

**Step 7: Interpret the result**
The change-of-measure formula successfully transforms the expectation from the original measure (where $X$ has mean 0) to the new measure (where $X$ has mean $m$).

🎯 **Financial insight**: This is the power of the change-of-measure approach! Instead of computing expectations under different measures directly, we can compute them under one measure by reweighting with the Radon-Nikodym derivative. This is exactly how risk-neutral pricing works in practice.

> 🧪 **Try it**: Let $m=0.3$. Compute $\mathbb{E}^{\mathbb{P}}[Z]$ and $\mathbb{E}^{\mathbb{P}}[XZ]$ explicitly using the derived $Z(x)$. Confirm they equal $1$ and $m$ respectively.

> ⚠️ **Common mistake**: Forgetting the $-\tfrac{1}{2}m^2$ term. Without it, $\mathbb{E}[Z]$ explodes above 1 and you do not have a valid density.

> 🎯 **Practitioner lens**: In equity models, the $m$-shift corresponds to altering the drift. The exponential tilting you derived is exactly the log-likelihood ratio underlying likelihood-based calibration and importance sampling.

**(e) Connection to Girsanov**

> 💡 **The Big Connection**: This exercise is the single-period Gaussian version of the famous Girsanov theorem! The form we derived is exactly what appears in continuous-time stochastic calculus.

**Step 1: Compare the forms**
- **Single-period Gaussian case**: $Z(x) = \exp(mx - \frac{m^2}{2})$ shifts mean from 0 to $m$
- **Girsanov case**: $Z_T = \exp(-\theta W_T - \frac{1}{2}\theta^2 T)$ shifts Brownian motion drift

**Step 2: Make the connection**
If we set $\theta = -m/\sqrt{T}$ and $W_T \sim \mathcal{N}(0, T)$, write the Girsanov $Z_T$ with its drift slot $-\theta = m/\sqrt{T}$ exposed:

$$Z_T = \exp\left(\frac{m}{\sqrt{T}} \cdot W_T - \frac{1}{2}\left(\frac{m}{\sqrt{T}}\right)^2 \cdot T\right)$$

Simplifying the correction term, $\tfrac{1}{2}(m/\sqrt{T})^2 \cdot T = \tfrac{1}{2} m^2 \cdot \tfrac{T}{T} = \tfrac{m^2}{2}$:

$$Z_T = \exp\left(\frac{m}{\sqrt{T}} W_T - \frac{m^2}{2}\right)$$

**Step 3: Transform to standard normal**
With $X = W_T/\sqrt{T} \sim \mathcal{N}(0, 1)$, this becomes:

$$Z_T = \exp(mX - \frac{m^2}{2})$$

**Step 4: Recognize the match**
This is exactly our $Z(x)$! The Girsanov theorem is the continuous-time generalization of this normal shift.

**Step 5: Understand the significance**
The Girsanov theorem tells us that:
- **Single-period Gaussian case**: We can shift the mean of a normal distribution by reweighting
- **Continuous-time case**: We can shift the drift of a Brownian motion by reweighting

Both use the same mathematical structure: an exponential reweighting factor with a drift term and a correction term.

🎯 **Financial insight**: This connection is crucial for understanding option pricing! The Girsanov theorem allows us to change the drift of stock price processes from the real-world drift (which includes risk premiums) to the risk-free rate (for risk-neutral pricing). The mathematical structure is identical to what we've seen in this single-period Gaussian case.

> ⚠️ **Common Mistakes - Watch Out!**
>
> **Mistake 1: Forgetting the correction term $-\frac{m^2}{2}$**
> - ❌ Wrong: $Z(x) = \exp(mx)$
> - ✓ Right: $Z(x) = \exp(mx - \frac{m^2}{2})$
> - Why tempting? The drift term $mx$ seems sufficient
> - How to fix: Without $-\frac{m^2}{2}$, $\mathbb{E}[Z] \neq 1$ and you don't have a valid measure!
> - Test: Always verify $\mathbb{E}^{\mathbb{P}}[Z] = 1$
>
> **Mistake 2: Thinking variance changes under measure change**
> - ❌ Wrong: Believing both mean and variance change
> - ✓ Right: Only the mean shifts, variance stays 1
> - Why tempting? Both parameters appear in the normal distribution
> - How to fix: Girsanov changes drift, not diffusion. Variance = volatility structure, which is unchanged!
>
> **Mistake 3: Getting the sign of $m$ backwards**
> - ❌ Wrong: To shift mean from 0 to $m$, use $Z = \exp(-mx - \frac{m^2}{2})$
> - ✓ Right: To shift mean from 0 to $m$, use $Z = \exp(mx - \frac{m^2}{2})$
> - Why tempting? The algebra is tricky
> - How to fix: Check! $\mathbb{E}^{\mathbb{Q}}[X] = \mathbb{E}^{\mathbb{P}}[X \cdot Z]$ should equal $m$

**Real-World Application: Volatility Smile Adjustment**

In options markets, implied volatility often varies with strike price (the "volatility smile"). While this exercise shifts the mean, similar techniques are used to adjust distributions:

```
Example: Equity Index Options
- Historical returns: μ_hist = 10% annually
- Risk-free rate: r = 3%
- Volatility: σ = 20% (so σ² = 0.04)

Under ℙ (real world):
Annual return X ~ N(0.10, 0.20²) approximately

Under ℚ (risk-neutral):
Need X ~ N(0.03, 0.20²)

Shift needed: Δ = 0.10 - 0.03 = 0.07 (downward shift of the mean)

Radon-Nikodym derivative (general formula for shifting μ → μ - Δ
with variance σ² unchanged — Z is no longer the unit-variance form
because here σ² = 0.04 ≠ 1):

  Z(x) = exp( (-Δ/σ²)·(x - μ)  -  Δ²/(2σ²) )

Plug in μ = 0.10, Δ = 0.07, σ² = 0.04:

  -Δ/σ²    = -0.07/0.04   = -1.75
  Δ²/(2σ²) = 0.0049/0.08  =  0.06125

  Z(x) = exp( -1.75·(x - 0.10) - 0.06125 )

Sanity checks (both must hold for Z to be a valid density):
  𝔼^ℙ[Z]  = 1       ✓  (normalization)
  𝔼^ℙ[XZ] = 0.03    ✓  (matches new ℚ-mean)

This shifts probability mass downward, creating the pessimistic
risk-neutral world needed for no-arbitrage pricing.

Note: The simple Z(x) = exp(mx - m²/2) form derived in part (b)
assumes σ = 1. For general σ, both the slope and the correction
must be rescaled by σ² — that's what produced the -1.75 and
-0.06125 above.

Key insight: Options are priced as if the market will underperform
by exactly the risk premium (μ - r = 7% in this example).
```

---

📌 **Key Takeaways - Exercise 14.5**

1. **Main Result**: Shifting mean by $m$ requires $Z(x) = \exp(mx - \frac{m^2}{2})$, where the correction term ensures $\mathbb{E}[Z]=1$
2. **Why It Matters**: This is the single-period Gaussian (finite-dimensional) version of Girsanov's theorem - the continuous version works identically
3. **Common Mistake**: Omitting the $-\frac{m^2}{2}$ correction term (without it, $Z$ doesn't define a valid measure)
4. **Remember**: Measure changes affect drift (mean), not volatility (variance). This is fundamental!
5. **Next Step**: Understand why the density process is always a martingale (Exercise 14.6)

---

<a id="exercise-14-6"></a>
### Exercise 14.6: Density Process—Martingale Property from Tower Law ⭐⭐

**Solution:**

> 💡 **The Big Picture**: This exercise proves that the Radon-Nikodym derivative process $\{Z_t\}$ is a martingale under the original measure $\mathbb{P}$. This is a fundamental result that connects measure theory to martingale theory, and it's crucial for understanding how risk-neutral pricing works in continuous time.

**(a) Prove $Z_0 = 1$**

**Step 1: Apply the definition of the density process**

$$Z_0 = \mathbb{E}^{\mathbb{P}}[Z_T \mid \mathcal{F}_0]$$

**Step 2: Use the law of total expectation**
Since $\mathcal{F}_0$ contains no information (it's the trivial $\sigma$-algebra), we have:

$$Z_0 = \mathbb{E}^{\mathbb{P}}[Z_T \mid \mathcal{F}_0] = \mathbb{E}^{\mathbb{P}}[Z_T]$$

**Step 3: Use the definition of Radon-Nikodym derivative**
The last equality follows from the definition of Radon-Nikodym derivative:

$$\mathbb{E}^{\mathbb{P}}[Z_T] = \int Z_T d\mathbb{P} = \int d\mathbb{Q} = 1$$

**Step 4: Interpret the result**
This confirms that the density process starts at 1, which makes sense because:
- At time 0, we haven't observed any information yet
- The expected reweighting factor over the entire period must be 1
- This ensures that the transformed measure is a valid probability measure

🎯 **Financial insight**: This normalization is essential for risk-neutral pricing. It ensures that when we reweight scenarios, we don't create or destroy probability mass - we just redistribute it to remove risk premiums.

**(b) Prove that $\{Z_t\}$ is a $\mathbb{P}$-martingale**

**Step 1: State what we need to prove**
For $s \le t$, we need to show:

$$\mathbb{E}^{\mathbb{P}}[Z_t \mid \mathcal{F}_s] = Z_s$$

**Step 2: Use the definition of the density process**

$$Z_t = \mathbb{E}^{\mathbb{P}}[Z_T \mid \mathcal{F}_t]$$

So we need to show:

$$\mathbb{E}^{\mathbb{P}}[\mathbb{E}^{\mathbb{P}}[Z_T \mid \mathcal{F}_t] \mid \mathcal{F}_s] = \mathbb{E}^{\mathbb{P}}[Z_T \mid \mathcal{F}_s]$$

**Step 3: Apply the tower property**
The tower property (also called the law of iterated expectations) states that:

$$\mathbb{E}[\mathbb{E}[X \mid \mathcal{G}] \mid \mathcal{H}] = \mathbb{E}[X \mid \mathcal{H}]$$

whenever $\mathcal{H} \subseteq \mathcal{G}$.

**Step 4: Apply to our case**
Since $\mathcal{F}_s \subseteq \mathcal{F}_t$, the tower property gives:

$$\mathbb{E}^{\mathbb{P}}[\mathbb{E}^{\mathbb{P}}[Z_T \mid \mathcal{F}_t] \mid \mathcal{F}_s] = \mathbb{E}^{\mathbb{P}}[Z_T \mid \mathcal{F}_s] = Z_s$$

**Step 5: Conclusion**
Therefore, $\{Z_t\}$ is a $\mathbb{P}$-martingale.

**Step 6: Interpret the result**
This is a beautiful result! The Radon-Nikodym derivative process is a martingale under the original measure. This means:
- The expected future reweighting equals the current reweighting
- There's no systematic bias in the reweighting process
- The process is "fair" in the sense that it doesn't favor any particular direction

🎯 **Financial insight**: The martingale property of the Radon-Nikodym derivative is crucial for risk-neutral pricing. It ensures that the reweighting process is consistent over time and doesn't introduce any arbitrage opportunities.

**(c) Explain $Z_t \gt 0$ and the meaning of $Z_t$**

**Step 1: Prove $Z_t \gt 0$**
$\mathbb{Q} \sim \mathbb{P}$ (equivalence) forces $\frac{d\mathbb{Q}}{d\mathbb{P}} \gt 0$ almost surely by the definition of equivalence (the two measures must agree on null sets, so the density cannot vanish on a $\mathbb{P}$-positive set). Then by the standard conditional-expectation property for strictly-positive integrable random variables ($X \gt 0$ a.s. and integrable $\implies$ $\mathbb{E}[X \mid \mathcal{G}] \gt 0$ a.s.):

$$Z_t = \mathbb{E}^{\mathbb{P}}[Z_T \mid \mathcal{F}_t] \gt 0 \quad \text{a.s.}$$

**Step 2: Interpret strict positivity**
This is what *equivalence* requires:
- If $Z_t = 0$ on some set $A$ with $\mathbb{P}(A) \gt 0$, then $\mathbb{Q}(A) = 0$ — measures would disagree on null sets
- Equivalence demands $\mathbb{P}(A) = 0 \iff \mathbb{Q}(A) = 0$, which forces $Z_t \gt 0$
- The chapter (§14.2) makes this explicit: positivity of $Z_t$ is the equivalence condition

**Step 3: What $Z_t$ actually is**
- **$Z_T$**: The Radon-Nikodym derivative $\frac{d\mathbb{Q}}{d\mathbb{P}}$ — a random variable that reweights $\mathbb{P}$-scenarios to recover $\mathbb{Q}$-expectations
- **$Z_t = \mathbb{E}^{\mathbb{P}}[Z_T \mid \mathcal{F}_t]$**: Its $\mathcal{F}_t$-conditional expectation — the "best guess of the final density given information up to time $t$"
- In this particular discrete binomial setting $Z_t$ also happens to coincide with a cumulative product of one-period likelihood ratios, but the general definition is the conditional-expectation form

**Step 4: Connect to financial intuition**
Think of $Z_t$ as the current "best estimate" of the path-dependent density we will end up with at $T$, given what we already know. As information arrives, this estimate is updated — exactly the martingale dynamic established in part (b).

🎯 **Financial insight**: Strict positivity of $Z_t$ is what prevents the risk-neutral measure from "losing" probability mass on $\mathbb{P}$-possible outcomes. Without it, hedges built under $\mathbb{Q}$ could be blind to events $\mathbb{P}$ assigns positive probability to.

**Visual: The Tower Property in Action**

```
The tower property is like a "telescoping" expectation:

═══════════════════════════════════════════════════════════════════
TIME EVOLUTION OF INFORMATION AND EXPECTATIONS
═══════════════════════════════════════════════════════════════════

t=0          t=s          t=t          t=T
 |            |            |            |
 │            │            │            │
 │  ℱ₀       │  ℱ_s       │  ℱ_t      │  ℱ_T
 │  (no      │  (some     │  (more    │  (all
 │   info)   │   info)    │   info)   │   info)
 │            │            │            │
 Z₀ ═══════► Z_s ════════► Z_t ═══════► Z_T
 1.000        ???          ???          actual RN derivative

═══════════════════════════════════════════════════════════════════
NESTED SIGMA-ALGEBRAS: ℱ₀ ⊆ ℱ_s ⊆ ℱ_t ⊆ ℱ_T
═══════════════════════════════════════════════════════════════════

Information accumulates:
ℱ₀: {∅, Ω}                      [Know nothing yet]
ℱ_s: {Did stock go up or down?} [Some history]
ℱ_t: {Path from 0 to t}         [More history]
ℱ_T: {Complete realized path}   [Everything revealed]

═══════════════════════════════════════════════════════════════════
MARTINGALE PROPERTY AT EACH STEP
═══════════════════════════════════════════════════════════════════

𝔼[Z_t | ℱ_s] = Z_s    (for s < t)
     ▲         ▲
     │         │
 Future value  │
 (unknown)     Current value
               (known given ℱ_s)

Translation: "Given what I know now (ℱ_s), the best predictor 
             of future Z_t is the current Z_s"

═══════════════════════════════════════════════════════════════════
TOWER PROPERTY: The "Collapsing" Effect
═══════════════════════════════════════════════════════════════════

Start with:  𝔼[Z_T | ℱ_t]  = Z_t    (definition of Z_t)

Take conditional expectation given ℱ_s:

  𝔼[𝔼[Z_T | ℱ_t] | ℱ_s] = 𝔼[Z_t | ℱ_s]
        ↓
    (Tower property)
        ↓
  = 𝔼[Z_T | ℱ_s]  = Z_s    (definition of Z_s)

Diagram:
  
  Z_T ──────► 𝔼[Z_T | ℱ_t] = Z_t ──────► 𝔼[Z_t | ℱ_s] = Z_s
  actual      (average over           (average over
  value       future given ℱ_t)       future given ℱ_s)
              
  The double expectation "collapses" to a single expectation:
  
  𝔼[𝔼[Z_T | ℱ_t] | ℱ_s] = 𝔼[Z_T | ℱ_s]
      inner ↑              simplified!
      outer ↑

═══════════════════════════════════════════════════════════════════
Financial interpretation:
═══════════════════════════════════════════════════════════════════

- Z_T: Total reweighting factor at maturity
- Z_t: Expected reweighting given info at time t
- Z_s: Expected reweighting given info at time s
- Tower law: Earlier expectation absorbs later one

Intuition: "If I average over tomorrow, then average over today,
           it's the same as just averaging over today directly"
```

**(d) Connection to pricing**

> 💡 **The Key Insight**: The martingale property of $Z_t$ is what makes risk-neutral pricing work! Without it, we'd have inconsistent prices and arbitrage opportunities.

**Step 1: No arbitrage condition**
If $Z_t$ weren't a martingale, we could construct arbitrage opportunities by trading at different times. The martingale property ensures that the reweighting process is "fair" and doesn't favor any particular time.

**Step 2: Consistent pricing formula**
For any derivative with payoff $V_T$ at time $T$, the price at time $t$ is:

$$V_t = e^{-r(T-t)}\mathbb{E}^{\mathbb{Q}}[V_T \mid \mathcal{F}_t] = e^{-r(T-t)}\mathbb{E}^{\mathbb{P}}[V_T Z_T \mid \mathcal{F}_t]$$

**Step 3: Tower property ensures consistency**
The martingale property ensures that:

$$\mathbb{E}^{\mathbb{P}}[V_T Z_T \mid \mathcal{F}_t] = \mathbb{E}^{\mathbb{P}}[\mathbb{E}^{\mathbb{P}}[V_T Z_T \mid \mathcal{F}_s] \mid \mathcal{F}_t]$$

for $t \le s \le T$, maintaining consistency in pricing across time.

**Step 4: What would happen without the martingale property?**
Without the martingale property, we could have different prices for the same derivative depending on when we compute the expectation, leading to arbitrage opportunities.

**Step 5: Real-world example**
Imagine you're pricing a call option:
- **With martingale property**: The price is consistent whether you compute it at time 0, time 1, or any intermediate time
- **Without martingale property**: You might get different prices at different times, creating arbitrage opportunities

🎯 **Financial insight**: The martingale property of the Radon-Nikodym derivative is the mathematical foundation of no-arbitrage pricing. It ensures that derivative prices are consistent across time and don't create opportunities for risk-free profit.

> ✅ **Quick sanity checks**
- Strict positivity: $Z_t \gt 0$ a.s. (required for equivalence of $\mathbb{P}$ and $\mathbb{Q}$)
- Normalization: $\mathbb{E}^{\mathbb{P}}[Z_T]=1$
- Martingale: $\mathbb{E}^{\mathbb{P}}[Z_t \mid \mathcal{F}_s]=Z_s$

> 🧪 **Try it**: Take a two-element filtration sequence ($\mathcal{F}_0, \mathcal{F}_1$) with first-step $\mathbb{P}$-probabilities $p, 1-p$ on the up/down nodes, and let $Z_T$ take values $a$ on the up branch and $b$ on the down branch with $a, b \gt 0$ and $\mathbb{E}^{\mathbb{P}}[Z_T] = pa + (1-p)b = 1$. Compute $Z_1(u) = a$, $Z_1(d) = b$, and verify $\mathbb{E}^{\mathbb{P}}[Z_1] = Z_0 = 1$ numerically (e.g., with $p = 0.6$, $a = 0.5$, $b = 1.75$).

---

📌 **Key Takeaways - Exercise 14.6**

1. **Main Result**: The density process $\{Z_t\}$ is always a $\mathbb{P}$-martingale by the tower property of conditional expectation
2. **Why It Matters**: This ensures consistent, arbitrage-free pricing across all times - not just at maturity
3. **Common Mistake**: Forgetting that $Z_t$ is a martingale under $\mathbb{P}$ (the original measure), not $\mathbb{Q}$
4. **Remember**: Three key properties: $Z_0=1$ (normalization), $Z_t \gt 0$ a.s. (strict positivity / equivalence), $\mathbb{E}[Z_t \mid \mathcal{F}_s]=Z_s$ (martingale)
5. **Next Step**: Derive the explicit form in continuous time (Girsanov theorem, Part C)

---

## 📋 Part B Quick Reference Card

| Concept | Formula/Property | When to Use |
|---------|------------------|-------------|
| **Density Process Evolution** | $Z_t = \mathbb{E}^{\mathbb{P}}[Z_T \mid \mathcal{F}_t]$ | Computing $Z$ at intermediate times |
| **Martingale Property** | $\mathbb{E}^{\mathbb{P}}[Z_t \mid \mathcal{F}_s] = Z_s$ | Verifying consistency over time |
| **Normalization** | $Z_0 = 1$, $\mathbb{E}^{\mathbb{P}}[Z_T] = 1$ | Checking valid probability measure |
| **Normal Shift** | $Z(x) = \exp(mx - \frac{m^2}{2})$ | Continuous case, shifting distributions |
| **Tower Property** | $\mathbb{E}[\mathbb{E}[X \mid \mathcal{G}] \mid \mathcal{H}] = \mathbb{E}[X \mid \mathcal{H}]$ | Proving martingale properties |
| **Inverse Relationship** | $Z$ ↑ when outcomes ↓ | Understanding reweighting pattern |

---

## ✅ Self-Check: Do You Understand Part B?

Before moving to Part C, make sure you can answer these questions:

**Conceptual Understanding:**
- [ ] How does the density process $Z_t$ evolve over multiple time periods?
- [ ] Why must $Z_t$ be a martingale under $\mathbb{P}$?
- [ ] What role does the correction term $-\frac{m^2}{2}$ play in the normal shift?
- [ ] How does the tower property ensure consistent pricing?

**Computational Skills:**
- [ ] Can you compute $Z_2$ at terminal nodes and work backwards to find $Z_1$ and $Z_0$?
- [ ] Can you derive the Radon-Nikodym derivative for a normal shift?
- [ ] Can you verify $\mathbb{E}^{\mathbb{P}}[Z]=1$ for a given density?
- [ ] Can you apply the tower property to prove martingale properties?

**Financial Intuition:**
- [ ] Why does $Z$ increase when stock prices decrease?
- [ ] How does measure change affect mean but not variance?
- [ ] Why is the martingale property crucial for no-arbitrage pricing?
- [ ] What's the connection between discrete trees and continuous Girsanov?

**If you answered "no" to any question, review the relevant exercises before proceeding to Part C.**

---

## 🎯 What's Next in Part C?

You've mastered density processes in discrete and Gaussian cases! Next, you'll learn:
- How to derive the famous $-\frac{1}{2}\theta^2 t$ correction term using Itô's lemma (Exercise 14.7)
- How to verify that transformed Brownian motion is still Brownian (Exercise 14.8)
- How the market price of risk emerges and transforms stock SDEs (Exercise 14.9)
- The stochastic exponential and its beautiful properties (Exercise 14.10)

**[Continue to Part C: Girsanov Theorem Derivation →](ch14_solutions_c.md)**

---

**📋 [← Back to Chapter Outline](../chapters/CHAPTER_OUTLINE.md) | [Next Part: Part C →](ch14_solutions_c.md)**
