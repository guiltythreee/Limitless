# Stochastic Processes — checkpoint solution audit

**Status:** internal mathematical verification only. These solutions are not registered, routed, published, or exposed to learners.  
**Scope of this pass:** Lessons 1 and 2 (11 checkpoint problems: 5 in Lesson 1 and 6 in Lesson 2).  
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

### Problem 5 — A deterministic change of clock

For \(s<t\),
\[
X_t-X_s=B_{g(t)}-B_{g(s)}.
\]
Because \(g\) is non-decreasing, the Brownian time interval \([g(s),g(t)]\) is ordered and has length \(g(t)-g(s)\). Hence
\[
X_t-X_s\sim N(0,g(t)-g(s)).
\]
If \(0\le t_0<t_1\le t_2<t_3\), the increments over \([g(t_0),g(t_1)]\) and \([g(t_2),g(t_3)]\) are Brownian increments over disjoint (possibly touching at an endpoint) deterministic intervals, so they are independent. The process is centred Gaussian, and for \(s\le t\),
\[
\mathbb E[X_sX_t]
=\mathbb E[B_{g(s)}B_{g(t)}]
=\min(g(s),g(t))
=g(s).
\]
Thus \(\operatorname{Cov}(X_s,X_t)=g(\min(s,t))\). Continuity of \(g\) and of Brownian paths gives continuous paths for \(X\).

For \(X\) to be standard Brownian motion, its increment variance must equal elapsed calendar time:
\[
g(t)-g(s)=t-s\quad\text{for all }s<t.
\]
Together with \(g(0)=0\), this is equivalent to \(g(t)=t\) for every \(t\). A nontrivial deterministic clock changes the rate at which variance accumulates. Flat portions of \(g\) produce intervals on which the process is constant; faster-growing portions produce faster variance accumulation.

Determinism ensures the clock intervals are fixed rather than carrying additional randomness that can alter the unconditional increment law. Monotonicity ensures the time intervals are ordered and disjoint calendar intervals map to disjoint Brownian intervals, preserving independent increments. A random or non-monotone clock does not inherit these conclusions automatically.

## Lesson 2 — Construction of the Itô integral

### Problem 1 — Isometry from first principles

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

### Problem 2 — Random coefficient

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

### Problem 3 — Minimum-noise calibration design

For deterministic \\(h\\in L^2([0,T])\\), the Itô isometry gives
\\[
\\operatorname{Var}(N(h))=\\mathbb E[N(h)^2]
=\\int_0^T h(t)^2dt=\\|h\\|_2^2.
\\]
Let \\(F\\colon\\mathbb R^m\\to L^2([0,T])\\) map \\(\\lambda\\) to \\(\\sum_j\\lambda_jf_j\\). The Gram matrix is \\(G=F^*F\\). Linear independence makes \\(G\\) positive definite and invertible. Define
\\[
\\lambda=G^{-1}c,\\qquad
h_*(t)=\\sum_{j=1}^m\\lambda_jf_j(t).
\\]
Then, for each \\(i\\),
\\[
\\int_0^T h_*(t)f_i(t)dt
=\\sum_jG_{ij}\\lambda_j
=(G\\lambda)_i=c_i,
\\]
so \\(h_*\\) is feasible.

For any other feasible \\(h\\), put \\(r=h-h_*\\). The constraints imply \\(\\langle r,f_j\\rangle=0\\) for every \\(j\\), hence \\(r\\) is orthogonal to \\(h_*\\), which lies in the span of the templates. Therefore
\\[
\\|h\\|_2^2=\\|h_*+r\\|_2^2
=\\|h_*\\|_2^2+\\|r\\|_2^2
\\geq\\|h_*\\|_2^2,
\\]
with equality only when \\(r=0\\). This proves uniqueness of the minimizing profile. Its variance is
\\[
\\boxed{\\operatorname{Var}(N(h_*))
=\\|h_*\\|_2^2
=\\lambda^TG\\lambda
=c^TG^{-1}c.}
\\]

If the templates are linearly dependent, \\(G\\) is positive semidefinite rather than invertible. The constraints are feasible exactly when \\(c\\) belongs to \\(\\operatorname{Range}(G)\\): every linear relation among the templates must also hold among the target responses. When feasible, the minimum-norm profile remains unique as an element of \\(L^2\\), lies in their span, and can be written using the Moore–Penrose inverse as \\(h_*=F G^+c\\); its minimum variance is \\(c^TG^+c\\). The coefficient vector may not be unique, even though the minimizing function is.



**Independent second-method verification — variational/KKT derivation.** The projection proof above is independently checked by the constrained quadratic minimisation problem in the Hilbert space \(L^2([0,T])\). With \(F:\mathbb R^m\to L^2\), the objective is \(J(h)=\frac12\|h\|_2^2\) and the constraint is \(F^*h=c\). The Lagrangian is
\[
\mathcal L(h,\lambda)=\frac12\langle h,h\rangle+\langle\lambda,c-F^*h\rangle.
\]
Stationarity in every direction \(g\in L^2\) gives \(\langle h-F\lambda,g\rangle=0\) for all \(g\), hence \(h=F\lambda\). The constraint then becomes \(G\lambda=c\). For independent templates, \(G\) is positive definite and the unique stationary point is \(\lambda=G^{-1}c\), reproducing \(h_*=FG^{-1}c\). The objective is strictly convex and the feasible set is affine, so this stationary point is the unique global minimizer. For dependent templates, feasibility is \(c\in\operatorname{Range}(F^*)=\operatorname{Range}(G)\); the minimum-norm multiplier \(G^+c\) yields \(h_*=FG^+c\). This second derivation independently confirms the profile and minimum variance; it does not rely on the Pythagorean perturbation argument.

