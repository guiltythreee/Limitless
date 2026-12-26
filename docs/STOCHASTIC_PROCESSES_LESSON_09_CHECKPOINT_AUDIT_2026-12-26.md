# Stochastic Processes — Lesson 9 checkpoint solution audit

**Status:** internal mathematical verification. These solutions are not registered, routed, published, or exposed to learners.  
**Scope:** all ten checkpoints in Lesson 9, “Numerical SDE and PDE methods”.  
**Standard:** derive each result from the stated scheme; distinguish convergence, stability and sampling error; do not treat numerical evidence as a proof.

---

## 1. Euler–Maruyama derivation

For
\[
X_t=X_0+\int_0^t b(s,X_s)\,ds+\int_0^t\sigma(s,X_s)\,dW_s,
\]
split the integrals at \(t_n\):
\[
X_{t_{n+1}}=X_{t_n}+\int_{t_n}^{t_{n+1}}b(s,X_s)ds
+\int_{t_n}^{t_{n+1}}\sigma(s,X_s)dW_s.
\]
Freeze the coefficients at the left endpoint:
\[
b(s,X_s)\approx b(t_n,X_{t_n}),\qquad
\sigma(s,X_s)\approx\sigma(t_n,X_{t_n}).
\]
The drift integral becomes \(b(t_n,X_n)\Delta t\), while the stochastic integral is approximated by \(\sigma(t_n,X_n)\Delta W_n\). Thus
\[
X_{n+1}=X_n+b(t_n,X_n)\Delta t+\sigma(t_n,X_n)\Delta W_n.
\]
Brownian increments satisfy \(\Delta W_n\sim N(0,\Delta t)\), so their standard deviation is \(\sqrt{\Delta t}\). A deterministic increment of order \(\Delta t\) would have the wrong variance scaling and would erase the diffusion's leading random contribution.

## 2. Strong versus weak convergence

Strong convergence asks whether the simulated path is close to the true path when both are driven by the same Brownian motion. For example,
\[
\left(\mathbb E|X_T-X_T^{(h)}|^2\right)^{1/2}\to0.
\]
Weak convergence asks whether expectations of test functions agree:
\[
\left|\mathbb E[\varphi(X_T)]-\mathbb E[\varphi(X_T^{(h)})]\right|\to0.
\]
A strong-error question is pathwise-sensitive; a weak-error question concerns a distributional functional. A theorem proved for smooth \(\varphi\) uses derivatives of \(\varphi\) in its error analysis. A digital payoff \(\mathbf 1_{\{X_T>K\}}\) is discontinuous at \(K\), so the smooth-test-function theorem cannot be applied without a separate smoothing or nonsmooth-payoff result.

## 3. Euler–Maruyama can violate GBM positivity

For GBM, the Euler factor is
\[
1+\mu h+\sigma\Delta W,\qquad \Delta W\sim N(0,h).
\]
If \(\sigma>0\), this is a non-degenerate normal random variable with unbounded support below. Therefore
\[
\mathbb P(1+\mu h+\sigma\Delta W<0)
=\Phi\!\left(-\frac{1+\mu h}{\sigma\sqrt h}\right)>0
\]
for every fixed \(h>0\). Hence an Euler step can make a positive current value negative with positive probability. By contrast, the exact transition multiplies by
\[
\exp((\mu-\tfrac12\sigma^2)h+\sigma\Delta W)>0
\]
almost surely. Exact-transition simulation preserves positivity at grid points.

## 4. Scalar Milstein correction

For the scalar autonomous equation, the stochastic Taylor expansion retains the iterated integral
\[
\int_{t_n}^{t_{n+1}}\int_{t_n}^{s}dW_u\,dW_s.
\]
By Itô's formula applied to \((W_s-W_{t_n})^2\),
\[
(\Delta W_n)^2
=2\int_{t_n}^{t_{n+1}}(W_s-W_{t_n})\,dW_s+\Delta t.
\]
Therefore the iterated integral equals
\[
\frac12((\Delta W_n)^2-\Delta t).
\]
The diffusion coefficient's spatial derivative multiplies this term, giving
\[
\frac12\sigma(X_n)\sigma'(X_n)((\Delta W_n)^2-\Delta t).
\]
The scalar order-one theorem requires sufficient differentiability and growth/moment control on the coefficients (in particular, conditions allowing the stochastic Taylor remainder to be bounded). A generic measurable or merely locally Lipschitz coefficient does not automatically satisfy that theorem. In multidimensional non-commutative noise, iterated cross-integrals/Lévy areas enter; the scalar correction alone is not the general formula.

## 5. OU Euler stability

For the deterministic deviation \(Y_n=X_n-\theta\), the Euler update is
\[
Y_{n+1}=(1-\kappa h)Y_n.
\]
The deviation decays in magnitude exactly when \(|1-\kappa h|<1\). Since \(\kappa>0\), this is equivalent to
\[
-1<1-\kappa h<1
\quad\Longleftrightarrow\quad 0<\kappa h<2.
\]
This is the stability condition of the explicit deterministic recursion. The exact OU transition multiplies the deviation by \(e^{-\kappa h}\), whose magnitude is below one for every \(h>0\). It therefore has no corresponding explicit-Euler stability restriction.

