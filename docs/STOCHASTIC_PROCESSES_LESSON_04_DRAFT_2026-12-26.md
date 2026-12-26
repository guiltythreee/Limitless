# Stochastic Processes — Lesson 4 Draft
## Stochastic differential equations: solution concepts, existence, uniqueness, GBM and OU

> **Status:** curriculum draft for review. This file is not registered, routed, published, or counted as learner-facing course readiness.

## Learning objectives

By the end of this lesson, a learner should be able to:

1. Translate an SDE into its integral equation and identify the probability space, filtration and Brownian driver.
2. Distinguish strong solutions, weak solutions, pathwise uniqueness and uniqueness in law.
3. State a standard global Lipschitz/linear-growth theorem and explain what it guarantees.
4. Recognise why local Lipschitz continuity alone does not rule out finite-time explosion.
5. Derive the geometric Brownian motion and Ornstein–Uhlenbeck solutions, checking each transformation with Itô's formula.
6. Distinguish an explicit solution formula from a proof that the solution concept and hypotheses are satisfied.

## Prerequisites and scope

**Required:** Lessons 1–3; Probability: conditional-expectation, martingales, brownian-motion; Calculus: derivatives, taylor, integrals, odes.

Learners must be able to apply Itô's formula and distinguish a true Itô integral from a merely local stochastic integral. This lesson introduces SDE solution concepts and sufficient existence/uniqueness conditions; it does not claim that the global Lipschitz theorem covers every diffusion.

## 1. From differential notation to an integral equation

Consider the scalar SDE
\[
dX_t=b(t,X_t)dt+\sigma(t,X_t)dW_t,\qquad X_0=\xi.
\]
Its meaning is the integral equation
\[
\boxed{
X_t=\xi+\int_0^t b(s,X_s)ds
+\int_0^t\sigma(s,X_s)dW_s.
}
\]
The differential notation is compact notation for this identity. The first integral is a Lebesgue integral in time; the second is an Itô integral. The second integrand must satisfy the relevant measurability and integrability conditions, at least locally after stopping.

A complete SDE specification includes:
- a filtered probability space satisfying the usual conditions (or another explicitly stated framework);
- a Brownian motion relative to that filtration;
- an initial random variable \(\xi\), measurable at time zero;
- coefficient functions \(b,\sigma\);
- a time horizon and state space.

For a strong solution driven by a specified Brownian motion, \(X\) must be adapted to the given filtration and satisfy the integral equation almost surely for all times (using a continuous version). A common integrability requirement is
\[
\int_0^T |b(s,X_s)|ds+
\int_0^T |\sigma(s,X_s)|^2ds<\infty
\quad\text{almost surely}.
\]
The precise definition may be local or global depending on the theorem being used.

## 2. Strong and weak solutions are different questions

**Strong solution.** The probability space, filtration, Brownian motion and initial condition are given in advance. A strong solution is constructed on that space, adapted to the given filtration, and satisfies the SDE.

**Weak solution.** One is allowed to choose a probability space, filtration and Brownian motion together with a process satisfying the SDE. The question is whether a joint probabilistic construction exists, not whether a solution can be built from one preassigned Brownian path.

These distinctions are not about whether a formula looks explicit. They concern what data are fixed and what the solution may depend on.

Two further uniqueness notions must be kept separate:

- **Pathwise uniqueness:** if two solutions are defined on the same filtered space, driven by the same Brownian motion and with the same initial condition, then they are indistinguishable.
- **Uniqueness in law:** any two weak solutions have the same distribution as processes.

Pathwise uniqueness is a comparison on a shared noise space. Uniqueness in law is equality of distributions. Neither phrase should be substituted for the other without a theorem connecting them.

A standard implication under the usual hypotheses is that existence of a weak solution together with pathwise uniqueness yields existence of a strong solution and uniqueness in law (the Yamada–Watanabe principle). This is a substantive theorem, not a definition, and its hypotheses must be checked in the framework being used.

## 3. A standard existence and uniqueness theorem

