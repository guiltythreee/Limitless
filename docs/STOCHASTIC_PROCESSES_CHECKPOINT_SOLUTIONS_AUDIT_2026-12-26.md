# Stochastic Processes — checkpoint solution audit

**Status:** internal mathematical verification only. These solutions are not registered, routed, published, or exposed to learners.  
**Scope of this pass:** Lessons 1 and 2 (12 checkpoint problems).  
**Source drafts:** `STOCHASTIC_PROCESSES_LESSON_01_DRAFT_2026-12-26.md` and `STOCHASTIC_PROCESSES_LESSON_02_DRAFT_2026-12-26.md`.  
**Verification standard:** derive each result from the stated assumptions; distinguish pathwise, almost-sure, in-probability and \(L^2\) claims; do not use an Itô-integral theorem before its construction.

---

## Lesson 1 — Filtered spaces, Brownian motion and quadratic variation

### Problem 1 — Filtration diagnosis

Let \(W\) be Brownian relative to its natural filtration \(\mathbb F\), fix \(h>0\), and set \(X_t=W_{t+h}\).

For \(h>0\), \(W_{t+h}\) is not generally \(\mathcal F_t\)-measurable: it contains the future increment \(W_{t+h}-W_t\), which is independent of \(\mathcal F_t\) and non-degenerate. Thus \(X\) is not adapted to the natural Brownian filtration and therefore is not predictable there.

If the filtration is enlarged at time zero to reveal the entire Brownian path, so that \(\mathcal G_t=\mathcal F_\infty\) for every \(t\), then \(X\) is adapted (indeed, every path coordinate is already known at time zero). But Brownian motion is no longer Brownian relative to \(\mathbb G\): for \(s<t\), the increment \(W_t-W_s\) is \(\mathcal G_s\)-measurable, so it cannot be independent of \(\mathcal G_s\) unless it is almost surely constant. Its variance is \(t-s>0\). The enlargement makes future information available too early and destroys the Brownian independent-increment condition relative to the enlarged filtration.

### Problem 2 — Nonuniform partitions

Write \(\Delta_i=t_i-t_{i-1}\) and
\[
Q_{\pi_n}(W)=\sum_i (W_{t_i}-W_{t_{i-1}})^2.
\]
For a deterministic partition, Brownian increments are independent and \(N(0,\Delta_i)\). Hence
\[
\mathbb E[Q_{\pi_n}(W)]=\sum_i\Delta_i=T,
\qquad
\operatorname{Var}(Q_{\pi_n}(W))=2\sum_i\Delta_i^2.
\]
Since \(\Delta_i\leq|\pi_n|\),
\[
\mathbb E[(Q_{\pi_n}(W)-T)^2]
=2\sum_i\Delta_i^2
\leq 2|\pi_n|\sum_i\Delta_i
=2T|\pi_n|.
\]
If \(|\pi_n|\to0\), the right-hand side tends to zero, so \(Q_{\pi_n}(W)\to T\) in \(L^2\), and therefore in probability by Chebyshev's inequality.

This estimate alone does not establish almost-sure convergence along every sequence: \(L^2\) convergence implies convergence in probability, not automatically almost-sure convergence. A summability condition such as \(\sum_n|\pi_n|<\infty\), combined with the displayed bound and Borel–Cantelli, is one sufficient route to almost-sure convergence along that sequence. Stronger almost-sure statements require a separate argument and must not be inferred from the \(L^2\) estimate alone.

### Problem 3 — Drift versus diffusion

Let \(X_t=at+bW_t\), with constants \(a,b\).

The mean is
\[
\mathbb E[X_t]=at,
\]
and the variance is
\[
\operatorname{Var}(X_t)=b^2t.
\]
For \(s,t\geq0\),
\[
\operatorname{Cov}(X_s,X_t)
=b^2\operatorname{Cov}(W_s,W_t)
=b^2\min(s,t),
\]
because the deterministic drift contributes no covariance. For a deterministic partition of \([0,t]\),
\[
\sum_i(\Delta_iX)^2
=\sum_i(a\Delta_i t+b\Delta_iW)^2
\longrightarrow b^2t
\]
in probability; the squared drift term and drift–Brownian cross term vanish as the mesh tends to zero. Thus \([X]_t=b^2t\).

