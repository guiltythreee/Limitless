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

## 5. OU stability and the stationary bias of Euler

For the centred OU process \(dX_t=-\kappa X_tdt+\eta dW_t\), Euler–Maruyama gives
\[
X_{n+1}=(1-\kappa h)X_n+\eta\sqrt h\,Z_n,
\qquad Z_n\overset{\mathrm{iid}}{\sim}N(0,1).
\]
The deterministic recursion is stable exactly when
\[
|1-\kappa h|<1
\quad\Longleftrightarrow\quad 0<\kappa h<2.
\]
In that range the chain is a Gaussian AR(1) with a unique invariant distribution. If its stationary variance is \(V_h\), stationarity and independence of \(Z_n\) give
\[
V_h=(1-\kappa h)^2V_h+\eta^2h.
\]
Hence
\[
V_h=\frac{\eta^2h}{1-(1-\kappa h)^2}
=\frac{\eta^2}{2\kappa-\kappa^2h}.
\]
The continuous OU process has invariant variance
\[
V=\frac{\eta^2}{2\kappa}.
\]
Therefore
\[
\frac{V_h}{V}=\frac{1}{1-\kappa h/2},
\qquad
V_h-V=\frac{\eta^2h}{4(1-\kappa h/2)}
=\frac{\eta^2}{4}h+O(h^2).
\]
Thus the Euler chain can be stable while its invariant variance is too large. Stability controls decay of deterministic perturbations; it does not remove stationary discretisation bias.

To estimate this bias numerically, compare the empirical stationary variance at several step sizes after controlling burn-in, use independent replications or batch means to quantify sampling uncertainty, and fit the bias against \(h\). If comparing trajectories across step sizes, couple coarse Brownian increments to sums of fine increments; do not mistake path-coupling error for stationary sampling error. A finite simulation also has burn-in error, which is distinct from both invariant-law discretisation bias and Monte Carlo variance.

## 6. Error budget and computational cost

Let the weak discretisation bias be \(O(h)\) and the Monte Carlo standard error be \(O(M^{-1/2})\). Balancing the two contributions gives
\[
h\asymp M^{-1/2},\qquad M\asymp h^{-2}.
\]
For target root-mean-square error \(\varepsilon\), choose \(h\asymp\varepsilon\) to control the bias and \(M\asymp\varepsilon^{-2}\) to control sampling error. On a fixed horizon, one path requires \(O(h^{-1})=O(\varepsilon^{-1})\) time steps. Therefore the total work is
\[
\boxed{O(Mh^{-1})=O(\varepsilon^{-3}).}
\]
This is a baseline complexity estimate, not a universal lower bound. It assumes a weak-order-one bias with constants uniform over the refinement range, a path payoff variance bounded independently of \(h\), independent Monte Carlo paths, and constant work per time step. Stiffness, path-dependent event detection, a variance that changes with \(h\), expensive coefficient evaluation, or variance-reduction/multilevel methods can change the allocation and cost. If \(h\) is reduced while \(M\) is held fixed, the bias may fall below the Monte Carlo standard error, so the observed error stops improving at the sampling-noise floor.

## 7. Advection–diffusion finite difference and exact von Neumann stability region

For
\[
u_t+v u_x=\nu u_{xx},\qquad \nu>0,
\]
use forward Euler in time, a centred first difference for \(u_x\), and a centred second difference for \(u_{xx}\) on a periodic grid:
\[
u_i^{n+1}=u_i^n-\frac c2(u_{i+1}^n-u_{i-1}^n)
+r(u_{i+1}^n-2u_i^n+u_{i-1}^n),
\]
where
\[
r=\frac{\nu\Delta t}{\Delta x^2},\qquad
c=\frac{v\Delta t}{\Delta x}.
\]
For a Fourier mode \(u_i^n=G(\xi)^n e^{\mathrm i i\xi}\), substitution gives
\[
G(\xi)=1-4r\sin^2(\xi/2)-\mathrm i c\sin\xi.
\]
Put \(y=\sin^2(\xi/2)\in[0,1]\), so \(\sin^2\xi=4y(1-y)\). Then
\[
|G(\xi)|^2-1
=(-8r+4c^2)y+(16r^2-4c^2)y^2.
\]
For this expression to be nonpositive for every \(y\in[0,1]\), the linear factor after dividing by \(y\) must be nonpositive at both endpoints. This is equivalent to
\[
-8r+4c^2\le0,\qquad
-8r+4c^2+16r^2-4c^2\le0.
\]
Since \(r>0\), these become
\[
\boxed{c^2\le2r,\qquad 0<r\le\tfrac12.}
\]
They are necessary and sufficient for this centred explicit scheme on the periodic grid. When \(v=0\), \(c=0\), and the heat-equation restriction \(0<r\le1/2\) is recovered. For nonzero advection, the additional \(c^2\le2r\) restriction is essential; satisfying the diffusion bound alone does not guarantee stability.

