# Chapter 1: Solutions to Exercises
# Calculus Review & Functions for Stochastic Processes

**📖 [← Back to Chapter 1](../chapters/ch01_calculus_review_functions.md) | [Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)**

---

## Quick Navigation

Jump to exercise:
- [Exercise 1: Continuity and Differentiability](#exercise-1)
- [Exercise 2: Non-Differentiable Continuous Function](#exercise-2)
- [Exercise 3: Right-Continuous Function](#exercise-3)
- [Exercise 4: Bounded Variation](#exercise-4)
- [Exercise 5: Quadratic Variation of Linear Function](#exercise-5)
- [Exercise 6: Jump Function](#exercise-6)
- [Exercise 7: Variation of Piecewise Linear Function](#exercise-7)
- [Exercise 8: Quadratic Variation of Quadratic Function](#exercise-8)
- [Exercise 9: Financial Application](#exercise-9)
- [Exercise 10: Variation and Integration](#exercise-10)
- [Exercise 11: Quadratic Variation Limit](#exercise-11)
- [Exercise 12: Càdlàg Function Properties](#exercise-12)
- [Exercise 13: Variation of Exponential Function](#exercise-13)
- [Exercise 14: Financial Motivation](#exercise-14)
- [Exercise 15: Variation of Trigonometric Function](#exercise-15)

---

<a id="exercise-1"></a>
## Exercise 1: Continuity and Differentiability

**Question**: Show that the function $f(x) = x^2$ is both continuous and differentiable at $x = 0$. Compute $f'(0)$.

**Solution**:

**Continuity at $x = 0$**:

We need to show that $\lim_{x \to 0} f(x) = f(0)$.

$$\lim_{x \to 0} x^2 = 0 = f(0)$$

Therefore, $f$ is continuous at $x = 0$.

**Differentiability at $x = 0$**:

We compute the derivative using the definition:

$$f'(0) = \lim_{h \to 0} \frac{f(0+h) - f(0)}{h} = \lim_{h \to 0} \frac{h^2 - 0}{h} = \lim_{h \to 0} \frac{h^2}{h} = \lim_{h \to 0} h = 0$$

Therefore, $f$ is differentiable at $x = 0$ with $f'(0) = 0$.

**Verification**: We can verify this using the power rule: $f(x) = x^2 \Rightarrow f'(x) = 2x \Rightarrow f'(0) = 0$. ✓

**Financial interpretation**: A quadratic payoff function is smooth at the origin, unlike the absolute value function. This smoothness is important for derivatives trading, as it means small changes in the underlying don't cause sudden jumps in option deltas.

---

<a id="exercise-2"></a>
## Exercise 2: Non-Differentiable Continuous Function

**Question**: Consider the function $f(x) = |x|$. Show that it is continuous at $x = 0$ but not differentiable at $x = 0$.

**Solution**:

**Continuity at $x = 0$**:

We need to verify that $\lim_{x \to 0} |x| = f(0) = 0$.

- For $x \gt 0$: $|x| = x$, so $\lim_{x \to 0^+} |x| = 0$
- For $x \lt 0$: $|x| = -x$, so $\lim_{x \to 0^-} |x| = 0$

Since both one-sided limits exist and equal $f(0) = 0$, the function is continuous at $x = 0$.

**Non-differentiability at $x = 0$**:

We check if the derivative exists by computing the limit:

$$f'(0) = \lim_{h \to 0} \frac{|h| - |0|}{h} = \lim_{h \to 0} \frac{|h|}{h}$$

- **Right derivative**: 

$$\lim_{h \to 0^+} \frac{|h|}{h} = \lim_{h \to 0^+} \frac{h}{h} = 1$$

- **Left derivative**: 

$$\lim_{h \to 0^-} \frac{|h|}{h} = \lim_{h \to 0^-} \frac{-h}{h} = -1$$

Since the left and right derivatives differ ($-1 \neq 1$), the derivative does not exist at $x = 0$.

**Geometric interpretation**: The function has a "corner" or "kink" at $x = 0$, which means there's no unique tangent line.

**Financial example**: This is exactly the payoff structure of a long straddle (buying both a call and put at the same strike). The payoff is $|S - K|$, which has no derivative at $S = K$.

---

<a id="exercise-3"></a>
## Exercise 3: Right-Continuous Function

**Question**: Define the function

$$
g(t) = \begin{cases}
0 & \text{if } t \lt 0 \\\\
1 & \text{if } t \geq 0
\end{cases}.
$$

Show that $g$ is right-continuous at $t = 0$ but not left-continuous.

**Solution**:

**Right-continuity at $t = 0$**:

For right-continuity, we need: $\lim_{t \to 0^+} g(t) = g(0)$

- Right limit: $\lim_{t \to 0^+} g(t) = \lim_{t \to 0^+} 1 = 1$
- Function value: $g(0) = 1$

Since $\lim_{t \to 0^+} g(t) = 1 = g(0)$, the function is right-continuous at $t = 0$. ✓

**Left-continuity at $t = 0$**:

For left-continuity, we would need: $\lim_{t \to 0^-} g(t) = g(0)$

- Left limit: $\lim_{t \to 0^-} g(t) = \lim_{t \to 0^-} 0 = 0$
- Function value: $g(0) = 1$

Since $\lim_{t \to 0^-} g(t) = 0 \neq 1 = g(0)$, the function is **not** left-continuous at $t = 0$. ✗

**Jump size**: The jump at $t = 0$ is $\Delta g(0) = g(0+) - g(0-) = 1 - 0 = 1$.

**Financial interpretation**: This is the Heaviside step function, representing an instant change (like a dividend payment or a credit event). The right-continuous convention means we use the post-event value at the event time.

---

<a id="exercise-4"></a>
## Exercise 4: Bounded Variation

**Question**: Compute the variation of $f(x) = x^3$ on the interval $[0,1]$.

**Solution**:

Since $f(x) = x^3$ is continuously differentiable on $[0,1]$, we can use the formula:

$$V_f([0,1]) = \int_0^1 |f'(x)|   dx$$

**Step 1**: Compute the derivative:

$$f'(x) = 3x^2$$

**Step 2**: Check the sign on $[0,1]$:
Since $x \geq 0$ on this interval, we have $f'(x) = 3x^2 \geq 0$, so $|f'(x)| = 3x^2$.

**Step 3**: Compute the integral:

$$V_f([0,1]) = \int_0^1 3x^2   dx = 3 \cdot \left[\frac{x^3}{3}\right]_0^1 = 3 \cdot \frac{1}{3} = 1$$

**Answer**: $V_f([0,1]) = 1$

**Verification**: We can verify this makes sense because:
- $f(0) = 0$ and $f(1) = 1$
- The function is monotonically increasing, so variation = $f(1) - f(0) = 1$ ✓

**Financial interpretation**: If $f(t)$ represented a portfolio value growing as $t^3$, the total variation of 1 tells us the portfolio changed by a net amount of 1 unit over the interval, with no "backtracking."

---

<a id="exercise-5"></a>
## Exercise 5: Quadratic Variation of Linear Function

**Question**: Show that the quadratic variation of $f(t) = at + b$ on any interval is zero.

**Solution**:

Let's compute the quadratic variation of $f(t) = at + b$ on the interval $[0, T]$.

**Step 1**: Set up a partition $\Pi: 0 = t_0 \lt t_1 \lt \cdots \lt t_n = T$.

**Step 2**: Compute the quadratic variation sum:

$$\sum_{i=1}^n (f(t_i) - f(t_{i-1}))^2 = \sum_{i=1}^n ((at_i + b) - (at_{i-1} + b))^2 = \sum_{i=1}^n (a(t_i - t_{i-1}))^2$$

$$= a^2 \sum_{i=1}^n (t_i - t_{i-1})^2$$

**Step 3**: Bound the sum. Let $|\Pi| = \max_i (t_i - t_{i-1})$ be the mesh size. Then:

$$t_i - t_{i-1} \leq |\Pi| \text{ for all } i$$

Therefore:

$$\sum_{i=1}^n (t_i - t_{i-1})^2 \leq |\Pi| \sum_{i=1}^n (t_i - t_{i-1}) = |\Pi| \cdot (T - 0) = |\Pi| \cdot T$$

**Step 4**: Take the limit:

$$[f,f]_T = \lim_{|\Pi| \to 0} a^2 \sum_{i=1}^n (t_i - t_{i-1})^2 \leq \lim_{|\Pi| \to 0} a^2 |\Pi| \cdot T = 0$$

**Conclusion**: The quadratic variation of any linear function is zero.

**Key insight**: For differentiable functions, the increments $f(t_i) - f(t_{i-1}) \approx f'(\xi)(t_i - t_{i-1})$ are proportional to the interval length. When we square them, we get terms of order $(t_i - t_{i-1})^2$, which vanish as the mesh size goes to zero.

**Contrast with Brownian motion**: For Brownian motion $W(t)$, the increments are of order $\sqrt{t_i - t_{i-1}}$ (not linearly proportional). When squared, they give $(t_i - t_{i-1})$, which sums to $t$ and does **not** vanish!

---

<a id="exercise-6"></a>
## Exercise 6: Jump Function

**Question**: Consider the function

$$
h(t) = \begin{cases}
0 & \text{if } t \lt 1 \\\\
2 & \text{if } t = 1 \\\\
3 & \text{if } t \gt 1
\end{cases}.
$$

Compute the jump size at $t = 1$.

**Solution**:

To compute the jump size, we need the left and right limits:

**Left limit** (approaching from below):

$$h(1-) = \lim_{t \to 1^-} h(t) = \lim_{t \to 1^-} 0 = 0$$

**Right limit** (approaching from above):

$$h(1+) = \lim_{t \to 1^+} h(t) = \lim_{t \to 1^+} 3 = 3$$

**Jump size**:

$$\Delta h(1) = h(1+) - h(1-) = 3 - 0 = 3$$

**Note on function value**: The value $h(1) = 2$ is irrelevant for computing the jump size. The jump is determined by the difference between the right and left limits.

**Making it càdlàg**: To make this function right-continuous (càdlàg), we would set $h(1) = 3$ instead of $h(1) = 2$. Then the function would satisfy $h(1) = h(1+)$.

**Financial example**: With more realistic levels (say a stock jumping from $100$ to $103$), this is the shape of a price gap at an earnings announcement at time $t = 1$. The intermediate value (corresponding to $2$ here) is artificial and not used in practice.

---

<a id="exercise-7"></a>
## Exercise 7: Variation of Piecewise Linear Function

**Question**: Compute the variation of

$$
f(x) = \begin{cases}
x & \text{if } 0 \leq x \leq 1 \\\\
2-x & \text{if } 1 \lt x \leq 2
\end{cases}
$$

on the interval $[0,2]$.

**Solution**:

The function is piecewise differentiable, so we can compute the variation on each piece separately.

**On $[0,1]$**:
- $f(x) = x$, so $f'(x) = 1$
- Variation: $V_f([0,1]) = \int_0^1 |f'(x)|   dx = \int_0^1 1   dx = 1$

**On $(1,2]$**:
- $f(x) = 2 - x$, so $f'(x) = -1$
- Variation: $V_f([1,2]) = \int_1^2 |f'(x)|   dx = \int_1^2 |-1|   dx = \int_1^2 1   dx = 1$

**Total variation**:

$$V_f([0,2]) = V_f([0,1]) + V_f([1,2]) = 1 + 1 = 2$$

**Verification**: We can verify this makes sense:
- $f(0) = 0$, $f(1) = 1$, $f(2) = 0$
- The function goes up by 1 (from 0 to 1), then down by 1 (from 1 to 0)
- Total distance traveled: $|1 - 0| + |0 - 1| = 1 + 1 = 2$ ✓

**Geometric interpretation**: This is a "tent" function that peaks at $(1, 1)$. The variation measures the total up-and-down movement, which is 2 units.

**Financial interpretation**: If this represented a portfolio value that goes up then comes back down, the variation of 2 tells us the total trading activity is twice the initial value, even though the net change is zero.

---

<a id="exercise-8"></a>
## Exercise 8: Quadratic Variation of Quadratic Function

**Question**: Compute the quadratic variation of $f(t) = t^2$ on $[0,1]$.

**Solution**:

We'll use a uniform partition with $n$ intervals to show the quadratic variation is zero.

**Step 1**: Define uniform partition:

$$t_i = \frac{i}{n} \text{ for } i = 0, 1, \ldots, n$$

**Step 2**: Compute the increment:

$$f(t_i) - f(t_{i-1}) = \left(\frac{i}{n}\right)^2 - \left(\frac{i-1}{n}\right)^2 = \frac{i^2 - (i-1)^2}{n^2} = \frac{2i - 1}{n^2}$$

**Step 3**: Square the increment:

$$(f(t_i) - f(t_{i-1}))^2 = \left(\frac{2i-1}{n^2}\right)^2 = \frac{(2i-1)^2}{n^4}$$

**Step 4**: Sum over all intervals:

$$\sum_{i=1}^n (f(t_i) - f(t_{i-1}))^2 = \sum_{i=1}^n \frac{(2i-1)^2}{n^4} = \frac{1}{n^4} \sum_{i=1}^n (4i^2 - 4i + 1)$$

$$= \frac{1}{n^4} \left(4\sum_{i=1}^n i^2 - 4\sum_{i=1}^n i + \sum_{i=1}^n 1\right)$$

**Step 5**: Use summation formulas:
- $\sum_{i=1}^n i = \frac{n(n+1)}{2}$
- $\sum_{i=1}^n i^2 = \frac{n(n+1)(2n+1)}{6}$
- $\sum_{i=1}^n 1 = n$

Therefore:

$$\sum_{i=1}^n (f(t_i) - f(t_{i-1}))^2 = \frac{1}{n^4} \left(4 \cdot \frac{n(n+1)(2n+1)}{6} - 4 \cdot \frac{n(n+1)}{2} + n\right)$$

$$= \frac{1}{n^4} \left(\frac{2n(n+1)(2n+1)}{3} - 2n(n+1) + n\right)$$

**Step 6**: Expand and simplify:

$$= \frac{1}{n^4} \left(\frac{2n(n+1)(2n+1) - 6n(n+1) + 3n}{3}\right)$$

$$= \frac{1}{n^4} \cdot \frac{n[2(n+1)(2n+1) - 6(n+1) + 3]}{3}$$

$$= \frac{1}{3n^3} \cdot [4n^2 + 6n + 2 - 6n - 6 + 3] = \frac{4n^2 - 1}{3n^3}$$

**Step 7**: Take the limit:

$$[f,f]_1 = \lim_{n \to \infty} \frac{4n^2 - 1}{3n^3} = \lim_{n \to \infty} \frac{4}{3n} = 0$$

**Conclusion**: The quadratic variation of $f(t) = t^2$ is zero, as expected for any differentiable function.

---

<a id="exercise-9"></a>
## Exercise 9: Financial Application

**Question**: Consider a stock price that jumps from $S_0 = 100$ to $S_1 = 110$ at time $t = 1$. Model this as a right-continuous function and compute the jump size.

**Solution**:

**Model as right-continuous (càdlàg) function**:

$$S(t) = \begin{cases}
100 & \text{if } t \lt 1 \\\\
110 & \text{if } t \geq 1
\end{cases}$$

**Computing the jump size at $t = 1$**:

**Left limit** (price just before announcement):

$$S(1-) = \lim_{t \to 1^-} S(t) = 100$$

**Right limit** (price just after announcement):

$$S(1+) = \lim_{t \to 1^+} S(t) = 110$$

**Function value** (convention):

$$S(1) = 110 \quad \text{(right-continuous)}$$

**Jump size**:

$$\Delta S(1) = S(1+) - S(1-) = 110 - 100 = 10$$

**Interpretation**:
- The stock gained USD 10 (10%) at the announcement
- The right-continuous convention means we use the post-announcement price at $t = 1$
- Any option or portfolio using $S(1)$ would use the value 110, not 100

**Practical considerations**:
1. In reality, prices don't jump instantaneously - there's a bid-ask spread and trading takes time
2. Large jumps can happen at earnings announcements, FDA approvals, takeover bids, etc.
3. Options markets often show a "jump premium" anticipating such events
4. The càdlàg framework allows us to model these discrete events rigorously

---

<a id="exercise-10"></a>
## Exercise 10: Variation and Integration

**Question**: Show that if $f$ is differentiable with $f'$ continuous, then $V_f([a,b]) = \int_a^b |f'(t)|   dt$.

**Solution**:

We need to show that the variation (defined as a supremum over partitions) equals the integral of the absolute derivative.

**Proof**:

**Step 1**: Show $V_f([a,b]) \geq \int_a^b |f'(t)|   dt$.

For any partition $\Pi: a = t_0 \lt t_1 \lt \cdots \lt t_n = b$:

$$\sum_{i=1}^n |f(t_i) - f(t_{i-1})| = \sum_{i=1}^n \left|\int_{t_{i-1}}^{t_i} f'(t)   dt\right|$$

By the triangle inequality for integrals:

$$\leq \sum_{i=1}^n \int_{t_{i-1}}^{t_i} |f'(t)|   dt = \int_a^b |f'(t)|   dt$$

Since this holds for any partition, and variation is the supremum over all partitions:

$$V_f([a,b]) \geq \int_a^b |f'(t)|   dt$$

**Step 2**: Show $V_f([a,b]) \leq \int_a^b |f'(t)|   dt$.

Since $f'$ is continuous, for any $\epsilon \gt 0$, we can construct a Riemann sum for $\int_a^b |f'(t)|   dt$ that is within $\epsilon/2$ of the integral.

Choose a partition fine enough such that:

$$\left|\sum_{i=1}^n |f'(\xi_i)|(t_i - t_{i-1}) - \int_a^b |f'(t)|   dt\right| \lt \frac{\epsilon}{2}$$

By the Mean Value Theorem, for each interval $[t_{i-1}, t_i]$, there exists $\xi_i$ such that:

$$f(t_i) - f(t_{i-1}) = f'(\xi_i)(t_i - t_{i-1})$$

Therefore:

$$\sum_{i=1}^n |f(t_i) - f(t_{i-1})| = \sum_{i=1}^n |f'(\xi_i)|(t_i - t_{i-1})$$

This sum is a Riemann sum for $\int_a^b |f'(t)|   dt$, and as the partition is refined, it converges to the integral.

Since $f'$ is continuous on the compact interval $[a,b]$, $|f'|$ is uniformly continuous, so Riemann sums converge to $\int_a^b |f'(t)|  dt$ as the mesh $|\Pi| \to 0$ regardless of the choice of sample points $\xi_i$.

Thus:

$$V_f([a,b]) \leq \int_a^b |f'(t)|   dt + \epsilon$$

Since $\epsilon$ is arbitrary:

$$V_f([a,b]) \leq \int_a^b |f'(t)|   dt$$

**Conclusion**: Combining both inequalities:

$$V_f([a,b]) = \int_a^b |f'(t)|   dt$$

**Financial interpretation**: For smooth trading strategies or portfolio values, the variation (total trading activity) equals the integral of the speed of change, which makes intuitive sense.

---

<a id="exercise-11"></a>
## Exercise 11: Quadratic Variation Limit

**Question**: For the function $f(t) = t$, show that $\lim_{n \to \infty} \sum_{i=1}^n \left(\frac{i}{n} - \frac{i-1}{n}\right)^2 = 0$.

**Solution**:

**Step 1**: Simplify the increment:

$$\frac{i}{n} - \frac{i-1}{n} = \frac{1}{n}$$

**Step 2**: Square the increment:

$$\left(\frac{i}{n} - \frac{i-1}{n}\right)^2 = \left(\frac{1}{n}\right)^2 = \frac{1}{n^2}$$

**Step 3**: Sum over all $n$ intervals:

$$\sum_{i=1}^n \left(\frac{i}{n} - \frac{i-1}{n}\right)^2 = \sum_{i=1}^n \frac{1}{n^2} = n \cdot \frac{1}{n^2} = \frac{1}{n}$$

**Step 4**: Take the limit:

$$\lim_{n \to \infty} \sum_{i=1}^n \left(\frac{i}{n} - \frac{i-1}{n}\right)^2 = \lim_{n \to \infty} \frac{1}{n} = 0$$

**Conclusion**: The quadratic variation of $f(t) = t$ is zero, as expected for any linear (and hence differentiable) function.

**Key insight**: 
- First-order variation: $\sum |\Delta f| = \sum |1/n| = n \cdot (1/n) = 1$ (constant)
- Second-order variation: $\sum (\Delta f)^2 = \sum (1/n)^2 = n \cdot (1/n^2) = 1/n \to 0$

For Brownian motion, the story is completely different:
- First-order variation: $\sum |\Delta W| \to \infty$ (unbounded)
- Second-order variation: $\sum (\Delta W)^2 \to t$ (non-zero!)

This is the fundamental difference that necessitates stochastic calculus.

---

<a id="exercise-12"></a>
## Exercise 12: Càdlàg Function Properties

**Question**: Prove that a càdlàg function can have at most countably many discontinuities.

**Solution**:

**Theorem**: Let $f: [a,b] \to \mathbb{R}$ be a càdlàg function. Then $f$ has at most countably many discontinuities.

**Proof**:

Since $f$ is càdlàg (in particular, left limits exist), any discontinuity at $t$ must be a jump discontinuity, meaning:

$$f(t-) \neq f(t) = f(t+)$$

The jump size is $\Delta f(t) = f(t) - f(t-)$.

**Step 1**: For each positive integer $n$, define the set of points where the jump is at least $1/n$:

$$J_n = \left\\{t \in [a,b] : |\Delta f(t)| \geq \frac{1}{n}\right\\}$$

**Step 2**: Show that each $J_n$ is finite.

Claim: $J_n$ has no accumulation points in $[a,b]$.

Indeed, suppose $J_n$ were infinite. By Bolzano–Weierstrass, there exists an accumulation point $t^\ast \in [a,b]$ and a subsequence $(t_{k_j}) \subset J_n$ converging to $t^\ast$. Passing to a further subsequence, we may assume either $t_{k_j} \uparrow t^\ast$ (left-accumulation) or $t_{k_j} \downarrow t^\ast$ (right-accumulation).

- **Left-accumulation case** ($t_{k_j} \uparrow t^\ast$): each jump point has $|f(t_{k_j}) - f(t_{k_j}-)| \ge 1/n$. For each $j$, pick $s_j$ strictly below $t_{k_j}$ but close enough that $|f(s_j) - f(t_{k_j}-)| \lt 1/(4n)$ (possible because $f(t_{k_j}-)$ exists). Then $|f(t_{k_j}) - f(s_j)| \gt 1/n - 1/(4n) = 3/(4n)$. Both $s_j \uparrow t^\ast$ and $t_{k_j} \uparrow t^\ast$, but the values $f(s_j)$ and $f(t_{k_j})$ stay separated by more than $3/(4n)$ — contradicting existence of the left limit $f(t^\ast-)$.

- **Right-accumulation case** ($t_{k_j} \downarrow t^\ast$): infinitely many jumps of size $\ge 1/n$ accumulate from the right at $t^\ast$, so $f$ cannot be right-continuous at $t^\ast$ — contradicting $f(t^\ast+) = f(t^\ast)$.

Either way we contradict the càdlàg property, so $J_n$ must be finite.

**Step 3**: Express all discontinuities as a countable union.

The set of all discontinuities is:

$$D = \\{t \in [a,b] : f \text{ is discontinuous at } t\\} = \bigcup_{n=1}^\infty J_n$$

Since each $J_n$ is finite (hence countable), and a countable union of countable sets is countable, $D$ is countable.

**Conclusion**: A càdlàg function has at most countably many discontinuities.

**Remarks**:
1. This proof extends to $\mathbb{R}$ or $[0, \infty)$ by considering compact intervals $[-N, N]$ and taking unions.
2. The key insight is that jumps cost "variation budget" - you can't have uncountably many jumps of size bounded away from zero.
3. This is why càdlàg functions are so useful in stochastic calculus: they allow controlled jumps while maintaining enough regularity for analysis.

---

<a id="exercise-13"></a>
## Exercise 13: Variation of Exponential Function

**Question**: Compute the variation of $f(x) = e^x$ on the interval $[0,1]$.

**Solution**:

Since $f(x) = e^x$ is continuously differentiable on $[0,1]$, we can use the formula:

$$V_f([0,1]) = \int_0^1 |f'(x)|   dx$$

**Step 1**: Compute the derivative:

$$f'(x) = e^x$$

**Step 2**: Check the sign on $[0,1]$:
Since $e^x \gt 0$ for all $x$, we have $|f'(x)| = e^x$.

**Step 3**: Compute the integral:

$$V_f([0,1]) = \int_0^1 e^x   dx = \left[e^x\right]_0^1 = e^1 - e^0 = e - 1$$

**Answer**: $V_f([0,1]) = e - 1 \approx 1.718$

**Verification**: The function is monotonically increasing:
- $f(0) = e^0 = 1$
- $f(1) = e^1 = e$
- Net change: $e - 1$ ✓

Since the function is monotone, variation equals net change.

**Financial interpretation**: If $f(t) = e^t$ represented exponential growth of an investment (continuous compounding), the variation of $e - 1$ represents the total upward movement, which equals the final gain when there's no downward movement.

---

<a id="exercise-14"></a>
## Exercise 14: Financial Motivation

**Question**: Explain why the quadratic variation of Brownian motion being non-zero is crucial for option pricing.

**Solution**:

The non-zero quadratic variation of Brownian motion ($[W, W]_t = t$) is the mathematical foundation that distinguishes stochastic calculus from classical calculus. Here's why it's crucial for option pricing:

### 1. **Itô's Lemma and the Extra Term**

When we apply a function $f$ to Brownian motion, classical calculus would give:

$$df(W_t) \stackrel{?}{=} f'(W_t) dW_t   \text{(WRONG!)}$$

But Itô's lemma gives:

$$df(W_t) = f'(W_t) dW_t + \frac{1}{2}f''(W_t) dW_t^2 = f'(W_t) dW_t + \frac{1}{2}f''(W_t) dt$$

The extra term $\frac{1}{2}f''(W_t) dt$ comes from $dW_t^2 = dt$, which itself comes from $[W, W]_t = t$.

### 2. **Black-Scholes PDE**

For a stock price $S_t = S_0 e^{(\mu - \sigma^2/2)t + \sigma W_t}$ (geometric Brownian motion, equivalent to the SDE $dS_t = \mu S_t  dt + \sigma S_t  dW_t$), the option price $V(S,t)$ satisfies:

$$\frac{\partial V}{\partial t} + rS\frac{\partial V}{\partial S} + \frac{1}{2}\sigma^2 S^2 \frac{\partial^2 V}{\partial S^2} = rV$$

The $\frac{1}{2}\sigma^2 S^2 \frac{\partial^2 V}{\partial S^2}$ term (involving second derivative) comes directly from quadratic variation!

Without this term, the PDE would be first-order and would give completely wrong option prices.

### 3. **Why Volatility Matters**

The Black-Scholes formula for a call option is:

$$C = S_0 N(d_1) - Ke^{-rT} N(d_2)$$

where $d_1$ and $d_2$ involve $\sigma\sqrt{T}$. The $\sigma$ (volatility) appears because:

$$[W, W]_T = T   \Rightarrow   [\sigma W, \sigma W]_T = \sigma^2 T$$

This quadratic variation directly measures the "spread" or "uncertainty" in the stock price distribution, which is what options are bets on!

### 4. **Hedging Frequency**

The non-zero quadratic variation means that when delta-hedging an option:
- We must rehedge continuously (in theory)
- The PnL from gamma (second derivative) accumulates at rate $\frac{1}{2}\Gamma \sigma^2 S^2 dt$
- This is "gamma scalping" in practice

If $[W, W]_t = 0$ (like for smooth functions), hedging would be trivial and options would have no time value.

### 5. **What If Quadratic Variation Were Zero?**

If Brownian motion had zero quadratic variation (like smooth functions):
- Itô's lemma would reduce to classical chain rule
- Black-Scholes PDE would have no second derivative term
- Option prices would reduce to deterministic forward-payoff lookups — there would be no need for risk-neutral pricing or hedging
- There would be no "volatility premium" - options would be trivial

### **Conclusion**

The fact that $dW^2 = dt \neq 0$ is what makes stochastic calculus non-trivial and is the reason options have value beyond their intrinsic value. It captures the fundamental uncertainty and "roughness" of random motion, which is exactly what option pricing is about.

**Historical note**: Before Black-Scholes (1973), people couldn't price options correctly because they didn't have the mathematical tools (Itô calculus) to handle processes with non-zero quadratic variation!

---

<a id="exercise-15"></a>
## Exercise 15: Variation of Trigonometric Function (Advanced)

**Question**: Compute the variation of $f(x) = \sin(x)$ on the interval $[0, \pi]$.

**Solution**:

Since $f(x) = \sin(x)$ is continuously differentiable on $[0, \pi]$, we use:

$$V_f([0,\pi]) = \int_0^\pi |f'(x)|   dx$$

**Step 1**: Compute the derivative:

$$f'(x) = \cos(x)$$

**Step 2**: Determine where $\cos(x)$ changes sign on $[0, \pi]$.

- On $[0, \pi/2]$: $\cos(x) \geq 0$, so $|\cos(x)| = \cos(x)$
- On $[\pi/2, \pi]$: $\cos(x) \leq 0$, so $|\cos(x)| = -\cos(x)$

**Step 3**: Split the integral at the sign change:

$$V_f([0,\pi]) = \int_0^{\pi/2} \cos(x)   dx + \int_{\pi/2}^\pi (-\cos(x))   dx$$

**Step 4**: Evaluate each integral:

First integral:

$$\int_0^{\pi/2} \cos(x)   dx = [\sin(x)]_0^{\pi/2} = \sin(\pi/2) - \sin(0) = 1 - 0 = 1$$

Second integral:

$$\int_{\pi/2}^\pi (-\cos(x))   dx = [-\sin(x)]_{\pi/2}^\pi = -\sin(\pi) - (-\sin(\pi/2)) = 0 - (-1) = 1$$

**Step 5**: Sum the variations:

$$V_f([0,\pi]) = 1 + 1 = 2$$

**Answer**: $V_f([0, \pi]) = 2$

**Verification**: 
- $f(0) = \sin(0) = 0$
- $f(\pi/2) = \sin(\pi/2) = 1$
- $f(\pi) = \sin(\pi) = 0$

The function goes up by 1 (from 0 to 1), then down by 1 (from 1 to 0):

$$\text{Total variation} = |1 - 0| + |0 - 1| = 1 + 1 = 2   \checkmark$$

**Geometric interpretation**: The sine function traces a smooth arc from $(0,0)$ to $(\pi, 0)$, peaking at $(\pi/2, 1)$. The variation of 2 reflects that the total path length (in the vertical direction) is 2 units, even though the net change is zero.

**Financial interpretation**: If $f(t) = \sin(t)$ modeled a mean-reverting portfolio value, the variation of 2 tells us the total trading activity is 2 units, twice the maximum displacement from the starting point. This is important for assessing transaction costs!

---

## Summary of Key Concepts

### Main Takeaways from Chapter 1 Exercises:

1. **Continuity ≠ Differentiability**: Functions like $|x|$ are continuous but have corners where derivatives don't exist.

2. **Right-Continuity**: The càdlàg property (right-continuous with left limits) is standard for modeling financial processes with jumps.

3. **Bounded Variation**: Smooth, monotone functions have finite variation equal to $\int |f'(x)| dx$.

4. **Quadratic Variation**: All differentiable functions have zero quadratic variation, but Brownian motion has $[W,W]_t = t \neq 0$.

5. **Why It Matters**: The non-zero quadratic variation of Brownian motion is why we need stochastic calculus and why the Black-Scholes formula works.

### Connection to Stochastic Calculus:

These exercises lay the foundation for understanding why:
- Classical Riemann-Stieltjes integration fails for Brownian motion (unbounded variation)
- We need the Itô integral (uses quadratic variation)
- Itô's lemma has an extra $\frac{1}{2}\sigma^2$ term (from $dW^2 = dt$)
- Option pricing formulas involve second derivatives (gamma comes from quadratic variation)

**Next Chapter**: Chapter 2 introduces the probability distributions essential for quantitative finance, building on these function concepts to understand random processes.

---

**Document Version**: 1.1  
**Last Updated**: October 27, 2025  
**Status**: ✅ Complete solutions for all Chapter 1 exercises
