# Stochastic Processes — Lesson 9 Draft
## Numerical SDE and PDE methods: convergence, stability, and error budgets

> **Status:** curriculum draft for review. This file is not registered, routed, published, or counted as learner-facing course readiness.

## Learning objectives

By the end of this lesson, a learner should be able to:

1. Construct Euler–Maruyama and scalar Milstein approximations from an SDE.
2. Distinguish strong convergence from weak convergence and state the assumptions behind their usual orders.
3. Derive an exact time-step transition when one is available, and explain why it is preferable to an unnecessarily approximate scheme.
4. Diagnose a simple numerical stability restriction without confusing stability with convergence.
5. Connect a diffusion expectation to its backward Kolmogorov/Feynman–Kac PDE under appropriate regularity.
6. Derive and analyse an explicit finite-difference update for the heat equation.
7. Separate discretisation bias from Monte Carlo sampling error and design a meaningful numerical validation.

## Prerequisites and scope

**Required:** Lessons 2–4; Calculus: derivatives, taylor, integrals, partials, odes; Linear Algebra: covariance-cholesky for multidimensional extensions. Lesson 6 is recommended for the martingale and conditional-expectation arguments behind Feynman–Kac.

This lesson owns the Feynman–Kac/backward-PDE bridge and numerical SDE/PDE methods. It assumes the SDE and Itô-calculus foundations already developed; it does not replace a full numerical-analysis course or claim convergence from simulation alone.

## 1. Why numerical methods need their own error analysis

Consider the Itô SDE
\[
dX_t=b(t,X_t)\,dt+\sigma(t,X_t)\,dW_t,\qquad X_0=x_0.
\]

Even when a unique solution exists, a closed-form expression may not. A numerical method replaces the continuous path by values on a grid
\[
0=t_0<t_1<\cdots<t_N=T,\qquad \Delta t=T/N
\]
for a uniform grid. Write \(X_n\) for the approximation to \(X_{t_n}\), and
\[
\Delta W_n=W_{t_{n+1}}-W_{t_n}\sim N(0,\Delta t).
\]
The increments are independent across disjoint grid intervals.

A simulation is not automatically accurate because it uses many paths. There are two distinct approximations:
- time discretisation replaces the SDE by a discrete recursion;
- Monte Carlo replaces an expectation by a finite sample average.

Increasing the number of paths reduces sampling noise. It does not, by itself, remove time-discretisation bias.

## 2. Euler–Maruyama from the integral equation

The integral form over one time step is
\[
X_{t_{n+1}}=X_{t_n}
+\int_{t_n}^{t_{n+1}}b(s,X_s)\,ds
+\int_{t_n}^{t_{n+1}}\sigma(s,X_s)\,dW_s.
\]

Euler–Maruyama freezes both coefficients at the left endpoint:
\[
\boxed{
X_{n+1}=X_n+b(t_n,X_n)\Delta t
+\sigma(t_n,X_n)\Delta W_n.
}
\]

The scheme is not obtained by replacing \(dW_t\) with an ordinary small deterministic increment. The Gaussian increment has variance \(\Delta t\), so its typical magnitude is \(\sqrt{\Delta t}\), not \(\Delta t\).

### Example: geometric Brownian motion

For
\[
dS_t=\mu S_t\,dt+\sigma S_t\,dW_t,
\]
Euler–Maruyama gives
\[
S_{n+1}=S_n\left(1+\mu\Delta t+\sigma\Delta W_n\right).
\]

The exact solution is
\[
S_T=S_0\exp\left((\mu-\tfrac12\sigma^2)T+\sigma W_T\right).
\]
The exact solution is positive. The Euler factor
\(1+\mu\Delta t+\sigma\Delta W_n\) can be negative, so the Euler approximation can become negative even though the true GBM cannot. This is a property of the discretisation, not of the model.

For GBM, an exact grid simulation is available:
\[
S_{n+1}=S_n\exp\left((\mu-\tfrac12\sigma^2)\Delta t
+\sigma\sqrt{\Delta t}\,Z_n\right),
\qquad Z_n\overset{\mathrm{iid}}{\sim}N(0,1).
\]
When the exact transition is known, it avoids the time-discretisation error of Euler–Maruyama for grid-point values.

