# Stochastic Processes — Lesson 5 Draft
## Nonlinear diffusions and boundary behaviour: the CIR process

> **Status:** curriculum draft for review. This file is not registered, routed, published, or counted as learner-facing course readiness.

## Learning objectives

By the end of this lesson, a learner should be able to:

1. Explain why a state-dependent diffusion coefficient changes the boundary behaviour of an SDE.
2. State the Cox–Ingersoll–Ross (CIR) equation and identify its parameter restrictions and state space.
3. Distinguish non-negativity, strict positivity, and attainability of a boundary.
4. State and interpret the Feller condition, including the equality case.
5. Derive the invariant Gamma density from the stationary forward equation and verify its moments.
6. Explain why a stationary distribution does not imply that every initial condition is stationary.
7. Compare square-root diffusions with additive-noise Ornstein–Uhlenbeck processes without transferring invalid conclusions between them.

## Prerequisites and scope

**Required:** Lessons 1–4; Probability: conditional-expectation, brownian-motion, martingales; Calculus: derivatives, integrals, odes.

Learners should understand Itô's formula and SDE solution concepts. The generator and forward equation are introduced explicitly in this lesson before they are used for the invariant-density calculation. The scale integral alone is not a complete boundary classification: the speed-measure test and the precise boundary theorem used to conclude attainability must be stated or cited in the final teaching version.

## 1. Why boundary behaviour needs its own analysis

For an SDE on the real line,
\[
dX_t=b(X_t)dt+\sigma(X_t)dW_t,
\]
the coefficient functions influence both local motion and the possibility of reaching the edge of a proposed state space.

The Ornstein–Uhlenbeck process has additive noise:
\[
dX_t=\kappa(\theta-X_t)dt+\eta dW_t.
\]
Even if it starts positive, its Gaussian noise can take it below zero. A Gaussian state variable has no built-in positivity constraint.

A square-root diffusion behaves differently. Its noise amplitude decreases as the state approaches zero. This can preserve non-negativity, but it does not automatically make zero unreachable. Those are separate mathematical questions:

- **Non-negativity:** \(X_t\geq 0\) for all \(t\), almost surely.
- **Strict positivity from \(x_0>0\):** \(X_t>0\) for every finite \(t\), almost surely.
- **Boundary attainability:** whether the process starting in the interior can hit the boundary in finite time with positive probability.

Do not use these phrases interchangeably.

## 2. The CIR model and its parameters

The CIR process is the solution of
\[
\boxed{dX_t=\kappa(\theta-X_t)dt+\sigma\sqrt{X_t}\,dW_t,}
\qquad X_0=x_0\geq 0,
\]
with parameters
\[
\kappa>0,\qquad \theta\geq 0,\qquad \sigma>0.
\]

Here:
- \(\kappa\) controls the strength of the mean-reverting drift;
- \(\theta\) is the long-run mean level when the usual ergodic conditions hold;
- \(\sigma\) controls the magnitude of the state-dependent noise;
- \(x_0\) is the initial state.

The square root is defined on the non-negative half-line, which is the intended state space. The drift at zero is \(\kappa\theta\), while the diffusion coefficient at zero is zero.

The coefficient \(x\mapsto \sigma\sqrt{x}\) is not locally Lipschitz at zero. Consequently, the global Lipschitz theorem from Lesson 4 cannot simply be applied at the boundary. This failure of a sufficient theorem's hypothesis is not a proof of non-existence or non-uniqueness.

For \(\kappa,\theta,\sigma>0\) and \(x_0\ge0\), the standard CIR equation has a unique non-negative strong solution. The proof ingredients must be kept separate:

1. **Pathwise uniqueness:** extend the diffusion coefficient to \(\sigma(x)=\sigma\sqrt{x^+}\) on \(\mathbb R\). Then
   \[
   |\sigma(x)-\sigma(y)|\le \sigma\sqrt{|x-y|}.
   \]
   The modulus \(\rho(u)=\sigma\sqrt u\) satisfies
   \[
   \int_{0+}\rho(u)^{-2}\,du
   =\frac1{\sigma^2}\int_{0+}\frac{du}{u}
   =\infty.
   \]
   The drift \(b(x)=\kappa(\theta-x)\) is Lipschitz. Thus the scalar Lipschitz-drift specialization of Yamada–Watanabe's pathwise-uniqueness theorem applies.
