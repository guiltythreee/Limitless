# Stochastic Processes — Lesson 2 Draft
## Construction of the Itô integral and the Itô isometry

**Status:** learner-facing content draft; not registered or published.  
**Proposed owner:** Mathematics → Probability and Stochastic Mathematics → Stochastic Processes.  
**Prerequisites:** Lesson 1 (filtered probability spaces, Brownian motion, predictability and quadratic variation); Probability: conditional-expectation and martingales; measure-theoretic foundations and (L^2) convergence.  
**Scope boundary:** this lesson constructs the Brownian Itô integral as a mathematical object. Pricing, hedging and financial strategy applications remain in Quant Trading.

---

## 1. The problem ordinary integration cannot solve

For a deterministic integrator (x(t)), a Riemann–Stieltjes sum has the form
\[
\sum_i H_{t_i}(x(t_{i+1})-x(t_i)).
\]
For Brownian motion, the paths are continuous but have infinite total variation almost surely. Consequently, the usual pathwise Riemann–Stieltjes construction does not provide the general integral needed here.

The replacement is probabilistic. We first define the integral for processes that are constant on time intervals and whose values are chosen using information available at the *left endpoint*. We then prove an exact second-moment identity. That identity makes it possible to extend the definition by (L^2) limits.

The order matters:

1. define elementary predictable integrands;
2. define their integrals as finite sums;
3. prove the zero-mean and isometry identities;
4. extend by completion to square-integrable predictable integrands.

We do not assume an Itô integral before constructing it.

## 2. Elementary predictable processes

Fix a finite horizon (T>0). Let
\[
0=t_0<t_1<\cdots<t_n=T
\]
be a deterministic partition, and let (H_i) be a square-integrable, (mathcal F_{t_i})-measurable random variable for each (i). Define
\[
H_t=\sum_{i=0}^{n-1}H_i\mathbf 1_{(t_i,t_{i+1}]}(t),
\]
Set \(H_0=0\), or choose any \(\mathcal F_0\)-measurable value at time zero. The choice has no effect on the \(dt\times d\mathbb P\) equivalence class or the integral, because a single time has zero Lebesgue measure.

Such an (H) is an elementary predictable process. The key condition is (H_i\in\mathcal F_{t_i}): the coefficient used over the next interval is already known at its beginning. It cannot depend on the Brownian increment that occurs during that interval.

For clarity, the interval convention is ((t_i,t_{i+1}]), with coefficient measurable at (t_i). This is compatible with the predictable sigma-algebra. Equivalent endpoint conventions give the same integral because changing values at finitely many deterministic times does not affect the (dt\times d\mathbb P) equivalence class.

Its squared norm is
\[
\|H\|_{2,T}^2
:=\mathbb E\!\left[\int_0^T H_t^2\,dt\right]
=\sum_{i=0}^{n-1}(t_{i+1}-t_i)\mathbb E[H_i^2].
\]
The equality follows because the intervals are disjoint and (H) is constant on each interval.

### Example 2.1 — A coefficient chosen from current information

Let (A\in\mathcal F_s), and set (H_t=\mathbf 1_A) for (s<t\leq u), and zero otherwise. This is elementary predictable. The decision to use coefficient one is made using information known at time (s), before the increment (W_u-W_s) is observed.

By contrast, (H_t=W_{t+h}) is generally not adapted to the Brownian natural filtration, and it is not an admissible predictable integrand there. Merely assigning a random coefficient to an interval is not enough; its measurability time matters.

## 3. Define the integral for elementary processes

For an elementary predictable (H), define
\[
\boxed{
\int_0^T H_t\,dW_t
:=\sum_{i=0}^{n-1}H_i(W_{t_{i+1}}-W_{t_i}).
}
\]
This is a finite random sum, so it is already a well-defined random variable. It is not yet the definition for arbitrary integrands.

The definition is consistent under deterministic partition refinement. If an interval ((s,u]) with coefficient (H_s\in\mathcal F_s) is split at (v), use the same coefficient on both subintervals:
\[
H_s(W_v-W_s)+H_s(W_u-W_v)=H_s(W_u-W_s).
\]
Thus refining a representation without changing the process does not change its integral.

## 4. The two fundamental identities

### Proposition 4.1 — Zero mean

For every elementary predictable (H),
\[
\mathbb E\!\left[\int_0^T H_t\,dW_t\right]=0.
\]