The drift \(a\) changes the mean and covariance of levels only through the deterministic mean; it contributes no quadratic variation. The diffusion scale \(b\) controls the variance, covariance and quadratic variation. Since \(X_t-at=bW_t\), this centred process is a martingale relative to any filtration with respect to which \(W\) is Brownian. If \(b=0\), it is the constant-zero martingale.

### Problem 4 — Correlated two-factor increments

Assume \((W^1,W^2)\) is a two-dimensional Brownian motion with covariance rate
\[
\begin{pmatrix}1&\rho\\ \rho&1\end{pmatrix},
\qquad -1\leq\rho\leq1.
\]
For each partition interval, the increment pair is centred jointly Gaussian, has variances \(\Delta_i\), covariance \(\rho\Delta_i\), and is independent of increment pairs on other intervals.

Let \(U_i=\Delta_iW^1\Delta_iW^2\). Then
\[
\mathbb E[U_i]=\rho\Delta_i.
\]
For a centred bivariate normal pair with equal variance \(\Delta_i\) and correlation \(\rho\), Isserlis' formula gives
\[
\mathbb E[(\Delta_iW^1)^2(\Delta_iW^2)^2]
=(1+2\rho^2)\Delta_i^2.
\]
Therefore
\[
\operatorname{Var}(U_i)
=(1+\rho^2)\Delta_i^2.
\]
Independence across disjoint increments yields
\[
\mathbb E\left[\left(\sum_iU_i-\rho T\right)^2\right]
=(1+\rho^2)\sum_i\Delta_i^2
\leq(1+\rho^2)T|\pi|.
\]
Hence the cross-increment sum converges to \(\rho T\) in \(L^2\), and in probability.

The covariance assumption is a joint Brownian assumption: the pair has independent increments as a vector and the stated covariance matrix. Zero correlation then implies independent Brownian coordinates. For arbitrary processes, zero correlation alone does not imply independence; uncorrelated non-Gaussian variables can be dependent.

### Problem 5 — Theorem-hypothesis audit

The proposed argument omits a time-measurability condition. Adaptedness says only that each \(H_t\) is \(\mathcal F_t\)-measurable. It does not, by itself, make \((t,\omega)\mapsto H_t(\omega)\) measurable with respect to the predictable sigma-algebra, nor does it guarantee that the process belongs to the integrand class used to construct the Itô integral.

A sufficient correction for the \(L^2\) construction in Lesson 2 is:
- \(H\) is predictable (or progressively measurable in a standard Itô-integral construction); and
- \(\mathbb E\int_0^T H_t^2\,dt<\infty\).

The lesson has established the filtration and measurability distinctions and the Brownian quadratic-variation facts. It has not yet defined the stochastic integral. That construction belongs to Lesson 2 and must proceed from elementary predictable processes and the Itô isometry.

---

## Lesson 2 — Construction of the Itô integral

### Problem 1 — Predictability audit

For Brownian motion with its natural filtration, \(H_t=W_t\) is adapted and has continuous paths. Every continuous adapted process is predictable, so \(H\) is predictable.

For fixed \(h>0\), \(G_t=W_{t+h}\) is generally not \(\mathcal F_t\)-measurable, because it uses a future increment. It is therefore not adapted and cannot be predictable in the natural filtration. The distinction is not whether the process has a random value; it is whether that value is measurable using information available at the required time. The path continuity of \(W\) makes \(H\) predictable, but does not make the future-shifted process \(G\) adapted.

### Problem 2 — Isometry from first principles

Let
\[
H_t=\sum_{i=0}^{n-1}H_i\mathbf 1_{(t_i,t_{i+1}]}(t),
\qquad H_i\in L^2(\mathcal F_{t_i}),
\]
and define
\[
I_T(H)=\sum_iH_i\Delta_iW,
\qquad \Delta_iW=W_{t_{i+1}}-W_{t_i}.
\]
Expanding the square,
\[
\mathbb E[I_T(H)^2]
=\sum_i\mathbb E[H_i^2(\Delta_iW)^2]
+2\sum_{i<j}\mathbb E[H_i\Delta_iW\,H_j\Delta_jW].
\]

