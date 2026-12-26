# Stochastic Processes — Lesson 6 Draft
## Continuous-time martingales, localization and stopping

> **Status:** curriculum draft for review. This file is not registered, routed, published, or counted as learner-facing course readiness.

## Learning objectives

By the end of this lesson, a learner should be able to:

1. Define martingales, submartingales and supermartingales in continuous time, with the filtration and integrability conditions explicit.
2. Distinguish a martingale from a local martingale and explain why localization is a local statement.
3. Use quadratic variation and the identity that \(M_t^2-\langle M\rangle_t\) is a local martingale for a continuous local martingale.
4. State optional sampling results with their hypotheses rather than applying “the stopped process has the same expectation” indiscriminately.
5. Explain the role of uniform integrability in passing expectations through almost-sure limits and unbounded stopping times.
6. Analyse the Brownian first-passage example and identify exactly why a tempting optional-stopping argument fails.
7. Apply localization safely, keeping track of what is proved before and after taking limits.

## Prerequisites and scope

**Required:** Lessons 1–3; Probability: conditional-expectation, martingales, measure-theoretic-foundations, limit-theorems.

Learners should know discrete-time stopping times and uniform integrability. Lesson 4 is useful context but is not logically required for the martingale and optional-sampling results developed here.

## 1. Continuous-time martingales

Let \((\Omega,\mathcal F,(\mathcal F_t)_{t\geq0},\mathbb P)\) be a filtered probability space. A real-valued adapted process \(M=(M_t)_{t\geq0}\) is a martingale if, for every \(t\geq0\),

1. \(M_t\) is integrable: \(\mathbb E[|M_t|]<\infty\);
2. for \(0\leq s\leq t\),
   \[
   \mathbb E[M_t\mid\mathcal F_s]=M_s\quad\text{almost surely}.
   \]

Replacing equality by \(\geq\) gives a submartingale; replacing it by \(\leq\) gives a supermartingale. Adaptedness is part of the definition: the value at time \(t\) must be observable from \(\mathcal F_t\).

A martingale is a conditional fair-game statement, not a claim that every sample path is constant or that increments are independent. Brownian motion is a martingale with respect to its natural filtration (and with respect to suitable larger filtrations for which it remains Brownian).

For an integrable martingale, the defining identity implies constant expectation:
\[
\mathbb E[M_t]=\mathbb E[M_0].
\]
The converse is false: constant expectations alone do not imply the conditional-expectation identity.

## 2. Local martingales

A process \(M\) is a local martingale if it is adapted and there exists a sequence of stopping times \((\tau_n)\) increasing to infinity almost surely such that each stopped process
\[
M^{\tau_n}_t=M_{t\wedge\tau_n}
\]
is a martingale (under the chosen definition, the stopped processes are required to be integrable martingales).

The sequence \((\tau_n)\) is called a localizing sequence. It makes the process behave like a martingale on increasingly large stopped regions or time intervals.

Every martingale is a local martingale (take \(\tau_n=n\)). The converse is false. In particular, a local martingale need not have constant expectation. A non-negative local martingale is a supermartingale, but need not be a true martingale.
For deterministic \(t\leq T\), the martingale property gives \(M_t=\mathbb E[M_T\mid\mathcal F_t]\); conditional expectations of the single integrable variable \(M_T\) form a uniformly integrable family. Right-continuity supports the bounded-stopping approximation used by the theorem.

This distinction is essential in stochastic calculus. Itô's formula often shows that a process is a local martingale after its drift term vanishes. An additional integrability or uniform-integrability argument may be needed before calling it a martingale.

### A useful sufficient condition

If a local martingale \(M\) is dominated on each finite time horizon by an integrable random variable in a way that permits the relevant conditional dominated-convergence argument, then it is a true martingale on that horizon. A common convenient version is: if \(M\) is a local martingale and
\[
\mathbb E\!\left[\sup_{0\leq t\leq T}|M_t|\right]<\infty
\]
for every finite \(T\), then \(M\) is a martingale on every finite horizon.

Do not replace this sufficient condition with the unsupported assertion that every local martingale is a martingale.