**Proof.** Each (H_i) is (mathcal F_{t_i})-measurable and square-integrable. The Brownian increment (W_{t_{i+1}}-W_{t_i}) is independent of (mathcal F_{t_i}) and has mean zero. Therefore
\[
\mathbb E[H_i(W_{t_{i+1}}-W_{t_i})]
=\mathbb E\!\left[
H_i\,\mathbb E[W_{t_{i+1}}-W_{t_i}\mid\mathcal F_{t_i}]
\right]=0.
\]
Summing the finitely many terms proves the claim. \(\square\)

### Theorem 4.2 — Itô isometry for elementary processes

For elementary predictable (H),
\[
\boxed{
\mathbb E\!\left[
\left(\int_0^T H_t\,dW_t\right)^2
\right]
=
\mathbb E\!\left[\int_0^T H_t^2\,dt\right].
}
\]

**Proof.** Write \(\Delta_iW=W_{t_{i+1}}-W_{t_i}\) and expand:
\[
\mathbb E\!\left[\left(\sum_i H_i\Delta_iW\right)^2\right]
=\sum_i\mathbb E[H_i^2(\Delta_iW)^2]
+2\sum_{i<j}\mathbb E[H_i\Delta_iW H_j\Delta_jW].
\]

For a diagonal term, (H_i) is (mathcal F_{t_i})-measurable and (Delta_iW) is independent of (mathcal F_{t_i}), with second moment (t_{i+1}-t_i). Hence
\[
\mathbb E[H_i^2(\Delta_iW)^2]
=(t_{i+1}-t_i)\mathbb E[H_i^2].
\]

For (i<j), the random variable (H_i\Delta_iW H_j) is (mathcal F_{t_j})-measurable: all factors are known by time (t_j). The increment (Delta_jW) is independent of (mathcal F_{t_j}) and has conditional mean zero. Thus
\[
\mathbb E[H_i\Delta_iW H_j\Delta_jW]
=\mathbb E\!\left[
H_i\Delta_iW H_j\,
\mathbb E[\Delta_jW\mid\mathcal F_{t_j}]
\right]=0.
\]
Only the diagonal terms remain, giving
\[
\mathbb E\!\left[\left(\int_0^T H_t\,dW_t\right)^2\right]
=\sum_i(t_{i+1}-t_i)\mathbb E[H_i^2]
=\mathbb E\!\left[\int_0^T H_t^2\,dt\right].
\]
\(\square\)

The isometry is an exact identity, not an approximation. It says that the map from an integrand to its integral preserves the (L^2) norm.

### Corollary 4.3 — Difference form

If (H) and (G) are elementary predictable, then
\[
\mathbb E\!\left[
\left(\int_0^T(H_t-G_t)\,dW_t\right)^2
\right]
=
\mathbb E\!\left[\int_0^T(H_t-G_t)^2\,dt\right].
\]
This follows by applying Theorem 4.2 to (H-G). It is the estimate that makes the extension possible.

## 5. Extend the integral by (L^2) completion

Let \(\mathcal P\) denote the predictable sigma-algebra on ([0,T]\times\Omega). Consider predictable processes modulo equality (dt\times d\mathbb P)-almost everywhere, with finite norm
\[
\|H\|_{2,T}^2
=\mathbb E\!\left[\int_0^T H_t^2\,dt\right]<\infty.
\]
This is the \(L^2\) space of predictable integrands. We now justify the density claim rather than treating it as a black box.

Let \(\mathcal A\) be the algebra generated by the predictable rectangles
\[
(s,t]\times A,\qquad 0\le s<t\le T,\quad A\in\mathcal F_s,
\]
together with the time-zero sets \(\{0\}\times A_0\), \(A_0\in\mathcal F_0\). These rectangles generate the predictable sigma-algebra \(\mathcal P\). Let \(V\) be the linear span of their indicator functions in \(L^2(dt\times d\mathbb P)\), and let \(\overline V\) denote its \(L^2\)-closure.

Consider
\[
\mathcal D=\{B\in\mathcal P:\mathbf1_B\in\overline V\}.
\]
The class \(\mathcal D\) contains \(\mathcal A\). It is closed under increasing unions: if \(B_n\uparrow B\), then
\[
\|\mathbf1_B-\mathbf1_{B_n}\|_2^2
=(dt\times d\mathbb P)(B\setminus B_n)\longrightarrow0
\]
by continuity from below of the finite measure \(dt\times d\mathbb P\) on \([0,T]\times\Omega\). It is similarly closed under decreasing intersections, using finiteness of that measure. The monotone class theorem therefore gives \(\mathcal D=\mathcal P\). Thus indicators of all predictable sets lie in \(\overline V\), and so do all predictable simple functions.

