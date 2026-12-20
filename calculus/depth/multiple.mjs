/** Deep-dive for "Multiple integrals": Fubini, order switching, polar/Jacobian, Gaussian integral, joint probabilities. */
const r = String.raw;
export default {
html: r`
<h3>1. Double integrals as volume, and Fubini's theorem</h3>
<p>For \(f\ge0\) on a region \(R\) in the plane, \(\iint_Rf\,dA\) is the volume under the surface \(z=f(x,y)\) above \(R\), defined as a limit of sums \(\sum f(x_i,y_j)\Delta A\) just as in one variable. <b>Fubini's theorem:</b> if \(f\) is continuous on a rectangle \([a,b]\times[c,d]\), the integral can be computed as an iterated integral in either order: \(\int_a^b\left(\int_c^df\,dy\right)dx=\int_c^d\left(\int_a^bf\,dx\right)dy\). The inner integral treats the other variable as a constant, exactly like a partial derivative in reverse. Example: \(\int_0^2\int_0^1(x+y)\,dy\,dx=\int_0^2\left(x+\frac12\right)dx=2+1=3\).</p>

<h3>2. Non-rectangular regions and switching the order</h3>
<p>If \(R\) is described as \(a\le x\le b\), \(g_1(x)\le y\le g_2(x)\), the inner limits depend on the outer variable: \(\int_a^b\int_{g_1(x)}^{g_2(x)}f\,dy\,dx\). Example: the triangle \(0\le y\le x\le1\): \(\int_0^1\int_0^xxy\,dy\,dx=\int_0^1x\cdot\frac{x^2}2dx=\frac18\). <b>Always sketch the region</b>; the limits come from the picture.</p>
<p><b>Changing the order can rescue an integral.</b> \(\int_0^1\int_x^1e^{y^2}\,dy\,dx\) cannot be done as written, because \(e^{y^2}\) has no elementary antiderivative. The region is \(0\le x\le y\le1\). Reversed: \(\int_0^1\int_0^ye^{y^2}\,dx\,dy=\int_0^1ye^{y^2}dy=\frac{e-1}2=0.8591\). Similarly, the area of the unit disc in Cartesian form is \(\int_{-1}^1 2\sqrt{1-x^2}\,dx=\pi\).</p>
<p><b>Centre of mass.</b> For a uniform triangle with vertices \((0,0),(1,0),(0,1)\) (area \(\frac12\)), \(\bar x=\frac{\iint x\,dA}{\text{area}}=\frac{\int_0^1x(1-x)dx}{1/2}=\frac{1/6}{1/2}=\frac13\). The same formula gives the mean of a variable under a joint density.</p>

<h3>3. Polar coordinates and the Jacobian</h3>
<p>A change of variables \((x,y)=T(u,v)\) turns \(dx\,dy\) into \(|J|\,du\,dv\), where \(J=\det\frac{\partial(x,y)}{\partial(u,v)}\) is the local area-scaling factor. For polar coordinates \(x=r\cos\theta\), \(y=r\sin\theta\): \(J=r\). So \(\iint f\,dA=\iint f(r\cos\theta,r\sin\theta)\,r\,dr\,d\theta\). For the volume under \(z=x^2+y^2\) over the unit disc: \(\int_0^{2\pi}\int_0^1r^2\cdot r\,dr\,d\theta=2\pi\cdot\frac14=\frac\pi2\). For an ellipse \(\frac{x^2}{a^2}+\frac{y^2}{b^2}\le1\), set \(x=ar\cos\theta\), \(y=br\sin\theta\), \(J=abr\), and the area is \(ab\int_0^{2\pi}\int_0^1r\,dr\,d\theta=\pi ab\).</p>
<p><b>Triple integrals.</b> Spherical coordinates have \(J=\rho^2\sin\varphi\). The volume of a ball of radius \(R\) is \(\int_0^{2\pi}\int_0^\pi\int_0^R\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta=2\pi\cdot2\cdot\frac{R^3}3=\frac{4\pi R^3}3\); for \(R=2\) this is \(\frac{32\pi}3=33.51\). Cylindrical coordinates have \(J=r\).</p>

<h3>4. The Gaussian integral, proved</h3>
<p>The integral \(I=\int_{-\infty}^\infty e^{-x^2}dx\) has no elementary antiderivative, yet \(I^2=\iint_{\mathbb R^2}e^{-(x^2+y^2)}dA\) is easy in polar form: \(\int_0^{2\pi}\int_0^\infty e^{-r^2}r\,dr\,d\theta=2\pi\cdot\frac12=\pi\). So \(I=\sqrt\pi\), and rescaling gives \(\int e^{-x^2/2}dx=\sqrt{2\pi}\). This is the origin of the \(\frac1{\sqrt{2\pi}}\) in the normal density: it makes the total probability 1. The trick, squaring a one-dimensional integral to make it two-dimensional, is typical.</p>

<h3>5. A linear change of variables, and densities of transformed variables</h3>
<p>Let \(u=x+y\), \(v=x-y\). Then \(x=\frac{u+v}2\), \(y=\frac{u-v}2\) and \(J=\det\begin{pmatrix}\frac12&\frac12\\\frac12&-\frac12\end{pmatrix}=-\frac12\), so \(dx\,dy=\frac12\,du\,dv\). The diamond \(|x|+|y|\le1\) has \(\max(|u|,|v|)\le1\), a square of side 2 and area 4, so the diamond's area is \(4\cdot\frac12=2\), as geometry confirms. The same Jacobian idea transforms probability densities. If \(X\sim N(\mu,\sigma^2)\) and \(Y=e^X\), then the density of \(Y\) is \(p_Y(y)=\frac{p_X(\ln y)}{y}\): the factor \(\frac1y=\frac{dx}{dy}\) is the one-dimensional Jacobian. This is the lognormal density used for stock prices. Its mean is \(E[Y]=e^{\mu+\sigma^2/2}\) (the completing-the-square computation from the integration lesson), which exceeds \(e^\mu\), the median. For \(\mu=0\), \(\sigma=0.2\) the mean is 1.0202.</p>
<h3>6. Quant connection: joint probabilities and expectations</h3>
<p>For a joint density \(p(x,y)\), \(P((X,Y)\in R)=\iint_Rp\,dA\) and \(E[g(X,Y)]=\iint g\,p\,dA\). <b>Order of default times.</b> If two independent exponential clocks have rates \(\lambda_1=1\) and \(\lambda_2=2\), then \(P(X<Y)=\int_0^\infty\int_x^\infty e^{-x}\cdot2e^{-2y}\,dy\,dx=\int_0^\infty e^{-3x}dx=\frac13=\frac{\lambda_1}{\lambda_1+\lambda_2}\). <b>The maximum of two normals.</b> For independent standard normals, \(\max(X,Y)=\frac{X+Y}2+\frac{|X-Y|}2\). Since \(X-Y\sim N(0,2)\) has \(E|X-Y|=\frac2{\sqrt\pi}\), we get \(E[\max]=\frac1{\sqrt\pi}=0.5642\): the expected best of two independent strategy returns exceeds the mean by about 0.56 standard deviations, a first taste of selection bias. <b>Correlated normals.</b> For a standard bivariate normal with correlation \(\rho\), \(P(X>0,Y>0)=\frac14+\frac{\arcsin\rho}{2\pi}\); at \(\rho=0.5\) this is \(\frac14+\frac1{12}=\frac13\), against \(\frac14\) for independent variables. Positive correlation makes joint events more likely, which is the effect that copula models for credit try to capture.</p>

<h3>Common mistakes</h3>
<p>Forgetting the Jacobian (the extra \(r\) in polar coordinates). Using constant limits for a non-rectangular region. Switching the order without redrawing the region. Using the polar form for a region that is not rotationally natural. Using \(J\) instead of \(|J|\): areas and volumes are never negative, so a negative determinant (as for the swap \(u=x+y\), \(v=x-y\)) only records a reversal of orientation.</p>

<h3>Habits to build</h3>
<p>Sketch the region and label curves. Choose the order or coordinate system that makes the limits constant or the integrand integrable. State the Jacobian explicitly. Check with a simple case, such as integrating \(1\) to get an area or volume you already know.</p>`,
practice: [
[r`Evaluate \(\int_0^2\int_0^1(x+y)\,dy\,dx\).`, r`Inner: \(x+\frac12\). Outer: \(\int_0^2(x+\frac12)dx=2+1=3\).`],
[r`Evaluate \(\iint_Rxy\,dA\) over the triangle \(0\le y\le x\le1\).`, r`\(\int_0^1x\cdot\frac{x^2}{2}dx=\frac18\).`],
[r`Evaluate \(\int_0^1\int_x^1e^{y^2}dy\,dx\) by reversing the order.`, r`The region is \(0\le x\le y\le1\). \(\int_0^1ye^{y^2}dy=\frac{e-1}2\approx0.859\).`],
[r`Find the volume under \(z=x^2+y^2\) above the unit disc.`, r`Polar: \(\int_0^{2\pi}\int_0^1r^3dr\,d\theta=\frac\pi2\).`],
[r`Find the area of the ellipse \(\frac{x^2}{4}+\frac{y^2}{9}\le1\) using \(x=2r\cos\theta\), \(y=3r\sin\theta\).`, r`\(J=6r\). Area \(=6\int_0^{2\pi}\int_0^1r\,dr\,d\theta=6\pi\) (that is \(\pi ab\) with \(a=2,b=3\)).`],
[r`Find the volume of a ball of radius 2.`, r`\(\frac43\pi(2)^3=\frac{32\pi}3\approx33.51\).`],
[r`Prove \(\int_{-\infty}^\infty e^{-x^2}dx=\sqrt\pi\).`, r`\(I^2=\int_0^{2\pi}\int_0^\infty e^{-r^2}r\,dr\,d\theta=2\pi\cdot\frac12=\pi\), so \(I=\sqrt\pi\) (positive root).`],
[r`Find the \(x\)-coordinate of the centre of mass of the uniform triangle with vertices \((0,0),(1,0),(0,1)\).`, r`\(\iint x\,dA=\int_0^1x(1-x)dx=\frac16\), area \(\frac12\), so \(\bar x=\frac13\).`],
[r`Two independent exponential waiting times have rates 1 and 2. Find the probability that the first (rate 1) occurs before the second.`, r`\(\int_0^\infty e^{-x}e^{-2x}dx=\frac13\).`],
[r`If \(X,Y\) are independent standard normals, find \(E[\max(X,Y)]\).`, r`Use \(\max=\frac{X+Y}2+\frac{|X-Y|}2\); \(E|X-Y|=\frac2{\sqrt\pi}\); so \(E[\max]=\frac1{\sqrt\pi}\approx0.564\).`],
[r`A standard bivariate normal has correlation 0.5. Find \(P(X>0,Y>0)\).`, r`\(\frac14+\frac{\arcsin0.5}{2\pi}=\frac14+\frac1{12}=\frac13\).`],
],
};