## 3. Quadratic variation and continuous local martingales

For a continuous local martingale \(M\), its quadratic variation is denoted by \(\langle M\rangle_t\) (also written \([M]_t\) in the continuous local-martingale setting). It is a continuous, adapted, increasing process starting at zero.

The process
\[
M_t^2-\langle M\rangle_t
\]
is a local martingale.

For standard Brownian motion \(W\),
\[
\langle W\rangle_t=t,
\qquad W_t^2-t\text{ is a martingale}.
\]

More generally, if
\[
M_t=M_0+\int_0^t H_s\,dW_s
\]
with predictable \(H\) satisfying
\[
\mathbb E\!\left[\int_0^T H_s^2\,ds\right]<\infty,
\]
then the Itô integral is a square-integrable martingale and
\[
\langle M\rangle_t=\int_0^t H_s^2\,ds.
\]
If only local square-integrability is available, the integral is generally established first as a continuous local martingale. The distinction between local and global integrability must be retained.

## 4. Stopping times and stopped martingales

A random time \(\tau:\Omega\to[0,\infty]\) is a stopping time if
\[
\{\tau\leq t\}\in\mathcal F_t
\quad\text{for every }t\geq0.
\]
The event that stopping has occurred by time \(t\) must be decidable using information available by time \(t\). A first hitting time of a closed set by a continuous adapted process is a standard example under the usual filtration conditions.

The stopped process is
\[
M^\tau_t=M_{t\wedge\tau}.
\]
If \(M\) is a martingale and \(\tau\) is a stopping time, then \(M^\tau\) is a martingale under the usual conditions ensuring the stopped process is integrable; in particular, bounded stopping times cause no difficulty for an integrable martingale on the corresponding finite horizon.

Stopping does not mean that \(M_\tau\) is automatically integrable for an unbounded \(\tau\), nor does it guarantee that the expectation at the random time equals the initial expectation. The stopping theorem's hypotheses determine what can be concluded.

## 5. Optional sampling: useful versions and their limits

A particularly safe finite-horizon statement is:

**Bounded stopping times.** Suppose \(M\) is a right-continuous true martingale on \([0,T]\), with \(M_T\in L^1\), and the filtration satisfies the usual conditions. If \(\sigma\leq\tau\leq T\) are stopping times, then
\[
\mathbb E[M_\tau\mid\mathcal F_\sigma]=M_\sigma.
\]
In particular, \(\mathbb E[M_\tau]=\mathbb E[M_0]\) when \(\sigma=0\).

For unbounded stopping times, additional hypotheses are needed. One widely useful sufficient condition is uniform integrability of the stopped family. If \(M\) is a uniformly integrable martingale and \(\tau\) is an almost surely finite stopping time, then
\[
\mathbb E[M_\tau]=\mathbb E[M_0],
\]
and the appropriate conditional optional-sampling identity holds.

A family \(\mathcal X\) of integrable random variables is uniformly integrable if
\[
\lim_{K\to\infty}\sup_{X\in\mathcal X}
\mathbb E\bigl[|X|\mathbf 1_{\{|X|>K\}}\bigr]=0.
\]
Uniform integrability prevents expectation from escaping into increasingly rare, increasingly large values. It is stronger than having each member individually integrable.

There are other optional-sampling theorems with alternative hypotheses (for example, suitable boundedness or one-sided bounds). State the version being used. Do not combine hypotheses from different versions into an invented theorem.

## 6. A Brownian first-passage counterexample

Let \(W\) be standard Brownian motion with \(W_0=0\), and fix \(a>0\). Define the first hitting time
\[
\tau_a=\inf\{t\geq0:W_t=a\}.
\]
Then \(\tau_a<\infty\) almost surely, and continuity gives
\[
W_{\tau_a}=a\quad\text{almost surely}.
\]

A tempting but invalid argument is:
- Brownian motion is a martingale;
- \(\tau_a\) is a stopping time;
- therefore \(\mathbb E[W_{\tau_a}]=\mathbb E[W_0]=0\).