For a general predictable \(H\in L^2(dt\times d\mathbb P)\), truncate \(H\) to bounded predictable functions and approximate each truncation by predictable simple functions. The truncations converge to \(H\) in \(L^2\), so \(V\) is dense in the full predictable \(L^2\) space. A finite linear combination of predictable-rectangle indicators can be refined to a common deterministic time partition; its coefficients on each \((t_i,t_{i+1}]\) are \(\mathcal F_{t_i}\)-measurable. It is therefore an elementary predictable process of the form defined in Section 2.

The time-zero slice has zero \(dt\times d\mathbb P\) measure and does not affect the completion or the Brownian integral.

Take any predictable (H) with finite norm. Choose elementary predictable (H^{(n)}) such that
\[
\mathbb E\!\left[\int_0^T
(H_t^{(n)}-H_t)^2\,dt\right]\longrightarrow0.
\]
By the difference form of the isometry,
\[
\mathbb E\!\left[
\left(\int_0^T H_t^{(n)}\,dW_t-
\int_0^T H_t^{(m)}\,dW_t\right)^2
\right]
=
\mathbb E\!\left[\int_0^T
(H_t^{(n)}-H_t^{(m)})^2\,dt\right].
\]
The sequence of elementary integrals is therefore Cauchy in (L^2(\Omega,\mathcal F,\mathbb P)). Since (L^2(\Omega)) is complete, it has an (L^2) limit.

### Definition 5.1 — Brownian Itô integral

For predictable (H) satisfying
\[
\mathbb E\!\left[\int_0^T H_t^2\,dt\right]<\infty,
\]
define
\[
\boxed{
\int_0^T H_t\,dW_t
:=
L^2\!\text{-}\lim_{n\to\infty}
\int_0^T H_t^{(n)}\,dW_t,
}
\]
where (H^{(n)}) is any elementary predictable sequence converging to (H) in the norm above.

### Theorem 5.2 — The definition is independent of the approximation

If (H^{(n)}\to H) and (G^{(n)}\to H) in the predictable (L^2) norm, then
\[
\mathbb E\!\left[
\left(\int_0^T H_t^{(n)}\,dW_t-
\int_0^T G_t^{(n)}\,dW_t\right)^2
\right]
=
\mathbb E\!\left[\int_0^T
(H_t^{(n)}-G_t^{(n)})^2\,dt\right]\to0.
\]
Thus both sequences of integrals have the same (L^2) limit. The definition does not depend on the chosen elementary approximation. \(\square\)

### Theorem 5.3 — Itô isometry in the completed domain

For every predictable (H) with finite norm,
\[
\boxed{
\mathbb E\!\left[
\left(\int_0^T H_t\,dW_t\right)^2
\right]
=
\mathbb E\!\left[\int_0^T H_t^2\,dt\right].
}
\]
Also,
\[
\mathbb E\!\left[\int_0^T H_t\,dW_t\right]=0.
\]

**Reason.** Choose elementary approximations converging in the integrand norm. Their integrals converge in (L^2), so their first and second moments converge. Apply Proposition 4.1 and Theorem 4.2 to the approximations and pass to the limit.

The square-integrability condition is sufficient for this construction. More general locally square-integrable integrands require localization and are outside this lesson's scope.

## 6. What the construction gives—and what it does not

The Itô integral is linear:
\[
\int_0^T(aH_t+bG_t)\,dW_t
=a\int_0^T H_t\,dW_t+b\int_0^T G_t\,dW_t,
\]
for constants (a,b) and square-integrable predictable (H,G).

It is a centred, square-integrable random variable, with variance
\[
\operatorname{Var}\!\left(\int_0^T H_t\,dW_t\right)
=\mathbb E\!\left[\int_0^T H_t^2\,dt\right].
\]
The equality uses the zero-mean result.

For a deterministic square-integrable function (h), the integral is Gaussian with mean zero and variance \(\int_0^T h(t)^2dt\). This follows first for deterministic step functions from independent Gaussian Brownian increments, then by (L^2) approximation (the characteristic functions converge).