## 3. Strong and weak convergence are different questions

### Strong error

Strong convergence compares simulated and exact paths using the same Brownian motion. A common terminal-time definition is
\[
\left(\mathbb E|X_T-X_N|^p\right)^{1/p}\longrightarrow0.
\]
For a concrete sufficient theorem, first restrict to the autonomous scalar equation with globally Lipschitz drift and diffusion, linear growth (implied by global Lipschitz continuity), a deterministic initial value (or an independent square-integrable initial value), and a fixed finite horizon. Couple the numerical and exact solutions with the same Brownian motion. For the continuous interpolation
\[
\widetilde X_t=X_n+b(X_n)(t-t_n)+\sigma(X_n)(W_t-W_{t_n}),\qquad t_n\le t<t_{n+1},
\]
one standard estimate is
\[
\mathbb E\!\left[\sup_{0\le t\le T}|X_t-\widetilde X_t|^2\right]\le C h.
\]
Consequently the root-mean-square supremum error is \(O(h^{1/2})\), and the same order follows for terminal-time and grid-point root-mean-square errors. The constant may depend on the horizon, coefficient bounds and initial second moment, but not on \(h\). This is a sufficient global-Lipschitz result, not a theorem for arbitrary locally Lipschitz coefficients. Time-inhomogeneous versions require their own time-regularity assumptions. The interpolation and norm are part of the theorem statement, not optional notation.

### Weak error

Weak convergence concerns expectations of test functions:
\[
\left|\mathbb E[\varphi(X_T)]-\mathbb E[\varphi(X_N)]\right|
\longrightarrow0.
\]
A concrete sufficient weak-order result is available on a compact one-dimensional state space (the torus): take autonomous smooth periodic drift, diffusion and test function, with the diffusion uniformly bounded below by a positive constant, \(\sigma(x)\ge c>0\). Then the Euler–Maruyama terminal expectation satisfies
\[
\left|\mathbb E[\varphi(X_T)]-\mathbb E[\varphi(X_N)]\right|\le C h.
\]
This compact, uniformly elliptic setting is deliberately restrictive; it makes the regularity route through the backward PDE explicit. On \(\mathbb R\), other sufficient hypotheses are possible, but the needed derivative, growth and moment assumptions must be stated for the particular theorem being used. Do not infer weak order one merely from the phrase “smooth coefficients”.

A scheme can have different strong and weak orders. A weak-order statement for smooth \(\varphi\) should not be applied automatically to a discontinuous payoff such as \(\mathbf 1_{\{X_T>K\}}\). Such payoffs may need smoothing arguments or a separate theorem.

### What the orders mean

If \(\Delta t\) is divided by four:
- a strong order-\(1/2\) root-mean-square error is expected to be reduced by about a factor of two;
- a weak order-\(1\) bias is expected to be reduced by about a factor of four.

These are asymptotic rates under the theorem's hypotheses, not exact finite-grid guarantees.

## 4. Milstein's correction and why it improves strong order

For a scalar autonomous SDE
\[
dX_t=b(X_t)\,dt+\sigma(X_t)\,dW_t
\]
with sufficiently regular coefficients, the scalar Milstein update is
\[
\boxed{
X_{n+1}=X_n+b(X_n)\Delta t+\sigma(X_n)\Delta W_n
+\frac12\sigma(X_n)\sigma'(X_n)
\left((\Delta W_n)^2-\Delta t\right).
}
\]

The additional term comes from retaining the second-order stochastic contribution in the Itô–Taylor expansion. Since
\[
\int_{t_n}^{t_{n+1}}\int_{t_n}^{s}dW_u\,dW_s
=\frac12\left((\Delta W_n)^2-\Delta t\right),
\]
the correction accounts for Brownian quadratic variation that Euler–Maruyama omits.

