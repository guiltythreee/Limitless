/** Deep-dive for "Partial derivatives": gradient, directional derivatives, Hessian test, Lagrange multipliers, gradient descent, portfolios. */
const r = String.raw;
export default {
html: r`
<h3>1. Partial derivatives and what they measure</h3>
<p>For \(f(x,y)\), the partial derivative \(f_x=\frac{\partial f}{\partial x}\) is the ordinary derivative in \(x\) with \(y\) held fixed: the slope of the surface in the \(x\)-direction. Example: \(f=x^2y+3y^2\) gives \(f_x=2xy\) and \(f_y=x^2+6y\). Mixed partials agree for smooth functions (<b>Clairaut</b>): \(f_{xy}=f_{yx}\); here both equal \(2x\). Existence of partials alone does not make a function nice: a function can have both partials at a point without being continuous there. The reliable condition is that the partials exist <i>and are continuous</i>, which makes \(f\) differentiable.</p>

<h3>2. The gradient and directional derivatives</h3>
<p>The <b>gradient</b> \(\nabla f=(f_x,f_y)\) collects the partials. The rate of change in the direction of a unit vector \(\mathbf u\) is \(D_{\mathbf u}f=\nabla f\cdot\mathbf u\). Since \(\nabla f\cdot\mathbf u=|\nabla f|\cos\theta\), the rate is largest when \(\mathbf u\) points along \(\nabla f\) (steepest ascent, rate \(|\nabla f|\)), zero perpendicular to it (along a level curve), and most negative opposite. Example: \(f=x^2+y^2\) at \((1,2)\): \(\nabla f=(2,4)\). In direction \(\mathbf u=(\frac35,\frac45)\): \(D_{\mathbf u}f=\frac65+\frac{16}5=4.4\). The maximum rate is \(|\nabla f|=\sqrt{20}=4.47\).</p>
<p><b>Tangent plane and linearisation.</b> At \((a,b)\): \(z\approx f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b)\). For \(z=x^2+y^2\) at \((1,2,5)\): \(z=5+2(x-1)+4(y-2)\). This is the first-order Taylor expansion in two variables, and it is how Greeks combine: \(dV\approx\Delta\,dS+\text{vega}\,d\sigma+\cdots\).</p>

<h3>3. The multivariable chain rule</h3>
<p>If \(z=f(x,y)\) with \(x=x(t)\), \(y=y(t)\), then \(\frac{dz}{dt}=f_x\frac{dx}{dt}+f_y\frac{dy}{dt}=\nabla f\cdot\mathbf r'(t)\). Example: \(z=x^2y\) with \(x=t\), \(y=t^2\): \(\frac{dz}{dt}=2xy\cdot1+x^2\cdot2t=2t^3+2t^3=4t^3\), matching \(z=t^4\). The rule says total change is the sum of changes through each path.</p>

<h3>4. Finding and classifying critical points</h3>
<p>At a local extremum of a smooth function, \(\nabla f=\mathbf0\). To classify a critical point use the Hessian matrix of second partials. In two variables, compute \(D=f_{xx}f_{yy}-f_{xy}^2\): if \(D>0\) and \(f_{xx}>0\), a local minimum; if \(D>0\) and \(f_{xx}<0\), a local maximum; if \(D<0\), a saddle; if \(D=0\), inconclusive. Equivalently, look at the Hessian's eigenvalues: all positive means minimum, all negative means maximum, mixed signs means saddle.</p>
<p><b>Worked example.</b> \(f=x^3+y^3-3xy\). \(f_x=3x^2-3y=0\), \(f_y=3y^2-3x=0\). Substituting \(y=x^2\) gives \(x^4=x\), so \(x=0\) or \(x=1\): critical points \((0,0)\) and \((1,1)\). The Hessian is \(\begin{pmatrix}6x&-3\\-3&6y\end{pmatrix}\). At \((0,0)\): \(D=-9<0\), a saddle. At \((1,1)\): \(D=36-9=27>0\) and \(f_{xx}=6>0\), a local minimum with \(f=-1\). On a closed bounded region, the global extremes also occur on the boundary, which must be checked separately.</p>

<h3>5. Constrained optimisation: Lagrange multipliers</h3>
<p>To optimise \(f\) subject to \(g=c\), find points where \(\nabla f=\lambda\nabla g\) and \(g=c\). Reason: along the constraint curve, at an extremum the level curve of \(f\) touches the constraint curve, so their normals are parallel. Examples: maximise \(xy\) subject to \(x+y=10\): \(y=\lambda\), \(x=\lambda\), so \(x=y=5\), product 25. Minimise \(x^2+y^2\) subject to \(x+2y=5\): \(2x=\lambda\), \(2y=2\lambda\), so \(y=2x\); then \(x+4x=5\), \(x=1\), \(y=2\), and the minimum is 5, the squared distance from the origin to the line. The multiplier \(\lambda\) is the sensitivity of the optimum to the constraint level: how much \(f^*\) changes if \(c\) changes by one unit.</p>

<h3>6. Gradient descent</h3>
<p>Move opposite the gradient: \(\mathbf x_{n+1}=\mathbf x_n-\eta\nabla f(\mathbf x_n)\). For \(f=x^2+3y^2\) starting at \((1,1)\) with \(\eta=0.2\): the gradient is \((2x,6y)\), and the iterates are \((0.6,-0.2)\), \((0.36,0.04)\), \((0.216,-0.008)\), \((0.1296,0.0016)\), with \(f\) falling from 4 to 0.48, 0.134, 0.047, 0.017. The \(x\)-coordinate shrinks by the factor \(1-2\eta=0.6\) each step; the \(y\)-coordinate by \(1-6\eta=-0.2\) (oscillating). If \(\eta\) were above \(\frac13\), the \(y\)-factor would exceed 1 in magnitude and the iteration would diverge. Different curvatures in different directions (the Hessian eigenvalues 2 and 6) force the step size to be set by the steepest direction, which is why ill-conditioned problems are slow.</p>

<h3>7. Quant connection: least squares and minimum-variance portfolios</h3>
<p><b>Least squares.</b> Fit \(y=a+bx\) by minimising \(E(a,b)=\sum(y_i-a-bx_i)^2\). Setting \(E_a=E_b=0\) gives the normal equations; the solution is \(b=\frac{\mathrm{Cov}(x,y)}{\mathrm{Var}(x)}\), \(a=\bar y-b\bar x\). For the points \((1,2),(2,3),(3,5)\): \(b=1.5\), \(a=0.3333\). This is exactly how a beta is estimated.</p>
<p><b>Minimum variance.</b> Two assets with volatilities 20% and 30% and correlation 0.3. A fully invested portfolio has weights \(w\) and \(1-w\), with variance \(\sigma^2(w)=w^2\sigma_1^2+(1-w)^2\sigma_2^2+2w(1-w)\rho\sigma_1\sigma_2\). Setting the derivative to zero gives \(w^*=\frac{\sigma_2^2-\rho\sigma_1\sigma_2}{\sigma_1^2+\sigma_2^2-2\rho\sigma_1\sigma_2}=\frac{0.09-0.018}{0.094}=0.766\). The portfolio variance is 0.03485, so the volatility is 18.67%: lower than either asset alone. With more assets, the same problem is solved with Lagrange multipliers, \(\nabla\left(\mathbf w^\top\Sigma\mathbf w\right)=\lambda\nabla\left(\mathbf 1^\top\mathbf w\right)\), giving \(\mathbf w\propto\Sigma^{-1}\mathbf 1\).</p>

<h3>Convexity in several variables</h3>
<p>A function is convex when its Hessian is positive semidefinite everywhere, meaning every eigenvalue is nonnegative. For a convex function every critical point is a global minimum, which is why convex optimisation problems are reliable: gradient descent cannot get stuck in a spurious local minimum. For a quadratic \(f(\mathbf x)=\mathbf x^\top A\mathbf x\) with symmetric \(A\), the Hessian is \(2A\). A covariance matrix is positive semidefinite, which is why portfolio variance \(\mathbf w^\top\Sigma\mathbf w\) is convex in the weights and the minimum-variance problem has a unique answer when \(\Sigma\) is positive definite. The condition number (ratio of the largest to smallest eigenvalue; here 6/2=3) controls how fast gradient descent converges.</p>

<h3>Common mistakes</h3>
<p>Differentiating with respect to one variable while forgetting that another depends on it (use the chain rule). Calling a critical point a minimum without checking the Hessian: \(x^2-y^2\) has \(\nabla f=\mathbf0\) at the origin, which is a saddle. Looking only for interior critical points when the region has a boundary. Applying Lagrange multipliers without checking that \(\nabla g\neq\mathbf0\) and that the constraint is satisfied.</p>

<h3>Habits to build</h3>
<p>Name which variable is held fixed. Check that you have all critical points, then classify each with the Hessian. On a closed region, also test the boundary. In a constrained problem, verify that the constraint holds at the answer.</p>`,
practice: [
[r`Compute \(f_x\), \(f_y\) and \(f_{xy}\) for \(f=x^2y+3y^2\).`, r`\(f_x=2xy\), \(f_y=x^2+6y\), \(f_{xy}=2x\).`],
[r`Find the gradient of \(f=x^2+y^2\) at \((1,2)\) and the rate of change in the direction \((3,4)/5\).`, r`\(\nabla f=(2,4)\). \(D_{\mathbf u}f=\frac{6+16}{5}=4.4\).`],
[r`Find the tangent plane to \(z=x^2+y^2\) at \((1,2,5)\).`, r`\(z=5+2(x-1)+4(y-2)\), i.e. \(z=2x+4y-5\).`],
[r`Use the chain rule to find \(\frac{dz}{dt}\) for \(z=x^2y\), \(x=t\), \(y=t^2\).`, r`\(2xy\cdot1+x^2\cdot2t=4t^3\), consistent with \(z=t^4\).`],
[r`Find and classify the critical points of \(f=x^3+y^3-3xy\).`, r`\((0,0)\) with \(D=-9\): saddle. \((1,1)\) with \(D=27>0\), \(f_{xx}=6>0\): local minimum, \(f=-1\).`],
[r`Classify the critical point of \(f=x^2-y^2\) at the origin.`, r`\(f_{xx}=2\), \(f_{yy}=-2\), \(D=-4<0\): a saddle.`],
[r`Maximise \(xy\) subject to \(x+y=10\) using a Lagrange multiplier.`, r`\(y=\lambda\), \(x=\lambda\), \(x+y=10\Rightarrow x=y=5\), maximum 25 (\(\lambda=5\)).`],
[r`Minimise \(x^2+y^2\) subject to \(x+2y=5\).`, r`\(2x=\lambda\), \(2y=2\lambda\Rightarrow y=2x\); \(5x=5\): the point is \((1,2)\), minimum value 5.`],
[r`Do two gradient-descent steps on \(f=x^2+3y^2\) from \((1,1)\) with \(\eta=0.2\).`, r`Step 1: \((1-0.4,\,1-1.2)=(0.6,-0.2)\). Step 2: \((0.6-0.24,\,-0.2+0.24)=(0.36,0.04)\). \(f\) goes 4, 0.48, 0.134.`],
[r`For \(f=x^2+3y^2\), what is the largest step size \(\eta\) for which gradient descent converges?`, r`The \(y\)-factor is \(|1-6\eta|<1\), so \(\eta<\frac13\). (The \(x\)-factor \(|1-2\eta|<1\) needs \(\eta<1\).)`],
[r`Fit a line by least squares to \((1,2),(2,3),(3,5)\).`, r`\(\bar x=2\), \(\bar y=\frac{10}3\), \(S_{xy}=3\), \(S_{xx}=2\): \(b=1.5\), \(a=\frac{10}3-3=0.333\).`],
[r`Two assets: volatilities 20% and 30%, correlation 0.3. Find the minimum-variance weight in the first asset and the resulting volatility.`, r`\(w^*=\frac{0.09-0.018}{0.04+0.09-0.036}=0.766\). Variance \(0.03485\), volatility \(18.67\%\).`],
],
};