### Problem 4 — Joint Gaussian structure of deterministic integrals

For deterministic \(h_1,\ldots,h_k\in L^2([0,T])\), define
\[
I_j=\int_0^T h_j(t)\,dW_t.
\]
For any \(\lambda=(\lambda_1,\ldots,\lambda_k)\in\mathbb R^k\), linearity of the integral gives
\[
\sum_{j=1}^k\lambda_j I_j
=\int_0^T\left(\sum_{j=1}^k\lambda_jh_j(t)\right)dW_t.
\]
The integrand is deterministic and in \(L^2\). Approximate it by deterministic step functions in \(L^2\); their integrals are centred normal, and the Itô isometry gives convergence in \(L^2\). The limiting integral is centred normal with variance equal to the squared \(L^2\) norm of the combined integrand. Since every linear combination is normal, \((I_1,\ldots,I_k)\) is a centred multivariate Gaussian vector.

Its covariance matrix is the Gram matrix
\[
\boxed{\operatorname{Cov}(I_i,I_j)
=\int_0^T h_i(t)h_j(t)\,dt.}
\]
For two components, joint Gaussianity implies independence exactly when their covariance vanishes:
\[
I_i\perp I_j
\quad\Longleftrightarrow\quad
\int_0^T h_i(t)h_j(t)\,dt=0.
\]
Linear dependence of the functions in \(L^2\) makes the Gram matrix singular and produces a degenerate Gaussian vector; for example, if \(h_2=ah_1\) almost everywhere, then \(I_2=aI_1\) almost surely. Zero covariance implies independence here because the vector is jointly Gaussian. It does not imply independence for arbitrary non-Gaussian random variables.

**Independent second-method verification — finite-dimensional characteristic functions.** Choose deterministic step functions \\(h_{j,n}\\) with \\(h_{j,n}\\to h_j\\) in \\(L^2([0,T])\\), simultaneously for \\(j=1,\\ldots,k\\). Set \\(I_{j,n}=\\int_0^T h_{j,n}(t)\\,dW_t\\). For each fixed \\(n\\), the vector \\(I_n=(I_{1,n},\\ldots,I_{k,n})\\) is a deterministic linear transformation of a finite vector of independent Gaussian Brownian increments, hence is multivariate Gaussian. Its covariance matrix is
\\[
(G_n)_{ij}=\\int_0^T h_{i,n}(t)h_{j,n}(t)dt.
\\]
The Itô isometry gives \\(I_{j,n}\\to I_j\\) in \\(L^2(\\Omega)\\), hence \\(I_n\\to I\\) in probability. Cauchy–Schwarz gives \\(G_n\\to G\\) entrywise, where \\(G_{ij}=\\langle h_i,h_j\\rangle_{L^2}\\). Therefore, for every \\(u\\in\\mathbb R^k\\), convergence of characteristic functions yields
\\[
\\mathbb E[e^{i u^T I}]
=\\lim_n\\exp\\!\\left(-\\tfrac12u^TG_nu\\right)
=\\exp\\!\\left(-\\tfrac12u^TGu\\right).
\\]
This is the characteristic function of the centred Gaussian law with covariance matrix \\(G\\), independently confirming joint Gaussianity and the Gram covariance formula without applying the scalar Cramér–Wold argument to the limiting integrals. For two components, the same characteristic function factorises into its marginals exactly when \\(G_{12}=0\\), proving the independence criterion. If \\(G\\) is singular, some nonzero \\(u\\) has \\(u^TGu=0\\); then \\(\\sum_j u_jh_j=0\\) in \\(L^2\\), and the corresponding integral combination is zero almost surely. This confirms the degeneracy statement as well.

### Problem 5 — Domain diagnosis

The condition \(\mathbb E\int_0^T H_t^2dt<\infty\) is a norm bound, not a measurability statement. The construction in Lesson 2 completes elementary predictable processes in the predictable \(L^2(dt\times dP)\) space. If \(H\) is only known to be adapted, its joint/predictable measurability has not been established, so it has not been shown to be an element of that space.

A sufficient condition is that \(H\) is predictable and \(\mathbb E\int_0^T H_t^2dt<\infty\). Under the standard Brownian setup, progressive measurability with the same expected-energy condition is another standard admissible formulation. One must state the process class used by the chosen construction.

**Independent second-method verification — bilinear extension from elementary predictable processes.** First take elementary predictable \\(H,G\\) on a common deterministic partition \\(0=t_0<\\cdots<t_n=T\\), with coefficients \\(H_i,G_i\\in\\mathcal F_{t_i}\\). Expanding both stochastic sums,
\\[
\\mathbb E[I_T(H)I_T(G)]
=\\sum_{i,j}\\mathbb E[H_iG_j\\Delta_iW\\Delta_jW].
\\]
For \\(i<j\\), the factor \\(H_iG_j\\Delta_iW\\) is \\(\\mathcal F_{t_j}\\)-measurable, while \\(\\mathbb E[\\Delta_jW\\mid\\mathcal F_{t_j}]=0\\); hence that term vanishes. The case \\(j<i\\) is symmetric. On the diagonal, conditional variance and measurability give
\\[
\\mathbb E[H_iG_i(\\Delta_iW)^2]
=\\Delta t_i\\,\\mathbb E[H_iG_i].
\\]
Summing proves the covariance identity for elementary integrands directly, without polarization.

