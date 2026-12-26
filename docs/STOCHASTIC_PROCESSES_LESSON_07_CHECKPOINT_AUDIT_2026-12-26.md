# Stochastic Processes — Lesson 7 checkpoint solution audit

**Status:** internal mathematical verification. These solutions are not registered, routed, published, or exposed to learners.  
**Scope:** all eleven retained checkpoints in Lesson 7, “Change of Measure and Girsanov's Theorem”.

---

## 1. Sign audit

The density convention is
\[
Z_T=\mathcal E\left(-\int_0^\cdot\theta_s\,dW_s\right)_T,
\qquad \frac{dQ}{dP}\bigg|_{\mathcal F_T}=Z_T.
\]
Girsanov's theorem then gives
\[
W_t^Q=W_t+\int_0^t\theta_sds,
\qquad dW_t=dW_t^Q-\theta_tdt.
\]
Substituting into
\[
dX_t=\mu_tdt+\sigma_tdW_t
\]
gives
\[
dX_t=(\mu_t-\sigma_t\theta_t)dt+\sigma_tdW_t^Q.
\]
The transformed drift is \(\mu-\sigma\theta\). The signs are linked: reversing the density sign without changing the Brownian shift sign would contradict the theorem and the substitution.

## 2. Constant drift shift

For \(\theta_t=c\),
\[
Z_t=e^{-cW_t-\frac12c^2t}.
\]
Since \(W_t\sim N(0,t)\) under \(P\),
\[
E_P[Z_t]
=e^{-\frac12c^2t}E_P[e^{-cW_t}]
=e^{-\frac12c^2t}e^{\frac12c^2t}=1.
\]
More strongly, independent Brownian increments give
\(E_P[Z_t\mid\mathcal F_s]=Z_s\), so \(Z\) is a true martingale on every finite horizon. Under \(Q\), \(W_t+ct\sim N(0,t)\), hence
\[
W_t\sim N(-ct,t)\quad\text{under }Q.
\]
Its increments under \(Q\) have mean \(-c(t-s)\); adding \(c(t-s)\) produces the Brownian increment of \(W^Q\).

## 3. Absolute continuity without equivalence

Let \(\Omega=\{1,2\}\), with \(P(1)=P(2)=1/2\), and \(Q(1)=1,Q(2)=0\). Then every \(P\)-null event is \(Q\)-null, so \(Q\ll P\). But \(P(\{2\})>0\) while \(Q(\{2\})=0\), so \(P\not\ll Q\). The density is
\[
\frac{dQ}{dP}=(2,0),
\]
which vanishes on a set of positive \(P\)-probability. Strict positivity \(P\)-almost surely is what upgrades absolute continuity to equivalence.

## 4. Failure of Novikov's condition

Novikov's condition
\[
E_P\exp\left(\frac12\int_0^T\theta_s^2ds\right)<\infty
\]
is sufficient for the stochastic exponential to be a true martingale. If it fails, the conclusion is only that this particular sufficient test has not established the true-martingale property. It does **not** follow that \(Z\) is a strict local martingale, that \(E_P[Z_T]<1\), or that Girsanov is unusable. The true-martingale property may be proved by another criterion or directly. Conversely, one must not claim Girsanov applies until some valid true-martingale argument is supplied.

## 5. Bounded predictable drift

If \(|\theta_t|\leq C\) almost surely for \(0\leq t\leq T\), then
\[
\int_0^T\theta_s^2ds\leq C^2T
\]
almost surely. Therefore
\[
E_P\exp\left(\frac12\int_0^T\theta_s^2ds\right)
\leq e^{C^2T/2}<\infty.
\]
Novikov's condition holds. Boundedness is used to give a deterministic upper bound on the integrated squared drift, which makes the exponential integrable.

## 6. Vector sign and dimensions

Let \(W\) be \(m\)-dimensional, let \(X\) be \(n\)-dimensional, let \(\Sigma_t\in\mathbb R^{n\times m}\), and let \(\theta_t\in\mathbb R^m\). Under
\[
dX_t=b_tdt+\Sigma_tdW_t,\qquad
dW_t=dW_t^Q-\theta_tdt,
\]
we obtain
\[
dX_t=(b_t-\Sigma_t\theta_t)dt+\Sigma_tdW_t^Q.
\]
The product \(\Sigma_t\theta_t\) is an \(n\)-vector, matching the dimension of the drift \(b_t\). The density uses the scalar stochastic integral \(\theta^\top dW\) and quadratic term \(\|\theta\|^2dt\).