For a diagonal term, \(\Delta_iW\) is independent of \(\mathcal F_{t_i}\) and has second moment \(\Delta t_i=t_{i+1}-t_i\). Thus
\[
\mathbb E[H_i^2(\Delta_iW)^2]
=\Delta t_i\,\mathbb E[H_i^2].
\]

For \(i<j\), the product \(H_i\Delta_iW H_j\) is \(\mathcal F_{t_j}\)-measurable, because \(t_{i+1}\leq t_j\) and \(H_j\in\mathcal F_{t_j}\). The later increment has conditional mean zero:
\[
\mathbb E[\Delta_jW\mid\mathcal F_{t_j}]=0.
\]
Therefore
\[
\mathbb E[H_i\Delta_iW H_j\Delta_jW]
=\mathbb E\left[H_i\Delta_iW H_j
\,\mathbb E[\Delta_jW\mid\mathcal F_{t_j}]\right]=0.
\]
All cross terms vanish. Summing the diagonal terms gives
\[
\mathbb E[I_T(H)^2]
=\sum_i\Delta t_i\,\mathbb E[H_i^2]
=\mathbb E\int_0^T H_t^2\,dt.
\]
The filtration is essential: it makes the coefficient for the later interval known before that interval's Brownian increment, whose conditional mean is zero.

### Problem 3 — Random coefficient

Let \(A\in\mathcal F_s\), \(P(A)=p\), and \(H_t=\mathbf 1_A\) on \((s,u]\), zero elsewhere. The elementary integral is
\[
I=\int_0^T H_t\,dW_t
=\mathbf 1_A(W_u-W_s).
\]
Since \(W_u-W_s\) is independent of \(\mathcal F_s\), it is independent of \(\mathbf 1_A\), is centred, and has variance \(u-s\). Hence
\[
\mathbb E[I]=0,
\qquad
\operatorname{Var}(I)=\mathbb E[I^2]
=P(A)\mathbb E[(W_u-W_s)^2]
=p(u-s).
\]
The isometry gives the same result:
\[
\mathbb E\int_0^T H_t^2dt
=\int_s^u\mathbb E[\mathbf 1_A]dt=p(u-s).
\]
The independence used here is justified by \(A\in\mathcal F_s\) and the Brownian increment's independence of \(\mathcal F_s\); it is not an assumption about arbitrary random coefficients.

### Problem 4 — Approximation rate

Suppose
\[
\mathbb E\int_0^T(H_t^{(n)}-H_t)^2dt
\leq Cn^{-\alpha}.
\]
By the Itô isometry,
\[
\mathbb E\left[
\left(I_T(H^{(n)})-I_T(H)\right)^2
\right]
\leq Cn^{-\alpha}.
\]
Thus the mean-square error is at most \(Cn^{-\alpha}\), and the root-mean-square error is at most
\[
\sqrt C\,n^{-\alpha/2}.
\]
This decays faster than \(n^{-1}\) exactly when \(\alpha/2>1\), i.e. \(\alpha>2\). At \(\alpha=2\) the bound is order \(n^{-1}\); for \(0<\alpha<2\) it decays more slowly.

### Problem 5 — Deterministic integrand

First let \(h\) be a deterministic step function:
\[
h_t=\sum_i c_i\mathbf 1_{(t_i,t_{i+1}]}(t).
\]
Then
\[
I_T(h)=\sum_i c_i(W_{t_{i+1}}-W_{t_i}).
\]
The increments are independent centred Gaussian variables. A linear combination of independent Gaussian variables is Gaussian, with mean zero and variance
\[
\sum_i c_i^2(t_{i+1}-t_i)=\int_0^T h_t^2dt.
\]
For general deterministic \(h\in L^2([0,T])\), choose deterministic step functions \(h^{(n)}\to h\) in \(L^2([0,T])\). The isometry gives \(I_T(h^{(n)})\to I_T(h)\) in \(L^2\), hence in probability. The characteristic functions of the approximating normal variables are
\[
\varphi_n(v)=\exp\left(-\frac{v^2}{2}\int_0^T(h_t^{(n)})^2dt\right).
\]
Their variances converge to \(\int_0^T h_t^2dt\), so \(\varphi_n(v)\) converges to the characteristic function of \(N(0,\int h^2)\). Therefore \(I_T(h)\) has that Gaussian distribution (degenerate at zero if \(h=0\) almost everywhere).

