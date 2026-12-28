# Chapter 1: Calculus Review & Functions for Stochastic Processes

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [Ch 2 →](ch02_statistical_foundations.md) | [💡 Solutions](../solutions/ch01_solutions_a.md)

**⏱️ Reading Time**: 1-2 hours  
**📊 Difficulty**: 
- Conceptual: ⭐⭐☆☆☆ (review material with some extensions)
- Mathematical: ⭐☆☆☆☆ (basic calculus and algebra)
- Implementation: ⭐☆☆☆☆ (straightforward computations)
- Production: ⭐☆☆☆☆ (foundational, no production concerns)

**🎯 Career Relevance**: 
- **Quant Researcher**: Essential - Foundation for all stochastic work and interview preparation
- **Quant Trader**: Useful - Background for understanding model behavior and limitations
- **Quant Developer**: Important - Computational patterns and numerical methods used throughout
- **Model Risk**: Awareness - Conceptual foundation for validation and model assessment

**Prerequisites**: 
- Undergraduate calculus (derivatives, integrals, Taylor series)
- Basic probability (random variables, expectation)

## Required Mathematical Background

- Undergraduate calculus (derivatives, integrals, Taylor series)
- Real analysis basics (limits, continuity, convergence)

## Required Concepts

- Limits and continuity: $\lim_{x\to a} f(x) = f(a)$
- Derivatives: $f'(x) = \lim_{h\to 0} \frac{f(x+h)-f(x)}{h}$

**After this chapter, you can claim on your CV**:
- "Applied calculus review and function theory to understand path properties of stochastic processes"
- "Implemented numerical methods for functions with bounded and quadratic variation"

---