## 6. Balance weak bias and Monte Carlo error

Suppose the weak bias has magnitude \(O(h)\) and the Monte Carlo standard error is \(O(M^{-1/2})\). To make these comparable, choose
\[
h\asymp M^{-1/2},
\qquad\text{equivalently}\qquad M\asymp h^{-2}.
\]
For example, halving \(h\) requires roughly four times as many independent paths to keep the sampling error at the same order as the discretisation bias. This is only an error-balance rule: constants, payoff regularity, variance reduction and computational cost affect the optimal allocation. If the weak order is not one, the scaling changes.

## 7. Heat-equation finite difference and stability

Use
\[
u_t=\nu u_{xx},\qquad
u_{xx}(t_n,x_i)\approx
\frac{u_{i+1}^n-2u_i^n+u_{i-1}^n}{\Delta x^2}
\]
and forward Euler in time. This gives
\[
u_i^{n+1}=u_i^n+r(u_{i+1}^n-2u_i^n+u_{i-1}^n),
\qquad r=\frac{\nu\Delta t}{\Delta x^2}.
\]
For a Fourier mode \(e^{\mathrm i i\xi}\), the amplification factor is
\[
G(\xi)=1-4r\sin^2(\xi/2).
\]
Stability requires \(|G(\xi)|\leq1\) for every frequency. Since \(\sin^2(\xi/2)\in[0,1]\), this holds for \(0\leq r\leq1/2\). A drift term changes the amplification factor and may require an upwind or other stabilising discretisation. Variable coefficients, nonuniform grids and boundary closures also change the analysis; the heat-equation CFL condition cannot be copied unchanged.

## 8. Feynman–Kac conditions

A classical Feynman–Kac argument requires a non-explosive diffusion and a classical solution \(u\in C^{1,2}\) of
\[
u_t+\mathcal L_tu=0,\qquad u(T,x)=g(x),
\]
with terminal/boundary conditions appropriate to the state space. It also requires \(g(X_T)\in L^1\) and a justification for taking expectations in Itô's formula. One transparent sufficient condition is
\[
\mathbb E\!\left[\int_t^T|\sigma(s,X_s)u_x(s,X_s)|^2ds\right]<\infty,
\]
which makes the stochastic integral a true square-integrable martingale. More general conditions can be used, but localization must be followed by a valid uniform-integrability or expectation-limit argument. A local martingale alone does not justify replacing its expectation by zero. Under these conditions,
\[
u(t,x)=\mathbb E[g(X_T)\mid X_t=x].
\]
If the coefficients or terminal payoff are not smooth enough, a classical \(C^{1,2}\) solution may not exist. One may instead need a weak or viscosity solution and a corresponding uniqueness/comparison theorem in that solution class.

## 9. Coupling coarse and fine Brownian paths

For a coarse step of length \(h\), split it into two fine steps of length \(h/2\). Generate independent
\[
\Delta W_1,\Delta W_2\sim N(0,h/2)
\]
and use
\[
\Delta W_{\mathrm{coarse}}=\Delta W_1+\Delta W_2.
\]
The sum is \(N(0,h)\), so it has the correct coarse Brownian increment and is exactly the increment accumulated by the two fine steps. Repeating this construction across coarse intervals couples the entire coarse and fine Brownian paths consistently. Independent coarse and fine paths would add unrelated path noise to \(X_T^{(h)}-X_T^{(h/2)}\), potentially obscuring the strong discretisation error being measured.

## 10. What is needed before claiming an observed Milstein rate

A log-log slope near one is not enough. Check:
- the SDE coefficients satisfy the differentiability, growth and moment assumptions of the chosen strong-order theorem;
- the implementation uses the correct scalar Milstein correction and the same Brownian path at each refinement;
- several time-step refinements lie in the asymptotic regime rather than the pre-asymptotic or roundoff-dominated regime;
- the reference solution is exact or sufficiently more accurate, and its error is negligible relative to the measured error;
- the norm being plotted matches the theorem (terminal-time \(L^2\), path supremum, or another specified norm);
- enough independent Brownian paths are used to estimate the root-mean-square error with uncertainty bars;
- the fitted slope is stable to removing the coarsest/fine-most points and is not dominated by Monte Carlo noise;
- the same initial condition, coefficients and coupling are used at every resolution.

The experiment can support the predicted rate for the tested model. It cannot prove the theorem or show that the theorem's hypotheses hold for all models.

---

## Verification record

- All ten checkpoint solutions derived independently from the displayed schemes and assumptions.
- Verified GBM Euler negativity probability is strictly positive for every fixed step when \(\sigma>0\).
- Verified OU Euler stability factor and exact-transition variance.
- Verified scalar Milstein iterated-integral correction; its order-one theorem must be read with its stated scalar, coefficient-regularity and terminal-time norm restrictions.
- Verified that the classical Feynman–Kac expectation step needs a true-martingale or justified localization argument, not merely a local-martingale identity.
- Verified heat-equation Fourier amplification factor and \(r\leq1/2\) stability condition.
- Verified error-balance scaling \(M\asymp h^{-2}\) when weak bias is \(O(h)\).
- No numerical experiment is presented as proof of convergence.