### Problem 6 — Domain diagnosis

The condition \(\mathbb E\int_0^T H_t^2dt<\infty\) is a norm bound, not a measurability statement. The construction in Lesson 2 completes elementary predictable processes in the predictable \(L^2(dt\times dP)\) space. If \(H\) is only known to be adapted, its joint/predictable measurability has not been established, so it has not been shown to be an element of that space.

A sufficient condition is that \(H\) is predictable and \(\mathbb E\int_0^T H_t^2dt<\infty\). Under the standard Brownian setup, progressive measurability with the same expected-energy condition is another standard admissible formulation. One must state the process class used by the chosen construction.

### Problem 7 — Covariance identity

For predictable \(H,G\) with finite expected energy, \(H+G\) and \(H-G\) also have finite expected energy. Polarization gives
\[
\begin{aligned}
\mathbb E[I_T(H)I_T(G)]
&=\frac14\left(\mathbb E[I_T(H+G)^2]
-\mathbb E[I_T(H-G)^2]\right)\\
&=\frac14\mathbb E\int_0^T
\left((H_t+G_t)^2-(H_t-G_t)^2\right)dt\\
&=\mathbb E\int_0^T H_tG_t\,dt.
\end{aligned}
\]
The product is integrable by Cauchy–Schwarz on the product measure:
\[
\mathbb E\int_0^T|H_tG_t|dt
\leq
\left(\mathbb E\int_0^T H_t^2dt\right)^{1/2}
\left(\mathbb E\int_0^T G_t^2dt\right)^{1/2}<\infty.
\]
Thus the right-hand side is well-defined and polarization is legitimate.

---

## Verification record

- Lesson 1: all five checkpoint problems independently derived.
- Lesson 2: all seven checkpoint problems independently derived.
- Key hypotheses checked: filtration-relative Brownian property, deterministic partitions, predictable measurability, expected square-integrability, and the exact convergence modes.
- This is not yet a verification of Lessons 3–7, and it is not approval to register or publish any lesson.


---

## Lesson 3 — Itô's formula, covariation and product rules

### Problem 1 — Derive the Brownian integral

Apply Itô's formula to \(f(x)=x^2\):
\[
d(W_t^2)=2W_t\,dW_t+dt.
\]
Integrating from \(0\) to \(T\) and using \(W_0=0\),
\[
W_T^2=2\int_0^T W_s\,dW_s+T,
\qquad
\boxed{\int_0^T W_s\,dW_s=\frac12(W_T^2-T).}
\]
The deterministic correction \(-T/2\) is the contribution of Brownian quadratic variation \([W]_T=T\). Ordinary chain rule would omit it.

### Problem 2 — Sixth moment