A useful sufficient theorem is the global Lipschitz and linear-growth criterion. In the scalar case on a finite time horizon, suppose there are constants \(L,K<\infty\) such that for all \(x,y\in\mathbb R\) and \(t\in[0,T]\),
\[
|b(t,x)-b(t,y)|+|\sigma(t,x)-\sigma(t,y)|
\le L|x-y|,
\]
and
\[
|b(t,x)|^2+|\sigma(t,x)|^2
\le K^2(1+|x|^2).
\]
Assume the coefficients are measurable in time and the initial condition satisfies \(\mathbb E|\xi|^2<\infty\), with \(\xi\) measurable at time zero and independent of future Brownian increments (as required by the Brownian/filtration setup).

Then there exists a strong solution on \([0,T]\), and it is pathwise unique. The solution has finite second moments on finite time intervals:
\[
\mathbb E\left[\sup_{0\le t\le T}|X_t|^2\right]<\infty.
\]
The exact theorem can be stated in more general dimensions and with standard coefficient measurability assumptions. The point is the pair of controls:
- Lipschitz continuity controls sensitivity to the state;
- linear growth prevents the coefficients from growing too rapidly at infinity.

This is a sufficient condition, not a necessary condition. Failure of the condition does not prove that no solution exists or that uniqueness fails.

### A one-dimensional modulus criterion for pathwise uniqueness

The global Lipschitz theorem is not the only available uniqueness result. A useful scalar sufficient criterion is the Yamada–Watanabe modulus condition. Consider
\[
dX_t=b(t,X_t)dt+\sigma(t,X_t)dW_t.
\]
Assume the drift is Lipschitz in the state uniformly in time,
\[
|b(t,x)-b(t,y)|\leq L|x-y|,
\]
and there is a non-decreasing modulus \(\rho:[0,\infty)\to[0,\infty)\), positive on \((0,\infty)\), with \(\rho(0)=0\), such that
\[
|\sigma(t,x)-\sigma(t,y)|\leq \rho(|x-y|)
\]
and
\[
\boxed{\int_{0+}\frac{du}{\rho(u)^2}=\infty.}
\]
Under the standard scalar SDE setup and existence framework, this condition implies pathwise uniqueness. It is a sufficient criterion, not an if-and-only-if classification. Other versions permit different drift hypotheses, but their exact assumptions must be checked before use.

For \(\sigma(x)=|x|^\alpha\), \(0<\alpha<1\), the inequality
\[
\big||x|^\alpha-|y|^\alpha\big|\leq |x-y|^\alpha
\]
allows \(\rho(u)=u^\alpha\). Then
\[
\int_0^1u^{-2\alpha}du
\]
diverges exactly when \(\alpha\geq\tfrac12\). Thus this criterion proves pathwise uniqueness in the range \(\alpha\geq\tfrac12\); when \(0<\alpha<\tfrac12\), it is inconclusive. Do not infer non-uniqueness from the failure of a sufficient test.

### Local Lipschitz and explosion

Local Lipschitz continuity can give a unique solution up to an explosion time, but it does not by itself guarantee that the solution exists for every finite time.

For example, the deterministic equation
\[
dX_t=X_t^2dt,\qquad X_0=x_0>0
\]
has solution
\[
X_t=\frac{x_0}{1-x_0t},
\]
which becomes unbounded at the finite time \(1/x_0\). The coefficient is locally Lipschitz, but it does not satisfy a global linear-growth bound. This deterministic example is also an SDE with zero diffusion and demonstrates why non-explosion needs attention.

## 4. Geometric Brownian motion

Consider
\[
dS_t=\mu S_tdt+\sigma S_tdW_t,\qquad S_0=s_0>0,
\]
where \(\mu,\sigma\) are constants. The coefficients are globally Lipschitz and have linear growth, so the standard theorem gives a unique strong solution on every finite horizon.

To solve it, apply Itô's formula to \(f(s)=\log s\), valid while \(S_t>0\). The solution candidate is therefore derived on the positive state domain:
\[
d\log S_t
=\frac{1}{S_t}dS_t
-\frac{1}{2S_t^2}d[S]_t.
\]
Since \(d[S]_t=\sigma^2S_t^2dt\),
\[
d\log S_t
=\left(\mu-\frac12\sigma^2\right)dt+\sigma dW_t.
\]
Integrating,
\[
\log S_t=\log s_0+
\left(\mu-\frac12\sigma^2\right)t+\sigma W_t.
\]
Thus
\[
\boxed{
S_t=s_0\exp\left[
\left(\mu-\tfrac12\sigma^2\right)t+\sigma W_t
\right].
}
\]
This expression is strictly positive for every finite \(t\), almost surely. It therefore validates the logarithmic transformation throughout the finite time horizon and directly verifies the SDE by Itô's formula. The formula also shows why the drift of \(\log S\) is not \(\mu\).

