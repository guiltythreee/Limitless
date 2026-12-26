# Stochastic Processes — Lesson 4 checkpoint solution audit

**Status:** internal mathematical verification. These solutions are not registered, routed, published, or exposed to learners.  
**Scope:** all ten checkpoints in Lesson 4, “Stochastic differential equations: solution concepts, existence, uniqueness, GBM and OU”.

---

## 1. Integral formulation and admissibility

On a filtered probability space carrying a Brownian motion \(W\) relative to \((\mathcal F_t)\), an SDE
\[
dX_t=b(t,X_t)dt+\sigma(t,X_t)dW_t,\qquad X_0=\xi
\]
means
\[
X_t=\xi+\int_0^t b(s,X_s)ds+\int_0^t\sigma(s,X_s)dW_s.
\]
The initial value must be \(\mathcal F_0\)-measurable. The drift must be time-integrable, and the diffusion integrand must be predictable (or in an equivalent admissible Itô-integrand class) with locally finite quadratic energy. A common local requirement is
\[
\int_0^T|b(s,X_s)|ds+\int_0^T|\sigma(s,X_s)|^2ds<\infty
\quad\text{a.s.}
\]
For a square-integrable global solution, one typically imposes the corresponding expected integrability. The Brownian property is relative to the filtration; marginal normality alone is insufficient.

## 2. Strong/weak solutions and uniqueness notions

A strong solution is constructed on a prescribed filtered probability space with a prescribed Brownian driver and initial condition; it is adapted to that filtration and satisfies the integral equation. A weak solution allows the probability space, filtration and Brownian driver to be part of the construction.

Pathwise uniqueness says that two solutions on the same space, driven by the same Brownian motion and with the same initial condition, are indistinguishable. Uniqueness in law says that any two weak solutions have the same process distribution. The first is a same-noise pathwise comparison; the second is a distributional statement. Neither definition implies the other without an additional theorem.

## 3. Global Lipschitz and linear-growth hypotheses

For all \(t\in[0,T]\) and \(x,y\in\mathbb R\), suppose
\[
|b(t,x)-b(t,y)|+|\sigma(t,x)-\sigma(t,y)|\leq L|x-y|
\]
and
\[
|b(t,x)|^2+|\sigma(t,x)|^2\leq K^2(1+|x|^2).
\]
Assume time measurability, Brownian/filtration compatibility, and \(\mathbb E|\xi|^2<\infty\) with \(\xi\in\mathcal F_0\). The standard theorem gives a unique strong solution on every finite horizon, with
\[
\mathbb E\sup_{0\leq t\leq T}|X_t|^2<\infty.
\]
Lipschitz continuity and linear growth are distinct requirements: the former controls sensitivity to the state, while the latter controls growth at infinity. This is a sufficient theorem, not a necessary condition.

## 4. Local Lipschitz does not prevent explosion

For \(dX_t=X_t^2dt\), \(X_0=x_0>0\), separation of variables gives
\[
\frac{dX}{X^2}=dt,\qquad -\frac1{X_t}=-\frac1{x_0}+t,
\]
so
\[
X_t=\frac{x_0}{1-x_0t}.
\]
The coefficient \(x\mapsto x^2\) is locally Lipschitz, but the solution explodes at \(t=1/x_0\). Local Lipschitzness gives local well-posedness up to the explosion time; a global growth condition or another non-explosion argument is needed for global existence.

## 5. GBM derivation and verification

For \(dS_t=\mu S_tdt+\sigma S_tdW_t\), \(S_0=s_0>0\), stop first inside \((\varepsilon,R)\) and apply Itô to \(\log S_t\):
\[
d\log S_t=(\mu-\tfrac12\sigma^2)dt+\sigma dW_t.
\]
This yields the candidate
\[
S_t=s_0\exp((\mu-\tfrac12\sigma^2)t+\sigma W_t).
\]
The candidate is strictly positive for every finite time. Applying Itô's formula to this exponential gives
\[
dS_t=\mu S_tdt+\sigma S_tdW_t,
\]
so it is a global positive solution. The coefficients are globally Lipschitz with linear growth, hence the standard theorem gives pathwise uniqueness. The explicit verification establishes existence; the uniqueness theorem establishes that no other strong solution driven by the same Brownian motion differs from it.