For general predictable square-integrable \\(H,G\\), choose elementary predictable approximations \\(H_n\\to H\\) and \\(G_n\\to G\\) in \\(L^2(dt\\times dP)\\). The isometry gives \\(I_T(H_n)\\to I_T(H)\\) and \\(I_T(G_n)\\to I_T(G)\\) in \\(L^2(\\Omega)\\). Their products converge in \\(L^1(\\Omega)\\), since
\\[
\\|I(H_n)I(G_n)-I(H)I(G)\\|_1
\\leq\\|I(H_n)-I(H)\\|_2\\|I(G_n)\\|_2
+\\|I(H)\\|_2\\|I(G_n)-I(G)\\|_2\\to0.
\\]
Likewise the right-hand products converge in \\(L^1(dt\\times dP)\\):
\\[
\\|H_nG_n-HG\\|_1
\\leq\\|H_n-H\\|_2\\|G_n\\|_2
+\\|H\\|_2\\|G_n-G\\|_2\\to0.
\\]
Passing to the limit proves the identity for the completed predictable \\(L^2\\) space. This second proof isolates the martingale-difference cancellation in the elementary construction and verifies both limiting passages explicitly.

### Problem 6 — Covariance identity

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
- Lesson 2: all six retained checkpoint problems independently derived.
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

### Problem 3 — Relative-price dynamics under correlated noise

Positivity follows from the explicit geometric-Brownian solutions
\[
S_t^i=S_0^i\exp\left((\mu_i-\tfrac12\sigma_i^2)t+\sigma_iW_t^i\right)>0,
\]
so both logarithms and the ratio are defined at every finite time. Applying one-dimensional Itô's formula to each logarithm and subtracting gives
\[
dR_t=m\,dt+\sigma_1dW_t^1-\sigma_2dW_t^2,
\qquad
m=\mu_1-\mu_2-\tfrac12(\sigma_1^2-\sigma_2^2).
\]
The variance rate of the Brownian term is
\[
v=\sigma_1^2+\sigma_2^2-2\rho\sigma_1\sigma_2\geq0.
\]
Because the coefficients are constant and the driver is a two-dimensional Brownian motion, for \(s<t\)
\[
R_t-R_s\sim N(m(t-s),v(t-s)).
\]
When \(v=0\), the Gaussian law is degenerate: \(R_t-R_s=m(t-s)\) deterministically.

Since \(Z_t=e^{R_t}\), Itô's formula gives
\[
\frac{dZ_t}{Z_t}
=\left(m+\tfrac12v\right)dt+\sigma_1dW_t^1-\sigma_2dW_t^2
=\gamma\,dt+\sigma_1dW_t^1-\sigma_2dW_t^2,
\]
where
\[
\boxed{\gamma=\mu_1-\mu_2+\sigma_2^2-\rho\sigma_1\sigma_2.}
\]
Equivalently,
\[
\mathbb E[Z_t\mid\mathcal F_s]=Z_s e^{\gamma(t-s)}.
\]
The conditional expectation is finite for every finite \(t\), including \(v=0\). Therefore \(Z\) is a true martingale on every finite horizon exactly when
\[
\boxed{\mu_1-\mu_2+\sigma_2^2-\rho\sigma_1\sigma_2=0.}
\]
The condition \(m=0\) only makes the log-ratio driftless. It does not in general make the ratio a martingale, because exponentiation contributes the variance correction \(v/2\). The ratio-martingale condition is \(m+v/2=0\), not \(m=0\).

### Problem 4 — Linear transforms of correlated Brownian motion

Let
\[
X_t=aW_t^1+bW_t^2,\qquad
Y_t=cW_t^1+dW_t^2,
\]
where \((W^1,W^2)\) is a two-dimensional Brownian motion with
\[
d[W^1]_t=d[W^2]_t=dt,\qquad
d[W^1,W^2]_t=\rho\,dt.
\]
Bilinearity of quadratic covariation gives
\[
\boxed{d[X]_t=(a^2+b^2+2ab\rho)dt,}
\]
\[
\boxed{d[Y]_t=(c^2+d^2+2cd\rho)dt,}
\]
and
\[
\boxed{d[X,Y]_t=
\bigl(ac+bd+(ad+bc)\rho\bigr)dt.}
\]
Thus zero cross-variation holds exactly when
\[
\boxed{ac+bd+(ad+bc)\rho=0.}
\]
This condition is an orthogonality relation under the covariance inner product induced by the driver covariance matrix; it is not generally the ordinary Euclidean condition \(ac+bd=0\).

Write
\[
v_X=a^2+b^2+2ab\rho,\qquad
v_Y=c^2+d^2+2cd\rho.
\]
When \(v_X,v_Y>0\), the normalized processes
\[
\widetilde X_t=X_t/\sqrt{v_X},\qquad
\widetilde Y_t=Y_t/\sqrt{v_Y}
\]
are each standard Brownian motions. They are jointly Gaussian because they are deterministic linear transforms of the jointly Gaussian Brownian vector. Their cross-covariation rate is
\[
\frac{ac+bd+(ad+bc)\rho}{\sqrt{v_Xv_Y}}.
\]
If the cross-variation is zero, their joint covariance matrix is the identity at every time increment. Joint Gaussianity then implies independent increments across the two coordinates, so the normalized processes are independent standard Brownian motions. Without joint Gaussianity, zero covariance or zero cross-covariation alone does not establish independence.
 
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