The conclusion contradicts \(W_{\tau_a}=a\), whose expectation is \(a\). The error is the missing hypothesis: \(\tau_a\) is unbounded, and the optional-sampling identity cannot be invoked on these facts alone.

The failure can be seen through bounded truncations. In fact, the reflection principle gives
\[
\mathbb P(\tau_a>t)=2\Phi(a/\sqrt t)-1\sim \sqrt{\frac{2}{\pi}}\frac{a}{\sqrt t}
\quad(t\to\infty),
\]
so the tail integral \(\mathbb E[\tau_a]=\int_0^\infty\mathbb P(\tau_a>t)dt\) diverges. Thus \(\tau_a\) is finite almost surely but has infinite expectation. For each deterministic \(n\),
\[
\tau_a\wedge n\leq n.
\]
Bounded optional sampling gives
\[
\mathbb E[W_{\tau_a\wedge n}]=0.
\]
But as \(n\to\infty\),
\[
W_{\tau_a\wedge n}\longrightarrow W_{\tau_a}=a
\quad\text{almost surely}.
\]
If the stopped variables were uniformly integrable, their expectations would converge to the expectation of the limit. They are not uniformly integrable. Hence almost-sure convergence does not permit passage of expectations here.

This example is a core warning: **almost-sure finiteness of a stopping time is not enough for optional stopping.**

## 7. Localization: what it proves and what it does not

Localization is a proof technique. It replaces a process by stopped versions on which the desired calculation is valid, then asks whether the result survives as the localizing sequence tends to infinity.

A typical argument has four distinct steps:

1. Choose stopping times \(\tau_n\uparrow\infty\) almost surely so that the stopped process is controlled.
2. Prove the desired martingale or expectation identity for each stopped process.
3. Establish a convergence statement for the stopped quantities.
4. Prove a condition that allows the limit to pass through conditional expectations or ordinary expectations (for example, uniform integrability or an appropriate domination).

Step 4 is not automatic. The Brownian first-passage example shows why: the truncated stopped variables converge almost surely, but their expectations do not converge to the expectation of the limit.

A common use is to prove that an Itô process with zero drift is a local martingale. If its stochastic-integral integrand is globally square-integrable in expectation on a finite horizon, the Itô integral is a true square-integrable martingale. Without that stronger integrability, one should retain the local-martingale conclusion unless another argument upgrades it.

## 8. Worked derivation: a stopped Brownian martingale

Let \(W\) be Brownian motion and let
\[
\tau_R=\inf\{t\geq0:|W_t|\geq R\}
\]
for \(R>0\). The stopped process \(W_{t\wedge\tau_R}\) is bounded in absolute value by \(R\), hence is a martingale. Applying Itô's formula to \(W_t^2\) and stopping gives
\[
W_{t\wedge\tau_R}^2-(t\wedge\tau_R)
\]
as a martingale. Therefore
\[
\mathbb E[W_{t\wedge\tau_R}^2]
=\mathbb E[t\wedge\tau_R].
\]
As \(R\to\infty\), continuity of Brownian paths implies \(W_{t\wedge\tau_R}\to W_t\) almost surely for fixed \(t\). Moreover,
\[
|W_{t\wedge\tau_R}|^2\leq\sup_{0\leq s\leq t}|W_s|^2,
\qquad
\mathbb E\left[\sup_{0\leq s\leq t}|W_s|^2\right]\leq4\mathbb E[|W_t|^2]=4t,
\]
where the inequality is Doob's \(L^2\) maximal inequality. Dominated convergence therefore justifies passing to second moments. The result is
\[
\mathbb E[W_t^2]=t.
\]

The lesson is not that every localization limit is harmless. This calculation works because the fixed deterministic horizon and Brownian square-integrability supply the needed control. The first-passage example has no corresponding uniform-integrability bound.

## 9. Common failure modes