2. **Existence and strong-solution conclusion:** combine existence of a weak solution for the CIR equation with pathwise uniqueness via the Yamada–Watanabe principle. The CIR-specific result is stated directly in Mendoza-Arriaga and Linetsky (2014), Example 2.1.
3. **Non-negativity:** compare with the solution of the \(\theta=0\) equation started at zero, which remains identically zero. The one-dimensional comparison theorem gives \(X_t\ge0\) for all \(t\ge0\) when \(x_0\ge0\).

The cited CIR example points to Revuz–Yor, Theorem IX.1.7, for the Yamada–Watanabe condition and Theorem IX.3.7 for comparison. This is a specialised square-root-diffusion argument; it does not follow from the global Lipschitz theorem in Lesson 4.

## 3. Non-negativity versus strict positivity

For \(\theta>0\), the drift at zero is strictly positive:
\[
b(0)=\kappa\theta>0,
\]
whereas the instantaneous diffusion coefficient vanishes:
\[
\sigma\sqrt{0}=0.
\]

This structure is consistent with a process that is constrained to the non-negative half-line and is pushed upward by its drift when near zero. It does **not** by itself prove that a path starting above zero can never reach zero. Whether it can reach the boundary depends on the balance between mean reversion and noise.

The decisive dimensionless ratio is
\[
\nu=\frac{2\kappa\theta}{\sigma^2}.
\]

For a process started at \(x_0>0\):

- If \(\nu\geq 1\), equivalently \(2\kappa\theta\geq\sigma^2\), zero is unattainable. The process remains strictly positive at every finite time almost surely.
- If \(0<\nu<1\), equivalently \(0<2\kappa\theta<\sigma^2\), zero is attainable. The process nevertheless remains non-negative; reaching zero does not mean it crosses into negative values.

The equality case belongs to the unattainable regime. It is not a boundary between strict positivity and possible negativity: both regimes preserve non-negativity.

When \(\theta=0\), the usual positive-shape Gamma stationary law discussed below does not apply. In this case zero is absorbing: if the process reaches zero, both drift and diffusion coefficients vanish there. This degenerate case should not be silently folded into the \(0<\nu<1\), \(\theta>0\) description.

The Feller condition is therefore a condition for **inaccessibility of zero from the interior**, not the condition that makes the process non-negative.

## 4. Where the Feller threshold comes from

A useful way to understand the threshold is through the one-dimensional diffusion boundary test.

For a diffusion with drift \(b(x)\) and variance coefficient \(a(x)=\sigma(x)^2\), a scale density on the interior is, up to a positive multiplicative constant,
\[
s'(x)=\exp\left(-\int^x\frac{2b(y)}{a(y)}\,dy\right).
\]

For CIR,
\[
b(x)=\kappa(\theta-x),\qquad a(x)=\sigma^2x.
\]
Thus
\[
\frac{2b(x)}{a(x)}
=\frac{2\kappa\theta}{\sigma^2x}-\frac{2\kappa}{\sigma^2}.
\]
Integrating and exponentiating gives
\[
s'(x)=C x^{-\nu}\exp\left(\frac{2\kappa}{\sigma^2}x\right),
\qquad \nu=\frac{2\kappa\theta}{\sigma^2},
\]
for some constant \(C>0\).

Near zero, the exponential factor tends to one, so the scale density behaves like \(x^{-\nu}\). Its integral near zero changes behaviour at \(\nu=1\):
\[
\int_0^\varepsilon x^{-\nu}\,dx
\begin{cases}
<\infty,&\nu<1,\\
=\infty,&\nu\geq 1.
\end{cases}
\]

