# Stochastic Processes — Lesson 6 checkpoint solution audit

**Status:** internal mathematical verification. These solutions are not registered, routed, published, or exposed to learners.  
**Scope:** all ten retained checkpoints in Lesson 6, “Continuous-time martingales, localization and stopping”.

---

## 1. Continuous-time martingale definition

A process \(M=(M_t)\) adapted to \((\mathcal F_t)\) is a martingale if:

1. \(M_t\) is integrable for every \(t\), so \(\mathbb E|M_t|<\infty\);
2. for every \(s\leq t\),
   \[
   \mathbb E[M_t\mid\mathcal F_s]=M_s\quad\text{a.s.}
   \]

Adaptedness is an information condition: \(M_t\) must be measurable using information available at time \(t\). Integrability is an expectation condition: conditional expectation must be well-defined. Neither follows from the other.

## 2. Every martingale is a local martingale

If \(M\) is a martingale, choose deterministic stopping times \(\tau_n=n\). Each stopped process \(M_{t\wedge n}\) is a martingale by optional sampling at bounded stopping times on every finite horizon. Since \(\tau_n\uparrow\infty\) almost surely, this is a localizing sequence. The converse is not part of the definition: localization controls each stopped process, but does not automatically give global integrability or preserve expectations in the limit.

## 3. The square of a continuous local martingale

For a continuous local martingale \(M\), Itô's formula gives
\[
d(M_t^2)=2M_t\,dM_t+d[M]_t.
\]
Therefore
\[
M_t^2-[M]_t
\]
is a local martingale (after the usual localization that makes the stochastic integral well-defined). In the continuous local-martingale setting, quadratic variation and predictable quadratic variation agree: \([M]=\langle M\rangle\). For Brownian motion, \([W]_t=t\), so \(W_t^2-t\) is a martingale.

## 4. Square-integrable Itô integral

If \(H\) is predictable and
\[
\mathbb E\int_0^T H_s^2ds<\infty,
\]
then
\[
M_t=\int_0^tH_s\,dW_s
\]
is a square-integrable martingale on \([0,T]\), with
\[
\mathbb E[M_t]=0,\qquad
[M]_t=\langle M\rangle_t=\int_0^tH_s^2ds.
\]
The expected-energy condition is stronger than pathwise finite energy and is what gives the square-integrable martingale conclusion.

## 5. First Brownian hitting time is a stopping time

Let
\[
\tau_a=\inf\{t\geq0:W_t=a\},\qquad a>0.
\]
By continuity of Brownian paths,
\[
\{\tau_a\leq t\}=\left\{\sup_{0\leq s\leq t}W_s\geq a\right\}.
\]
The running supremum up to \(t\) is \(\mathcal F_t\)-measurable, so this event belongs to \(\mathcal F_t\) for every \(t\). Thus \(\tau_a\) is a stopping time.

## 6. Bounded optional sampling

Suppose \(M\) is a right-continuous true martingale on \([0,T]\), with \(M_T\in L^1\), and the filtration satisfies the usual conditions. If \(\sigma\leq\tau\leq T\) are stopping times, then
\[
\mathbb E[M_\tau\mid\mathcal F_\sigma]=M_\sigma.
\]
For deterministic \(t\leq T\), \(M_t=\mathbb E[M_T\mid\mathcal F_t]\), so the deterministic-time family is uniformly integrable; right-continuity supports the bounded-stopping approximation. Boundedness is a substantive hypothesis. An almost-surely finite stopping time may be unbounded, and the limiting stopped variables may fail to be uniformly integrable.

## 7. Brownian first-passage counterexample

For \(\tau_a=\inf\{t:W_t=a\}\), the reflection principle gives
\[
\mathbb P(\tau_a\leq t)=2\left(1-\Phi(a/\sqrt t)\right).
\]
As \(t\to\infty\), this tends to one, so \(\tau_a<\infty\) almost surely. For each deterministic \(n\), bounded optional sampling gives
\[
\mathbb E[W_{\tau_a\wedge n}]=0.
\]
But continuity and almost-sure finiteness give
\[
W_{\tau_a\wedge n}\to W_{\tau_a}=a
\quad\text{a.s.}
\]
The limit has expectation \(a\), not zero. The false inference is passing expectations through almost-sure convergence without uniform integrability or domination. In fact,
\[
\mathbb P(\tau_a>t)=2\Phi(a/\sqrt t)-1
\sim \sqrt{\frac2\pi}\frac{a}{\sqrt t},
\]
so
\[
\mathbb E[\tau_a]=\int_0^\infty\mathbb P(\tau_a>t)dt=\infty.
\]
The stopping time is finite almost surely but has infinite mean.

## 8. Uniform integrability and expectation convergence

A family \(\mathcal X\) of integrable random variables is uniformly integrable if
\[
\lim_{K\to\infty}\sup_{X\in\mathcal X}
\mathbb E[|X|\mathbf1_{\{|X|>K\}}]=0.
\]
If \(X_n\to X\) almost surely and \(\{X_n\}\) is uniformly integrable, then \(X\) is integrable and \(X_n\to X\) in \(L^1\). Consequently,
\[
\mathbb E[X_n]\to\mathbb E[X].
\]
Almost-sure convergence alone does not control the contribution from increasingly rare, increasingly large values; the Brownian first-passage stopped variables demonstrate this failure.