- **“Every local martingale is a martingale.”** False. Localizing sequences do not by themselves establish global integrability or constant expectations.
- **“A non-negative local martingale has constant expectation.”** False in general. It is a supermartingale; strict inequality can occur.
- **“Every almost-surely finite stopping time preserves expectation.”** False. The Brownian first-passage example is a counterexample.
- **“Bounded stopping and unbounded stopping are interchangeable.”** False. A theorem for bounded stopping times cannot be applied to an unbounded time without additional hypotheses.
- **“Almost-sure convergence allows expectations to pass to the limit.”** False without conditions such as uniform integrability or suitable domination.
- **“Localization finishes the proof.”** Incomplete. One must justify the limiting step.
- **“Constant expectation implies martingale.”** False. The conditional-expectation property is stronger.
- **“The stochastic integral is always a true martingale.”** Not without suitable integrability; distinguish square-integrable Itô integrals from merely local stochastic integrals.

## 10. Checkpoint problems

1. State the definition of a continuous-time martingale. Identify why adaptedness and integrability are separate requirements.
2. Prove that every martingale is a local martingale. Explain why the reverse implication is not part of the definition.
3. Let \(M\) be a continuous local martingale. State the relationship between \(M^2\) and its quadratic variation. Apply it to Brownian motion.
4. Suppose \(M_t=\int_0^t H_s\,dW_s\). Give a sufficient condition under which \(M\) is a square-integrable martingale, and identify its quadratic variation.
5. Define a stopping time and explain why the first hitting time of a level by Brownian motion is a stopping time.
6. State a bounded optional-sampling result with its hypotheses. Explain why the theorem cannot be applied merely because a stopping time is almost surely finite.
7. Work through the Brownian first-passage example. Identify the false inference, derive the truncated expectation identity, and explain which convergence property fails.
8. Give the definition of uniform integrability. Explain why uniform integrability plus almost-sure convergence (with the usual integrability of the limit) permits convergence of expectations, and why almost-sure convergence alone does not.
9. A proof establishes that \(N^{\tau_n}\) is a martingale for every \(n\), where \(\tau_n\uparrow\infty\) almost surely. List the additional steps needed before concluding that \(N\) is a true martingale.
10. Construct or analyse an example showing that a local martingale can fail to be a true martingale. State the exact theorem or argument supporting your example; do not rely only on a memorised label.

## Author verification notes

- Martingale definition includes adaptedness, integrability at each time and the conditional-expectation identity.
- Local martingale definition is stated using a localizing sequence of stopped martingales; the local-to-true upgrade is not assumed.
- The square-integrable Itô-integral condition is \(\mathbb E\int_0^T H_s^2ds<\infty\) with predictable \(H\); this gives a true square-integrable martingale.
- The optional-sampling statements are separated by bounded versus unbounded stopping times. The unbounded-time statement uses uniform integrability and almost-sure finiteness.
- Brownian first-passage example: \(\tau_a<\infty\) a.s. but \(\mathbb E\tau_a=\infty\); \(W_{\tau_a}=a\) a.s. and \(\mathbb E W_{\tau_a\wedge n}=0\). This demonstrates failure of uniform integrability of the truncated stopped family.
- For \(\tau_R\), the process \(W_{t\wedge\tau_R}\) is bounded and is a martingale. The stopped square identity is valid; the final fixed-horizon limit is justified by standard Brownian square-integrability, not by a blanket claim that localization always passes expectations.
- The lesson does not claim that every stopped process of every local martingale is a true martingale without checking integrability.
- No finance-specific pricing application is introduced; those remain in Quant Trading.
- No external text, exercises, solutions, code, or figures are copied.


## Author verification note — optional sampling source

Karatzas and Shreve, *Brownian Motion and Stochastic Calculus*, corrected 2nd ed., §1.3, Theorem 3.22 (cited outside Chapter 1 as Theorem 1.3.22, p. 20), states optional sampling for a right-continuous submartingale with a last element and ordered optional times; equality holds for a martingale. Problem 3.23(i) separately records the bounded-stopping-time version. For the lesson's finite horizon, extend \(M\) constantly after \(T\); the resulting right-continuous martingale has last element \(M_T\), so the cited theorem applies. This source mapping does not weaken the lesson's warning that almost-sure finiteness of an unbounded stopping time is insufficient by itself.