For \(\sigma=0\), this reduces to the ordinary differential equation \(S_t=s_0e^{\mu t}\).

## 5. Ornstein–Uhlenbeck process

Consider the mean-reverting linear SDE
\[
dX_t=\kappa(\theta-X_t)dt+\eta dW_t,
\qquad X_0=x_0,
\]
where \(\kappa,\theta,\eta\) are constants. Its coefficients are globally Lipschitz and have linear growth, so there is a unique strong solution.

Rewrite it as
\[
dX_t+\kappa X_tdt=\kappa\theta dt+\eta dW_t.
\]
Use the deterministic integrating factor \(e^{\kappa t}\). Since it has finite variation, its quadratic covariation with \(X\) is zero. The product rule gives
\[
d(e^{\kappa t}X_t)
=\kappa\theta e^{\kappa t}dt
+\eta e^{\kappa t}dW_t.
\]
Integrating from zero to (t),
\[
e^{\kappa t}X_t
=x_0+\theta(e^{\kappa t}-1)
+\eta\int_0^t e^{\kappa s}dW_s.
\]
Therefore
\[
\boxed{
X_t=\theta+(x_0-\theta)e^{-\kappa t}
+\eta\int_0^t e^{-\kappa(t-s)}dW_s.
}
\]
For \(\kappa>0\), the deterministic component converges to \(\theta\). The stochastic term is Gaussian with mean zero and variance
\[
\eta^2\int_0^t e^{-2\kappa(t-s)}ds
=\frac{\eta^2}{2\kappa}(1-e^{-2\kappa t}).
\]
Consequently,
\[
X_t\sim N\left(
\theta+(x_0-\theta)e^{-\kappa t},
\frac{\eta^2}{2\kappa}(1-e^{-2\kappa t})
\right).
\]
As \(t\to\infty\), this one-time marginal converges to \(N(\theta,\eta^2/(2\kappa))\). This is a stationary limiting distribution; the process started at a fixed \(x_0\) is not itself stationary at finite times unless its initial distribution is chosen to be the invariant distribution.

If \(\kappa=0\), the process is instead \(X_t=x_0+\eta W_t\); the displayed variance formula with division by \(\kappa\) must not be used.

## 6. What the standard examples teach

| Feature | Geometric Brownian motion | Ornstein–Uhlenbeck |
|---|---|---|
| Diffusion coefficient | Proportional to the state | Constant |
| State behaviour | Strictly positive from positive initial value | Can take any real value |
| Mean behaviour | Exponential growth/decay of the mean | Mean reverts toward \(\theta\) when \(\kappa>0\) |
| One-time distribution | Lognormal for \(s_0>0\) | Gaussian |
| Main solution tool | Logarithmic Itô transform | Deterministic integrating factor |

The examples are mathematically distinct. GBM preserves positivity because its explicit solution is exponential. OU has additive noise and no positivity constraint. One should not transfer boundary conclusions from one model to the other.

## 7. Common failure modes