## 7. Density process and a nontrivial initial sigma-algebra

For \(L_T=dQ/dP\) with \(E_P[L_T]=1\), define
\[
Z_t=E_P[L_T\mid\mathcal F_t].
\]
The tower property gives, for \(s\leq t\),
\[
E_P[Z_t\mid\mathcal F_s]
=E_P[E_P[L_T\mid\mathcal F_t]\mid\mathcal F_s]
=E_P[L_T\mid\mathcal F_s]=Z_s.
\]
Thus \(Z\) is a martingale. But
\[
Z_0=E_P[L_T\mid\mathcal F_0]
\]
need not equal the constant one if \(\mathcal F_0\) is nontrivial: the measure change may reweight information already known at time zero. For example, let a time-zero coin \(C\) have two equally likely outcomes under \(P\), and let \(L_T=3/2\) on the first outcome and \(1/2\) on the second, with future Brownian motion independent of \(C\). Then \(E_P[L_T]=1\), \(Q\sim P\), but \(Z_0=L_T\) is not constant. In the standard Girsanov stochastic-exponential construction, \(Z_0=1\), so \(Q\) agrees with \(P\) on \(\mathcal F_0\).

## 8. Why positivity alone does not define a probability measure

A Radon–Nikodym density for a probability measure must satisfy
\[
Z_T\geq0,\qquad E_P[Z_T]=1.
\]
Strict positivity ensures equivalence once the expectation-one normalization holds. A positive local martingale can be a strict local martingale with \(E_P[Z_T]<1\); using it as \(dQ/dP\) would produce a measure of total mass below one, not a probability measure. The missing step is a proof that the stochastic exponential is a true martingale with expectation one on the specified horizon.

## 9. Finite-horizon equivalence does not imply infinite-horizon equivalence

For every finite \(T\), the constant-drift density
\[
Z_T=e^{-cW_T-\frac12c^2T}
\]
is strictly positive and has expectation one, so the finite-horizon measures are equivalent. On the infinite time interval, however, under \(P\),
\[
\lim_{t\to\infty}\frac{W_t}{t}=0\quad\text{a.s.},
\]
whereas under the finite-horizon drift-shift laws, \(W_t^Q=W_t+ct\) has Brownian growth and \(W_t/t\to-c\) under the drift-shifted measure. For \(c\ne0\), these long-run events distinguish the measures, so the infinite-horizon laws are singular. A consistent family of finite-horizon densities therefore need not yield an equivalent measure on \(\mathcal F_\infty\). One needs an infinite-horizon extension and must check the limiting density, expectation-one property and strict positivity (uniform integrability of the density martingale is one relevant sufficient route to \(L^1\) convergence).

## 10. Vector drift targeting and attainability

Under the convention
\[
W_t^Q=W_t+\int_0^t\theta_sds,
\]
we have \(dW_t=dW_t^Q-\theta_tdt\). Therefore
\[
dX_t=(b_t-\Sigma_t\theta_t)dt+\Sigma_t dW_t^Q.
\]
To obtain target drift \(\widetilde b_t\), solve the predictable linear system
\[
\Sigma_t\theta_t=b_t-\widetilde b_t.
\]
A solution exists at a given \((t,\omega)\) exactly when \(b_t-\widetilde b_t\) belongs to the column range of \(\Sigma_t\). If this range condition fails on a set of positive \(dt\times dP\) measure, the target drift cannot be produced by this Brownian change of measure.

When a predictable Moore–Penrose pseudoinverse is available, all pointwise solutions can be written
\[
\theta_t=\Sigma_t^+(b_t-\widetilde b_t)
+(I_m-\Sigma_t^+\Sigma_t)z_t,
\]
where \(z_t\in\mathbb R^m\) is arbitrary and predictable. The second term lies in the null space of \(\Sigma_t\); it changes the density but not the target drift. A predictable solution must be selected, and its integrability must still be checked.

