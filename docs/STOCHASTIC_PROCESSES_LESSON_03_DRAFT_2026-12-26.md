# Stochastic Processes — Lesson 3 Draft
## Itô's formula, quadratic variation, and stochastic product rules

> **Status:** curriculum draft for review. This file is not registered, routed, published, or counted as learner-facing course readiness.

## Learning objectives

By the end of this lesson, a learner should be able to:

1. Explain why the second-order Taylor term survives in Brownian calculus.
2. State and apply Itô's formula with its regularity and integrability conditions.
3. Derive the stochastic product rule from quadratic covariation.
4. Apply the multidimensional formula using the covariance matrix rather than treating coordinates as independent.
5. Distinguish a formal partition heuristic from a theorem-level application of Itô's formula.

## Prerequisites and scope

**Required:** Lessons 1–2; Probability: measure-theoretic-foundations, conditional-expectation, brownian-motion; Calculus: derivatives, taylor, integrals.

The learner should already understand predictable Itô integrands and the Itô isometry. This lesson develops the change-of-variable and covariation rules; it does not re-prove the construction of the integral.

## 1. Why ordinary differential calculus changes

Let (W) be a standard Brownian motion. Along a partition (0=t_0<\cdots<t_n=t), its increments satisfy
\[
\sum_i (W_{t_{i+1}}-W_{t_i})^2\longrightarrow t
\]
in probability (and, for standard deterministic refining partitions, in the usual quadratic-variation sense). By contrast, the sum of the cubed increments vanishes in probability under standard mesh-refinement conditions. The first-order sums have a nontrivial stochastic limit.

This is the source of the mnemonic
\[
(dW_t)^2=dt,\qquad dW_t\,dt=0,\qquad (dt)^2=0.
\]
These are bookkeeping rules for limits of sums, not identities between ordinary infinitesimals. They must not be used as a substitute for stating the relevant stochastic-calculus theorem.