### Problem 7 — Continuity does not imply uniqueness

For every deterministic delay \(\tau\geq0\), define
\[
X_t^{(\tau)}=
\begin{cases}
0,&0\leq t\leq\tau,\\[2mm]
\dfrac{(t-\tau)^2}{4},&t>\tau.
\end{cases}
\]
The zero path \(X_t^{(\infty)}\equiv0\) is also a solution. For \(t\leq\tau\), the integral equation is immediate. For \(t>\tau\),
\[
\int_0^t\sqrt{|X_s^{(\tau)}|}\,ds
=\int_\tau^t\frac{s-\tau}{2}\,ds
=\frac{(t-\tau)^2}{4}
=X_t^{(\tau)}.
\]
Thus every delayed path is a global continuously differentiable solution, and different choices of \(\tau\) give distinct solutions on the same probability space (the diffusion coefficient is zero). In particular, pathwise uniqueness fails.

The drift \(b(x)=\sqrt{|x|}\) is continuous but is not locally Lipschitz at zero: for \(x>0\),
\[
\frac{|b(x)-b(0)|}{|x-0|}=\frac1{\sqrt{x}}\longrightarrow\infty
\quad\text{as }x\downarrow0.
\]
The standard global-Lipschitz theorem therefore does not apply, and continuity alone cannot replace its uniqueness hypothesis. This is a non-uniqueness counterexample, not an explosion example; finite-time explosion under a locally Lipschitz coefficient is treated separately in Problem 4.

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


---

## Lesson 5 — CIR boundary behaviour and invariant law

### Problem 1 — Model and parameters

The CIR equation is
\[
dX_t=\kappa(\theta-X_t)dt+\sigma\sqrt{X_t}\,dW_t,
\qquad X_0=x_0\geq0,
\]
with \(\kappa>0\), \(\theta\geq0\), and \(\sigma>0\). Its drift is \(b(x)=\kappa(\theta-x)\), and its instantaneous variance rate is \(a(x)=\sigma^2x\). The square-root coefficient is defined on the non-negative state space.

### Problem 2 — Non-negativity and strict positivity

Non-negativity means \(X_t\geq0\) for every \(t\geq0\), almost surely. Strict positivity from an interior start means \(X_t>0\) for every finite \(t\), almost surely, when \(X_0>0\). A process may remain non-negative and still hit zero. For CIR with \(\theta>0\), the parameter ratio determines whether zero is attainable; if it is attainable, the process does not cross into negative values.

### Problem 3 — Feller classifications

Use \(\nu=2\kappa\theta/\sigma^2\).
- (a) \(\nu=2(2)(1)/2^2=1\). Equality is in the zero-unattainable regime.
- (b) \(\nu=2(1)(1)/2^2=1/2\). Since \(0<\nu<1\), zero is attainable.
- (c) \(\nu=2(3)(1)/(\sqrt6)^2=6/6=1\). Equality is again in the zero-unattainable regime.

For all three parameter sets the standard CIR solution remains non-negative. Attainability concerns whether zero can be reached from the interior, not whether the process can become negative.

### Problem 4 — Stationary density