## 6. OU transition law, invariant distribution and stationarity

For
\[
dX_t=\kappa(\theta-X_t)dt+\eta dW_t,\qquad \kappa>0,
\]
the integrating-factor solution is
\[
X_t=\theta+(X_0-\theta)e^{-\kappa t}
+\eta\int_0^t e^{-\kappa(t-r)}dW_r.
\]
For \(s<t\), restart the solution at \(s\):
\[
X_t=\theta+(X_s-\theta)e^{-\kappa(t-s)}
+\eta\int_s^t e^{-\kappa(t-r)}dW_r.
\]
The final integral is independent of \(\mathcal F_s\), is Gaussian with mean zero, and has variance
\[
\eta^2\int_s^t e^{-2\kappa(t-r)}dr
=\frac{\eta^2}{2\kappa}\left(1-e^{-2\kappa(t-s)}\right).
\]
Thus
\[
X_t\mid\mathcal F_s\sim
N\!\left(
\theta+(X_s-\theta)e^{-\kappa(t-s)},
\frac{\eta^2}{2\kappa}(1-e^{-2\kappa(t-s)})
\right).
\]

Set \(v=\eta^2/(2\kappa)\). If \(X_s\sim N(\theta,v)\) and the future Brownian increments are independent of \(X_s\), then \(X_t\) is Gaussian with mean \(\theta\) and variance
\[
e^{-2\kappa(t-s)}v+v(1-e^{-2\kappa(t-s)})=v.
\]
Hence \(N(\theta,v)\) is invariant. Starting the time-homogeneous Markov process with this invariant law, independently of future Brownian increments, makes all its finite-dimensional distributions invariant under time shifts; the process is strictly stationary.

For a deterministic initial value \(x_0\), the one-time law is instead
\[
N\!\left(\theta+(x_0-\theta)e^{-\kappa t},
v(1-e^{-2\kappa t})\right).
\]
It converges weakly to \(N(\theta,v)\), but is not that law at finite \(t\) unless initialized appropriately. Convergence of marginal distributions is not the same as stationarity of the process.

In stationarity, for \(s\le t\), write
\[
X_t-\theta=e^{-\kappa(t-s)}(X_s-\theta)
+\eta\int_s^t e^{-\kappa(t-r)}dW_r.
\]
The second term is independent of \(X_s\), so
\[
\operatorname{Cov}(X_s,X_t)
=e^{-\kappa(t-s)}\operatorname{Var}(X_s)
=\frac{\eta^2}{2\kappa}e^{-\kappa(t-s)}.
\]
By symmetry,
\[
\boxed{\operatorname{Cov}(X_s,X_t)
=\frac{\eta^2}{2\kappa}e^{-\kappa|t-s|}.}
\]

## 7. Continuity of coefficients is not enough for uniqueness

Consider the deterministic equation
\[
dX_t=\sqrt{|X_t|}\,dt,\qquad X_0=0.
\]
The coefficient is continuous. Both \(X_t\equiv0\) and, for any \(c\geq0\),
\[
X_t^{(c)}=
\begin{cases}
0,&t\leq c,\\
(t-c)^2/4,&t>c
\end{cases}
\]
solve the equation: after \(c\), \(dX_t/dt=(t-c)/2=\sqrt{X_t^{(c)}}\), and before \(c\) both sides vanish. Thus continuity alone does not guarantee uniqueness. A sufficient uniqueness theorem needs stronger conditions, such as Lipschitz continuity or an appropriate modulus criterion.

## 8. Yamada–Watanabe modulus criterion for \(0<\alpha<1/2\)