- **Writing an SDE without its filtration:** the Brownian property is relative to a filtration, not just a statement about marginal distributions.
- **Calling every solution strong:** a weak solution may use a probability space constructed as part of the solution.
- **Confusing pathwise uniqueness and uniqueness in law:** one compares paths under shared noise; the other compares distributions.
- **Treating local Lipschitz as a global non-explosion guarantee:** the deterministic (x'=x^2) example disproves this.
- **Using a theorem after checking only one hypothesis:** global Lipschitz and linear growth are separate conditions in the standard theorem.
- **Taking logarithms before establishing positivity:** derive the candidate and verify its state domain, or localize before applying the transformation.
- **Calling the OU process stationary merely because it has a limiting distribution:** stationarity depends on the initial law.
- **Assuming an explicit formula proves uniqueness:** uniqueness follows from a theorem or a separate argument, not from writing down one candidate.

## 8. Checkpoint problems

1. State the integral formulation of an SDE on a filtered probability space. Identify which conditions make the stochastic integral meaningful.
2. Give a precise distinction between a strong and a weak solution. Then distinguish pathwise uniqueness from uniqueness in law.
3. Verify that \(b(x)=\mu x\) and \(\sigma(x)=\sigma x\) satisfy the global Lipschitz and linear-growth hypotheses. Explain what the theorem concludes for a square-integrable initial condition.
4. The coefficient \(b(x)=x^2\) is locally Lipschitz. Use the deterministic zero-diffusion equation with positive initial value to show why this is not enough for global existence.
5. Derive the GBM solution using Itô's formula, then independently substitute the candidate into the differential using Itô's formula to verify it. Explain why the solution stays positive.
6. **OU transition law and stationarity.** Derive the OU solution using an integrating factor, then derive the conditional transition distribution of \(X_t\) given \(\mathcal F_s\), for \(s<t\). Identify and verify the invariant Gaussian law. Prove that starting from this law independently of future Brownian increments makes the process stationary, and compute its autocovariance. Finally distinguish this from a deterministic initial state: explain why convergence of one-time marginals to the invariant law does not make the process stationary at finite times.
7. **Continuity does not imply uniqueness.** Consider the zero-noise SDE
\[
dX_t=\sqrt{|X_t|}\,dt,\qquad X_0=0.
\]
Construct at least two distinct global solutions, including the family that waits at zero until an arbitrary deterministic time \(\tau\geq0\) and then departs. Verify each solution directly in the integral equation. Identify the regularity condition that fails and explain why this disproves uniqueness under continuity alone. Keep this non-uniqueness issue distinct from the finite-time explosion example in Problem 4.
8. Consider \\(dX_t=|X_t|^\\alpha dW_t\\) with \\(0<\\alpha<1/2\\) and \\(X_0=0\\). Explain why the global Lipschitz theorem does not apply. Apply the Yamada–Watanabe modulus criterion to determine whether it proves pathwise uniqueness in this range; explain why failure of a sufficient criterion does not itself prove non-uniqueness. State what additional theorem or construction would be needed to settle the exact uniqueness question.
9. For a linear SDE \(dX_t=(aX_t+c)dt+(bX_t+d)dW_t\), derive a variation-of-constants or integrating-factor representation. State any conditions needed for the stochastic exponential used in the derivation.
10. Fix an initial law satisfying the standard weak-solution compatibility assumptions. Suppose a weak solution exists and pathwise uniqueness holds for that initial law. State the Yamada–Watanabe conclusion, and explain why it is stronger than merely asserting uniqueness in law.

## Author verification notes

- The global Lipschitz/linear-growth theorem is stated as a sufficient finite-horizon strong existence and pathwise uniqueness result for square-integrable initial data; coefficient measurability and Brownian/filtration compatibility are assumed.
- Local Lipschitz alone gives, at most, a local solution up to an explosion time under the standard local theorem; (x'=x^2) gives an explicit finite-time explosion example.
- GBM: the explicit exponential candidate is strictly positive and Itô verification confirms the equation; standard theorem separately gives uniqueness.
- OU: integrating factor is deterministic finite variation, so no quadratic covariation term is added; the stochastic integral has deterministic integrand and is Gaussian.
- OU limiting law is invariant when the initial law is the invariant Gaussian; a fixed deterministic initial point gives convergence in distribution but not stationarity at finite times.
- The scalar Yamada–Watanabe modulus criterion is stated with a Lipschitz drift, a diffusion modulus \(\rho\), and the divergence condition \(\int_{0+}\rho(u)^{-2}du=\infty\). It is presented as sufficient, not necessary.
- Primary-source check: Yamada and Watanabe (1971), Theorem 1, pp. 164–165, DOI 10.1215/kjm/1250523691, gives a more general scalar drift-modulus condition. The lesson's globally Lipschitz drift is its sufficient specialization \(\kappa(u)=Lu\), since \(\int_{0+}(Lu)^{-1}du=\infty\); the diffusion modulus condition matches the original theorem.
- For \(\sigma(x)=|x|^\alpha\), the modulus integral diverges exactly when \(\alpha\geq1/2\); below that threshold the criterion is inconclusive and does not establish non-uniqueness.
- The Yamada–Watanabe weak-existence/pathwise-uniqueness principle is kept distinct from the modulus criterion; its framework hypotheses must be checked.
- No external text, exercises, solutions, code, or figures are copied.
- No external text, exercises, solutions, code, or figures are copied.
