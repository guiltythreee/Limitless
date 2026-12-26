# Stochastic Processes — Lesson 7 Draft
## Change of Measure and Girsanov's Theorem

> **Status:** Research draft for technical review. This file is not registered in the course catalogue, routed, published, or learner-facing.

## 1. Why change probability measure?

A stochastic process is described relative to both its paths and the probability measure used to assign probabilities to those paths. Changing the measure can change which paths are likely without changing the underlying sample space or filtration.

Let $(\Omega,\mathcal F,(\mathcal F_t)_{0\leq t\leq T})$ be a filtered measurable space and let $P$ and $Q$ be probability measures on $(\Omega,\mathcal F_T)$. The measures are **equivalent** on $\mathcal F_T$, written $P\sim Q$, when they have exactly the same null events there. Equivalence is stronger than absolute continuity $Q\ll P$.

By the Radon–Nikodym theorem, if $Q\ll P$ there is a nonnegative density $L_T=dQ/dP$ with $E_P[L_T]=1$. Its conditional-expectation process
\[
Z_t=E_P[L_T\mid\mathcal F_t],\qquad 0\leq t\leq T,
\]
If $L_T>0$ $P$-almost surely, the measures are equivalent. If $P(L_T=0)>0$, then $Q\ll P$ still holds but $P\not\ll Q$, so equivalence fails.

For a $Q$-integrable $\mathcal F_t$-measurable random variable $X$ (equivalently, $E_P[Z_t|X|]<\infty$), Bayes' formula takes the form
\[
E_Q[X\mid\mathcal F_s]
=\frac{E_P[Z_tX\mid\mathcal F_s]}{Z_s},
\quad s\leq t,
\]
on the event $Z_s>0$, with the usual integrability conditions. This identity is a useful way to see why a measure change affects conditional expectations.

## 2. The stochastic exponential

Let $W$ be a Brownian motion under $P$, and let $\theta$ be a predictable process satisfying
\[
\int_0^T\theta_s^2\,ds<\infty
\quad P\text{-almost surely}.
\]
Define the stochastic exponential
\[
Z_t=\mathcal E\!\left(-\int_0^\cdot\theta_s\,dW_s\right)_t
=\exp\!\left(
-\int_0^t\theta_s\,dW_s
-\frac12\int_0^t\theta_s^2\,ds
\right).
\]
Itô's formula gives the stochastic differential
\[
dZ_t=-Z_t\theta_t\,dW_t,\qquad Z_0=1.
\]
The compensating term $-\tfrac12\int\theta^2ds$ is essential: it makes the exponential a local martingale. A positive local martingale is a supermartingale, but need not be a true martingale. Therefore the formula alone does **not** establish that $E_P[Z_T]=1$.

A standard sufficient condition that does establish the required true-martingale property is **Novikov's condition**:
\[
E_P\!\left[
\exp\!\left(\frac12\int_0^T\theta_s^2\,ds\right)
\right]<\infty.
\]
Under this condition, $Z$ is a martingale on $[0,T]$ and $E_P[Z_T]=1$. Novikov's condition is sufficient, not necessary: its failure does not by itself prove that $Z$ is a strict local martingale. Other sufficient criteria exist, but they are not needed for the main theorem here.

## 3. Girsanov's theorem — fixed sign convention

Assume:
1. $W$ is a Brownian motion under $P$ with respect to the given filtration.
2. $\theta$ is predictable and $\int_0^T\theta_s^2ds<\infty$ almost surely, so the stochastic integral and exponential are defined on the stated horizon.
3. The stochastic exponential $Z=\mathcal E(-\int\theta\,dW)$ is a true martingale on $[0,T]$ with $E_P[Z_T]=1$.
4. For equivalence, $Z_T>0$ $P$-almost surely.

Define a probability measure $Q$ on $\mathcal F_T$ by
\[
\frac{dQ}{dP}\bigg|_{\mathcal F_T}=Z_T.
\]
Then Girsanov's theorem states that
\[
W_t^Q=W_t+\int_0^t\theta_s\,ds
\]
is a Brownian motion under $Q$ on $[0,T]$. The sign is tied to the chosen density: the density uses the **minus** sign in $-\int\theta\,dW$, while the transformed Brownian motion uses the **plus** sign in $W+\int\theta ds$.

This is a finite-horizon statement. Defining consistent measures on an unbounded time interval requires additional care; a family of finite-horizon densities does not automatically produce a single equivalent measure on the infinite-horizon sigma-field.

## 4. Check the sign by transforming an SDE

Suppose under $P$ a process satisfies
\[
dX_t=\mu_t\,dt+\sigma_t\,dW_t.
\]
Since $dW_t=dW_t^Q-\theta_tdt$, substitution gives
\[
dX_t=(\mu_t-\sigma_t\theta_t)\,dt
+\sigma_t\,dW_t^Q.
\]
Thus, with the convention above, the drift changes from $\mu$ to $\mu-\sigma\theta$. The diffusion coefficient is unchanged. This is an algebraic substitution after the theorem has established that $W^Q$ is Brownian under $Q$.

In several dimensions, if $W$ is a $d$-dimensional Brownian motion and $\theta$ is a predictable $d$-vector, the corresponding density is
\[
Z_t=\exp\!\left(-\int_0^t\theta_s^\top dW_s
-\frac12\int_0^t\|\theta_s\|^2ds\right),
\]
and the shifted process $W_t^Q=W_t+\int_0^t\theta_sds$ is $d$-dimensional Brownian under $Q$, subject to the analogous true-martingale and equivalence conditions. For $dX_t=b_t\,dt+\Sigma_t\,dW_t$, the drift becomes $b_t-\Sigma_t\theta_t$.