For \(\sigma(x)=|x|^\alpha\), \(0<\alpha<1\), the inequality
\[
\big||x|^\alpha-|y|^\alpha\big|\leq |x-y|^\alpha
\]
holds. For the scalar equation \(dX_t=b(t,X_t)dt+\sigma(t,X_t)dW_t\), the sufficient modulus criterion used in the lesson assumes that \(b\) is Lipschitz in the state uniformly in time and that
\[
|\sigma(t,x)-\sigma(t,y)|\leq \rho(|x-y|),
\qquad
\int_{0+}\rho(u)^{-2}du=\infty,
\]
where \(\rho\) is non-decreasing, vanishes at zero and is positive away from zero. Under the standard scalar setup, this implies pathwise uniqueness. It is not a necessary condition.

For \(b=0\) and \(\sigma(x)=|x|^\alpha\), \(0<\alpha<1\), the Hölder inequality permits \(\rho(u)=u^\alpha\). Then
\[
\int_0^1u^{-2\alpha}du
\]
diverges exactly when \(\alpha\geq\tfrac12\). Thus the criterion proves pathwise uniqueness for \(\alpha\geq\tfrac12\); for \(0<\alpha<\tfrac12\) it is inconclusive. That failure is not itself a proof of non-uniqueness. To settle the exact equation below the threshold, one needs a separate theorem with its exact hypotheses or an explicit construction of two distinct solutions on the same Brownian space. The draft deliberately does not infer non-uniqueness from failure of the criterion.

## 9. Linear SDE variation of constants

For constants \(a,b,c,d\), consider
\[
dX_t=(aX_t+c)dt+(bX_t+d)dW_t,\qquad X_0=x_0.
\]
Let
\[
\Phi_t=\exp((a-\tfrac12b^2)t+bW_t),
\]
which solves \(d\Phi_t=a\Phi_tdt+b\Phi_tdW_t\) and is strictly positive. Define \(Y_t\) by
\[
dY_t=\Phi_t^{-1}(c-bd)dt+\Phi_t^{-1}d\,dW_t,\qquad Y_0=x_0.
\]
Using \(X_t=\Phi_tY_t\), the product rule gives
\[
dX_t=Y_td\Phi_t+\Phi_tdY_t+d[\Phi,Y]_t.
\]
The covariation term is \(d[\Phi,Y]_t=bd\,dt\). The drift is
\[
aX_tdt+(c-bd)dt+bd\,dt=(aX_t+c)dt,
\]
and the diffusion is
\[
bX_tdW_t+d\,dW_t=(bX_t+d)dW_t.
\]
Hence
\[
\boxed{
X_t=\Phi_t\left[
x_0+\int_0^t\Phi_s^{-1}(c-bd)ds
+\int_0^t\Phi_s^{-1}d\,dW_s
\right].
}
\]
The stochastic integral is well-defined locally; on finite horizons, the integrand is continuous and pathwise square-integrable after localisation. For global moment statements, the relevant expectations must also be checked. This representation is not an assertion that all such stochastic integrals have finite moments of every order.

## 10. Yamada–Watanabe conclusion

For the fixed initial law and the standard compatibility assumptions in the prompt, the Yamada–Watanabe theorem states
\[
\text{weak existence} + \text{pathwise uniqueness}
\quad\Longrightarrow\quad
\text{strong existence} + \text{uniqueness in law}.
\]
Strong existence means the solution can be realised as an adapted measurable functional of the prescribed initial input and Brownian driver; uniqueness in law says that any weak solution with the same initial law has the same process distribution. The conclusion is therefore stronger than uniqueness in law alone. The theorem's framework and compatibility hypotheses are part of the statement, not optional technical decoration.

---

## Verification record