If \(\|\theta_t\|\le K\) on \([0,T]\), then
\[
E\exp\left(\frac12\int_0^T\|\theta_t\|^2dt\right)
\le \exp(K^2T/2)<\infty.
\]
Novikov's condition therefore holds, so the stochastic exponential is a true martingale on the finite horizon. Its strict positivity gives equivalence. Without such a condition or another valid martingale criterion, solving the linear system only produces a formal drift shift, not an established equivalent probability measure.

### Independent finite-dimensional cross-check

The range and null-space claims can be checked without stochastic calculus by taking constant coefficient matrices.

**Unattainable target.** Let
\[
\Sigma=\begin{pmatrix}1\\1\end{pmatrix},\qquad
b-\widetilde b=\begin{pmatrix}1\\0\end{pmatrix}.
\]
The column space of \(\Sigma\) is \(\{(r,r)^\top:r\in\mathbb R\}\), so the target vector is outside it. The two equations \(\theta=1\) and \(\theta=0\) are inconsistent. No Brownian drift shift can produce this target.

**Attainable but non-unique target.** Let
\[
\Sigma=\begin{pmatrix}1&1\end{pmatrix},\qquad b-\widetilde b=1.
\]
The drift constraint is \(\theta_1+\theta_2=1\). The Moore–Penrose solution is
\[
\Sigma^+(b-\widetilde b)
=\begin{pmatrix}1/2\\1/2\end{pmatrix},
\]
and the null space is spanned by \((1,-1)^\top\). Hence every solution is
\[
\theta=\begin{pmatrix}1/2\\1/2\end{pmatrix}
+r\begin{pmatrix}1\\-1\end{pmatrix}.
\]
Multiplication by \(\Sigma\) removes the null-space component, so every such choice produces the same target drift. The choice can nevertheless change the stochastic-exponential density and must still satisfy predictability and a valid martingale criterion.

These examples independently verify both the range condition and the full affine solution family. They also show why solving for a drift is not the same as uniquely determining a change of measure.

## 11. What changes under a measure change

The sample space, filtration and coordinate paths are not physically modified by replacing \(P\) with \(Q\). What changes is the weighting assigned to events and hence probabilities, expectations and conditional distributions. A path that was already an element \(\omega\in\Omega\) remains the same path; it may become more or less likely under the new measure. The drift representation changes because the process is now decomposed relative to a Brownian motion under \(Q\), not because the sample path was edited.

---

## Verification record

- All eleven retained checkpoint solutions independently derived.
- The density and Brownian-shift signs are consistent in scalar and vector forms.
- The nontrivial-\(\mathcal F_0\) density example is normalized and equivalent, with \(Z_0\neq1\).
- Finite-horizon versus infinite-horizon equivalence is illustrated by the constant Brownian drift shift.
- Novikov is treated as sufficient, not necessary.
- No external text, exercises, solutions, code or figures are copied.


## Primary-source verification — Girsanov and Novikov

Karatzas–Shreve, *Brownian Motion and Stochastic Calculus*, 2nd ed., §3.5, was checked directly.

- Theorem 5.1 (pp. 191–193) assumes the stochastic exponential is a martingale and states that the corresponding shifted process is Brownian under each finite-horizon measure.
- Corollary 5.2 gives the progressively measurable integrand formulation. The lesson's predictable integrand is a sufficient specialization under the usual filtration conditions.
- Corollary 5.13 (p. 199) states Novikov's sufficient condition \(E\exp(\frac12\int_0^T\|X_s\|^2ds)<\infty\).
- The source uses density \(\mathcal E(\int X^\top dW)\) and shift \(W-\int X\,ds\). Taking \(X=-\theta\) yields exactly the lesson's density \(\mathcal E(-\int\theta^\top dW)\) and shift \(W+\int\theta\,ds\).
- The source explicitly distinguishes consistent finite-horizon measures from a single measure on the full sigma-field; it gives a constant-drift example where finite-horizon equivalence does not extend to infinite-horizon equivalence.

The source hypotheses match the lesson's finite-horizon theorem. Novikov remains sufficient, not necessary; the lesson does not infer failure of the theorem from failure of Novikov.