For \(f(x)=x^6\), \(f'(x)=6x^5\) and \(f''(x)=30x^4\). Itô's formula gives
\[
W_t^6=6\int_0^t W_s^5\,dW_s+15\int_0^t W_s^4\,ds.
\]
The stochastic integral is square-integrable on each finite horizon because
\[
\mathbb E\int_0^t 36W_s^{10}ds
=36\int_0^t945s^5ds
=5670t^6<\infty.
\]
It is therefore a mean-zero martingale. Using \(\mathbb E[W_s^4]=3s^2\),
\[
\mathbb E[W_t^6]
=15\int_0^t3s^2ds
=\boxed{15t^3}.
\]
This derives the sixth moment from Itô's formula and the fourth moment rather than importing the Gaussian moment formula.

### Problem 3 — Logarithm of geometric Brownian motion

For \(dX_t=\alpha X_tdt+\beta X_tdW_t\), stop first on compact subintervals of \((0,\infty)\) so that \(f(x)=\log x\) is legitimate. Since \(f'(x)=1/x\), \(f''(x)=-1/x^2\), and \(d[X]_t=\beta^2X_t^2dt\),
\[
d\log X_t
=\left(\alpha-\frac12\beta^2\right)dt+\beta\,dW_t.
\]
Integrating gives the candidate
\[
X_t=X_0\exp\left((\alpha-\tfrac12\beta^2)t+\beta W_t\right).
\]
The right-hand side is strictly positive for every finite \(t\), almost surely. Itô's formula applied to this candidate verifies the original SDE. This positivity proves that the logarithmic transformation remains valid on every finite time interval; it is not assumed in advance.

### Problem 4 — Correlated Brownian covariation

By bilinearity of quadratic covariation,
\[
[X,Y]_t=[W^1+W^2,W^1]_t
=[W^1]_t+[W^2,W^1]_t.
\]
Since \([W^1]_t=t\) and \([W^2,W^1]_t=\rho t\),
\[
\boxed{d[X,Y]_t=(1+\rho)dt.}
\]
When \(\rho=0\), the independent-driver cross term vanishes but the shared \(W^1\) term remains, giving \(dt\). Positive or negative correlation changes the cross term by \(\rho dt\).

### Problem 5 — Itô drift correction for \(f(x,y)=x^2y\)

The derivatives are
\[
f_x=2xy,\quad f_y=x^2,\quad
f_{xx}=2y,\quad f_{xy}=f_{yx}=2x,\quad f_{yy}=0.
\]
For covariance matrix \(a_t\), the second-order correction is
\[
\frac12\left(a_{11}f_{xx}+2a_{12}f_{xy}+a_{22}f_{yy}\right)dt
=\boxed{(a_{11}y+2a_{12}x)dt}.
\]
If \(dX=b\,dt+\sigma\,dW\), the complete drift of \(f(X)\) is
\[
\left(2xy\,b_1+x^2b_2+a_{11}y+2a_{12}x\right)dt.
\]
The factor \(2a_{12}\) inside the half-Hessian contraction comes from the two equal mixed-derivative entries. Omitting either one would halve the mixed term incorrectly.

### Problem 6 — A non-Gaussian Itô integral

Let
\[
H_t=W_1\mathbf1_{(1,2]}(t).
\]
This process is predictable because \(W_1\in\mathcal F_1\) is known at the left endpoint of the interval. It is square-integrable:
\[
\mathbb E\int_0^2H_t^2dt=\mathbb E[W_1^2]=1.
\]
Its integral is
\[
I=\int_0^2H_t\,dW_t=W_1(W_2-W_1).
\]
The two factors are independent \(N(0,1)\) variables. Thus \(\mathbb E[I]=0\), \(\mathbb E[I^2]=1\), and
\[
\mathbb E[I^4]
=\mathbb E[W_1^4]\mathbb E[(W_2-W_1)^4]
=3\cdot3=9.
\]
A centred Gaussian variable of variance one has fourth moment \(3\), not \(9\). Therefore \(I\) is not Gaussian, despite being an Itô integral with a predictable square-integrable integrand.

### Problem 7 — Applying \(1/x\) near zero

The function \(f(x)=1/x\) is \(C^2\) only on \((0,\infty)\). If \(X\) may hit zero, Itô's formula cannot be applied across that boundary. For \(0<\varepsilon<R\), define
\[
\tau_{\varepsilon,R}
=\inf\{t\geq0:X_t\notin(\varepsilon,R)\}.
\]
Apply Itô's formula to \(f(X_{t\wedge\tau_{\varepsilon,R}})\), where the state remains in the compact interval \([\varepsilon,R]\) up to the stopping time. Any limit as \(\varepsilon\downarrow0\) and \(R\uparrow\infty\) requires a separate argument. If zero can be hit, the valid formula is only asserted up to the first hit of zero; one must not continue the \(1/X\) expression through the singularity. To obtain a formula for all finite times, prove a pathwise non-hitting result or use a different function that is regular at zero.

---

## Lesson 4 — SDE solution concepts and standard models

### Problem 1 — Integral formulation and hypotheses

The SDE
\[
dX_t=b(t,X_t)dt+\sigma(t,X_t)dW_t,\qquad X_0=\xi
\]
means
\[
X_t=\xi+\int_0^t b(s,X_s)ds+\int_0^t\sigma(s,X_s)dW_s.
\]
A complete specification includes a filtered probability space, a Brownian motion relative to that filtration, an \(\mathcal F_0\)-measurable initial condition, coefficient measurability, and a time horizon/state space. The drift integral needs local time-integrability. The stochastic integral needs a predictable (or suitable progressively measurable) integrand and local square-integrability; a common global sufficient condition is \(\mathbb E\int_0^T|\sigma(s,X_s)|^2ds<\infty\).

### Problem 2 — Strong/weak and uniqueness notions

A strong solution is constructed on a probability space with the Brownian motion and initial condition already specified; it is adapted to that given filtration and satisfies the integral equation. A weak solution allows the probability space, filtration and Brownian motion to be chosen as part of the construction.

Pathwise uniqueness compares two solutions on the same filtered space, with the same Brownian motion and initial condition: they must be indistinguishable. Uniqueness in law says that any two weak solutions have the same distribution as processes. The former is a pathwise statement under shared noise; the latter is a distributional statement and does not by itself identify solutions on a common noise space.

### Problem 3 — Verify the global Lipschitz theorem

For \(b(x)=\mu x\) and \(\sigma(x)=\sigma x\),
\[
|b(x)-b(y)|+|\sigma(x)-\sigma(y)|
=(|\mu|+|\sigma|)|x-y|,
\]
so the global Lipschitz condition holds. Also,
\[
|b(x)|^2+|\sigma(x)|^2
=(\mu^2+\sigma^2)x^2
\leq(\mu^2+\sigma^2)(1+x^2),
\]
so a linear-growth bound holds. With a square-integrable \(\mathcal F_0\)-measurable initial condition compatible with the Brownian filtration, the standard theorem gives a unique global strong solution on every finite horizon and finite second moments of the running supremum.

### Problem 4 — Local Lipschitz does not prevent explosion

The coefficient \(b(x)=x^2\) is locally Lipschitz. The zero-diffusion equation
\[
dX_t=X_t^2dt,\qquad X_0=x_0>0
\]
has solution
\[
X_t=\frac{x_0}{1-x_0t},
\]
which diverges as \(t\uparrow1/x_0\). Thus local Lipschitz continuity gives local existence/uniqueness up to an explosion time, not global existence on every finite horizon. A global growth condition or a separate non-explosion argument is needed.

### Problem 5 — Derive and verify GBM

For \(dX_t=\alpha X_tdt+\beta X_tdW_t\), Itô's formula for \(\log X_t\), localised on \((0,\infty)\), gives
\[
d\log X_t=(\alpha-\tfrac12\beta^2)dt+\beta dW_t.
\]
Hence
\[
X_t=X_0e^{(\alpha-\beta^2/2)t+\beta W_t}.
\]
The candidate is strictly positive. Applying Itô's formula to the exponential gives
\[
dX_t=X_t\left[(\alpha-\tfrac12\beta^2)dt+\beta dW_t
+\tfrac12\beta^2dt\right]
=\alpha X_tdt+\beta X_tdW_t.
\]
This verifies the SDE and positivity. Uniqueness follows separately from the global Lipschitz/linear-growth theorem.

### Problem 6 — OU solution, moments and stationarity

For
\[
dX_t=\kappa(\theta-X_t)dt+\eta dW_t,
\]
multiply by \(e^{\kappa t}\). Since this factor has finite variation, its covariation with \(X\) is zero. Integration gives
\[
X_t=\theta+(x_0-\theta)e^{-\kappa t}
+\eta\int_0^t e^{-\kappa(t-s)}dW_s.
\]
For \(\kappa>0\), the stochastic integral is centred Gaussian with variance
\[
\eta^2\int_0^t e^{-2\kappa(t-s)}ds
=\frac{\eta^2}{2\kappa}(1-e^{-2\kappa t}).
\]
Therefore
\[
\mathbb E[X_t]=\theta+(x_0-\theta)e^{-\kappa t},\qquad
\operatorname{Var}(X_t)=\frac{\eta^2}{2\kappa}(1-e^{-2\kappa t}).
\]
The limiting marginal is \(N(\theta,\eta^2/(2\kappa))\). The process is stationary when \(X_0\) is drawn from this invariant Gaussian distribution and is independent of future Brownian increments; then its mean is constant and its covariance is \(\frac{\eta^2}{2\kappa}e^{-\kappa|t-s|}\), depending only on the lag. A deterministic initial point gives convergence to the invariant marginal but not stationarity at finite times.

### Problem 7 — Continuity is not enough

Continuity of \(b,\sigma\) alone does not imply Lipschitz continuity, linear growth, uniqueness or non-explosion. For non-uniqueness, the deterministic equation \(x'=\sqrt{|x|}\), \(x(0)=0\), has both the zero solution and delayed solutions that remain zero until a chosen time and then leave; the coefficient is continuous but not locally Lipschitz at zero. For failure of global existence, \(x'=x^2\), \(x(0)>0\), has the finite-time explosion derived in Problem 4. Thus theorem hypotheses must be checked rather than inferred from continuity.

### Problem 8 — The Yamada–Watanabe modulus criterion

The coefficient \(\sigma(x)=|x|^\alpha\) is not locally Lipschitz at zero for \(0<\alpha<1/2\). A standard one-dimensional sufficient criterion for pathwise uniqueness uses a modulus \(\rho\) satisfying
\[
|\sigma(x)-\sigma(y)|\leq\rho(|x-y|),
\qquad
\int_{0+}\frac{du}{\rho(u)^2}=\infty,
\]
together with the corresponding drift condition. Here one may take \(\rho(u)=u^\alpha\), but
\[
\int_0^1u^{-2\alpha}du=\frac{1}{1-2\alpha}<\infty.
\]
Therefore this criterion does not prove pathwise uniqueness in the stated range. Its failure is not a proof of non-uniqueness: a sufficient theorem can fail to apply while its conclusion may still hold. To settle the exact uniqueness question one needs a separate theorem with its hypotheses or an explicit construction of distinct solutions. The checkpoint is deliberately about logical scope, not a claim that this one criterion decides the model.

### Problem 9 — Linear SDE with affine coefficients

Assume \(X_0=x_0\) and constants \(a,b,c,d\). Let
\[
\Phi_t=\exp((a-\tfrac12b^2)t+bW_t),
\]
which solves \(d\Phi_t=a\Phi_tdt+b\Phi_tdW_t\) and is strictly positive. Apply the product rule to \(Y_t=\Phi_t^{-1}X_t\). Since
\[
d(\Phi_t^{-1})=(-a+b^2)\Phi_t^{-1}dt-b\Phi_t^{-1}dW_t
\]
and
\[
d[\Phi^{-1},X]_t=-b\Phi_t^{-1}(bX_t+d)dt,
\]
the \(X_t\)-terms cancel, leaving
\[
dY_t=\Phi_t^{-1}(c-bd)dt+\Phi_t^{-1}d\,dW_t.
\]
Thus
\[
\boxed{
X_t=\Phi_t\left[
x_0+\int_0^t\Phi_s^{-1}(c-bd)ds
+\int_0^t\Phi_s^{-1}d\,dW_s
\right].
}
\]
For constant coefficients on a finite horizon, the stochastic integrand is square-integrable in expectation (the required exponential moments of Brownian motion are finite), so the displayed Itô integral is well-defined in \(L^2\). For more general coefficients, its admissibility must be checked rather than assumed.

### Problem 10 — Yamada–Watanabe conclusion

Under the standard SDE framework, weak existence together with pathwise uniqueness implies existence of a strong solution and uniqueness in law. This is stronger than merely saying all weak solutions have the same distribution: it also establishes that a solution can be constructed as an adapted functional of the specified Brownian motion and initial data, and that two solutions driven by that same noise coincide almost surely.
