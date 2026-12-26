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