## Table of Contents
- [Fast Path (10 minutes)](#fast-path-10-minutes)
- [Chapter Overview](#chapter-overview)
- [Section 1.1: Continuous and Differentiable Functions](#section-1-1-continuous-and-differentiable-functions)
- [Section 1.2: Right and Left-Continuous Functions](#section-1-2-right-and-left-continuous-functions)
- [Section 1.3: Functions of Bounded Variation](#section-1-3-functions-of-bounded-variation)
- [Section 1.4: Quadratic Variation Preview](#section-1-4-quadratic-variation-preview)
- [Summary](#summary)
- [📋 Quick Reference Card](#quick-reference-card-chapter-1-calculus-review-fun)
- [Exercises](#exercises)
- [Solutions](#solutions)
- [Appendix: Technical Details](#appendix-technical-details)

---

## Fast Path (10 minutes)

If you only have a short window, aim to internalize these points (then skim the **📋 Quick Reference Card** near the end for interview/production checks):

- **Continuity vs differentiability**: continuity means “no jumps”; differentiability means “locally linear.” Many stochastic paths are continuous but *not* differentiable.
- **Càdlàg paths**: the standard regularity for jump processes—**right-continuous with left limits**. Jumps are captured by $\Delta f(t) = f(t) - f(t-)$.
- **Total variation** controls whether classical Riemann–Stieltjes integration behaves well. Brownian motion has **infinite total variation**, so classical integration fails.
- **Quadratic variation** is the key “escape hatch”: smooth functions have $\langle f \rangle_t = 0$, but Brownian motion has $\langle W \rangle_t = t$.
- The rule-of-thumb **$dW^2 = dt$** is why Itô’s lemma has an extra second-derivative term (the famous $\tfrac{1}{2}\sigma^2$ correction in Black–Scholes).

## Chapter Overview

Welcome to the mathematical foundation of stochastic calculus! This chapter might seem like a review of basic calculus, but every concept we'll cover has a direct connection to why we need a completely different type of calculus for financial modeling.

Think of this chapter as building the mathematical "vocabulary" that allows us to understand why classical calculus breaks down when we try to model stock prices, interest rates, and other financial quantities that evolve randomly over time.

**Why does this matter?** Here's the central paradox of quantitative finance:

> **The Paradox**: Stock prices appear continuous when you look at them (no sudden jumps from \$100 to \$200), yet they're too irregular to differentiate. Classical calculus requires smooth functions, but financial data is anything but smooth!

When we model a stock price $S(t)$ as a Brownian-driven diffusion, we're dealing with a function that:
- ✓ Is **continuous** (no jumps in the diffusion model — jumps are added separately, e.g. via Poisson processes in jump-diffusion models)
- ✗ Is **nowhere differentiable** (too jagged - zoom in anywhere and you still see wiggles)
- ✗ Has **infinite variation** (too much "wiggling" for Riemann-Stieltjes integration)
- ✓ Has **non-zero quadratic variation** (this is the key that unlocks everything!)

By the end of this chapter, you'll understand:
1. Why these properties make classical calculus **mathematically impossible** to apply
2. How quadratic variation provides the **escape route** that makes stochastic calculus work
3. Why the Black-Scholes formula has that mysterious $\frac{1}{2}\sigma^2$ term (spoiler: it comes from $dW^2 = dt$)

## Section 1.1: Continuous and Differentiable Functions

### The Problem (Motivation)

Imagine you're a quantitative analyst trying to model Apple's stock price over time. You want to use calculus to understand how the price changes, but you quickly run into problems.

**The fundamental question**: Can we use ordinary calculus to analyze stock price movements?

To answer this, we need to understand what types of functions we can work with using classical calculus, and what happens when we try to apply these tools to financial data.

### The Intuition (Before Math)

Think of a function as a path traced by a moving point. In classical calculus, we work with "smooth" paths that we can:
- Follow without lifting our pen (continuous)
- Find the slope at any point (differentiable)
- Approximate with straight lines (Taylor series)

**What we're trying to capture**: The mathematical properties that make functions "well-behaved" for classical analysis.

**Visual aid**: Imagine drawing a curve on paper. If you can draw it without lifting your pen, it's continuous. If you can also draw a tangent line at every point, it's differentiable.

### The Mathematics (Formal Treatment)

**Definition (Continuity)**: A function $f$ is **continuous** at a point $a$ if:

$$
\lim_{x \to a} f(x) = f(a)
$$

**Definition (Differentiability)**: A function $f$ is **differentiable** at a point $a$ if the limit:

$$
f'(a) = \lim_{h \to 0} \frac{f(a+h) - f(a)}{h}
$$

exists and is finite.

**Key Properties**:
1. **Differentiability implies continuity**: If $f$ is differentiable at $a$, then $f$ is continuous at $a$
2. **Continuity does not imply differentiability**: A function can be continuous but not differentiable
3. **Mean Value Theorem**: If $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$, then there exists $c \in (a,b)$ such that $f(b) - f(a) = f'(c)(b-a)$.

**Why it works**: These properties allow us to use calculus tools like derivatives and integrals.

### Example (Concrete Application)

**Worked Example**: Let's analyze the function $f(x) = |x|$ at $x = 0$.

- **Continuity**: $\lim_{x \to 0} |x| = 0 = f(0)$, so $f$ is continuous at $0$
- **Differentiability**: 
  - From the right: $\lim_{h \to 0^+} \frac{|h| - |0|}{h} = \lim_{h \to 0^+} \frac{h}{h} = 1$
  - From the left: $\lim_{h \to 0^-} \frac{|h| - |0|}{h} = \lim_{h \to 0^-} \frac{-h}{h} = -1$
  - Since the left and right limits differ, the derivative does not exist at $0$

**Conclusion**: The absolute value function is continuous everywhere but fails to be differentiable at the "corner" point $x = 0$.

**Try It**: What about $f(x) = x^2$ at $x = 0$? Is it continuous? Differentiable?

*Hint: Both should be true - verify by computing the limits. This is a "smooth" function unlike the absolute value.*

### Financial Application

**Real-world usage**: In finance, we often encounter functions that are continuous but not differentiable, and even functions that are outright discontinuous:
- **Vanilla option payoffs**: $f(S) = \max(S-K, 0)$ is continuous but not differentiable at $S = K$ (a "kink")
- **Digital (binary) option payoffs**: A cash-or-nothing call paying \$1 if $S_T \gt K$ and \$0 otherwise has a *discontinuous* payoff at $S = K$
- **Stock-price paths in models**: Brownian-driven models give paths that are continuous in time but nowhere differentiable (too jagged)

**Practical considerations**: The non-differentiability of financial functions is why we need stochastic calculus - classical derivatives don't exist!

**Numerical example**: 
- Consider a call option with strike $K = 100$
- Payoff function: $f(S) = \max(S-100, 0)$
- At $S = 100$: left derivative = 0, right derivative = 1
- Classical derivative doesn't exist at the strike price

### Common Pitfalls

> **⚠️ Watch out for**:
> - Confusing continuity with differentiability
> - Assuming all continuous functions are differentiable
> - Forgetting that differentiability is a stronger condition than continuity

### Cross-References

**Prerequisites**: Basic calculus
**Used in**: [Brownian Motion](ch07_brownian_motion_path_properties.md#section-7-2-path-properties-10-pages) (Ch 7.2), [Stochastic Integration](ch08_stochastic_integration.md#section-8-2-simple-processes-and-step-functions-8-pages) (Ch 8.2)
**See also**: [Right-Continuous Functions](#section-1-2-right-and-left-continuous-functions) (Ch 1.2) - the next concept we'll need

### Connection to Next Section

We've seen that continuity and differentiability are the foundation of classical calculus. But in finance, we need to model **discontinuous events** - stock prices that jump when news is announced, option prices that change at dividend dates, and interest rates that shift at policy announcements.

This motivates our next topic: **right-continuous functions**, which give us a rigorous way to handle jumps while maintaining enough structure for mathematical analysis.

---

## Section 1.2: Right and Left-Continuous Functions

### The Problem (Motivation)

Now that we understand basic continuity, we need to think about a special type of continuity that's crucial for stochastic processes. In finance, we often deal with functions that have "jumps" - sudden changes in value.

Consider this scenario: You're modeling a stock price that jumps up by \$5 when good news is announced. The price is \$100 before the announcement and \$105 after. How do we model this mathematically?

**The key insight**: We need functions that can have jumps, but in a controlled way. This is exactly what right-continuous functions capture.

### The Intuition (Before Math)

Think of càdlàg functions as functions that may be smooth, constant, or wiggly between isolated jumps, with the jumps "well-behaved."

**What we're trying to capture**:
- Functions that can have sudden jumps
- Each individual jump has finite size, and jump locations are at most *countably many*
- At every point, the right-hand limit equals the function value (the "right-continuous" half), and a left-hand limit also exists (the "left-limit" half)

**Visual aid**: Imagine a staircase where you can jump up or down at countably many step points; the function is continuous to the right at each step and has a well-defined value just before. (Infinitely many jumps in a bounded interval *are* allowed — e.g., a sequence of shrinking jumps at $1, 1/2, 1/3, \ldots$ accumulating at $0$ — provided the one-sided limits still exist at every point.)

### The Mathematics (Formal Treatment)

**Definition (Right-Continuity)**: A function $f$ is **right-continuous** at a point $a$ if:

$$
\lim_{x \to a^+} f(x) = f(a)
$$

A function $f$ is **left-continuous** at a point $a$ if:

$$
\lim_{x \to a^-} f(x) = f(a)
$$

**Definition**: A function is **càdlàg** (continue à droite, limite à gauche) if it is right-continuous and has left limits at every point.

**Key Properties**:
1. **Jump discontinuities**: At a jump point $t$, we have:
   - $f(t+) = \lim_{s \to t^+} f(s)$ (right limit)
   - $f(t-) = \lim_{s \to t^-} f(s)$ (left limit)
   - Jump size: $\Delta f(t) = f(t) - f(t-)$
   - Note: For càdlàg functions, $f(t) = f(t+)$, so $\Delta f(t) = f(t+) - f(t-)$
2. **Countable jumps**: A càdlàg function can have at most countably many jumps (possibly infinitely many in a finite interval, as long as one-sided limits exist everywhere)
3. **Only jump-type discontinuities**: A càdlàg function cannot have an oscillatory discontinuity (e.g., $\sin(1/x)$ near $x = 0$); every discontinuity is a "clean" jump where both one-sided limits exist

**Why it works**: This structure captures the "controlled randomness" we see in financial markets — sudden changes that are individually finite and at most countably many in number, with one-sided limits at every point.

### Example (Concrete Application)

**Worked Example**: Consider the function:

$$
f(t) = \begin{cases}
0 & \text{if } t \lt 1 \\
2 & \text{if } t = 1 \\
3 & \text{if } t \gt 1
\end{cases}
$$

Let's check continuity at $t = 1$:
- **Right limit**: $\lim_{t \to 1^+} f(t) = 3$
- **Left limit**: $\lim_{t \to 1^-} f(t) = 0$
- **Function value**: $f(1) = 2$
- **Discontinuity size** (gap between one-sided limits): $f(1+) - f(1-) = 3 - 0 = 3$

**Analysis**: 
- The function value at $t = 1$ is $f(1) = 2$
- The right limit is $f(1+) = 3$
- The left limit is $f(1-) = 0$
- Since $f(1+) = 3 \neq f(1) = 2$, this function is **not** right-continuous at $t = 1$

**Making it right-continuous**: To make this function right-continuous (càdlàg), we would redefine:

$$
f(t) = \begin{cases}
0 & \text{if } t \lt 1 \\
3 & \text{if } t \geq 1
\end{cases}
$$

Now $f(1) = 3 = f(1+)$, so it's right-continuous. In financial applications, we typically use this right-continuous convention: when a stock price jumps at an announcement, we use the post-jump value at that instant.
The jump size is $\Delta f(1) = f(1) - f(1-) = 3 - 0 = 3$.

**Try It**: Is the function $g(t) = \lfloor t \rfloor$ (floor function) right-continuous? Left-continuous?

**Hint:** Think about what happens at integer values. For example, at $t = 2$, we have $\lfloor 2^- \rfloor = 1$ but $\lfloor 2 \rfloor = 2$. Which limit matches the function value?

### Financial Application

**Real-world usage**: Càdlàg functions are fundamental in finance because:
- **Stock prices**: Can jump at news announcements, but are continuous between jumps
- **Portfolio values**: Jump when trades are executed
- **Option prices**: Jump at dividend dates
- **Interest rates**: Can have sudden changes at policy announcements

**Practical considerations**: In reality, we can't observe prices continuously - we see discrete samples. But the mathematical model assumes we can observe the right-continuous version.

**Numerical example**:
- Stock price: $S_0 = 100$ before earnings
- After earnings announcement: $S_1 = 110$ (10% jump)
- Model: $S(t) = 100$ for $t \lt 1$, $S(t) = 110$ for $t \geq 1$
- This is a càdlàg function with jump at $t = 1$

### Common Pitfalls

> **⚠️ Watch out for**:
> - Confusing right-continuous with continuous
> - Forgetting that càdlàg functions can have jumps
> - Assuming all discontinuities are jumps

### Cross-References

**Prerequisites**: [Continuous Functions](#section-1-1-continuous-and-differentiable-functions) (Ch 1.1)
**Used in**: [Stochastic Processes](ch07_brownian_motion_path_properties.md#section-7-1-definition-and-construction-8-pages) (Ch 7.1), [Stochastic Integration](ch08_stochastic_integration.md#section-8-1-why-we-need-stochastic-integrals-6-pages) (Ch 8.1)
**See also**: [Bounded Variation](#section-1-3-functions-of-bounded-variation) (Ch 1.3) - how we measure the "wiggliness"

### Connection to Next Section

Right-continuous functions allow us to model **controlled jumps** in financial processes. But there's a deeper question: how much can a function "wiggle" between those jumps? 

Some functions oscillate so wildly that standard integration techniques fail. This leads us to the concept of **bounded variation** - a measure of how much total up-and-down movement a function has. This concept is crucial because:
- Functions with bounded variation work nicely with Riemann-Stieltjes integration
- Brownian motion has **unbounded** variation, forcing us to develop new integration theory
- Trading strategies with high variation are expensive to implement due to transaction costs

---

## Section 1.3: Functions of Bounded Variation

### The Problem (Motivation)

This is where things get really interesting! We've seen that functions can be continuous and even have controlled jumps. But now we need to understand how "wiggly" a function is - how much it oscillates.

In finance, this is crucial because it determines whether we can use ordinary integration. If a function wiggles too much, Riemann integration fails, and we need more sophisticated tools.

**The fundamental question**: How do we measure the "total wiggle" of a function, and why does this matter for integration?

### The Intuition (Before Math)

Think of variation as measuring how much a function "wiggles" up and down.

**What we're trying to capture**:
- The total amount a function oscillates
- Whether this total is finite or infinite
- How this relates to whether we can integrate the function

**Visual aid**: Imagine a function that goes up and down. The variation measures the total absolute change in the value (sum of vertical ups and downs), regardless of sign. A very wiggly function has high variation.

### The Mathematics (Formal Treatment)

**Definition (Variation / Bounded Variation)**: The **variation** of a function $f$ over an interval $[a,b]$ is:

$$
V_f([a,b]) = \sup \sum_{i=1}^n |f(t_i) - f(t_{i-1})|
$$

where the supremum is taken over all partitions $a = t_0 \lt t_1 \lt \cdots \lt t_n = b$.

If $V_f([a,b]) \lt \infty$, we say $f$ has **bounded variation** on $[a,b]$.

**Jordan Decomposition Theorem**: Any function of bounded variation can be written as the difference of two non-decreasing functions:

$$
f(t) = g(t) - h(t)
$$

where $g$ and $h$ are non-decreasing.

**Key Properties**:
1. **Monotone functions have bounded variation**: if $f$ is non-decreasing on $[a,b]$, then $V_f([a,b]) = f(b) - f(a)$; more generally, for any monotone $f$, $V_f([a,b]) = |f(b) - f(a)|$.
2. **Absolutely continuous functions**: if $f$ is absolutely continuous on $[a,b]$, then $f'$ exists a.e., $f' \in L^1([a,b])$, and
   $V_f([a,b]) = \int_a^b |f'(t)| dt$.

   In particular, if $f$ is continuously differentiable on $[a,b]$, this identity holds.
3. **Pure-jump càdlàg functions**: if $f$ is constant between countably many jumps, then
   $V_f([a,b]) = \sum_{t \in [a,b]} |\Delta f(t)|$,
   where the sum is over the (at most countable) set of jump times.

**Why it works**: Bounded variation ensures that the function is "well-behaved" enough for Riemann-Stieltjes integration to work.

### Example (Concrete Application)

**Worked Example**: Let's compute the variation of $f(x) = x^2$ on $[0,2]$.

Since $f'(x) = 2x$ is continuous, we can use the integral formula:

$$
V_f([0,2]) = \int_0^2 |2x| dx = \int_0^2 2x dx = [x^2]_0^2 = 4
$$

**Try It**: What's the variation of $f(x) = |x|$ on $[-1,1]$?

**Hint:** Break into two intervals where $f$ is differentiable: $[-1, 0]$ and $[0, 1]$. On the first interval $f(x) = -x$, and on the second $f(x) = x$. Compute the variation on each piece and add them up.

### Financial Application

**Real-world usage**: Variation is crucial in finance because:
- **Portfolio rebalancing**: How much trading is needed to maintain a strategy
- **Transaction costs**: Higher variation means more trading costs
- **Risk management**: Variation measures the "activity" of a process

**Practical considerations**: In reality, we can't rebalance continuously - there are transaction costs. High variation strategies are expensive to implement.

**Numerical example**:
- Portfolio value: $V(t) = 100 + 10t + 5\sin(t)$
- Over $[0,2\pi]$, $V$ is continuously differentiable with $V'(t) = 10 + 5\cos(t)$
- By the formula for absolutely continuous functions: $V_{V}([0,2\pi]) = \int_0^{2\pi} |10 + 5\cos(t)| dt$

- Since $10 + 5\cos(t) \geq 10 - 5 = 5 \gt 0$ for all $t$, we have $|10 + 5\cos(t)| = 10 + 5\cos(t)$
- Therefore: $V_{V}([0,2\pi]) = \int_0^{2\pi} (10 + 5\cos(t)) dt = \left[10t + 5\sin(t)\right]_0^{2\pi} = 20\pi$

- This measures the total "activity" of the portfolio over the interval

### Common Pitfalls

> **⚠️ Watch out for**:
> - Confusing variation with variance (statistical concept)
> - Forgetting that variation measures total movement, not net change
> - Assuming all functions have bounded variation

### Cross-References

**Prerequisites**: [Continuous Functions](#section-1-1-continuous-and-differentiable-functions) (Ch 1.1), [Right-Continuous Functions](#section-1-2-right-and-left-continuous-functions) (Ch 1.2)
**Used in**: [Brownian Motion](ch07_brownian_motion_path_properties.md#section-7-3-quadratic-variation-of-brownian-motion-15-pages) (Ch 7.3), [Stochastic Integration](ch08_stochastic_integration.md#section-8-1-why-we-need-stochastic-integrals-6-pages) (Ch 8.1)
**See also**: [Quadratic Variation](#section-1-4-quadratic-variation-preview) (Ch 1.4) - the next concept we'll need

### Connection to Next Section

Bounded variation tells us whether a function is "calm enough" for classical Riemann-Stieltjes integration. But here's the bombshell: **Brownian motion has infinite variation**, making classical integration impossible!

Yet somehow we still need to integrate with respect to Brownian motion to model finance. The resolution comes from **quadratic variation** - instead of measuring $\sum |f(t_i) - f(t_{i-1})|$ (first-order), we measure $\sum (f(t_i) - f(t_{i-1}))^2$ (second-order).

For smooth functions, squaring makes the sum go to zero. But for Brownian motion, the quadratic variation is **non-zero and equals time**. This remarkable fact - that $dW^2 = dt$ - is the foundation of Itô calculus and the reason option pricing formulas have that mysterious $\frac{1}{2}\sigma^2$ term.

---

## Section 1.4: Quadratic Variation Preview

### The Problem (Motivation)

Here's where we get to the heart of why classical calculus fails for stochastic processes! We've seen that functions can have bounded variation, but there's another type of variation that's even more important for stochastic calculus.

**The fundamental insight**: For smooth functions, quadratic variation is zero. But Brownian motion has non-zero quadratic variation, and this is why classical calculus breaks down.

### The Intuition (Before Math)

Think of quadratic variation as measuring the "second-order wiggle" of a function.

**What we're trying to capture**:
- How much a function wiggles when we square the changes
- Why this matters for stochastic processes
- The connection to the famous $dW^2 = dt$ rule

**Visual aid**: Imagine a function so jagged that, on a partition of mesh $\Delta t$, each increment scales like $\sqrt{\Delta t}$ rather than $\Delta t$. Squaring gives terms of order $\Delta t$, and there are about $1/\Delta t$ of them, so the sum stays $O(1)$ instead of vanishing — exactly what happens for Brownian motion. (For a smooth function, increments scale like $\Delta t$, squared terms are $O((\Delta t)^2)$, and the sum vanishes.)

### The Mathematics (Formal Treatment)

**Definition (Quadratic Variation)**: The **quadratic variation** of a function $f$ over an interval $[0,t]$ is:

$$
\langle f \rangle_t = \lim_{|\Pi| \to 0} \sum_{i=1}^n (f(t_i) - f(t_{i-1}))^2
$$

where $\Pi$ is a partition of $[0,t]$ and $|\Pi|$ is the mesh size.

**Key Properties**:
1. **Smooth functions have zero quadratic variation**: if $f$ is continuously differentiable on $[0,t]$ (or, more generally, Lipschitz, or of bounded variation and continuous), then $\langle f \rangle_t = 0$
2. **Brownian motion has non-zero quadratic variation**: $\langle W \rangle_t = t$ (in $L^2$, and almost surely along any refining sequence of partitions)
3. **The fundamental rule**: $dW^2 = dt$ (not zero!)

**Why this matters**: This is why we need Itô calculus - the classical chain rule fails because $dW^2 \neq 0$.

### Example (Concrete Application)

**Worked Example**: Let's compute the quadratic variation of $f(t) = t$ on $[0,1]$ to see why smooth functions have zero quadratic variation.

**Step 1**: Set up a partition. For any partition $0 = t_0 \lt t_1 \lt \cdots \lt t_n = 1$, the quadratic variation sum is:

$$
\sum_{i=1}^n (f(t_i) - f(t_{i-1}))^2 = \sum_{i=1}^n (t_i - t_{i-1})^2
$$

**Step 2**: Bound the sum. Each term satisfies $(t_i - t_{i-1}) \leq |\Pi|$ where $|\Pi| = \max_i(t_i - t_{i-1})$ is the mesh size. Therefore:

$$
\sum_{i=1}^n (t_i - t_{i-1})^2 \leq |\Pi| \sum_{i=1}^n (t_i - t_{i-1}) = |\Pi| \cdot [t_n - t_0] = |\Pi| \cdot 1
$$

**Step 3**: Take the limit. The sum is non-negative (each term is squared), and the upper bound from Step 2 vanishes as we refine the partition:

$$
0 \leq \langle f \rangle_1 = \lim_{|\Pi| \to 0} \sum_{i=1}^n (t_i - t_{i-1})^2 \leq \lim_{|\Pi| \to 0} |\Pi| = 0
$$

**Conclusion**: By the squeeze, the quadratic variation is zero for $f(t) = t$.

**Key insight**: For any differentiable function, the increments $f(t_i) - f(t_{i-1}) \approx f'(\xi_i)(t_i - t_{i-1})$ are proportional to the interval length. When we square them, we get terms of order $(t_i - t_{i-1})^2$, which vanish as the mesh goes to zero.

**The Brownian motion contrast**: For Brownian motion $W(t)$, the increments are of order $\sqrt{t_i - t_{i-1}}$ (not linearly proportional). When squared, they give $(t_i - t_{i-1})$, which sums to $t$ and does **not** vanish!

**Try It**: What's the quadratic variation of $f(t) = t^2$ on $[0,1]$? Can you show it's also zero?

**Hint:** Use a uniform partition and compute $\sum_{i=1}^n (t_i^2 - t_{i-1}^2)^2$. The key is showing this sum behaves like $1/n$ and goes to zero as $n \to \infty$.

### Financial Application

**Real-world usage**: Quadratic variation is fundamental in finance because:
- **Volatility**: The quadratic variation of log stock prices measures volatility
- **Itô's lemma**: The $dW^2 = dt$ rule is why we get the extra $\frac{1}{2}\sigma^2$ term
- **Risk management**: Quadratic variation measures the "risk" of a process

**Practical considerations**: In practice, we estimate quadratic variation from high-frequency data. This is how we measure realized volatility.

**Numerical example** (geometric Brownian motion):
- Stock price: $S(t) = S_0 \exp\big((\mu - \tfrac{1}{2}\sigma^2) t + \sigma W(t)\big)$ — the standard form, in which $\mathbb{E}[S(t)] = S_0 e^{\mu t}$
- Log price: $\log S(t) = \log S_0 + (\mu - \tfrac{1}{2}\sigma^2) t + \sigma W(t)$
- Quadratic variation of log price: $\langle \log S \rangle_t = \sigma^2 t$ (the drift terms are smooth, so they contribute zero)
- This is why volatility appears in option pricing formulas!

### Common Pitfalls

> **⚠️ Watch out for**:
> - Confusing quadratic variation with variance
> - Forgetting that smooth functions have zero quadratic variation
> - Not understanding why $dW^2 = dt$ matters

### Cross-References

**Prerequisites**: [Bounded Variation](#section-1-3-functions-of-bounded-variation) (Ch 1.3)
**Used in**: [Brownian Motion](ch07_brownian_motion_path_properties.md#section-7-3-quadratic-variation-of-brownian-motion-15-pages) (Ch 7.3), [Itô's Lemma](ch09_ito_lemma_applications.md#section-9-1-itôs-lemma---one-dimension) (Ch 9.1)
**See also**: [Stochastic Integration](ch08_stochastic_integration.md#section-8-1-why-we-need-stochastic-integrals-6-pages) (Ch 8.1) - why we need new integration theory

---

## Summary

### Key Takeaways

This chapter established why we need stochastic calculus by showing where classical calculus breaks down:

- ✅ **Continuous functions** are the foundation, but not all continuous functions are differentiable
  - *Financial insight*: Stock prices are continuous but nowhere differentiable
  
- ✅ **Right-continuous (càdlàg) functions** can have controlled jumps and are fundamental to stochastic processes
  - *Financial insight*: Models stock prices that jump at news announcements but are continuous between events
  
- ✅ **Bounded variation** measures the "total wiggle" and determines whether Riemann-Stieltjes integration works
  - *Critical limitation*: Brownian motion has **unbounded variation**, making classical integration impossible
  
- ✅ **Quadratic variation** is zero for smooth functions but **non-zero for Brownian motion**
  - *The breakthrough*: $\langle W \rangle_t = t$ (or $dW^2 = dt$) is why Itô calculus works
  - *Financial payoff*: This is where the $\frac{1}{2}\sigma^2$ term in Black-Scholes comes from
  
- ✅ **Classical calculus fails** for stochastic processes because of non-zero quadratic variation
  - *The resolution*: We need Itô's lemma (Ch 9) instead of the classical chain rule

### The Big Picture

Here's the story arc of this chapter:

1. **Smooth functions** (differentiable) → Classical calculus works → But stock prices aren't smooth!
2. **Continuous functions** → Broad enough to *model* prices → But Brownian-type continuous paths are still non-differentiable
3. **Càdlàg functions** → Can handle jumps → Closer to reality
4. **Bounded variation** → Determines if we can integrate → Brownian motion has unbounded variation 😱
5. **Quadratic variation** → The escape route! → Non-zero for BM, enabling Itô calculus 🎉

### What's Next

- **Chapter 2**: [Statistical Foundations →](ch02_statistical_foundations.md) - We'll learn the key probability distributions used in finance and how to estimate parameters from data
- **Related Topics**: [Brownian Motion](ch07_brownian_motion_path_properties.md) (Ch 7) - The specific stochastic process that drives most financial models

### Final Thoughts

You've now mastered the mathematical foundation that explains **why we need stochastic calculus**! These concepts might seem abstract, but they're the building blocks for everything that follows.

**The key insight**: Classical calculus assumes functions are smooth (differentiable), but the Brownian-driven processes used in finance are:
- Continuous (no jumps, in the diffusion regime)
- Nowhere differentiable (too jagged/rough)
- Have **non-zero quadratic variation** (the game-changer!)

This is why we need the sophisticated tools of stochastic calculus to properly model financial markets. The non-zero quadratic variation ($dW^2 = dt$) is the mathematical foundation for:
- Itô's lemma and the extra $\frac{1}{2}\sigma^2$ term
- Why volatility matters in option pricing
- The Black-Scholes PDE's second derivative term
- Why continuous-time hedging works

**What you've learned**:
1. Function types (continuous, differentiable, càdlàg)
2. Bounded variation and why Brownian motion has unbounded variation
3. Quadratic variation and why $\langle W \rangle_t = t \neq 0$ changes everything
4. Why classical integration fails for stochastic processes

**Next**: In Chapter 2, we'll learn the probability distributions that are essential for quantitative finance, including the normal and lognormal distributions that appear in the Black-Scholes model, plus practical parameter estimation techniques.

---

## 📋 Quick Reference Card — Chapter 1: Calculus Review & Functions for Stochastic Processes

### 🎯 Five Must-Knows

1. **Quadratic Variation**: $\langle f \rangle_T = \lim_{\|\Pi\| \to 0} \sum_{i=1}^{n} [f(t_i) - f(t_{i-1})]^2$  
   Measures "roughness" of a path; zero for smooth functions, non-zero for Brownian motion → See [§1.4](#section-1-4-quadratic-variation-preview)

2. **Bounded Variation**: A function has bounded variation if $V[f] = \sup_{\Pi} \sum_{i=1}^{n} |f(t_i) - f(t_{i-1})| \lt \infty$  
   Sufficient for Riemann-Stieltjes integration; Brownian motion has infinite variation → See [§1.3](#section-1-3-functions-of-bounded-variation)

3. **Càdlàg Functions**: Right-continuous with left limits (French: continue à droite, limite à gauche)  
   Standard regularity for jump processes; allows at most countably many jumps but no oscillatory discontinuities → See [§1.2](#section-1-2-right-and-left-continuous-functions)

4. **Continuity ≠ Differentiability**: Brownian motion is continuous everywhere but differentiable nowhere  
   Classical calculus requires differentiability; stochastic calculus handles non-differentiable paths → See [§1.1](#section-1-1-continuous-and-differentiable-functions)

5. **Riemann-Stieltjes Integration**: $\int_0^T f(t) dg(t) = \lim_{\|\Pi\| \to 0} \sum_{i=1}^{n} f(t_i^*) [g(t_i) - g(t_{i-1})]$  
   Extends Riemann integration; requires $g$ to have bounded variation (fails for Brownian motion) → See [§1.3](#section-1-3-functions-of-bounded-variation)

---

### ⚠️ Three Common Pitfalls

1. **Confusing variation types**: Total variation $V[f]$ measures total absolute movement (sum of $|f(t_i) - f(t_{i-1})|$); quadratic variation $\langle f \rangle$ measures roughness (sum of squared increments)  
   → **Fix**: Smooth ($C^1$) functions on a closed interval have finite $V[f]$ and zero $\langle f \rangle$; Brownian motion has infinite $V[W]$ and finite $\langle W \rangle_T = T$

2. **Assuming continuity implies differentiability**: Weierstrass function is continuous everywhere, differentiable nowhere  
   → **Fix**: Continuity is about "no jumps"; differentiability requires smooth tangent lines

3. **Misunderstanding partition limits**: Quadratic variation limit depends on mesh size $\|\Pi\| \to 0$, not just $n \to \infty$  
   → **Fix**: Use uniform partitions or ensure max subinterval length goes to zero

---

### 💡 Three Interview Questions

1. **Why is Brownian motion not differentiable?**  
   **Answer**: Brownian motion's increments scale like $\sqrt{\Delta t}$, so the difference quotient $(W_{t+h} - W_t)/h$ has order $1/\sqrt{h}$ and blows up as $h \to 0$. Equivalently, paths have **infinite total variation** on every interval (and *non-zero* quadratic variation, $\langle W \rangle_t = t$, which finite-variation paths cannot have), so no finite derivative $dW_t/dt$ exists. The paths are too "jagged" at all scales—zooming in reveals more roughness, not smoothness.

2. **What is quadratic variation and why does it matter?**  
   **Answer**: Quadratic variation $\langle f \rangle_T$ is the limit of squared increments as partition mesh goes to zero. For Brownian motion, $\langle W \rangle_T = T$ (non-zero!), which enables Itô calculus and explains the $\frac{1}{2}\sigma^2$ term in Black-Scholes.

3. **Explain the càdlàg property in one sentence.**  
   **Answer**: Càdlàg functions are right-continuous with left limits, allowing at most countably many jumps (as in Poisson and pure-jump Lévy processes) while ruling out oscillatory discontinuities.

---

### ✓ Two Production Checks

1. **Path Continuity Check**: When simulating Brownian motion with step $\Delta t$, verify the *typical* increment size: the empirical standard deviation of $W_{t_i} - W_{t_{i-1}}$ across $i$ should be $\approx \sqrt{\Delta t}$  
   If increments scale like $\Delta t$ instead of $\sqrt{\Delta t}$, paths are too smooth (wrong model). Note: $\max_i |W_{t_i} - W_{t_{i-1}}|$ grows like $\sqrt{2 \Delta t \log n}$, so use the *typical* (RMS) scale, not the maximum, as the diagnostic.

2. **Quadratic Variation Convergence**: For Brownian path on $[0,T]$, compute $\sum_{i=1}^{n} [W(t_i) - W(t_{i-1})]^2$ with $n=100, 1000, 10000$  
   Should converge to $T$. The Monte Carlo deviation has standard error $\sqrt{2/n} \cdot T$ (so roughly 4.5% relative error at $n=1000$, 1.4% at $n=10000$); systematic biases beyond this indicate simulation errors.

---

### 🔗 Related Chapters

- [Ch 7: Brownian Motion & Path Properties](ch07_brownian_motion_path_properties.md) — Rigorous treatment of nowhere-differentiable continuous paths
- [Ch 8: Stochastic Integration](ch08_stochastic_integration.md) — Extends Riemann-Stieltjes to Itô integral using quadratic variation
- [Ch 9: Itô's Lemma](ch09_ito_lemma_applications.md) — The $\frac{1}{2}\sigma^2$ correction term comes from non-zero quadratic variation

---

**Print-Friendly**: This card designed for single-page printing or mobile reference.

---

## References

- Lawler, *Stochastic Calculus: An Introduction* — bounded variation and the quadratic variation of Brownian motion.
- *Introduction to Stochastic Calculus with Applications* — quadratic variation definition (stochastic-calculus version) and why smooth/finite-variation functions have zero quadratic variation.
- Kozdron, *Lectures on Stochastic Calculus with Applications to Finance* — intuition-first discussion of path regularity and “why classical calculus breaks.”
- *Introduction to Stochastic Differential Equations for Finance* — Brownian motion scaling intuition used throughout finance.

---

## Exercises

### Exercise 1: Continuity and Differentiability
Show that the function $f(x) = x^2$ is both continuous and differentiable at $x = 0$. Compute $f'(0)$.

### Exercise 2: Non-Differentiable Continuous Function
Consider the function $f(x) = |x|$. Show that it is continuous at $x = 0$ but not differentiable at $x = 0$.

### Exercise 3: Right-Continuous Function
Define the function:

$$
g(t) = \begin{cases}
0 & \text{if } t \lt 0 \\
1 & \text{if } t \geq 0
\end{cases}
$$

Show that $g$ is right-continuous at $t = 0$ but not left-continuous.

### Exercise 4: Bounded Variation
Compute the variation of $f(x) = x^3$ on the interval $[0,1]$.

### Exercise 5: Quadratic Variation of Linear Function
Show that the quadratic variation of $f(t) = at + b$ on any interval is zero.

### Exercise 6: Jump Function
Consider the function:

$$
h(t) = \begin{cases}
0 & \text{if } t \lt 1 \\
2 & \text{if } t = 1 \\
3 & \text{if } t \gt 1
\end{cases}
$$

Compute the jump size at $t = 1$.

### Exercise 7: Variation of Piecewise Linear Function
Compute the variation of:

$$
f(x) = \begin{cases}
x & \text{if } 0 \leq x \leq 1 \\
2-x & \text{if } 1 \lt x \leq 2
\end{cases}
$$

on the interval $[0,2]$.

### Exercise 8: Quadratic Variation of Quadratic Function
Compute the quadratic variation of $f(t) = t^2$ on $[0,1]$.

### Exercise 9: Financial Application
Consider a stock price that jumps from $S_0 = 100$ to $S_1 = 110$ at time $t = 1$. Model this as a right-continuous function and compute the jump size.

### Exercise 10: Variation and Integration
Show that if $f$ is differentiable with $f'$ continuous, then:

$$
V_f([a,b]) = \int_a^b |f'(t)| dt
$$

### Exercise 11: Quadratic Variation Limit
For the function $f(t) = t$, show that:

$$
\lim_{n \to \infty} \sum_{i=1}^n \left(\frac{i}{n} - \frac{i-1}{n}\right)^2 = 0
$$

### Exercise 12: Càdlàg Function Properties
Prove that a càdlàg function can have at most countably many discontinuities.

### Exercise 13: Variation of Exponential Function
Compute the variation of $f(x) = e^x$ on the interval $[0,1]$.

### Exercise 14: Financial Motivation
Explain why the quadratic variation of Brownian motion being non-zero is crucial for option pricing.

### Exercise 15: Advanced: Variation of Trigonometric Function
Compute the variation of $f(x) = \sin(x)$ on the interval $[0, \pi]$.

**Note**: Complete, detailed solutions to all exercises are available in the [Solutions Manual](../solutions/ch01_solutions_a.md).

---

## Solutions

**Note**: Solutions to all exercises are available in [Chapter 1 Solutions →](../solutions/ch01_solutions_a.md)

---
## Appendix: Technical Details

### Advanced Function Theory

For readers interested in the rigorous foundations:

**Lipschitz Functions**: A function $f$ is Lipschitz if there exists $L \gt 0$ such that $|f(x) - f(y)| \leq L|x - y|$ for all $x, y$. Lipschitz functions are differentiable almost everywhere.

**Absolutely Continuous Functions**: A function $f$ is absolutely continuous if for every $\epsilon \gt 0$, there exists $\delta \gt 0$ such that for any finite collection of disjoint intervals $(a_i, b_i)$ with $\sum (b_i - a_i) \lt \delta$, we have $\sum |f(b_i) - f(a_i)| \lt \epsilon$.

**Functions of Bounded Variation**: The space of functions of bounded variation on $[a,b]$ is a Banach space with the norm $\|f\|_{BV} = |f(a)| + V_f([a,b])$.

### Proofs

**Jordan Decomposition**: Any function of bounded variation can be written as $f = g - h$ where $g$ and $h$ are non-decreasing. Concretely, take $g(x) = V_f([a,x])$ and $h(x) = V_f([a,x]) - f(x)$; both are non-decreasing in $x$, and $g(x) - h(x) = f(x)$.

**Quadratic Variation of Smooth Functions**: If $f$ is differentiable with $f'$ continuous, then $\langle f \rangle_t = 0$. This follows from the fact that $(f(t_i) - f(t_{i-1}))^2 = (f'(\xi_i)(t_i - t_{i-1}))^2$ for some $\xi_i \in (t_{i-1}, t_i)$, and the sum goes to zero as the mesh size goes to zero.

### Advanced Topics

**Stochastic Processes**: The concepts in this chapter are the foundation for understanding stochastic processes, which we'll develop in Chapter 7. Brownian motion is continuous but nowhere differentiable, has infinite variation, but finite quadratic variation.

**Integration Theory**: The failure of Riemann–Stieltjes integration *with respect to* a process of non-zero quadratic variation (such as Brownian motion) motivates the need for stochastic integration, which we'll study in Chapter 8.

**Itô Calculus**: The non-zero quadratic variation of Brownian motion is why we need Itô's lemma instead of the classical chain rule, which we'll explore in Chapter 9.