**Important limitation:** the isometry does not say that an integral with random integrand is normally distributed. Randomness in the integrand can change the distribution. Nor does the construction alone establish Itô's formula, the product rule, or an SDE solution theorem. Those require further arguments.

## 7. Worked examples

### Worked example 7.1 — Deterministic step integrand

Let
\[
H_t=\begin{cases}
2,&0<t\leq1,\\
-1,&1<t\leq3.
\end{cases}
\]
Then
\[
\int_0^3H_t\,dW_t
=2W_1-(W_3-W_1)=3W_1-W_3.
\]
Its mean is zero. By the isometry,
\[
\mathbb E\!\left[\left(\int_0^3H_t\,dW_t\right)^2\right]
=4(1)+1(2)=6.
\]
The same result follows from independent increments: (2W_1-(W_3-W_1)) has variance (4+2=6).

### Worked example 7.2 — A past-dependent coefficient

Let (H_t=W_1\mathbf 1_{(1,2]}(t)). Since (W_1\) is (mathcal F_1)-measurable, (H) is elementary predictable. Its integral is
\[
\int_0^2H_t\,dW_t=W_1(W_2-W_1).
\]
The two factors are independent and centred. Therefore the integral has mean zero, and
\[
\mathbb E[W_1^2(W_2-W_1)^2]
=\mathbb E[W_1^2]\,\mathbb E[(W_2-W_1)^2]
=1\cdot1=1.
\]
The isometry gives the same value:
\[
\mathbb E\!\left[\int_0^2H_t^2dt\right]
=\mathbb E[W_1^2]\cdot(2-1)=1.
\]

### Worked example 7.3 — Approximation controls integral error

Suppose elementary predictable (H^{(n)}) approximate (H) and
\[
\mathbb E\!\left[\int_0^T(H_t^{(n)}-H_t)^2dt\right]
\leq\frac{9}{n^2}.
\]
Then the isometry gives
\[
\mathbb E\!\left[
\left(\int_0^T H_t^{(n)}dW_t-
\int_0^T H_tdW_t\right)^2
\right]\leq\frac{9}{n^2}.
\]
The root-mean-square error is at most (3/n). The approximation is useful because it controls the integral error without needing a pointwise estimate on Brownian paths.

## 8. Common invalid inferences

1. **“Adapted is enough.”** Not as a general definition of the Itô integrand. The construction is based on predictable integrands; adaptedness alone does not supply the required time measurability.
2. **“The integrand can use the increment on the same interval.”** No. The coefficient must be measurable at the left endpoint.
3. **“The isometry is just variance addition.”** The proof also needs the cross terms to vanish, which uses the filtration and conditional mean-zero property of future increments.
4. **“Every Itô integral is Gaussian.”** False for general random integrands. The deterministic-integrand case is Gaussian.
5. **“Finite expected energy is optional.”** The (L^2) construction here requires (\mathbb E\int_0^T H_t^2dt<\infty).
6. **“Convergence of integrands pointwise is enough.”** The extension is controlled by convergence in the predictable product-measure (L^2) norm.
7. **“The isometry proves Itô's formula.”** It does not. It constructs the integral and gives a norm identity; the change-of-variable formula is the next mathematical step.

## 9. Checkpoint problems

Full solutions should be independently derived and stored separately from learner prompts in the existing assessment architecture.

### Problem 1 — Isometry from first principles (proof)

For an elementary predictable process on a deterministic partition, derive the Itô isometry. Your proof must explicitly account for every cross term and identify the sigma-algebra with respect to which the later increment has conditional mean zero.

### Problem 2 — Random coefficient (multi-step)

Let (A\in\mathcal F_s) with (\mathbb P(A)=p), and define (H_t=\mathbf 1_A) on ((s,u]), zero elsewhere. Compute the integral, its expectation and its variance. Explain why the answer would not follow from treating (\mathbf 1_A) as independent of the increment without checking the information structure.

### Problem 3 — Minimum-noise calibration design (unfamiliar application)

A sensor's deterministic sensitivity profile is a function \\(h\\in L^2([0,T])\\). Its accumulated Brownian measurement noise is
\\[
N(h)=\\int_0^T h(t)\\,dW_t.
\\]
Calibration requires the profile to satisfy \\(m\\) linear response constraints
\\[
\\int_0^T h(t)f_j(t)\\,dt=c_j,\\qquad j=1,\\ldots,m,
\\]
where the known response templates \\(f_1,\\ldots,f_m\\in L^2([0,T])\\) are linearly independent and the target vector \\(c\\in\\mathbb R^m\\) is fixed.

