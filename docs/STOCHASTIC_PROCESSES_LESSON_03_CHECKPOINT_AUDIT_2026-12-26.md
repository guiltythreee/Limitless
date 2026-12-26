# Stochastic Processes — Lesson 3 checkpoint solution audit

**Status:** internal mathematical verification. These solutions are not registered, routed, published, or exposed to learners.  
**Scope:** all seven checkpoints in Lesson 3, “Itô's formula, quadratic variation, and stochastic product rules”.

---

## 1. The integral of Brownian motion against itself

For \(f(x)=x^2\), Itô's formula gives
\[
d(W_t^2)=2W_t\,dW_t+dt.
\]
Integrating from \(0\) to \(T\), with \(W_0=0\),
\[
W_T^2=2\int_0^T W_s\,dW_s+T.
\]
Therefore
\[
\boxed{\int_0^T W_s\,dW_s=\frac12(W_T^2-T).}
\]
The deterministic correction \(T/2\) comes from the quadratic variation \([W]_T=T\). It is the accumulated second-order Taylor contribution; ordinary chain rule would omit it. The integral is square-integrable because
\[
\mathbb E\int_0^T W_s^2ds=\int_0^T s\,ds=T^2/2<\infty.
\]

## 2. The sixth moment

Apply Itô's formula to \(f(x)=x^6\):
\[
d(W_t^6)=6W_t^5\,dW_t+15W_t^4\,dt.
\]
Thus
\[
W_t^6=6\int_0^tW_s^5\,dW_s+15\int_0^tW_s^4ds.
\]
The stochastic integral is a true square-integrable martingale on each finite horizon because
\[
\mathbb E\int_0^t(6W_s^5)^2ds
=36\int_0^t\mathbb E[W_s^{10}]ds
=36\int_0^t945s^5ds<\infty.
\]
Taking expectations is therefore justified. Since \(W_s\sim N(0,s)\), \(\mathbb E[W_s^4]=3s^2\), so
\[
\mathbb E[W_t^6]
=15\int_0^t3s^2ds
=\boxed{15t^3}.
\]
Equivalently, the moment satisfies \(m_6'(t)=45t^2\), \(m_6(0)=0\). This is consistent with the sixth moment of a centred normal variable of variance \(t\).

## 3. Relative-price dynamics for correlated geometric Brownian motions

Let
\[
dS_t^i=\mu_iS_t^i dt+\sigma_iS_t^i dW_t^i,
\qquad S_0^i>0,
\qquad d[W^1,W^2]_t=\rho\,dt.
\]
The explicit GBM solutions are strictly positive, so logarithms and the ratio are well-defined on finite horizons. Applying Itô's formula to each logarithm gives
\[
d\log S_t^i=(\mu_i-\tfrac12\sigma_i^2)dt+\sigma_i dW_t^i.
\]
For \(R_t=\log(S_t^1/S_t^2)\),
\[
dR_t=m\,dt+\sigma_1dW_t^1-\sigma_2dW_t^2,
\qquad
m=\mu_1-\mu_2-\tfrac12(\sigma_1^2-\sigma_2^2).
\]
The Brownian linear combination has variance rate
\[
v=\sigma_1^2+\sigma_2^2-2\rho\sigma_1\sigma_2\geq0.
\]
Consequently, for \(0\leq s<t\),
\[
R_t-R_s\sim N(m(t-s),v(t-s)).
\]
When \(v=0\), the normal law is interpreted as the point mass at \(m(t-s)\); the stochastic term vanishes.

Since \(Z_t=S_t^1/S_t^2=e^{R_t}\), Itô's formula gives
\[
dZ_t=Z_t\left[(m+\tfrac12v)dt+\sigma_1dW_t^1-\sigma_2dW_t^2\right].
\]
Thus the ratio drift is
\[
\gamma=m+\tfrac12v
=\mu_1-\mu_2+\sigma_2^2-\rho\sigma_1\sigma_2.
\]
The stochastic exponential has finite expectation on every finite horizon because its volatility is constant. More explicitly,
\[
\mathbb E[Z_t\mid\mathcal F_s]=Z_s e^{\gamma(t-s)}.
\]
Therefore \(Z\) is a true martingale on every finite horizon exactly when
\[
\boxed{\mu_1-\mu_2+\sigma_2^2-\rho\sigma_1\sigma_2=0.}
\]
If \(v=0\), this reduces to the deterministic condition \(m=0\). Zero drift of the log-ratio means \(m=0\), which is not generally the same as zero drift of the ratio: exponentiation contributes the correction \(v/2\).

### Independent ratio-SDE verification by the quotient rule

The ratio drift can be checked without exponentiating the log-ratio. Itô's formula for the reciprocal of \(S^2\) gives
\[
d\big((S_t^2)^{-1}\big)
=(S_t^2)^{-1}\left[(-\mu_2+\sigma_2^2)dt-\sigma_2dW_t^2\right].
\]
Now write \(Z=S^1(S^2)^{-1}\). The product rule gives
\[
dZ=(S^2)^{-1}dS^1+S^1d((S^2)^{-1})
+d[S^1,(S^2)^{-1}].
\]
The covariation is
\[
d[S^1,(S^2)^{-1}]_t
=-\rho\sigma_1\sigma_2 Z_tdt.
\]
Collecting terms yields
\[
dZ_t=Z_t\left[
(\mu_1-\mu_2+\sigma_2^2-\rho\sigma_1\sigma_2)dt
+\sigma_1dW_t^1-\sigma_2dW_t^2
\right],
\]
which independently confirms the drift correction, diffusion coefficient and exact true-martingale condition obtained from the log-ratio method. This check also identifies the covariance correction directly as the cross-variation between \(S^1\) and \((S^2)^{-1}\).


## 4. Linear transforms of correlated Brownian motion

Let \((W^1,W^2)\) be a two-dimensional Brownian motion with
\[
d[W^1]_t=d[W^2]_t=dt,\qquad d[W^1,W^2]_t=\rho\,dt.
\]
For
\[
X_t=aW_t^1+bW_t^2,\qquad
Y_t=cW_t^1+dW_t^2,
\]
bilinearity gives
\[
d[X]_t=(a^2+b^2+2\rho ab)dt,
\]
\[
d[Y]_t=(c^2+d^2+2\rho cd)dt,
\]
and
\[
\boxed{d[X,Y]_t=(ac+bd+\rho(ad+bc))dt.}
\]
Thus the exact zero-cross-variation condition is
\[
ac+bd+\rho(ad+bc)=0.
\]

Write \(q_X=a^2+b^2+2\rho ab\) and \(q_Y=c^2+d^2+2\rho cd\). If both are strictly positive, \(\bar X=X/\sqrt{q_X}\) and \(\bar Y=Y/\sqrt{q_Y}\) are standard Brownian motions. The pair is jointly Gaussian with independent increments. Under the zero-cross-variation condition its covariance matrix is the identity at every time, so the two Brownian components are independent. This conclusion uses joint Gaussianity of the Brownian vector; zero covariance alone does not imply independence for arbitrary processes.

## 5. Itô correction for \(f(x,y)=x^2y\)

The first and second derivatives are
\[
f_x=2xy,\quad f_y=x^2,\quad
f_{xx}=2y,\quad f_{xy}=f_{yx}=2x,\quad f_{yy}=0.
\]
For covariance matrix
\[
a_t=\begin{pmatrix}a_{11}&a_{12}\\a_{12}&a_{22}\end{pmatrix},
\]
the second-order drift correction is
\[
\frac12\sum_{i,j}a_{ij}f_{ij}
=\frac12(2ya_{11}+2xa_{12}+2xa_{12}+0).
\]
Therefore
\[
\boxed{a_{11}y+2a_{12}x.}
\]
The mixed term is \(2a_{12}x\), not \(a_{12}x\): the Hessian has two equal off-diagonal entries and the Itô formula uses the full double sum.

## 6. A square-integrable Itô integral that is not Gaussian

Take \(H_t=W_t\) on \([0,T]\), with \(T>0\). Since Brownian motion is continuous and adapted, \(H\) is predictable. Also
\[
\mathbb E\int_0^T H_t^2dt=T^2/2<\infty.
\]
From checkpoint 1,
\[
\int_0^T W_t\,dW_t=\frac12(W_T^2-T)
=\frac T2(Z^2-1),\qquad Z\sim N(0,1).
\]
This is a shifted and scaled \(\chi^2_1\) random variable, supported on \([-T/2,\infty)\), and is non-degenerate. A non-degenerate Gaussian distribution has support on the whole real line, so this Itô integral is not Gaussian. The Gaussianity of the integral holds for deterministic integrands, not arbitrary predictable random integrands.

## 7. Applying \(1/x\) when zero may be hit

The function \(f(x)=1/x\) is \(C^2\) only on \((0,\infty)\). If \(X\) may hit zero, applying the formula across that time is invalid: the derivatives are undefined at the boundary and may become unbounded before the hitting time.

If \(X_0>0\), define a two-sided localisation
\[
\tau_{\varepsilon,R}
=\inf\{t\geq0:X_t\notin(\varepsilon,R)\},
\qquad 0<\varepsilon<X_0<R.
\]
On the stopped interval, \(X_{t\wedge\tau_{\varepsilon,R}}\) remains in the compact set \([\varepsilon,R]\), where \(1/x\) and its first two derivatives are bounded. Itô's formula is valid up to this stopping time. One may then study limits as \(\varepsilon\downarrow0\) and \(R\uparrow\infty\), but passing to the limit in expectations or stochastic integrals requires separate domination, uniform-integrability or localisation arguments. Alternatively, a theorem proving that \(X_t>0\) for all finite times would justify the transformation without a zero-boundary stop.

---

## Verification record

- All seven checkpoint solutions derived from the displayed Itô formula and quadratic-covariation identities.
- Sixth-moment expectation justified by square-integrability of the stochastic integral, using the tenth Brownian moment.
- The correlated-driver term is \(1+\rho\), and the two-dimensional Hessian contraction includes both off-diagonal entries.
- The non-Gaussian example uses a predictable square-integrable integrand.
- The reciprocal transform is restricted to a compactly stopped positive state interval; no unjustified limit passage is asserted.
- No external text, exercises, solutions, code or figures are copied.


## Independent covariance-factorization check for checkpoint 5

Use the positive-definite covariance-rate matrix
\[
a=\begin{pmatrix}4&1\\1&1\end{pmatrix},
\qquad \det(a)=3>0.
\]
For \(f(x,y)=x^2y\), its Hessian is
\[
D^2f(x,y)=\begin{pmatrix}2y&2x\\2x&0\end{pmatrix}.
\]
The direct contraction gives
\[
\frac12\operatorname{tr}(aD^2f)
=\frac12(8y+4x)
=4y+2x.
\]

Now factor the same covariance as \(a=LL^\top\), where
\[
L=\begin{pmatrix}2&0\\[2pt]1/2&\sqrt3/2\end{pmatrix}.
\]
The two columns are the diffusion directions
\[
v_1=(2,1/2)^\top,\qquad
v_2=(0,\sqrt3/2)^\top.
\]
The equivalent directional-Hessian expression is
\[
\frac12\sum_{k=1}^2v_k^\top D^2f,v_k.
\]
Here
\[
v_1^\top D^2f,v_1=8y+4x,
\qquad
v_2^\top D^2f,v_2=0,
\]
so the factorized calculation again gives \(4y+2x\).

This second derivation verifies the mixed term independently: the off-diagonal covariance rate contributes \(2x\), not \(x\). It also checks that the covariance matrix is admissible (positive definite), rather than using an arbitrary symmetric matrix that could not be a Brownian covariance rate.
