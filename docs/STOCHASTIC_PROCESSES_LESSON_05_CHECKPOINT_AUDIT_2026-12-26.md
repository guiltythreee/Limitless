# Stochastic Processes — Lesson 5 checkpoint solution audit

**Status:** internal mathematical verification. These solutions are not registered, routed, published, or exposed to learners.  
**Scope:** all eleven retained checkpoints in Lesson 5, “Nonlinear diffusions and boundary behaviour: the CIR process”.

---

## 1. Model and coefficients

The CIR equation is
\[
dX_t=\kappa(\theta-X_t)dt+\sigma\sqrt{X_t}\,dW_t,
\qquad X_0=x_0\geq0,
\]
with \(\kappa>0,\theta\geq0,\sigma>0\). Its drift is
\[
b(x)=\kappa(\theta-x),
\]
and its instantaneous variance coefficient is
\[
a(x)=\sigma^2x.
\]
The diffusion coefficient is \(\sigma\sqrt{x}\), whose square is \(a(x)\). These two coefficients must not be confused.

## 2. Non-negativity and strict positivity

Non-negativity means \(X_t\geq0\) for all \(t\geq0\), almost surely. Strict positivity from an interior initial state means \(X_t>0\) at every finite time almost surely when \(X_0>0\). A process may remain non-negative and nevertheless hit zero. The Feller threshold concerns attainability of the zero boundary from the interior; it is not the condition that makes the standard CIR process non-negative.

## 3. Three Feller classifications

Define
\[
\nu=\frac{2\kappa\theta}{\sigma^2}.
\]
For \(x_0>0,\theta>0\), zero is unattainable when \(\nu\geq1\), and attainable when \(0<\nu<1\). In all cases the standard CIR solution remains non-negative.