Find the unique profile that minimizes the noise variance \\(\\operatorname{Var}(N(h))\\) subject to the calibration constraints. Express the answer using the Gram matrix \\(G_{ij}=\\int_0^T f_i(t)f_j(t)\\,dt\\), derive the minimum variance, and prove optimality against every feasible perturbation. Explain what changes if the response templates are linearly dependent, including the feasibility condition.

### Problem 4 — Joint Gaussian structure of deterministic integrals (unfamiliar application)

Let \(h_1,\ldots,h_k\in L^2([0,T])\) be deterministic and set \(I_j=\int_0^T h_j(t)\,dW_t\). Determine the joint law of \((I_1,\ldots,I_k)\) and derive its covariance matrix. Give a necessary and sufficient condition for two of these integrals to be independent. Explain how linear dependence among the functions appears as degeneracy of the Gaussian vector, and why the independence conclusion relies on joint Gaussianity rather than zero covariance alone.

### Problem 5 — Domain diagnosis (theorem hypotheses)

A proposed integrand satisfies (\mathbb E\int_0^T H_t^2dt<\infty) and is adapted, but no joint or predictable measurability is given. Explain why the displayed integrability condition alone does not establish membership in the domain constructed in this lesson. State a sufficient condition.

### Problem 6 — Covariance identity (extension)

For square-integrable predictable (H,G), establish
\[
\mathbb E\!\left[
\left(\int_0^T H_t dW_t\right)
\left(\int_0^T G_t dW_t\right)
\right]
=\mathbb E\!\left[\int_0^T H_tG_tdt\right].
\]
You may use polarization after proving the isometry, but state why the resulting integrand belongs to the required (L^1) space.

---

## 10. Lesson completion criteria

A learner has completed this lesson when they can:

- define elementary predictable processes and explain the left-endpoint information condition;
- construct their Itô integrals as finite sums and verify refinement consistency;
- prove the zero-mean identity and the Itô isometry, including the vanishing of cross terms;
- explain why elementary predictable processes are completed in the predictable (L^2(dt\times d\mathbb P)) norm;
- prove that the integral limit exists and is independent of the approximating sequence;
- distinguish deterministic-integrand Gaussianity from the general random-integrand case;
- identify exactly which hypotheses are missing from an attempted Itô-integral definition.

**Not covered yet:** Itô's formula, quadratic covariation for general semimartingales, SDE existence and uniqueness, local martingales, Girsanov's theorem, pricing and hedging. These belong to later units.

---

## Author verification notes

- For elementary (H), the norm is (\sum_i\Delta t_i\mathbb E[H_i^2]).
- In the isometry proof, for (i<j), (H_i\Delta_iW H_j) is (mathcal F_{t_j})-measurable, while (mathbb E[\Delta_jW\mid\mathcal F_{t_j}]=0).
- The extension uses completeness of (L^2(\Omega)) and density of elementary predictable processes in predictable (L^2(dt\times d\mathbb P)).
- The difference identity proves both Cauchy convergence and independence from the chosen approximation.
- For deterministic step (h), the integral is a linear combination of independent Gaussian increments. For general deterministic (h\in L^2), use (L^2) approximation and characteristic functions.
- This is a reviewed mathematical draft, not a registered or published lesson. The next lesson should derive Itô's formula from partition expansions and quadratic variation, rather than quote the formula as a memorized rule.


## Author verification note — predictable-process density

The predictable sigma-algebra is generated, up to the time-zero slice, by rectangles \((s,t]\times A\) with \(A\in\mathcal F_s\). This generator is stated in Eberle, *Stochastic Analysis*, §2.5. Scheutzow, *Wahrscheinlichkeitstheorie III*, §2.1, Remark 2.6 and Proposition 2.7, independently establishes density of simple predictable processes in the integrand norm for continuous local martingales. For Brownian motion, \(d\langle W\rangle_t=dt\), so that norm is exactly \(\mathbb E\int_0^T H_t^2dt\). The monotone-class proof in Section 5 is self-contained for the finite-horizon Brownian \(L^2\) setting.

Karatzas–Shreve's preface explicitly notes that its Chapter 3 construction avoids introducing predictability; use it for the Brownian integral/isometry construction, not as the source for the predictable-sigma-algebra density statement.