The generator is
\[
\mathcal Lf(x)=\kappa(\theta-x)f'(x)+\tfrac12\sigma^2x f''(x).
\]
A stationary density \(p\) satisfies
\[
0=-\frac{d}{dx}\{\kappa(\theta-x)p(x)\}
+\frac12\frac{d^2}{dx^2}\{\sigma^2xp(x)\}.
\]
For the invariant zero-current solution,
\[
\kappa(\theta-x)p(x)-\frac{\sigma^2}{2}(xp(x))'=0.
\]
Rearranging,
\[
\frac{(xp(x))'}{xp(x)}
=\frac{2\kappa\theta}{\sigma^2x}-\frac{2\kappa}{\sigma^2}.
\]
Integrating gives
\[
p(x)=C x^{\nu-1}e^{-\beta x},
\qquad
\nu=\frac{2\kappa\theta}{\sigma^2},\quad
\beta=\frac{2\kappa}{\sigma^2}.
\]
For \(\theta>0\), \(\nu>0\). Since
\[
\int_0^\infty x^{\nu-1}e^{-\beta x}dx
=\frac{\Gamma(\nu)}{\beta^\nu},
\]
the normalising constant is \(C=\beta^\nu/\Gamma(\nu)\). This is Gamma(shape \(\nu\), rate \(\beta\)). The zero-current solution is the invariant-density calculation; it is not a generic boundary condition for every transient Fokker–Planck problem.

### Problem 5 — Gamma moments

For a Gamma distribution with shape \(\nu\) and rate \(\beta\),
\[
\mathbb E[X]=\frac{\nu}{\beta}
=\frac{2\kappa\theta/\sigma^2}{2\kappa/\sigma^2}
=\theta,
\]
and
\[
\operatorname{Var}(X)=\frac{\nu}{\beta^2}
=\frac{2\kappa\theta}{\sigma^2}
\frac{\sigma^4}{4\kappa^2}
=\frac{\theta\sigma^2}{2\kappa}.
\]
These are invariant-law moments. They are not automatically the moments at every finite time from an arbitrary initial condition.

### Problem 6 — First-moment ODE

Write the integral equation:
\[
X_t=x_0+\kappa\int_0^t(\theta-X_s)ds
+\sigma\int_0^t\sqrt{X_s}\,dW_s.
\]
The stochastic integral has mean zero once
\[
\mathbb E\int_0^t\sigma^2X_sds<\infty
\]
is established. For the non-negative CIR solution, this finite first-moment bound can be obtained by stopping at upper levels, taking expectations in the stopped equation, using \(\kappa(\theta-X)\leq\kappa\theta\), and then applying Fatou to obtain \(\mathbb E[X_s]\leq x_0+\kappa\theta s\). Consequently the expected energy is finite on every finite horizon. Taking expectations is then justified and gives
\[
m(t)=x_0+\kappa\int_0^t(\theta-m(s))ds,
\qquad m'(t)=\kappa(\theta-m(t)).
\]
Solving this linear ODE,
\[
\boxed{\mathbb E[X_t]=\theta+(x_0-\theta)e^{-\kappa t}.}
\]

### Problem 7 — Integrable density singularity

Near zero the Gamma density is proportional to \(x^{\nu-1}\). For \(\nu>0\),
\[
\int_0^\varepsilon x^{\nu-1}dx=\frac{\varepsilon^\nu}{\nu}<\infty.
\]
When \(0<\nu<1\), the density diverges pointwise as \(x\downarrow0\), but its integral over \((0,\varepsilon)\) is finite and tends to zero with \(\varepsilon\). A density with respect to Lebesgue measure assigns zero mass to the singleton \(\{0\}\); an integrable density singularity is not an atom at zero.

### Problem 8 — Why the global Lipschitz theorem is insufficient

The map \(x\mapsto\sigma\sqrt{x}\) is not Lipschitz at zero, so the global Lipschitz existence/uniqueness theorem cannot be invoked. This does not imply non-existence or non-uniqueness.

For pathwise uniqueness, the one-dimensional Yamada–Watanabe modulus criterion is relevant. For \(x,y\geq0\),
\[
|\sigma\sqrt{x}-\sigma\sqrt{y}|^2
\leq\sigma^2|x-y|.
\]
Thus one can use \(\rho(u)=\sigma\sqrt{u}\), for which
\[
\int_{0+}\frac{du}{\rho(u)^2}
=\frac1{\sigma^2}\int_{0+}\frac{du}{u}
=\infty.
\]
Together with the Lipschitz drift, this gives the relevant pathwise-uniqueness criterion. Existence of the non-negative CIR strong solution is a separate specialised existence result; it does not follow from the global Lipschitz theorem.

### Problem 9 — Matched-moment OU–CIR comparison

The OU invariant law is
\[
N\!\left(\theta,\frac{\eta^2}{2\kappa}\right),
\]
while the CIR invariant law is Gamma with shape and rate
\[
\nu=\frac{2\kappa\theta}{\sigma^2},
\qquad
\beta=\frac{2\kappa}{\sigma^2}.
\]
The CIR mean and variance are
\[
\frac{\nu}{\beta}=\theta,\qquad
\frac{\nu}{\beta^2}=\frac{\theta\sigma^2}{2\kappa}.
\]
The means already agree. Matching variances requires
\[
\frac{\eta^2}{2\kappa}
=\frac{\theta\sigma^2}{2\kappa},
\qquad\boxed{\eta^2=\theta\sigma^2}
\]
(or \(\eta=\sigma\sqrt{\theta}\) for positive diffusion scales).

Let the common mean be \(m=\theta>0\) and common variance be \(v\). Then
\[
\nu=\frac{2\kappa\theta}{\sigma^2}
=\frac{\theta^2}{v}=\frac{m^2}{v},
\qquad
\beta=\frac{\theta}{v}=\frac{m}{v}.
\]
Thus the matched CIR invariant law is
\[
\operatorname{Gamma}\!\left(\frac{m^2}{v},\frac{m}{v}\right)
\]
(shape, rate), whereas the matched OU invariant law remains \(N(m,v)\).

They cannot be the same distribution: the Gaussian has support on all of \(\mathbb R\), while the non-degenerate CIR invariant law is supported on \((0,\infty)\). A further distributional distinction is skewness: the Gaussian skewness is zero, while the Gamma skewness is
\[
\frac{2}{\sqrt{\nu}}=\frac{2\sqrt v}{m}>0.
\]
Equal first and second moments therefore do not identify the law.

The CIR Feller ratio is \(\nu=m^2/v\). For an interior start, zero is unattainable when \(\nu\geq1\), equivalently \(v\leq m^2\), and attainable when \(0<\nu<1\), equivalently \(v>m^2\). The OU process has no analogous zero-boundary classification: its state space is the whole real line and its non-degenerate additive Gaussian noise can cross zero without encountering a state-space boundary.

### Problem 10 — The degenerate case \(\theta=0\)

When \(\theta=0\), the shape parameter \(\nu=2\kappa\theta/\sigma^2\) is zero, so the positive-shape Gamma density cannot be normalised and the preceding Gamma calculation is invalid. At \(X=0\), both the drift \(-\kappa X\) and diffusion coefficient \(\sigma\sqrt X\) vanish. Thus zero is absorbing: once the process reaches zero, it remains there. The invariant distribution concentrated at zero is \(\delta_0\), not a Gamma law with shape zero.


### Problem 11 — Robust boundary classification under calibration uncertainty

For positive independent parameter intervals, the Feller ratio
\[
\nu(\kappa,\theta,\sigma)=\frac{2\kappa\theta}{\sigma^2}
\]
is increasing in \(\kappa\) and \(\theta\), and decreasing in \(\sigma\). Its extrema on the rectangular box therefore occur at opposite corners:
\[
\nu_{\min}
=\frac{2(1.8)(0.7)}{1.8^2}
=\frac{2.52}{3.24}
=\frac79\approx0.7778,
\]
\[
\nu_{\max}
=\frac{2(2.2)(0.9)}{1.5^2}
=\frac{3.96}{2.25}
=\frac{44}{25}=1.76.
\]
The interval straddles the threshold \(1\), so the classification depends on the admissible calibration. At \((1.8,0.7,1.8)\), \(\nu=7/9<1\) and zero is attainable from an interior start. At \((2.2,0.9,1.5)\), \(\nu=44/25>1\) and zero is unattainable. Both models remain non-negative.

For a general positive rectangular calibration box:
- \(\nu_{\min}\geq1\) certifies zero is unattainable for every admissible parameter triple (equality is included).
- \(\nu_{\max}<1\) certifies zero is attainable for every admissible parameter triple.
- If \(\nu_{\min}<1\leq\nu_{\max}\), the box contains both regimes or reaches the equality boundary; the classification is not uniformly one-sided. In the present box, the strict inequalities \(\nu_{\min}<1<\nu_{\max}\) exhibit both regimes explicitly.

The extrema follow from monotonicity, not from a finite sample of parameter choices. Independence of the parameter intervals is what makes the two opposite corners admissible.


---

## Lesson 6 — Continuous-time martingales, localization and stopping

### Problem 1 — Definition

An adapted process \(M\) is a martingale if \(M_t\) is integrable for every \(t\) and
\[
\mathbb E[M_t\mid\mathcal F_s]=M_s
\quad\text{a.s. for all }0\leq s\leq t.
\]
Adaptedness is a measurability requirement; integrability ensures the conditional expectation exists. Neither condition implies the other.

### Problem 2 — Every martingale is local

If \(M\) is a martingale on \([0,\infty)\), set \(\tau_n=n\). Each stopped process \(M^{\tau_n}\) is a martingale under the standard stopped-process theorem, and \(\tau_n\uparrow\infty\) almost surely. Hence \(M\) is a local martingale. The reverse implication is false: localization only gives martingale behaviour for stopped versions and does not automatically permit the limiting expectation or conditional-expectation passage.

### Problem 3 — Square minus quadratic variation

For a continuous local martingale \(M\), Itô's formula applied to \(f(x)=x^2\) gives
\[
d(M_t^2)=2M_t\,dM_t+d[M]_t.
\]
Therefore \(M_t^2-[M]_t\) is a local martingale. For Brownian motion, \([W]_t=t\), so \(W_t^2-t\) is a local martingale; it is in fact a true martingale on finite horizons because Brownian motion is square-integrable there.

### Problem 4 — A square-integrable Itô martingale

If \(H\) is predictable and
\[
\mathbb E\int_0^T H_s^2ds<\infty,
\]
then \(M_t=\int_0^tH_s\,dW_s\) is a square-integrable martingale on \([0,T]\), with
\[
[M]_t=\langle M\rangle_t=\int_0^tH_s^2ds.
\]
If only local square-integrability is known, the general conclusion is initially a continuous local martingale; a global expected-energy bound is a sufficient upgrade to a true square-integrable martingale.

### Problem 5 — First hitting time of a closed set

Let \(X\) be continuous and adapted, and let \(F\) be closed. Define \(\tau=\inf\{t\geq0:X_t\in F\}\). Then
\[
\{\tau\leq t\}
=\left\{\inf_{0\leq s\leq t}\operatorname{dist}(X_s,F)=0\right\}.
\]
By continuity, the infimum over the compact interval can be computed as an infimum over a countable dense set of times (including the endpoint). Each \(X_q\), \(q\leq t\), is \(\mathcal F_t\)-measurable, so the displayed event belongs to \(\mathcal F_t\). Thus \(\tau\) is a stopping time. The usual filtration conditions ensure the standard hitting-time formulation.

### Problem 6 — Bounded optional sampling

Let \(M\) be a right-continuous true martingale on a finite horizon \([0,T]\), with \(M_T\in L^1\), and let \(\sigma\leq\tau\leq T\) be stopping times. Since
\[
M_t=\mathbb E[M_T\mid\mathcal F_t],\qquad 0\leq t\leq T,
\]
the family \(\{M_\rho:\rho\leq T\text{ a stopping time}\}\) is uniformly integrable (it is a family of conditional expectations of one integrable random variable). The bounded optional-sampling theorem therefore gives
\[
\mathbb E[M_\tau\mid\mathcal F_\sigma]=M_\sigma
\quad\text{a.s.},
\qquad
\mathbb E[M_\tau]=\mathbb E[M_\sigma].
\]
The right-continuous path version and usual filtration conditions are part of the standard optional-sampling framework. Almost-sure finiteness of an unbounded stopping time does not make it bounded and does not, by itself, supply the uniform-integrability passage required for the unbounded-time theorem.

### Problem 7 — Brownian first passage

For \(\tau_a=\inf\{t:W_t=a\}\), Brownian recurrence gives \(\tau_a<\infty\) almost surely and continuity gives \(W_{\tau_a}=a\) almost surely. Hence \(\mathbb E[W_{\tau_a}]=a\). For each \(n\), \(\tau_a\wedge n\) is bounded, so
\[
\mathbb E[W_{\tau_a\wedge n}]=0.
\]
The reflection principle gives
\[
P(\tau_a>t)=2\Phi(a/\sqrt t)-1
\sim \sqrt{2/\pi}\,a\,t^{-1/2}.
\]
Its integral over \(t\in(0,\infty)\) diverges, so \(\mathbb E[\tau_a]=\infty\). Although \(W_{\tau_a\wedge n}\to a\) almost surely, the stopped variables are not uniformly integrable; otherwise their expectations would converge to \(a\), contradicting the zero expectations. The failed step is passage of expectation through almost-sure convergence.

### Problem 8 — Uniform integrability and limits

A family \(\mathcal X\) is uniformly integrable if
\[
\lim_{K\to\infty}\sup_{X\in\mathcal X}
\mathbb E[|X|\mathbf1_{\{|X|>K\}}]=0.
\]
If \(X_n\to X\) almost surely and \(\{X_n\}\) is uniformly integrable, then (with \(X\) integrable, as follows under the standard hypotheses) \(X_n\to X\) in \(L^1\), so \(\mathbb E[X_n]\to\mathbb E[X]\). Almost-sure convergence alone is insufficient: in Lesson 2's standard example \(X_n=n\mathbf1_{\{U<1/n\}}\), \(X_n\to0\) almost surely but \(\mathbb E[X_n]=1\) for all \(n\).

### Problem 9 — Upgrading localized martingales

For fixed \(s<t\), each localization gives
\[
\mathbb E[N_{t\wedge\tau_n}\mid\mathcal F_s]
=N_{s\wedge\tau_n}.
\]
Since \(\tau_n\uparrow\infty\) almost surely, the stopped variables converge almost surely to \(N_t\) and \(N_s\). To pass to the limit, establish \(L^1\) convergence (for example, uniform integrability of the relevant stopped families or domination by integrable random variables). Then conditional expectation is continuous in \(L^1\), giving
\[
\mathbb E[N_t\mid\mathcal F_s]=N_s.
\]
One must also verify \(N_t\) is integrable for each \(t\), and retain adaptedness/path regularity. The fact that every localized process is a martingale is not, by itself, enough.

### Problem 10 — A strict local martingale

Let \(R\) be a three-dimensional Bessel process started at \(r>0\), satisfying
\[
dR_t=dB_t+\frac1{R_t}dt.
\]
It stays strictly positive. Apply Itô's formula to \(f(x)=1/x\):
\[
d(1/R_t)
=-R_t^{-2}dB_t-\frac1{R_t^3}dt+\frac1{R_t^3}dt
=-R_t^{-2}dB_t.
\]
Thus \(M_t=1/R_t\) is a positive local martingale. The BES(3) transition density is
\[
p_t(r,y)=\frac{y}{r\sqrt{2\pi t}}
\left(e^{-(y-r)^2/(2t)}-e^{-(y+r)^2/(2t)}\right),\quad y>0.
\]
Consequently,
\[
\begin{aligned}
\mathbb E[M_t]
&=\int_0^\infty\frac1y p_t(r,y)dy\\
&=\frac{2\Phi(r/\sqrt t)-1}{r}
<\frac1r=M_0,\qquad t>0.
\end{aligned}
\]
So \(M\) is not a true martingale. It is a strict local martingale. This example demonstrates why a local-martingale conclusion cannot be upgraded without an integrability/uniform-integrability argument.


---

## Lesson 7 — Change of measure and Girsanov

### Problem 1 — Sign audit

With
\[
Z_T=\mathcal E\left(-\int_0^\cdot\theta_s\,dW_s\right)_T,
\]
Girsanov's theorem gives \(W_t^Q=W_t+\int_0^t\theta_sds\) as Brownian under \(Q\). Hence \(dW_t=dW_t^Q-\theta_tdt\). Substituting into \(dX_t=\mu_tdt+\sigma_tdW_t\) yields
\[
dX_t=(\mu_t-\sigma_t\theta_t)dt+\sigma_tdW_t^Q.
\]
Changing only one sign would no longer match the density convention and the transformed Brownian process.

### Problem 2 — Constant drift shift

For \(\theta_t=c\),
\[
Z_t=e^{-cW_t-\frac12c^2t}.
\]
Since \(W_t\sim N(0,t)\) under \(P\),
\[
E_P[Z_t]=e^{-c^2t/2}E_P[e^{-cW_t}]
=e^{-c^2t/2}e^{c^2t/2}=1.
\]
The positive local martingale \(Z\) has constant expectation, so it is a true martingale on each finite horizon. Under \(Q\), \(W_t^Q=W_t+ct\sim N(0,t)\), so \(W_t\sim N(-ct,t)\) under \(Q\).

### Problem 3 — Absolute continuity without equivalence

Let \(\Omega=\{a,b\}\), with \(P(a)=P(b)=1/2\) and \(Q(a)=1,Q(b)=0\). Then every \(P\)-null set is empty, so \(Q\ll P\). But \(Q(\{b\})=0\) while \(P(\{b\})=1/2\), so \(P\not\ll Q\). The density is \(L(a)=2,L(b)=0\); its zero on a set of positive \(P\)-probability prevents equivalence.

### Problem 4 — What failure of Novikov means

Novikov's condition is sufficient for the stochastic exponential to be a true martingale. If the condition fails (or cannot be verified), no conclusion follows from that test alone: it does not prove the exponential is a strict local martingale, nor does it prove that a measure change is impossible. One must establish the true-martingale property by another sufficient criterion or a direct argument. The logical error is treating failure of a sufficient condition as failure of the conclusion.

### Problem 5 — Bounded integrand

If \(|\theta_t|\leq K\) on \([0,T]\), then
\[
\int_0^T\theta_s^2ds\leq K^2T
\]
almost surely. Therefore
\[
\exp\left(\frac12\int_0^T\theta_s^2ds\right)
\leq e^{K^2T/2},
\]
a deterministic finite bound. Taking expectations proves Novikov's condition.

### Problem 6 — Vector drift shift

For \(W\in\mathbb R^m\), \(\theta\in\mathbb R^m\), \(X\in\mathbb R^d\), and \(\Sigma\in\mathbb R^{d\times m}\), the Girsanov convention gives \(dW=dW^Q-\theta dt\). Hence
\[
dX=b\,dt+\Sigma\,dW
=(b-\Sigma\theta)dt+\Sigma\,dW^Q.
\]
The dimensions are consistent: \(\Sigma\theta\in\mathbb R^d\), so it can be subtracted from \(b\in\mathbb R^d\).

### Problem 7 — Density process martingale

Let \(L_T=dQ/dP\) with \(E_P[L_T]=1\), and define \(Z_t=E_P[L_T\mid\mathcal F_t]\). For \(s\leq t\), the tower property gives
\[
E_P[Z_t\mid\mathcal F_s]
=E_P[E_P[L_T\mid\mathcal F_t]\mid\mathcal F_s]
=E_P[L_T\mid\mathcal F_s]
=Z_s.
\]
Thus \(Z\) is a \(P\)-martingale. At time zero,
\[
Z_0=E_P[L_T\mid\mathcal F_0],
\]
which need not equal one if \(\mathcal F_0\) is nontrivial and the density changes the initial information law. For the stochastic exponential used in the stated Girsanov convention, \(Z_0=1\) by construction.

### Problem 8 — Positive exponential is not enough

A positive stochastic exponential is a positive local martingale and therefore a supermartingale. Its expectation can decrease: positivity does not force \(E_P[Z_T]=1\). To define \(Q\) by \(dQ=Z_TdP\), one must verify that \(Z_T\geq0\) and \(E_P[Z_T]=1\). A true-martingale criterion such as Novikov is one sufficient way to establish this. Without the normalisation, the proposed density has total mass different from one and does not define a probability measure.

### Problem 9 — Finite versus infinite horizon

A true-martingale density on each finite interval defines consistent finite-horizon measures, provided the density process is consistent. This does not by itself prove that a single equivalent measure exists on the sigma-algebra generated by the entire infinite path. One must establish an appropriate extension/consistency result and control equivalence on the infinite-horizon sigma-algebra; finite-horizon positivity and normalisation alone do not settle that question.

### Problem 10 — Vector drift targeting and attainability

Under the convention \(W_t^Q=W_t+\int_0^t\theta_sds\), the transformed drift is
\[
\widetilde b_t=b_t-\Sigma_t\theta_t.
\]
Thus a predictable solution exists at a given \((t,\omega)\) exactly when
\[
b_t-\widetilde b_t\in\operatorname{Range}(\Sigma_t).
\]
If this holds, the full solution set is
\[
\theta_t=\Sigma_t^+(b_t-\widetilde b_t)
+\bigl(I_m-\Sigma_t^+\Sigma_t\bigr)z_t,
\]
where \(\Sigma_t^+\) is the Moore–Penrose inverse and \(z_t\in\mathbb R^m\) is arbitrary (subject to choosing a predictable version and the required integrability). The first term is the minimum-Euclidean-norm solution; the second spans the null space of \(\Sigma_t\).

A sufficient finite-horizon Novikov condition is
\[
\mathbb E_P\!\left[
\exp\!\left(\frac12\int_0^T\|\theta_s\|^2ds\right)
\right]<\infty.
\]
In particular, an essentially bounded predictable \(\theta\) on \([0,T]\) satisfies it. The range condition solves the pointwise linear-algebra problem only. It does not establish predictability, square-integrability, the true-martingale property of the stochastic exponential, or equivalence of the resulting measures; those must be checked separately.

### Problem 11 — Measure interpretation

A change of measure leaves the sample space, coordinate random variables and their realised paths untouched. It changes the probability weights assigned to events and paths. The same coordinate process can therefore have different distributions and a different semimartingale drift representation under \(P\) and \(Q\). Girsanov identifies the shifted driver that is Brownian under \(Q\); it does not physically modify the paths of \(X\).


---

## Updated verification record

- Lesson 1: 5/5 retained checkpoint solutions present.
- Lesson 2: 6/6 retained checkpoint solutions present, including the Gram-matrix minimum-noise calibration problem.
- Lesson 3: 7/7 retained checkpoint solutions present.
- Lesson 4: 10/10 retained checkpoint solutions present; Problem 8 is intentionally limited to what the Yamada–Watanabe sufficient criterion proves.
- Lesson 5: 11/11 retained checkpoint solutions present, including the matched-moment OU–CIR comparison and robust calibration-box boundary classification.
- Lesson 6: 10/10 retained checkpoint solutions present; removed duplicate first-passage and localization/UI solution sections are not retained.
- Lesson 7: 11/11 retained checkpoint solutions present, including vector drift targeting and the measure-interpretation checkpoint.
- Lesson 8: 12/12 retained checkpoint solutions present.
- Lesson 9: 10/10 retained checkpoint solutions present.

These are solution-coverage counts, not a claim that every theorem and answer has passed an independent second-method verification. The mathematical source/hypothesis review and any required alternative derivations remain separate gates.

**Publication status:** all nine lesson drafts and this solution-audit file remain internal, unregistered and unpublished. A separate technical review of source theorem statements and assumptions is still required before learner-facing integration.