## 8. Feynman–Kac proof audit

A classical Feynman–Kac argument requires a non-explosive diffusion and a classical solution \(u\in C^{1,2}\) of
\[
u_t+\mathcal L_tu=0,\qquad u(T,x)=g(x),
\]
with terminal/boundary conditions appropriate to the state space. Also require \(g(X_T)\in L^1\).

One direct sufficient route is
\[
\mathbb E\!\left[\int_t^T
|\sigma(s,X_s)u_x(s,X_s)|^2ds\right]<\infty.
\]
Then the Itô integral in Itô's formula is a true square-integrable martingale, so its expectation is zero and the conditional-expectation representation follows.

Alternatively, define exit times
\[
\tau_n=\inf\{s\ge t:|X_s|\ge n\}\wedge T.
\]
On each stopped compact region, continuity of the coefficients and derivatives makes the stopped stochastic integral square-integrable under the usual local boundedness assumptions. Itô's formula and the PDE give
\[
u(t,x)=\mathbb E_{t,x}[u(\tau_n,X_{\tau_n})].
\]
Non-explosion and path continuity imply \(\tau_n\uparrow T\) almost surely and, with continuity up to the terminal boundary,
\[
u(\tau_n,X_{\tau_n})\longrightarrow g(X_T)\quad\text{a.s.}
\]
To pass expectations to the limit, one still needs a valid condition, for example uniform integrability of the stopped terminal-value family or domination by an integrable random variable. Almost-sure convergence alone is insufficient. This is the localization route; it does not follow merely from the fact that each stopped stochastic integral is a martingale.

If the coefficients or terminal payoff are not smooth enough, a classical \(C^{1,2}\) solution may not exist. A weak or viscosity solution may be appropriate, but its probabilistic representation requires the corresponding existence and uniqueness/comparison theorem in that solution class. A local-martingale term alone does not justify replacing its expectation by zero.

## 9. Coupled refinement and strong-order estimation

For each coarse interval of length \(h\), generate independent
\[
\Delta W_1,\Delta W_2\sim N(0,h/2)
\]
and set
\[
\Delta W_{\mathrm{coarse}}=\Delta W_1+\Delta W_2.
\]
The sum has law \(N(0,h)\) and is exactly the increment accumulated by the two fine steps. Repeating this construction couples the full coarse and fine Brownian paths.

Define
\[
D_h=X_T^{(h)}-X_T^{(h/2)},\qquad
E_h=\left(E|D_h|^2\right)^{1/2}.
\]
Under a strong-order-\(\gamma\) theorem, both approximations are driven by the same Brownian path and converge to the same exact solution, so the triangle inequality gives \(E_h=O(h^\gamma)\). In a regime where the leading error term does not cancel and the asymptotic ratio stabilizes, comparing \(E_h\) with \(E_{h/2}\) through
\[
\widehat\gamma_h=\log_2(E_h/E_{h/2})
\]
can estimate the observed order. This is an asymptotic diagnostic, not an identity: \(D_h\) is not the error against the exact solution, and accidental cancellation can make the difference unusually small.

With \(M\) independent coupled replications, estimate
\[
\widehat E_h=
\left(\frac1M\sum_{j=1}^M(D_h^{(j)})^2\right)^{1/2}.
\]
Quantify uncertainty by a replication-level bootstrap or a justified sampling approximation, and inspect stability across several refinements. Independent coarse and fine Brownian paths add unrelated path variation to the difference and can swamp the discretisation signal; coupling is essential for a useful strong-error comparison.

## 10. Statistical audit of a Milstein order claim

A defensible numerical audit must:
- state the exact strong-error norm (for example terminal-time root-mean-square error) and match it to the theorem;
- use the correct scalar Milstein update and nested Brownian paths at every resolution;
- use enough independent replications to estimate RMS errors, with uncertainty intervals based on replications rather than treating time steps as independent samples;
- use an exact solution or a demonstrably more accurate reference, and show its error is negligible relative to the measured error;
- fit \(\log(\widehat E_h)\) against \(\log h\) over a justified asymptotic range, report slope uncertainty, and check sensitivity to removing coarse or finest points;
- investigate pre-asymptotic behaviour, roundoff, payoff discontinuities, and any multiple-step-size selection that could bias the fitted slope;
- verify coefficient regularity, growth, moment assumptions, initial-data assumptions and scalar-noise scope of the theorem independently of the numerical plot.