For the autonomous scalar specialization of the Milstein theorem, assume \(X_0\in L^2\), the drift \(b\) and diffusion \(\sigma\) are globally Lipschitz, \(\sigma\in C^1\), and the derived Milstein coefficient \(c(x)=\sigma(x)\sigma'(x)\) is globally Lipschitz and of linear growth. (Global Lipschitz continuity of \(b,\sigma\) already gives their linear-growth bounds.) These conditions explicitly control the coefficient generated by the iterated Brownian integral; smoothness of \(b,\sigma\) alone is not a substitute for checking it. With the same Brownian motion driving the exact and numerical solutions and the scalar Milstein update above, the terminal-time estimate is
\[
\mathbb E|X_T-X_N^{\mathrm{Mil}}|^2\le C h^2,
\qquad
\big(\mathbb E|X_T-X_N^{\mathrm{Mil}}|^2\big)^{1/2}=O(h).
\]
This cited sufficient result is a terminal-time root-mean-square statement; it must not be silently upgraded to a path-supremum norm. Weaker coefficient assumptions may be available in other theorems, but must be checked rather than guessed. This claim is not a universal guarantee for every SDE. In multidimensional non-commutative-noise systems, order-one schemes generally require simulation of Lévy areas or an appropriate alternative; the scalar formula cannot simply be copied coordinate by coordinate.

### Example: GBM

Here \(b(x)=\mu x\), \(\sigma(x)=\sigma x\), and \(\sigma'(x)=\sigma\). Thus
\[
S_{n+1}=S_n\left[
1+\mu\Delta t+\sigma\Delta W_n
+\frac12\sigma^2\left((\Delta W_n)^2-\Delta t\right)
\right].
\]
This improves the strong order under the stated scalar regularity assumptions, but it is still an approximation and is not guaranteed to preserve positivity for every step.

## 5. Exact transitions and stability: the OU example

For the Ornstein–Uhlenbeck SDE
\[
dX_t=\kappa(\theta-X_t)\,dt+\eta\,dW_t,\qquad \kappa>0,
\]
the exact transition over a step of length \(h\) is
\[
X_{t+h}=\theta+(X_t-\theta)e^{-\kappa h}
+\eta\int_t^{t+h}e^{-\kappa(t+h-s)}\,dW_s.
\]
The stochastic integral is Gaussian, independent of \(\mathcal F_t\), with variance
\[
\eta^2\int_t^{t+h}e^{-2\kappa(t+h-s)}ds
=\frac{\eta^2}{2\kappa}(1-e^{-2\kappa h}).
\]
Therefore one may simulate the exact grid transition as
\[
X_{n+1}=\theta+(X_n-\theta)e^{-\kappa h}
+\eta\sqrt{\frac{1-e^{-2\kappa h}}{2\kappa}}\,Z_n.
\]

Euler–Maruyama instead gives
\[
X_{n+1}=(1-\kappa h)X_n+\kappa\theta h+\eta\sqrt h\,Z_n.
\]
For the deterministic mean-reversion part, deviations from \(\theta\) are multiplied by \(1-\kappa h\) at each step. They decay in magnitude exactly when
\[
|1-\kappa h|<1
\quad\Longleftrightarrow\quad
0<\kappa h<2.
\]
This is a stability restriction for this explicit recursion. It is not the same statement as the convergence order as \(h\to0\). The exact OU transition has no such explicit-step restriction.

## 6. Monte Carlo error is separate from time-step error

Suppose the target is
\[
V=\mathbb E[\varphi(X_T)].
\]
Using a time-discrete approximation \(X_N^{(h)}\) and \(M\) independent simulated paths gives
\[
\widehat V_{h,M}
=\frac1M\sum_{m=1}^M\varphi(X_{N,m}^{(h)}).
\]

Conditional on the chosen discretisation, its sampling variance is
\[
\operatorname{Var}(\widehat V_{h,M})
=\frac{\operatorname{Var}(\varphi(X_N^{(h)}))}{M}.
\]
The standard error is estimated by the sample standard deviation of the path payoffs divided by \(\sqrt M\).

The estimator's mean-square error relative to \(V\) decomposes as
\[
\mathbb E[(\widehat V_{h,M}-V)^2]
=\operatorname{Var}(\widehat V_{h,M})
+\left(\mathbb E[\widehat V_{h,M}]-V\right)^2.
\]
The first term is Monte Carlo variance; the second is squared discretisation bias (assuming the simulated paths are unbiased for the discrete scheme's expectation).

Consequences:
- increasing \(M\) reduces Monte Carlo standard error at the usual \(M^{-1/2}\) rate;
- decreasing \(h\) reduces discretisation bias according to the weak-error behaviour, when its assumptions apply;
- spending all computation on more paths while holding a coarse time step fixed can leave the dominant bias untouched.

A useful experiment varies both \(h\) and \(M\), reports a sampling confidence interval, and compares against an exact solution or a much finer reference when available. A confidence interval for the discrete estimator does not automatically cover the continuous-time target if discretisation bias has not been included.

## 7. From a diffusion to a backward PDE

Let \(X\) solve
\[
dX_s=b(s,X_s)ds+\sigma(s,X_s)dW_s,
\]
and define, for the diffusion restarted from state \(x\) at time \(t\),
\[
u(t,x)=\mathbb E_{t,x}[g(X_T)].
\]
Here \(\mathbb E_{t,x}\) denotes expectation for that restarted process; it avoids treating the zero-probability event \(X_t=x\) as an ordinary conditioning event.
A precise classical sufficient formulation is: the diffusion is non-explosive; \(u\in C^{1,2}([0,T)\times\mathbb R)\) solves the backward equation with terminal condition \(u(T,x)=g(x)\) in the appropriate limiting sense; \(g(X_T)\) is integrable; and the stochastic integrand is square-integrable, for example
\[
\mathbb E\!\left[\int_t^T |\sigma(s,X_s)\,\partial_xu(s,X_s)|^2\,ds\right]<\infty.
\]
Then the Itô integral is a true martingale, and Itô's formula gives the conditional-expectation representation. More general growth conditions can replace this square-integrability condition if localization and a justified uniform-integrability or expectation-limit argument are supplied. A local-martingale term alone is not enough to take expectations without further justification. Under these conditions the Feynman–Kac/backward Kolmogorov equation is
\[
\boxed{
\partial_tu(t,x)+b(t,x)\partial_xu(t,x)
+\frac12\sigma^2(t,x)\partial_{xx}u(t,x)=0,
\qquad u(T,x)=g(x).
}
\]

The generator is
\[
\mathcal L_t f(x)=b(t,x)f'(x)+\frac12\sigma^2(t,x)f''(x).
\]
The PDE is \(\partial_tu+\mathcal L_tu=0\). Its direction is backward in time because the terminal value is prescribed at \(T\).

The formula is not a licence to assume a classical \(C^{1,2}\) solution for every coefficient and payoff. With weaker regularity, the appropriate statement may involve a weak or viscosity solution, and uniqueness must be tied to a specified solution class and boundary/growth conditions.

## 8. A finite-difference derivation and its stability condition

For the heat equation
\[
u_t=\nu u_{xx},\qquad \nu>0,
\]
use a uniform spatial grid \(x_i=i\Delta x\) and time step \(\Delta t\). The centred second difference is
\[
u_{xx}(t_n,x_i)\approx
\frac{u_{i+1}^n-2u_i^n+u_{i-1}^n}{(\Delta x)^2}.
\]
Forward Euler in time gives
\[
u_i^{n+1}=u_i^n+r(u_{i+1}^n-2u_i^n+u_{i-1}^n),
\qquad r=\frac{\nu\Delta t}{(\Delta x)^2}.
\]
For this explicit scheme on the standard uniform grid, the von Neumann stability condition is
\[
0\le r\le\frac12.
\]
Equivalently, \(\Delta t\le(\Delta x)^2/(2\nu)\). This condition is specific to the stated heat-equation discretisation. Adding drift, variable coefficients, irregular grids or different boundary conditions changes the stability analysis.

An implicit time step can remove this explicit heat-equation restriction, but unconditional stability does not mean zero discretisation error. Consistency, boundary treatment, convergence and conditioning still need analysis.

## 9. How to validate a numerical experiment

A credible numerical report should state:

1. the SDE/PDE, parameter values, initial and boundary conditions;
2. the exact scheme and the distribution used for every random increment;
3. the time grid, number of paths and random-number coupling across refinements;
4. the target quantity and whether the error is strong, weak or a sampling standard error;
5. the theorem assumptions believed to apply;
6. the observed rate across several refinements, not just one pair of grids;
7. whether an exact solution or independent benchmark exists;
8. which sources of error remain uncontrolled.

For strong-error comparisons, coarse and fine approximations must be driven by consistently coupled Brownian increments. Independent paths at each resolution add avoidable noise to the difference. For weak-error comparisons, compare sample means and include their standard errors; apparent rate estimates from differences smaller than Monte Carlo noise are not reliable.

Numerical evidence can reveal a bug or support a predicted rate. It cannot prove a convergence theorem or validate assumptions that the experiment does not test.

## 10. Common failure modes

- Replacing a Brownian increment by a deterministic increment of size \(\Delta t\), rather than a Gaussian increment of variance \(\Delta t\).
- Calling strong order \(1/2\) a weak order, or vice versa.
- Applying smooth-payoff weak-order results to discontinuous payoffs without justification.
- Assuming more Monte Carlo paths remove time-discretisation bias.
- Using the scalar Milstein formula unchanged for multidimensional non-commutative noise.
- Confusing a stability restriction with a convergence theorem.
- Reporting a confidence interval for the discrete estimator as if it automatically covered the continuous-time target.
- Treating Feynman–Kac as a classical-solution theorem without regularity, growth and boundary assumptions.
- Interpreting a successful simulation as proof of a mathematical theorem.

## 11. Checkpoint problems

1. **Derive Euler–Maruyama.** Starting from the integral equation, derive the update for a time-inhomogeneous scalar SDE. State which coefficients are evaluated at the left endpoint and why \(\Delta W_n\) has scale \(\sqrt{\Delta t}\).
2. **Strong versus weak.** Give an example of two different questions answered by strong and weak convergence. Explain why a weak-order theorem for smooth test functions does not automatically cover a digital indicator payoff.
3. **GBM positivity.** Show that the Euler–Maruyama update for GBM can become negative with positive probability for every fixed \(h>0\) when \(\sigma>0\). Contrast this with exact-transition simulation.
4. **Milstein derivation.** Derive the scalar Milstein correction from the iterated Brownian integral. Identify the regularity assumptions that are absent from a bare SDE statement.
5. **OU stability and stationary bias.** For the centred OU process \(dX_t=-\kappa X_tdt+\eta dW_t\), derive the Euler recursion, its stability range, and the invariant distribution of the resulting discrete-time chain. Compare its stationary variance with the continuous OU invariant variance, obtain the leading small-\(h\) bias, and explain why numerical stability does not imply an unbiased stationary law. Describe how you would separate this bias from Monte Carlo noise in a refinement experiment.
6. **Error budget and computational cost.** Suppose the weak discretisation bias is \(O(h)\), the Monte Carlo standard error is \(O(M^{-1/2})\), and the cost of one simulated path is \(O(h^{-1})\) on a fixed time horizon. For a target root-mean-square error \(\varepsilon\), derive a balanced choice of \(h\) and \(M\), then derive the resulting asymptotic computational cost in \(\varepsilon\). Explain why reducing the time step without increasing the number of paths can expose Monte Carlo error, and identify at least two assumptions behind this complexity estimate that could fail in practice.
7. **Advection–diffusion stability.** On a periodic grid, apply forward Euler in time and centred differences in space to \(u_t+v u_x=\nu u_{xx}\), with \(\nu>0\). Derive the Fourier amplification factor in terms of \(r=\nu\Delta t/\Delta x^2\) and \(c=v\Delta t/\Delta x\). Determine the necessary and sufficient conditions on \(r,c\) for \(|G(\xi)|\leq1\) at every Fourier frequency. Show how the pure heat-equation condition is recovered when \(v=0\), and explain why a diffusion-only CFL bound misses the advection restriction.
8. **Feynman–Kac proof audit.** Starting from a classical \(C^{1,2}\) solution of the backward equation, apply Itô's formula up to an increasing sequence of exit times. Identify a transparent condition that makes the stochastic-integral term a true martingale, and an alternative condition that permits passage from the stopped identities to the terminal expectation. Explain why a local-martingale identity alone is insufficient. Finally identify when a weak or viscosity solution may replace the classical solution and what uniqueness principle would then be needed.
9. **Coupled refinement and strong-order estimation.** Construct a nested Brownian coupling for Euler–Maruyama with steps \(h\) and \(h/2\). Define a paired terminal-error estimator using \(D_h=X_T^{(h)}-X_T^{(h/2)}\). Explain why, under a strong-order theorem and in the asymptotic regime, the root-mean-square size of \(D_h\) can be used to estimate the order through a log-ratio across refinements. State why this is not exactly the error against the true solution, how independent coarse/fine paths contaminate the estimate, and how you would quantify sampling uncertainty.
10. **Statistical audit of a Milstein order claim.** You have numerical data at several step sizes and a claimed strong-order-one slope. Design a defensible analysis: specify the error norm, Brownian coupling, number of independent replications, uncertainty estimate and log-log regression. Explain how reference-solution error, pre-asymptotic behaviour, roundoff and multiple-step-size selection can bias the slope. Distinguish evidence that a particular experiment is consistent with order one from a proof that the theorem applies to the SDE.

## Author verification notes

- Euler–Maruyama is derived by freezing the drift and diffusion at the left endpoint of the SDE integral equation.
- The Euler–Maruyama strong-order statement is now tied to a globally Lipschitz sufficient theorem, a common Brownian driver, an explicit continuous interpolation and a root-mean-square supremum norm; other norms are not conflated.
- The weak-order-one statement is tied to a deliberately restrictive smooth, uniformly elliptic compact-state theorem; it is not presented as automatic on the real line or for nonsmooth payoffs.
- The scalar Milstein order-one statement is tied to the autonomous scalar specialization of Kloeden–Platen Theorem 10.3.5: \(b\), \(\sigma\), and the derived coefficient \(\sigma\sigma'\) satisfy the theorem's Lipschitz/growth bounds; time-regularity conditions are automatic in the autonomous case. The estimate is terminal-time \(L^2\), not a path-supremum or multidimensional theorem.
- The Feynman–Kac expectation step now explicitly requires an integrable terminal value and a true-martingale justification for the Itô term (or a valid localization/UI replacement).
- The scalar Milstein correction uses \(\frac12\sigma\sigma'((\Delta W)^2-\Delta t)\). Multidimensional non-commutative noise is explicitly excluded from this simplified formula.
- The OU exact transition variance is \(\eta^2(1-e^{-2\kappa h})/(2\kappa)\); the EM deterministic stability factor is \(1-\kappa h\).
- For the explicit heat-equation scheme, \(r=\nu\Delta t/(\Delta x)^2\le1/2\). This is not asserted for general parabolic PDEs.
- The MSE decomposition separates Monte Carlo variance from squared discretisation bias.
- The Feynman–Kac statement is qualified by classical-solution regularity and by the possibility of weak/viscosity formulations.
- The Markov expectation is written as \(\mathbb E_{t,x}\), expectation for a process restarted from \(x\) at time \(t\), rather than as conditioning on a point event.
- Numerical-order cross-checks: Andreas Eberle, *Stochastic Analysis* (2013), §3.4, Theorem 3.20, pp. 148–151; Urbain Vaes, *Strong and Weak Convergence of the Euler–Maruyama Method*, Theorems 1 and 4. These are independent lecture-note cross-checks, not a substitute for final verification against the selected primary textbook editions.
- No external text, exercises, solutions, code or figures are copied.