## 5. Worked example: constant drift shift

Take $\theta_t=c$ for a constant $c\in\mathbb R$. Then
\[
Z_t=\exp(-cW_t-\tfrac12c^2t).
\]
Because $W_t\sim N(0,t)$ under $P$ and the moment-generating function of a centred normal variable gives
\[
E_P[Z_t]
=e^{-c^2t/2}E_P[e^{-cW_t}]
=e^{-c^2t/2}e^{c^2t/2}=1,
\]
$Z$ is a true martingale on every finite horizon. It is strictly positive, so the resulting finite-horizon measures are equivalent. Under $Q$, the process $W_t^Q=W_t+ct$ is Brownian.

For example, if $X_t=x_0+\mu t+\sigma W_t$ under $P$, then
\[
X_t=x_0+(\mu-\sigma c)t+\sigma W_t^Q.
\]
The same random variable $X_t$ has a different drift description under the new measure. This is not a pathwise alteration of $X$; it is a change in the probability law used to describe it.

## 6. What the theorem does not say

- A stochastic exponential being a local martingale does not imply it has expectation one.
- Novikov's condition is not a necessary condition. Failure to verify it is not a counterexample to Girsanov.
- A nonnegative density with expectation one gives absolute continuity; strict positivity is needed for equivalence.
- The theorem does not say every desired drift change is admissible. The proposed density must define a probability measure, and the integrability conditions must be checked.
- The measure change does not make arbitrary adapted integrands predictable, nor does it remove the need to state filtration and integrability assumptions.
- A Brownian motion under $P$ is generally not Brownian under $Q$; the theorem identifies the shifted process that is Brownian under $Q$.

## 7. Checkpoint problems

1. **Sign audit.** With density $\mathcal E(-\int\theta dW)_T$, derive the $Q$-Brownian motion and transform $dX=\mu dt+\sigma dW$. Identify the transformed drift. Explain why changing only one of the two signs is inconsistent.
2. **Constant shift.** For $\theta=c$, verify directly that $E_P[Z_t]=1$. Then derive the distribution of $W_t$ under $Q$ from the fact that $W_t+ct$ is $Q$-Brownian.
3. **Equivalence versus absolute continuity.** Give a simple pair of probability measures on a finite sample space for which $Q\ll P$ but $P\not\ll Q$. Explain the role of zeros in the density.
4. **Novikov logic.** A process fails the Novikov test. What, precisely, can and cannot be concluded about whether its stochastic exponential is a true martingale? Justify the logical distinction.
5. **Random drift.** Suppose $\theta$ is predictable and bounded on $[0,T]$. Show that Novikov's condition holds. State where boundedness is used.
6. **Vector sign check.** For $dX=b,dt+\Sigma dW$, derive the new drift under the vector version of the stated convention. Check dimensions of each term.
7. **Density process.** Starting from $L_T=dQ/dP$, show that $Z_t=E_P[L_T\mid\mathcal F_t]$ is a martingale. Explain why $Z_0$ need not equal one when $\mathcal F_0$ is nontrivial.
8. **Theorem diagnosis.** A proposed proof defines $Q$ using a positive stochastic exponential but never proves its expectation is one. Identify the missing step and explain why positivity alone is insufficient.
9. **Finite horizon.** Explain why proving the density is a martingale on every finite interval does not, without further argument, settle equivalence on the infinite-horizon sigma-field.
10. **Vector drift targeting and attainability.** Let \(X\in\mathbb R^d\) satisfy \(dX_t=b_tdt+\Sigma_t dW_t\), where \(W\in\mathbb R^m\), and use the lesson's convention \(W_t^Q=W_t+\int_0^t\theta_sds\). Given a target drift \(\widetilde b_t\), characterize when a predictable \(\theta_t\in\mathbb R^m\) can produce it. Express the condition using the range of \(\Sigma_t\), describe the family of solutions when it is non-unique, and identify a sufficient boundedness condition that gives Novikov on a finite horizon. Explain why solving the linear algebra problem does not by itself establish an equivalent change of measure.
11. **Measure interpretation.** Explain in precise terms why the paths of $X$ have not been physically changed when its drift representation changes from $P$ to $Q$.

## 8. Prerequisite and scope links

Use the existing Probability lessons on conditional expectation, martingales, Brownian motion, and change-of-measure foundations as prerequisites; do not duplicate their catalogue entries. This lesson develops the continuous-time stochastic-exponential and Girsanov theorem layer. Financial pricing and hedging applications belong in the applied Quant Trading course, not in this general mathematical lesson.

---

**Publication gate:** Independently verify the theorem hypotheses, the chosen sign convention, all checkpoint solutions, and the measure-equivalence statements before converting this draft into registered course content.


## Author verification note — primary Girsanov source

Karatzas and Shreve, *Brownian Motion and Stochastic Calculus*, 2nd ed., §3.5, was checked directly: Theorem 5.1 (pp. 191–193) assumes the stochastic exponential is a martingale and gives the Brownian shift; Corollary 5.2 states the progressively measurable version; Corollary 5.13 (p. 199) gives Novikov's sufficient condition. Their density convention uses
\[
\mathcal E\!\left(\int_0^\cdot X_s^\top dW_s\right)
\]
and the shifted Brownian motion \(W-\int X\,ds\). Setting \(X=-\theta\) gives this lesson's density \(\mathcal E(-\int\theta^\top dW)\) and shifted Brownian motion \(W+\int\theta\,ds\). The book also explicitly warns that the consistent finite-horizon measures need not extend to one measure on the full underlying sigma-field. The lesson's theorem assumptions and finite-horizon caveat match this source.