The scale/speed calculation behind this classification is as follows. With
\[
s'(x)=C_1x^{-\nu}e^{2\kappa x/\sigma^2},
\qquad
m(x)=\frac{2}{\sigma^2x\,s'(x)}
=C_2x^{\nu-1}e^{-2\kappa x/\sigma^2},
\]
we have \(s'(x)\asymp x^{-\nu}\) and \(m(x)\asymp x^{\nu-1}\) near zero. If \(0<\nu<1\), then \(s(0)\) is finite and
\[
(s(x)-s(0))m(x)\asymp x^{1-\nu}x^{\nu-1}=1.
\]
The accessibility integral is finite, and the speed density is integrable, so zero is regular and accessible. The standard nonnegative CIR solution has instantaneous reflection there. If \(\nu\geq1\), the scale integral diverges and the boundary is entrance/inaccessible from the interior. If \(\nu=0\), the speed density behaves as \(x^{-1}\), so its integral diverges; zero is an exit/absorbing boundary, consistent with both coefficients vanishing at zero. This supplies the scale-and-speed step that the lesson draft previously left as an explicit gap. The model-specific instantaneously reflecting classification is cross-checked against Mendoza-Arriaga and Linetsky (2014), Example 2.1, DOI 10.1214/13-AAP936.

- (a) \(\kappa=2,\theta=1,\sigma=2\): \(\nu=4/4=1\). Equality is included, so zero is unattainable.
- (b) \(\kappa=1,\theta=1,\sigma=2\): \(\nu=2/4=1/2\). Zero is attainable, but the process does not cross into negative values.
- (c) \(\kappa=3,\theta=1,\sigma=\sqrt6\): \(\nu=6/6=1\). Equality again makes zero unattainable.

The classification uses \(2\kappa\theta\geq\sigma^2\), not a strict inequality.

## 4. Stationary Fokker–Planck equation and Gamma density

The generator is
\[
\mathcal Lf(x)=\kappa(\theta-x)f'(x)+\frac12\sigma^2xf''(x).
\]
For a stationary density \(p\), the forward equation is
\[
0=-\frac{d}{dx}\{\kappa(\theta-x)p(x)\}
+\frac12\frac{d^2}{dx^2}\{\sigma^2xp(x)\}.
\]
The probability current is constant. For the invariant non-flux solution on the positive half-line, set
\[
\kappa(\theta-x)p(x)-\frac{\sigma^2}{2}(xp(x))'=0.
\]
Then
\[
(xp(x))'=\frac{2\kappa}{\sigma^2}(\theta-x)p(x).
\]
With \(q(x)=xp(x)\),
\[
\frac{q'(x)}{q(x)}
=\frac{2\kappa\theta}{\sigma^2x}-\frac{2\kappa}{\sigma^2}.
\]
Integrating gives
\[
q(x)=C x^\nu e^{-\beta x},
\quad
p(x)=C x^{\nu-1}e^{-\beta x},
\quad
\beta=\frac{2\kappa}{\sigma^2}.
\]
The normalisation integral is
\[
\int_0^\infty x^{\nu-1}e^{-\beta x}dx
=\frac{\Gamma(\nu)}{\beta^\nu},
\qquad \nu>0.
\]
Therefore
\[
p(x)=\frac{\beta^\nu}{\Gamma(\nu)}
x^{\nu-1}e^{-\beta x},\qquad x>0.
\]
This is Gamma(shape \(\nu\), rate \(\beta\)). The zero-current choice is for the stationary invariant density; it is not a general condition for transient densities.

## 5. Invariant-law moments

For \(X\sim\mathrm{Gamma}(\nu,\text{rate }\beta)\),
\[
\mathbb E[X]=\frac{\nu}{\beta}
=\frac{2\kappa\theta/\sigma^2}{2\kappa/\sigma^2}
=\theta,
\]
and
\[
\operatorname{Var}(X)=\frac{\nu}{\beta^2}
=\frac{2\kappa\theta/\sigma^2}{4\kappa^2/\sigma^4}
=\frac{\theta\sigma^2}{2\kappa}.
\]
These are moments under the invariant distribution. A process started at a deterministic \(x_0\) is generally not stationary at finite times, so its finite-time moments need not equal these invariant moments.

## 6. First-moment ODE

Taking expectations in the SDE gives
\[
m(t)=x_0+\int_0^t\kappa(\theta-m(s))ds
\]
provided the stochastic integral has expectation zero. A sufficient justification is
\[
\mathbb E\int_0^T\sigma^2X_sds
=\sigma^2\int_0^T\mathbb E[X_s]ds<\infty,
\]
which makes \(\int_0^t\sigma\sqrt{X_s}\,dW_s\) a square-integrable martingale. This finite first-moment bound follows from the standard nonnegative CIR solution's moment estimate; alternatively, first stop at \(X=R\), derive a uniform first-moment bound by Gronwall, and pass to the limit using non-negativity and localization. Then
\[
m'(t)=\kappa(\theta-m(t)),\quad m(0)=x_0,
\]
so
\[
\boxed{m(t)=\theta+(x_0-\theta)e^{-\kappa t}.}
\]
This establishes the first moment, not by itself convergence of the full law or stationarity.

## 7. Integrable singularity is not an atom

For \(0<\nu<1\), the Gamma density behaves near zero like a constant times \(x^{\nu-1}\), which diverges as \(x\downarrow0\). But
\[
\int_0^\varepsilon x^{\nu-1}dx
=\frac{\varepsilon^\nu}{\nu}<\infty
\quad\text{and}\quad
\lim_{\varepsilon\downarrow0}\frac{\varepsilon^\nu}{\nu}=0.
\]
Thus the density is integrable near zero. Since the invariant law has a density with respect to Lebesgue measure, it assigns probability zero to the singleton \(\{0\}\); an integrable density singularity is not a point mass.

## 8. Why the global Lipschitz theorem is not the CIR uniqueness theorem

The coefficient \(x\mapsto\sigma\sqrt{x}\) is not Lipschitz at zero, so the global Lipschitz theorem from Lesson 4 does not apply. That only means one sufficient theorem is unavailable; it does not imply non-existence or non-uniqueness.

On the nonnegative state space,
\[
|\sigma\sqrt{x}-\sigma\sqrt{y}|^2
\leq \sigma^2|x-y|.
\]
This is the square-root modulus covered by the Yamada–Watanabe pathwise-uniqueness criterion for one-dimensional SDEs with the accompanying Lipschitz drift and standard setup. The relevant integral is of the form
\[
\int_{0+}\frac{du}{\sigma^2u}=\infty.
\]
Together with the standard existence result for the CIR equation, this yields a unique nonnegative strong solution. The argument is specialised; it is not an application of global Lipschitz continuity.

## 9. Matched-moment OU and CIR comparison

The OU invariant law is
\[
N\!\left(\theta,\frac{\eta^2}{2\kappa}\right),
\]
while the CIR invariant law is Gamma with shape and scale
\[
\nu=\frac{2\kappa\theta}{\sigma^2},
\qquad
s=\frac{\sigma^2}{2\kappa}.
\]
Its mean and variance are \(\nu s=\theta\) and \(\nu s^2=\theta\sigma^2/(2\kappa)\). To match the invariant variances, require
\[
\frac{\eta^2}{2\kappa}=\frac{\theta\sigma^2}{2\kappa},
\qquad\boxed{\eta^2=\theta\sigma^2.}
\]
Write the common variance as \(v\). Then the CIR parameters become
\[
\nu=\frac{\theta^2}{v},\qquad s=\frac v\theta.
\]
The first two moments match by construction, but the laws do not. The OU law is supported on all of \(\mathbb R\) and has zero skewness. The CIR Gamma law is supported on \((0,\infty)\) and has skewness
\[
\frac{2}{\sqrt\nu}=\frac{2\sqrt v}{\theta}>0.
\]
Thus support and the third standardized moment already distinguish them.

The same shape parameter is the Feller ratio. For \(\nu\ge1\), zero is inaccessible from an interior start; for \(0<\nu<1\), zero is attainable (regular, with the standard nonnegative CIR extension instantaneously reflecting). The OU process has constant nondegenerate additive noise on \(\mathbb R\), so zero is not a boundary of its state space and no corresponding boundary classification applies.

### Independent verification of the matched stationary variances

The density calculation above can be checked without using the Gamma normalization. For a stationary diffusion with sufficient moment integrability, the generator identity \(E[\mathcal L f(X)]=0\) applies to \(f(x)=x\) and \(f(x)=x^2\) (or to suitable truncations followed by justified limits).

For OU,
\[
\mathcal L_{\mathrm{OU}}f(x)=\kappa(\theta-x)f'(x)+\frac{\eta^2}{2}f''(x).
\]
Taking \(f(x)=x\) gives \(E[X]=\theta\). Taking \(f(x)=x^2\) gives
\[
0=2\kappa\theta E[X]-2\kappa E[X^2]+\eta^2,
\]
so \(\operatorname{Var}(X)=\eta^2/(2\kappa)\).

For CIR,
\[
\mathcal L_{\mathrm{CIR}}f(x)=\kappa(\theta-x)f'(x)+\frac{\sigma^2x}{2}f''(x).
\]
The same test functions give \(E[X]=\theta\) and
\[
0=(2\kappa\theta+\sigma^2)E[X]-2\kappa E[X^2],
\]
hence \(\operatorname{Var}(X)=\theta\sigma^2/(2\kappa)\). This independently confirms the matching relation \(\eta^2=\theta\sigma^2\). The generator argument checks only the first two moments; it does not replace the Gamma-density derivation or prove equality of distributions.



## 10. Degenerate case \(\theta=0\)

When \(\theta=0\), the shape parameter \(\nu=2\kappa\theta/\sigma^2\) is zero, so the Gamma normalising constant \(\Gamma(\nu)\) is not defined and the positive-shape Gamma density does not apply. At \(X_t=0\), both coefficients vanish:
\[
b(0)=0,\qquad \sigma\sqrt0=0.
\]
The standard nonnegative solution remains at zero after it reaches that state; zero is absorbing. The invariant law is the point mass \(\delta_0\), not a Gamma density with shape zero. This conclusion concerns behaviour after reaching zero and does not require an unproved assertion about the hitting time from every positive initial state.

---

## 11. Robust Feller classification under parameter uncertainty

The Feller ratio is
\[
\nu(\kappa,\theta,\sigma)=\frac{2\kappa\theta}{\sigma^2}.
\]
On the positive parameter box, it is increasing in \(\kappa\) and \(\theta\), and decreasing in \(\sigma\). Therefore its extrema occur at opposite corners:
\[
\nu_{\min}
=\frac{2(1.8)(0.7)}{(1.8)^2}
=\frac{2.52}{3.24}
=\frac79
\approx0.7778,
\]
\[
\nu_{\max}
=\frac{2(2.2)(0.9)}{(1.5)^2}
=\frac{3.96}{2.25}
=1.76.
\]
Since \(\nu_{\min}<1<\nu_{\max}\), the uncertainty box does not certify a single boundary regime. For example:
- \((\kappa,\theta,\sigma)=(1.8,0.7,1.8)\) gives \(\nu=7/9<1\), so zero is attainable.
- \((\kappa,\theta,\sigma)=(2.2,0.9,1.5)\) gives \(\nu=1.76>1\), so zero is unattainable.

For a general rectangular calibration set with positive independent parameter intervals, monotonicity gives
\[
\nu_{\min}=\frac{2\kappa_{\min}\theta_{\min}}{\sigma_{\max}^2},
\qquad
\nu_{\max}=\frac{2\kappa_{\max}\theta_{\max}}{\sigma_{\min}^2}.
\]
Thus \(\nu_{\min}\ge1\) certifies inaccessibility for every admissible model; \(\nu_{\max}<1\) certifies accessibility for every admissible model; and an interval straddling 1 leaves the classification parameter-dependent. Equality belongs to the inaccessible regime. The conclusion is a robust worst-case statement over the entire box, not a probability statement about parameter uncertainty; no distribution on the calibration parameters was supplied.

The critical long-run level at fixed \((\kappa,\sigma)\) is
\[
\theta_c=\frac{\sigma^2}{2\kappa}.
\]
This gives an equivalent sensitivity interpretation, but the corner-extrema argument is what certifies the result over the full uncertainty set.

## Verification record

- All eleven checkpoint problems independently derived.
- The three parameter examples give \(\nu=1,1/2,1\), with equality correctly classified as unattainable.
- Gamma normalisation, mean, variance and integrability at zero checked.
- The first-moment calculation states the martingale-integrability requirement.
- The CIR pathwise-uniqueness argument uses the square-root modulus criterion, not the global Lipschitz theorem.
- The degenerate \(\theta=0\) case is separated from the positive-shape invariant law.
- No external text, exercises, solutions, code or figures are copied.


## Independent boundary-threshold cross-check via squared-Bessel time change

The Feller threshold can be checked by a second route, independent of the scale/speed integrals. Start from
\[
dX_t=\kappa(\theta-X_t)\,dt+\sigma\sqrt{X_t}\,dW_t,
\qquad \kappa,\theta,\sigma>0.
\]
Set
\[
Z_t=\frac{4}{\sigma^2}e^{\kappa t}X_t,
\qquad
u(t)=\frac{e^{\kappa t}-1}{\kappa}.
\]
Itô's product rule (the exponential factor has finite variation) gives
\[
dZ_t=\frac{4\kappa\theta}{\sigma^2}e^{\kappa t}\,dt
+2e^{\kappa t/2}\sqrt{Z_t}\,dW_t.
\]
The time-changed stochastic integral
\[
\widetilde B_{u(t)}=\int_0^t e^{\kappa s/2}\,dW_s
\]
has quadratic variation \(u(t)\), so it is Brownian motion under the deterministic time change. Consequently \(Y_u:=Z_{t(u)}\) satisfies
\[
dY_u=\delta\,du+2\sqrt{Y_u}\,d\widetilde B_u,
\qquad
\delta=\frac{4\kappa\theta}{\sigma^2}=2\nu.
\]
This is a squared-Bessel process of dimension \(\delta\).

The standard squared-Bessel boundary classification gives:
- \(\delta\ge2\): zero is unattainable from a positive start (and is entrance when started at zero);
- \(0<\delta<2\): zero is attainable and instantaneously reflecting for the standard nonnegative solution;
- \(\delta=0\): zero is absorbing.

Since \(\delta\ge2\iff\nu\ge1\iff2\kappa\theta\ge\sigma^2\), this independently reproduces the scale/speed threshold, including equality and the degenerate \(\theta=0\) case. The deterministic time change is strictly increasing for \(\kappa>0\), and the multiplicative factor relating \(Z_t\) to \(X_t\) is strictly positive, so it preserves whether zero is hit. This is a threshold cross-check; the scale/speed derivation remains the lesson's explicit Feller classification proof.


## Independent invariant-law verification via the CIR Laplace semigroup

The zero-current stationary-density calculation gives a Gamma candidate. Its invariance can be checked independently from the transition Laplace transform.

For \(u\ge0\), use the affine ansatz
\[
g(t,x)=\mathbb E_x[e^{-uX_t}]=e^{-A(t)-B(t)x}.
\]
The backward equation \(\partial_tg=\mathcal Lg\), with
\[
\mathcal Lf(x)=\kappa(\theta-x)f'(x)+\frac12\sigma^2x f''(x),
\]
gives
\[
A'(t)=\kappa\theta B(t),\qquad
B'(t)=-\kappa B(t)-\frac12\sigma^2B(t)^2,
\quad A(0)=0,\ B(0)=u.
\]
Solving,
\[
D_t(u)=1+\frac{\sigma^2u}{2\kappa}(1-e^{-\kappa t}),
\]
\[
B(t)=\frac{u e^{-\kappa t}}{D_t(u)},\qquad
A(t)=\nu\log D_t(u),\quad
\nu=\frac{2\kappa\theta}{\sigma^2}.
\]
Hence
\[
\mathbb E_x[e^{-uX_t}]
=D_t(u)^{-\nu}
\exp\!\left(-\frac{xue^{-\kappa t}}{D_t(u)}\right).
\]

Now let \(X_0\) have the candidate Gamma law with shape \(\nu\) and rate \(\beta=2\kappa/\sigma^2\), independently of future Brownian increments. Its Laplace transform is
\[
\mathbb E[e^{-sX_0}]=(1+s/\beta)^{-\nu}.
\]
Integrating the conditional transform over \(X_0\),
\[
\begin{aligned}
\mathbb E[e^{-uX_t}]
&=D_t(u)^{-\nu}
\left(1+\frac{ue^{-\kappa t}}{\beta D_t(u)}\right)^{-\nu}\\
&=\left(D_t(u)+\frac{ue^{-\kappa t}}{\beta}\right)^{-\nu}\\
&=\left(1+\frac{u}{\beta}\right)^{-\nu}.
\end{aligned}
\]
The final expression is exactly the initial Gamma Laplace transform. Thus the candidate Gamma law is preserved by the CIR transition semigroup and is genuinely invariant, not merely a formal solution of the stationary forward equation. This check is for \(\theta>0\); the \(\theta=0\) absorbing case remains separate.