For a sufficiently regular function (f), Taylor expansion over a partition gives
\[
f(W_{t_{i+1}})-f(W_{t_i})
=f'(W_{t_i})\Delta_iW
+\tfrac12 f''(W_{t_i})(\Delta_iW)^2
+r_i.
\]
Summing suggests two limits:
- the first-order sum converges to the Itô integral \(\int_0^t f'(W_s)\,dW_s\);
- the second-order sum converges to \(\tfrac12\int_0^t f''(W_s)\,ds\).

With suitable localization and regularity, the accumulated remainder tends to zero. This partition argument explains the correction term; the formula below is the rigorous result used in applications.

## 2. Itô's formula for Brownian motion

If (f\in C^2(\mathbb R)), then for Brownian motion the following identity holds as a continuous-semimartingale identity, with the stochastic integral understood locally:
\[
\boxed{
f(W_t)=f(W_0)+\int_0^t f'(W_s)\,dW_s
+\frac12\int_0^t f''(W_s)\,ds.
}
\]
For a formula on a finite interval, the derivatives should be well-defined on the state region visited by the process. The stochastic integral is locally defined because a continuous Brownian path remains in a compact range on each finite interval; its expectation is zero only after the required integrability is checked. Local versions for functions defined on an open state domain follow by stopping before leaving compact subsets of that domain.

The second derivative term is not optional: it records Brownian quadratic variation. Omitting it generally produces a wrong answer.

### Example 1: the square of Brownian motion

Take (f(x)=x^2). Then (f'(x)=2x) and (f''(x)=2), so
\[
W_t^2=W_0^2+2\int_0^t W_s\,dW_s+t.
\]
For (W_0=0),
\[
\boxed{\int_0^t W_s\,dW_s=\tfrac12(W_t^2-t).}
\]
The correction is the term (-t/2). The integrand is predictable (up to the standard continuous adapted-process result) and square-integrable on every finite horizon because \(\mathbb E\int_0^t W_s^2ds=t^2/2<\infty\).

### Example 2: the fourth moment

Take (f(x)=x^4). Itô's formula yields
\[
W_t^4=4\int_0^t W_s^3\,dW_s+6\int_0^t W_s^2\,ds.
\]
The stochastic integral has expectation zero: its integrand is square-integrable on finite horizons since \(\mathbb E\int_0^t W_s^6ds<\infty\). Therefore
\[
\mathbb E[W_t^4]
=6\int_0^t\mathbb E[W_s^2]ds
=6\int_0^t s\,ds
=\boxed{3t^2}.
\]
This derivation uses the second moment \(\mathbb E[W_s^2]=s\), not a memorized fourth-moment formula.

## 3. Itô's formula for a one-dimensional diffusion

Suppose on a filtered probability space,
\[
dX_t=b_t\,dt+\sigma_t\,dW_t,
\]
where (X) is a continuous adapted process, (b,\sigma) are progressively measurable, and the coefficients satisfy
\[
\int_0^T (|b_s|+\sigma_s^2)\,ds<\infty
\quad\text{almost surely}
\]
for every finite (T). If (f\in C^2(I)) on an open interval (I) containing the path up to the stopping time under consideration, then, locally,
\[
\boxed{
df(X_t)=f'(X_t)b_t\,dt
+f'(X_t)\sigma_t\,dW_t
+\tfrac12 f''(X_t)\sigma_t^2\,dt.
}
\]
Equivalently, in integral form,
\[
f(X_t)=f(X_0)+\int_0^t f'(X_s)b_sds
+\int_0^t f'(X_s)\sigma_s dW_s
+\tfrac12\int_0^t f''(X_s)\sigma_s^2ds,
\]
whenever the terms are defined; otherwise interpret the identity after localization. Taking expectations requires additional integrability or uniform-integrability conditions. It is not valid to discard the stochastic integral merely because it is written as an Itô integral: its expectation is zero only when the relevant martingale-integrability conditions hold.

### Example 3: exponential transform of Brownian motion

For (f(x)=e^{\lambda x}), with constant \(\lambda\in\mathbb R\),
\[
d(e^{\lambda W_t})
=\lambda e^{\lambda W_t}dW_t
+\tfrac12\lambda^2e^{\lambda W_t}dt.
\]
The drift term is the Itô correction. This identity is a starting point for exponential martingales, but the identity alone does not establish that every exponential local martingale is a true martingale. A separate integrability criterion is needed.

## 4. Quadratic covariation and the product rule

For continuous semimartingales (X,Y), their quadratic covariation is denoted by \([X,Y]_t\). The product rule is
\[
\boxed{d(X_tY_t)=X_t\,dY_t+Y_t\,dX_t+d[X,Y]_t.}
\]
The extra term is the stochastic-calculus counterpart of the second-order term.

If
\[
dX_t=\mu^X_tdt+\sigma^X_t dW_t,\qquad
dY_t=\mu^Y_tdt+\sigma^Y_t dW_t,
\]
then
\[
d[X,Y]_t=\sigma^X_t\sigma^Y_tdt.
\]
Thus
\[
d(XY)=X\,dY+Y\,dX+\sigma^X\sigma^Ydt.
\]
For example, putting (X=Y=W) gives
\[
d(W_t^2)=2W_t dW_t+dt.
\]
For independent Brownian drivers, the cross-variation is zero; for correlated drivers it is not. The covariance structure must be retained.

## 5. Multidimensional Itô formula

Let (W=(W^1,\ldots,W^m)\) be an (m)-dimensional standard Brownian motion and let (X\in\mathbb R^d) satisfy
\[
dX_t=b_tdt+\sigma_t dW_t,
\]
where (b_t\in\mathbb R^d), (\sigma_t\in\mathbb R^{d\times m}), and define
\[
a_t=\sigma_t\sigma_t^\top.
\]
For (f\in C^2(\mathbb R^d)), with the usual local integrability conditions (or after localization),
\[
\boxed{
df(X_t)=\nabla f(X_t)^\top b_tdt
+\nabla f(X_t)^\top\sigma_t dW_t
+\tfrac12\sum_{i,j=1}^d (a_t)_{ij}
\frac{\partial^2 f}{\partial x_i\partial x_j}(X_t)dt.
}
\]
The covariance matrix (a=\sigma\sigma^\top), not just its diagonal, determines the second-order term. Correlated coordinates contribute mixed derivatives.

In coordinates, the drift correction is
\[
\frac12\sum_{i=1}^d\sum_{j=1}^d
(\sigma\sigma^\top)_{ij}f_{ij}(X_t)dt.
\]
If (d=2), this includes
\[
\tfrac12 a_{11}f_{11}+a_{12}f_{12}
+\tfrac12 a_{22}f_{22}.
\]
The coefficient of the mixed derivative is (a_{12}), because the double sum contains both ((1,2)) and ((2,1)).

## 6. Common failure modes

- **Dropping the correction:** using the ordinary chain rule misses the quadratic-variation term.
- **Assuming all cross terms vanish:** only the appropriate zero-covariation terms vanish; correlated drivers produce mixed terms.
- **Confusing local martingales with martingales:** expectation-zero arguments require integrability, not just formal notation.
- **Treating a Taylor heuristic as a proof:** the partition argument motivates the theorem; convergence and remainder control need hypotheses.
- **Ignoring the state domain:** for (f(x)=\log x), the process must remain in ((0,\infty)) up to the time of application, often handled by stopping.
- **Using a diagonal covariance matrix without justification:** this silently assumes zero instantaneous cross-covariation.

## 7. Checkpoint problems

1. Starting from Itô's formula, derive \(\int_0^T W_s dW_s\) and explain exactly where the deterministic correction originates.
2. Apply Itô's formula to (f(x)=x^6). Derive a recurrence or integral expression for \(\mathbb E[W_t^6]\), stating why the stochastic-integral expectation is legitimate.
3. **Relative-price dynamics under correlated noise (unfamiliar application).** Let two positive processes satisfy
\[
dS_t^1=\mu_1S_t^1dt+\sigma_1S_t^1dW_t^1,\qquad
dS_t^2=\mu_2S_t^2dt+\sigma_2S_t^2dW_t^2,
\]
where the Brownian drivers have constant correlation \(\rho\in[-1,1]\), and the initial values are positive. For \(R_t=\log(S_t^1/S_t^2)\) and \(Z_t=S_t^1/S_t^2\), derive both stochastic differentials, including the covariance term. Find the conditional law of \(R_t-R_s\), including the degenerate-variance case, and give the exact condition under which \(Z\) is a true martingale on every finite horizon. Explain why zero drift for \(R\) is not generally the martingale condition for \(Z\).
4. **Linear transforms of correlated Brownian motion (unfamiliar application).** Let \(W^1,W^2\) be Brownian motions with instantaneous correlation \(\rho\), and define \(X_t=aW_t^1+bW_t^2\) and \(Y_t=cW_t^1+dW_t^2\). Compute \([X]_t\), \([Y]_t\), and \([X,Y]_t\). Give the exact algebraic condition for zero cross-variation. When both marginal variances are positive, explain why zero cross-variation makes the normalized processes independent Brownian motions in this jointly Gaussian setting, and why the same conclusion would not hold for arbitrary uncorrelated processes.
5. For (f(x,y)=x^2y) and a two-dimensional diffusion with covariance matrix (a_t), write the complete Itô drift correction, including the mixed derivative contribution.
6. Give a counterexample to the claim that an Itô integral always has a Gaussian distribution. Your example must use a predictable square-integrable integrand and explain why the resulting random variable is not Gaussian.
7. A proposed solution applies Itô's formula to (f(x)=1/x) for a process that may hit zero. Identify the logical gap and repair the argument using a suitable stopped process or a stronger pathwise condition.

## Author verification notes

- Brownian formula: (f\in C^2), with local stopping if derivatives are only defined on an open state interval.
- Diffusion formula: continuous semimartingale decomposition with progressively measurable coefficients and finite drift/variance integrals locally; expectation statements require extra integrability.
- Product rule: (d[X,Y]) is retained; for shared scalar Brownian noise it is the product of diffusion coefficients times (dt).
- Multidimensional correction: Hessian contracted with (a=\sigma\sigma^\top); off-diagonal entries appear twice in the double sum and therefore once as (a_{ij}f_{ij}) for each (i<j).
- Example 2: \,\(\mathbb E\int_0^T W_s^6ds=\int_0^T 15s^3ds<\infty\), so the stochastic integral is square-integrable and mean zero.
- No external text, exercises, code, or figures are copied.