- All ten checkpoint solutions independently derived.
- The continuous-coefficient non-uniqueness example is explicitly verified by differentiation.
- The sublinear-diffusion modulus integral is evaluated; no conclusion of non-uniqueness is inferred solely from failure of a sufficient criterion.
- The linear SDE representation includes the \(bd\,dt\) covariation term.
- GBM positivity, OU stationary initialization and the distinction between weak/strong and pathwise/law uniqueness are checked.
- No external text, exercises, solutions, code or figures are copied.

## Independent verification of Problem 9 via the inverse fundamental solution

The variation-of-constants representation in Problem 9 can be checked without defining the auxiliary process by its proposed SDE. Let
\[
\Phi_t=\exp\!\left((a-\tfrac12b^2)t+bW_t\right),
\qquad
d\Phi_t=a\Phi_tdt+b\Phi_tdW_t.
\]
Itô's formula applied to \(x\mapsto x^{-1}\) gives
\[
d(\Phi_t^{-1})
=(b^2-a)\Phi_t^{-1}dt-b\Phi_t^{-1}dW_t.
\]
Now apply the product rule directly to \(\Phi_t^{-1}X_t\), using
\[
dX_t=(aX_t+c)dt+(bX_t+d)dW_t.
\]
The quadratic-covariation contribution is
\[
d[\Phi^{-1},X]_t=-b\Phi_t^{-1}(bX_t+d)dt.
\]
Collecting drift terms cancels the coefficients of \(X_t\):
\[
\begin{aligned}
d(\Phi_t^{-1}X_t)
&=\Phi_t^{-1}(aX_t+c)dt
 +X_t(b^2-a)\Phi_t^{-1}dt
 -b\Phi_t^{-1}(bX_t+d)dt\\
&\quad+\Phi_t^{-1}(bX_t+d)dW_t
 -bX_t\Phi_t^{-1}dW_t\\
&=\Phi_t^{-1}(c-bd)dt+d\Phi_t^{-1}dW_t.
\end{aligned}
\]
Integrating from zero and multiplying by \(\Phi_t\) reproduces exactly
\[
X_t=\Phi_t\left[
x_0+\int_0^t\Phi_s^{-1}(c-bd)ds
+\int_0^t\Phi_s^{-1}d\,dW_s
\right].
\]
This reverse-direction calculation verifies both the sign and the otherwise easy-to-miss \(-bd\) correction. It also confirms that the correction is forced by quadratic covariation, rather than being an arbitrary adjustment. The check is algebraically independent of the forward construction of the candidate solution, though it uses the same Itô product rule.


## Independent verification of Problem 10 by conditional-law coupling

The implication can be checked through the conditional distribution of a weak solution given its driving noise. Work first with deterministic initial value \(x_0\), and let \(\mu_w\) be a regular conditional law of the solution path \(X\) given the Brownian path \(W=w\). Under the standard compatibility condition for weak solutions, two copies \(X^1,X^2\) sampled conditionally independently from \(\mu_W\) can be placed on a common filtered space with the same Brownian driver; the compatibility condition is what preserves the Brownian property in the joint filtration.

Both copies solve the same SDE with the same initial value and the same Brownian motion. Pathwise uniqueness therefore gives
\[
X^1=X^2\quad\text{almost surely}.
\]
Conditionally on \(W\), the two paths are independent with common law \(\mu_W\). A probability measure on a standard Borel path space whose two independent draws agree almost surely must be a point mass: for every measurable set \(A\), \(\mu_W(A)(1-\mu_W(A))=0\), so every such probability is either zero or one. Thus \(\mu_W\) is almost surely Dirac, and \(X\) is almost surely a measurable function of the prescribed Brownian path. This is strong existence.

For two arbitrary weak solution laws with the same initial law, couple them conditionally over the same driving Brownian path (and the same initial input when it is random). The same pathwise-uniqueness argument forces the coupled solutions to agree, so their marginal path laws coincide. This gives uniqueness in law. For a random initial value, the conditioning and compatibility statement must include the initial input, with future Brownian increments independent of it. This conditional-law argument independently verifies why the theorem yields both strong existence and uniqueness in law, rather than only the latter.