## 9. What is needed after localizing a process

From \(N^{\tau_n}\) being a martingale for each \(n\), one may conclude only a local-martingale statement. To upgrade it to a true martingale, one must:
1. verify \(N\) is adapted and has the required path regularity;
2. establish integrability at each fixed time;
3. pass the stopped conditional-expectation identities to the limit;
4. justify that passage using a valid condition, such as uniform integrability of the stopped family, domination, or a direct integrable bound.

The fact that \(\tau_n\uparrow\infty\) almost surely supplies only almost-sure convergence of the stopping times. It does not supply the integrability needed in step 4.

## 10. A strict local martingale: inverse three-dimensional Bessel process

Let \(R_t=|x e_1+B_t|\), where \(x>0\), \(B\) is three-dimensional Brownian motion and \(e_1=(1,0,0)\). This is a three-dimensional Bessel process, which does not hit zero. Its radial SDE is
\[
dR_t=d\beta_t+\frac1{R_t}dt
\]
for a one-dimensional Brownian motion \(\beta\). Applying Itô to \(f(r)=1/r\),
\[
d(R_t^{-1})
=-R_t^{-2}dR_t+R_t^{-3}dt
=-R_t^{-2}d\beta_t.
\]
Thus \(M_t=1/R_t\) is a positive local martingale.

It is not a true martingale. The Gaussian radial integral gives
\[
\mathbb E\left[\frac1{|xe_1+B_t|}\right]
=\frac1x\left(2\Phi(x/\sqrt t)-1\right)
<\frac1x,\qquad t>0.
\]
But \(M_0=1/x\). Its expectation strictly decreases, contradicting the constant-expectation property of a true martingale. This is a strict local martingale. The calculation also shows why positivity of a local martingale only gives a supermartingale conclusion, not a true-martingale conclusion.


---

## Verification record

- All ten retained checkpoint solutions independently derived.
- The first-passage tail and infinite expected hitting time checked using the reflection principle and tail-integral identity.
- The strict-local-martingale example is derived from the inverse three-dimensional Bessel process; its expectation is explicitly shown to decrease.
- Bounded optional sampling, localization and uniform-integrability roles are kept separate.
- No external text, exercises, solutions, code or figures are copied.


## Primary-source verification — bounded optional sampling

Karatzas–Shreve, *Brownian Motion and Stochastic Calculus*, corrected 2nd ed., §1.3, Theorem 3.22 (cited outside Chapter 1 as Theorem 1.3.22, p. 20), states optional sampling for a right-continuous submartingale with a last element and ordered optional times; for a martingale the conditional inequality becomes equality. Problem 3.23(i) separately records the bounded-stopping-time version without requiring a last element.

The Lesson 6 statement is a direct finite-horizon specialization: extend \(M\) after \(T\) by setting \(M_t=M_T\) for \(t\ge T\). The extension is a right-continuous martingale with last element \(M_T\), so Theorem 1.3.22 applies to \(\sigma\le\tau\le T\). The alternative uniform-integrability explanation is consistent: \(M_t=E[M_T\mid\mathcal F_t]\) on \([0,T]\), and conditional expectations of a fixed \(L^1\) random variable form a uniformly integrable family. This does not license optional sampling at an arbitrary almost-surely finite but unbounded stopping time without further hypotheses.


## Independent verification of the infinite first-passage mean by Laplace transform

For \(\tau_a=\inf\{t:W_t=a\}\), start Brownian motion at \(x<a\) and define
\[
u_\lambda(x)=\mathbb E_x[e^{-\lambda\tau_a}],\qquad \lambda>0.
\]
The one-dimensional Brownian hitting-time boundary-value problem is
\[
\tfrac12u_\lambda''=\lambda u_\lambda\quad(x<a),
\qquad u_\lambda(a)=1,
\qquad \lim_{x\to-\infty}u_\lambda(x)=0.
\]
Its bounded solution is \(u_\lambda(x)=e^{\sqrt{2\lambda}(x-a)}\). At \(x=0\),
\[
\mathbb E[e^{-\lambda\tau_a}]=e^{-a\sqrt{2\lambda}}.
\]
Therefore
\[
\mathbb E\!\left[\frac{1-e^{-\lambda\tau_a}}{\lambda}\right]
=\frac{1-e^{-a\sqrt{2\lambda}}}{\lambda}
\sim a\sqrt2\,\lambda^{-1/2}\longrightarrow\infty
\quad(\lambda\downarrow0).
\]
Since \((1-e^{-\lambda t})/\lambda\uparrow t\) as \(\lambda\downarrow0\), monotone convergence gives \(\mathbb E[\tau_a]=\infty\). This verifies the infinite-mean conclusion independently of integrating the reflection-principle survival tail. It also separates almost-sure finiteness (the Laplace transform tends to one at zero) from integrability (the right derivative at zero is infinite).