The scale calculation identifies the threshold, but the boundary classification must also use the speed measure. With the standard speed-density convention
\[
m(x)=\frac{2}{a(x)s'(x)},
\]
the CIR speed density is, up to a positive constant,
\[
m(x)=C_2x^{\nu-1}\exp\left(-\frac{2\kappa}{\sigma^2}x\right).
\]
Thus near zero, \(m(x)\asymp x^{\nu-1}\). For \(0<\nu<1\), the scale function has a finite limit \(s(0)\), and
\[
(s(x)-s(0))m(x)\asymp
x^{1-\nu}x^{\nu-1}=1.
\]
The Feller accessibility integral \(\int_0^\varepsilon(s(x)-s(0))m(x)\,dx\) is therefore finite: zero is accessible. The speed density is also integrable at zero when \(\nu>0\), so this is a regular boundary. For the standard nonnegative CIR solution, the boundary behaviour is instantaneously reflecting; it is not absorbing.

For \(\nu\geq1\), the scale integral diverges and \(S(0)=-\infty\), so zero is inaccessible from the interior. To verify the entrance rather than natural classification, use the complementary Feller integral
\[
N_0=\int_0^\varepsilon (S(\varepsilon)-S(x))m(x)\,dx.
\]
For \(\nu>1\), \(S(\varepsilon)-S(x)\asymp x^{1-\nu}\) and \(m(x)\asymp x^{\nu-1}\), so the integrand is bounded near zero. At \(\nu=1\), the scale difference is of logarithmic order and \(m(x)\asymp1\), so \(\int_0^\varepsilon|\log x|dx<\infty\). Thus \(N_0<\infty\), giving an entrance boundary.

For \(\nu=0\), \(S(0)\) is finite and \(S(x)-S(0)\asymp x\), while \(m(x)\asymp x^{-1}\). The accessibility integral
\[
\int_0^\varepsilon (S(x)-S(0))m(x)\,dx
\]
is finite, but the speed mass \(\int_0^\varepsilon m(x)dx\) is infinite; this is the exit case. When \(\theta=0\), both CIR coefficients vanish at zero, so the standard nonnegative solution is absorbed after hitting it.

| Parameter regime | Scale/speed classification at zero | Behaviour for the standard CIR solution |
|---|---|---|
| \(0<\nu<1\) | Regular | Accessible; instantaneously reflecting |
| \(\nu\geq1\) | Entrance | Unattainable from an interior start |
| \(\nu=0\) | Exit | Absorbing once reached |

The scale/speed test is a standard one-dimensional diffusion theorem. The regular/entrance/exit integrals are now displayed explicitly, including the logarithmic threshold case. The model-specific boundary behaviour is checked against Mendoza-Arriaga and Linetsky, “Time-Changed CIR Default Intensities with Two-Sided Mean-Reverting Jumps,” *Annals of Applied Probability* 24(2) (2014), Example 2.1, https://doi.org/10.1214/13-AAP936; the general entrance-boundary test is cross-checked against Kallenberg, *Foundations of Modern Probability*, Theorem 20.12. Final publication still requires consistent edition/page metadata in the bibliography.

**Interpretation:** increasing \(\kappa\theta\) strengthens the upward drift near zero; increasing \(\sigma^2\) strengthens the local variance relative to that drift. The threshold compares these effects.

## 5. The generator and stationary forward equation

The generator is the local drift of a smooth test function of the diffusion. If
\[
dX_t=b(X_t)dt+\sqrt{a(X_t)}\,dW_t,
\]
Itô's formula gives
\[
df(X_t)=\left(b(X_t)f'(X_t)+\frac12a(X_t)f''(X_t)\right)dt
+f'(X_t)\sqrt{a(X_t)}\,dW_t.
\]
This motivates the generator
\[
\mathcal Lf(x)=b(x)f'(x)+\frac12a(x)f''(x).
\]
The forward equation is the adjoint statement for the law of \(X_t\): if \(p(t,x)\) is a sufficiently regular density and boundary terms are controlled, integration by parts in
\(\frac{d}{dt}E[f(X_t)]=E[\mathcal Lf(X_t)]\)
gives
\[
\partial_t p(t,x)=-\partial_x(b(x)p(t,x))
+\frac12\partial_{xx}(a(x)p(t,x)).
\]
A stationary density has no time dependence, so it solves the stationary version of this equation. These regularity and boundary assumptions matter; the formal adjoint calculation is not by itself an existence theorem for a density.

For the CIR process, \(b(x)=\kappa(\theta-x)\) and \(a(x)=\sigma^2x\). Thus the generator and stationary forward equation are obtained as follows.

For a sufficiently smooth test function \(f\), the infinitesimal generator of the CIR diffusion is
\[
\mathcal L f(x)
=\kappa(\theta-x)f'(x)
+\frac12\sigma^2x f''(x).
\]

If a stationary distribution has a smooth density \(p\) on \(x>0\), the stationary Fokker–Planck equation is
\[
0=-\frac{d}{dx}\bigl(\kappa(\theta-x)p(x)\bigr)
+\frac12\frac{d^2}{dx^2}\bigl(\sigma^2x p(x)\bigr).
\]

Equivalently, the probability current
\[
J(x)=\kappa(\theta-x)p(x)
-\frac12\frac{d}{dx}\bigl(\sigma^2x p(x)\bigr)
\]
is constant in \(x\). For the invariant probability density on the positive half-line, use the zero-current solution:
\[
\kappa(\theta-x)p(x)
-\frac{\sigma^2}{2}\frac{d}{dx}(xp(x))=0.
\]

This zero-current condition is the appropriate stationary, non-flux solution; it is not a boundary condition to impose indiscriminately on every transient density or every diffusion.

Rearrange:
\[
\frac{d}{dx}(xp(x))
=\frac{2\kappa}{\sigma^2}(\theta-x)p(x).
\]
Let \(q(x)=xp(x)\), so \(p(x)=q(x)/x\). Then
\[
\frac{q'(x)}{q(x)}
=\frac{2\kappa\theta}{\sigma^2x}
-\frac{2\kappa}{\sigma^2}.
\]
Integrating,
\[
\log q(x)
=\nu\log x-\frac{2\kappa}{\sigma^2}x+C_0.
\]
Therefore
\[
p(x)=C_1x^{\nu-1}
\exp\left(-\frac{2\kappa}{\sigma^2}x\right),
\qquad x>0.
\]

Normalising with the Gamma integral gives
\[
\boxed{
p(x)=
\frac{\beta^\nu}{\Gamma(\nu)}
x^{\nu-1}e^{-\beta x},
\quad x>0,
\qquad
\nu=\frac{2\kappa\theta}{\sigma^2},
\quad
\beta=\frac{2\kappa}{\sigma^2}.
}
\]

Thus, when \(\theta>0\), the invariant distribution is Gamma with:
- shape \(\nu=2\kappa\theta/\sigma^2\);
- rate \(\beta=2\kappa/\sigma^2\);
- equivalently, scale \(1/\beta=\sigma^2/(2\kappa)\).

The density is integrable for every \(\nu>0\). In particular, a Gamma invariant density exists even when \(0<\nu<1\) and zero is attainable. The density may diverge as \(x\downarrow0\) in that regime, but an integrable density singularity is not a point mass at zero.

For \(\theta=0\), \(\nu=0\) and this normalised Gamma formula is invalid. The absorbing state at zero has invariant distribution concentrated at zero.

### Verifying that the Gamma candidate is invariant

Solving the stationary forward equation produces a candidate density. To verify that it is genuinely invariant, we can check that the CIR transition semigroup preserves its Laplace transform.

For \(u\ge0\), use the exponential-affine ansatz
\[
g(t,x)=\mathbb E_x[e^{-uX_t}]=e^{-A(t)-B(t)x}.
\]
The backward equation \(\partial_tg=\mathcal Lg\) gives
\[
A'=\kappa\theta B,\qquad
B'=-\kappa B-\frac12\sigma^2B^2,
\qquad A(0)=0,\ B(0)=u.
\]
Solving these scalar ODEs yields
\[
D_t(u)=1+\frac{\sigma^2u}{2\kappa}(1-e^{-\kappa t}),
\]
\[
B(t)=\frac{ue^{-\kappa t}}{D_t(u)},\qquad
A(t)=\nu\log D_t(u).
\]
Therefore
\[
\mathbb E_x[e^{-uX_t}]
=D_t(u)^{-\nu}
\exp\left(-\frac{xue^{-\kappa t}}{D_t(u)}\right).
\]

Let \(X_0\) be independent of future Brownian increments and Gamma with shape \(\nu\) and rate \(\beta=2\kappa/\sigma^2\). Its Laplace transform is \((1+s/\beta)^{-\nu}\). Averaging the conditional transform over \(X_0\),
\[
\begin{aligned}
\mathbb E[e^{-uX_t}]
&=D_t(u)^{-\nu}
\left(1+\frac{ue^{-\kappa t}}{\beta D_t(u)}\right)^{-\nu}\\
&=\left(D_t(u)+\frac{ue^{-\kappa t}}{\beta}\right)^{-\nu}\\
&=\left(1+\frac{u}{\beta}\right)^{-\nu}.
\end{aligned}
\]
This is the same Laplace transform as the initial Gamma law. Hence the transition semigroup preserves that law, proving invariance rather than relying only on the formal stationary forward equation. This argument assumes \(\theta>0\); the absorbing \(\theta=0\) case remains separate.


## 6. Moments and the meaning of the long-run level

For a Gamma random variable with shape \(\nu\) and rate \(\beta\),
\[
\mathbb E[X]=\frac{\nu}{\beta}=\theta,
\qquad
\operatorname{Var}(X)=\frac{\nu}{\beta^2}
=\frac{\theta\sigma^2}{2\kappa}.
\]

These are moments of the invariant distribution. They also agree with the long-run moment limits of the CIR process under the standard parameter conditions.

The first moment can be checked directly from the SDE. Taking expectations, with the required integrability,
\[
m'(t)=\kappa(\theta-m(t)),\qquad m(0)=x_0.
\]
Solving,
\[
\boxed{\mathbb E[X_t]=\theta+(x_0-\theta)e^{-\kappa t}.}
\]

The mean converges to \(\theta\), but this calculation alone does not prove convergence of the full distribution or stationarity. The invariant density is a separate result. When \(\theta>0\), the CIR diffusion is ergodic with the Gamma invariant law above.

A stationary process must start with its invariant distribution. Starting at a fixed value \(x_0\) generally gives a transient process whose distribution approaches the invariant law; it is not stationary at finite times merely because the invariant law exists.

## 7. CIR compared with OU

| Property | Ornstein–Uhlenbeck | CIR |
|---|---|---|
| Drift | \(\kappa(\theta-x)\) | \(\kappa(\theta-x)\) |
| Diffusion coefficient | Constant \(\eta\) | State-dependent \(\sigma\sqrt{x}\) |
| Natural state space | \(\mathbb R\) | \([0,\infty)\) |
| Can a path starting positive become negative? | Yes | No |
| Can it hit zero from \(x_0>0\)? | Zero is not a special boundary | Depends on the Feller condition |
| Invariant law for \(\kappa>0\) | Gaussian | Gamma when \(\theta>0\) |

The same linear mean-reverting drift does not imply the same state-space behaviour. The diffusion coefficient matters.

## 8. Common failure modes

- **“The Feller condition makes CIR non-negative.”** Incorrect. Non-negativity holds in the standard CIR model across the parameter regimes described here; the Feller condition determines whether zero is attainable from a positive initial state.
- **“If the Feller condition fails, CIR becomes negative.”** Incorrect. Failure means zero can be reached, not that the process crosses into negative values.
- **“Equality fails the condition.”** Incorrect. The condition is \(2\kappa\theta\geq\sigma^2\), including equality.
- **“The square-root coefficient is Lipschitz at zero.”** It is not. The global Lipschitz theorem from Lesson 4 cannot be invoked as written.
- **“A singular density at zero is an atom at zero.”** Incorrect. For \(0<\nu<1\), the Gamma density diverges at zero but remains integrable; this is not a point mass.
- **“The stationary Gamma law applies when \(\theta=0\).”** Incorrect. Its shape parameter is then zero; the absorbing state at zero must be treated separately.
- **“The mean tends to \(\theta\), so the process is stationary.”** Incorrect. A limiting mean is not a proof of stationarity or convergence in distribution.
- **“The scale density alone proves the full boundary classification.”** Incomplete. The full one-dimensional boundary test uses scale and speed information; the CIR classification is a model-specific conclusion.

## 9. Checkpoint problems

1. Write the CIR SDE and state the parameter restrictions. Identify its drift and instantaneous variance functions.
2. Explain, without using the Feller condition as a synonym, the difference between non-negativity and strict positivity.
3. For each parameter triple below, classify whether zero is attainable from \(x_0>0\), and state whether the process can become negative:
   - (a) \(\kappa=2,\theta=1,\sigma=2\);
   - (b) \(\kappa=1,\theta=1,\sigma=2\);
   - (c) \(\kappa=3,\theta=1,\sigma=\sqrt 6\).
   Justify the equality case.
4. Starting from the generator, write the stationary Fokker–Planck equation. Derive the zero-current ODE and solve it without skipping the normalisation step.
5. Show that the Gamma density has mean \(\theta\) and variance \(\theta\sigma^2/(2\kappa)\). Explain why these are invariant-law moments rather than automatically the moments of \(X_t\) for every initial condition.
6. Take expectations in the CIR SDE and derive \(\mathbb E[X_t]=\theta+(x_0-\theta)e^{-\kappa t}\). State the integrability justification needed to exchange expectation and the stochastic integral.
7. For \(0<\nu<1\), the stationary density diverges at zero. Prove that it is nevertheless integrable near zero, and explain why this does not establish a positive atom at zero.
8. A learner claims: “Since \(\sqrt{x}\) is not Lipschitz at zero, CIR cannot have a unique strong solution.” Explain the logical error and identify the kind of specialised regularity theorem needed to settle the question.
9. **Matched-moment OU–CIR comparison.** Fix \(\kappa,\theta>0\). Choose the OU diffusion scale \(\eta\) so that the OU and CIR invariant distributions have the same mean and variance. Derive the resulting relation among \(\eta,\sigma,\theta\), and express the CIR Gamma shape parameter in terms of the common mean and variance. Prove that the invariant laws are nevertheless different by comparing their supports and a distributional feature beyond the first two moments. Use the same parameterisation to identify when the CIR zero boundary is attainable, and explain why the OU process has no analogous boundary classification.
10. Consider the degenerate case \(\theta=0\). Explain why the Gamma calculation breaks down and analyse what happens after the process reaches zero.

11. **Robust boundary classification under calibration uncertainty.** A calibrated CIR model has independent parameter uncertainty
\[
\kappa\in[1.8,2.2],\qquad
\theta\in[0.7,0.9],\qquad
\sigma\in[1.5,1.8].
\]
Determine whether zero is guaranteed to be unattainable, guaranteed to be attainable, or whether the classification depends on the admissible parameter values. Derive the extrema of the Feller ratio over this box rather than sampling a few points. Exhibit admissible parameter triples on both sides of the threshold if the result is uncertain. State a criterion, in terms of the extrema, for when a calibration box would certify strict positivity for every admissible model.

## Author verification notes

- Parameter convention is fixed throughout: \(\kappa>0,\theta\geq0,\sigma>0\), with diffusion coefficient \(\sigma\sqrt{x}\) and variance coefficient \(\sigma^2x\).
- Feller threshold is \(2\kappa\theta\geq\sigma^2\), equivalently \(\nu\geq1\). Equality is included in the zero-unattainable regime for a process started at \(x_0>0\).
- For \(0<\nu<1\), zero is attainable from the interior but the standard CIR solution remains non-negative. Do not describe this as crossing or becoming negative.
- The \(\theta=0\) case is kept separate: zero is absorbing, and the positive-shape Gamma density is not defined.
- The stationary density derivation uses the zero-current stationary solution and is normalised as Gamma(shape \(\nu\), rate \(2\kappa/\sigma^2\)). Its mean and variance are checked against the standard Gamma moments.
- The first-moment ODE is a separate check; it is not used as a substitute for proving the invariant distribution.
- No finance-specific pricing or short-rate application is introduced; those remain in Quant Trading.
- No external text, exercises, solutions, code, or figures are copied.