A slope estimate near one is evidence that the experiment is consistent with order one for the tested SDE and norm. It is not a proof of the convergence theorem, nor does it establish the theorem's hypotheses.

---

## Verification record

- All ten checkpoint solutions derived independently from the displayed schemes and assumptions.
- Verified GBM Euler negativity probability is strictly positive for every fixed step when \(\sigma>0\).
- Verified OU Euler stability factor, exact-transition variance, and the discrete invariant variance \(V_h=\eta^2/(2\kappa-\kappa^2h)\); independently expanded its stationary bias as \(\eta^2h/4+O(h^2)\) for small \(h\).
- Verified scalar Milstein iterated-integral correction; its order-one theorem must be read with its stated scalar, coefficient-regularity and terminal-time norm restrictions.
- Verified that the classical Feynman–Kac expectation step needs a true-martingale or justified localization argument, not merely a local-martingale identity.
- Verified heat-equation Fourier amplification factor and \(r\leq1/2\) stability condition.
- Verified error-balance scaling \(M\asymp h^{-2}\) when weak bias is \(O(h)\).
- No numerical experiment is presented as proof of convergence.


## Exact probability of a negative Euler–Maruyama GBM step

For geometric Brownian motion with \(\sigma>0\), one Euler–Maruyama multiplier over a step of length \(h\) is
\[
F_h=1+\mu h+\sigma\sqrt h\,Z,
\qquad Z\sim N(0,1).
\]
Consequently, whenever the threshold is written in its usual form,
\[
p_h:=\mathbb P(F_h<0)
=\Phi\!\left(-\frac{1+\mu h}{\sigma\sqrt h}\right)>0.
\]
The strict inequality holds for every fixed \(h>0\), because a non-degenerate normal variable has positive probability below every finite threshold. Thus exact GBM positivity does not imply positivity of its Euler approximation.

For a uniform grid with \(N=T/h\) steps, the Brownian increments—and hence the multipliers—are independent. Therefore
\[
\mathbb P(\text{at least one negative multiplier})
=1-(1-p_h)^N.
\]
This is positive for every fixed finite grid. It is nevertheless not bounded away from zero as the grid is refined. For sufficiently small \(h\), Mills' ratio gives
\[
p_h\sim
\frac{\sigma\sqrt h}{\sqrt{2\pi}}
\exp\!\left(
-\frac{1}{2\sigma^2h}-\frac{\mu}{\sigma^2}
\right),
\]
and hence \((T/h)p_h\to0\). Using
\[
1-(1-p_h)^{T/h}\le (T/h)p_h,
\]
the probability of at least one negative multiplier on the fixed horizon tends to zero as \(h\downarrow0\).

The precise conclusion is therefore: negativity is possible with positive probability on every fixed grid, but this particular sign-failure probability vanishes under uniform refinement on a fixed finite horizon. It is a real finite-step defect, not evidence that the scheme fails to converge in its stated error norm.


## Milstein theorem-hypothesis cross-check

The scalar correction formula follows from the iterated Brownian integral, but the order-one convergence claim needs conditions on the derived coefficient as well as on the original drift and diffusion. In the autonomous scalar specialization of Kloeden–Platen, Theorem 10.3.5, write
\[
c(x)=\sigma(x)\sigma'(x).
\]
The theorem's coefficient conditions reduce to Lipschitz and linear-growth controls on \(b\), \(\sigma\), and \(c\); its time-regularity conditions are automatic in the autonomous case. Under the corresponding finite-second-moment initial-data condition and common-Brownian coupling, the terminal-time RMS Milstein error is \(O(h)\). This is the precise scope now used in the Lesson 9 draft. A smoothness label such as “\(C^3\)” is not used as a substitute for checking the derived coefficient \(c\).

The source's more general strong Itô–Taylor theorem (Theorem 10.6.3) imposes Lipschitz, smoothness and growth conditions on the associated coefficient functions in its index sets. The direct Milstein statement is therefore anchored to Theorem 10.3.5, with Theorem 10.6.3 as the general framework. The claim remains terminal-time \(L^2\); it is not upgraded to a multidimensional non-commutative-noise result.
