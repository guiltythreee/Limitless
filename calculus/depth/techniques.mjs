/** Deep-dive for "Techniques of integration": substitution, parts, partial fractions, trig substitution, Gaussian moments. */
const r = String.raw;
export default {
html: r`
<h3>1. Substitution: the chain rule backwards</h3>
<p>If an integrand looks like \(f(g(x))\,g'(x)\), set \(u=g(x)\), \(du=g'(x)\,dx\) and integrate \(\int f(u)\,du\). For definite integrals, change the limits with the variable. Example: \(\int_0^{\sqrt{\pi/2}}2x\cos(x^2)\,dx\), with \(u=x^2\), \(du=2x\,dx\), limits \(0\to\frac\pi2\): \(\int_0^{\pi/2}\cos u\,du=1\). Another: \(\int_0^1\frac{x}{x^2+1}dx=\frac12\ln(x^2+1)\Big|_0^1=\frac12\ln2\). The test for a good substitution is that the leftover \(x\)-factors are exactly the \(du\); if they are not, try something else.</p>

<h3>2. Integration by parts: the product rule backwards</h3>
<p>From \((uv)'=u'v+uv'\): \(\int u\,dv=uv-\int v\,du\). Choose \(u\) to be the part that becomes simpler when differentiated, and \(dv\) the part you can integrate. A rough priority for \(u\): logarithms, inverse trig, algebraic (powers of \(x\)), trig, exponentials. Examples: \(\int_0^1xe^x\,dx\): \(u=x\), \(dv=e^xdx\) gives \([xe^x]_0^1-\int_0^1e^x=e-(e-1)=1\). \(\int_1^e\ln x\,dx\): \(u=\ln x\), \(dv=dx\) gives \([x\ln x]_1^e-\int_1^e1\,dx=e-(e-1)=1\). \(\int_1^2x\ln x\,dx=\left[\frac{x^2}2\ln x\right]_1^2-\int_1^2\frac x2dx=2\ln2-\frac34=0.6363\).</p>
<p><b>Repeated parts and the cyclic trick.</b> For \(I=\int e^x\sin x\,dx\), apply parts twice and the original integral reappears with a minus sign: \(I=e^x\sin x-e^x\cos x-I\), so \(I=\frac{e^x(\sin x-\cos x)}2\). Then \(\int_0^\pi e^x\sin x\,dx=\frac{1+e^\pi}2=12.07\).</p>

<h3>3. Partial fractions</h3>
<p>A rational function whose numerator has lower degree than its denominator is split into simple pieces. Factor the denominator, write one term for each factor (a repeated factor needs one term per power), solve for the constants. Example: \(\frac1{x^2-1}=\frac1{2}\left(\frac1{x-1}-\frac1{x+1}\right)\), so \(\int\frac{dx}{x^2-1}=\frac12\ln\left|\frac{x-1}{x+1}\right|+C\). Another: \(\frac1{x(x+1)}=\frac1x-\frac1{x+1}\), giving \(\int_1^2\frac{dx}{x(x+1)}=\ln\frac43=0.2877\). With a repeated factor, \(\frac1{x(x+1)^2}=\frac1x-\frac1{x+1}-\frac1{(x+1)^2}\). If the degree of the numerator is not smaller, divide first.</p>

<h3>4. Trigonometric integrals and substitutions</h3>
<p>For \(\sin^2x\) and \(\cos^2x\) use \(\sin^2x=\frac{1-\cos2x}2\): \(\int_0^\pi\sin^2x\,dx=\frac\pi2\). For an odd power of sine, keep one factor and convert the rest to cosine: \(\int_0^\pi\sin^3x\,dx=\int(1-\cos^2x)\sin x\,dx=\frac43\). When \(\sqrt{a^2-x^2}\) appears, substitute \(x=a\sin\theta\); when \(a^2+x^2\) appears, use \(x=a\tan\theta\). Example: \(\int_0^1\sqrt{1-x^2}\,dx\) with \(x=\sin\theta\) becomes \(\int_0^{\pi/2}\cos^2\theta\,d\theta=\frac\pi4\), the area of a quarter circle. And \(\int_0^2\frac{dx}{x^2+4}=\frac12\arctan\frac x2\Big|_0^2=\frac\pi8\).</p>

<h3>5. Choosing a method</h3>
<p>Try in this order: simplify algebraically; substitute; use parts if the integrand is a product of different types; use partial fractions for rational functions; use trigonometric substitution for square roots of quadratics. If none works, an antiderivative may not exist in closed form, and a numerical method takes over. Always verify an antiderivative by differentiating it.</p>

<h3>6. Completing the square and reduction formulas</h3>
<p>For a quadratic that does not factor, complete the square and then use an arctangent: \(x^2+2x+5=(x+1)^2+4\), so \(\int_0^1\frac{dx}{x^2+2x+5}=\frac12\left[\arctan\frac{x+1}2\right]_0^1=\frac12(\arctan1-\arctan\frac12)=0.1609\). For integrals with a parameter \(n\), parts produces a <b>reduction formula</b>. Let \(I_n=\int_0^\infty x^ne^{-x}dx\). Parts with \(u=x^n\) gives \(I_n=nI_{n-1}\), and \(I_0=1\), so \(I_n=n!\). In particular \(I_3=6\). This is the gamma function, \(\Gamma(n+1)=n!\), which appears in the moments of exponential and gamma distributions.</p>
<h3>7. Quant connection: the normal distribution by integration</h3>
<p>The standard normal density is \(\varphi(x)=\frac1{\sqrt{2\pi}}e^{-x^2/2}\). Its mean is \(\int x\varphi(x)\,dx=0\), since the integrand is odd. Its variance uses parts with \(u=x\), \(dv=xe^{-x^2/2}dx\), \(v=-e^{-x^2/2}\): \(\int_{-\infty}^\infty x^2e^{-x^2/2}dx=\left[-xe^{-x^2/2}\right]+\int e^{-x^2/2}dx=0+\sqrt{2\pi}\). Dividing by \(\sqrt{2\pi}\) gives variance 1. The same parts idea gives \(\varphi'(x)=-x\varphi(x)\), a fact used when differentiating Black–Scholes prices. Gamma-function integrals such as \(\int_0^\infty x^2e^{-x}dx=2\) follow by applying parts twice.</p>
<p><b>Completing the square inside an exponent.</b> The key quant integral is \(E[e^{\sigma Z}]=\int\frac1{\sqrt{2\pi}}e^{\sigma x-x^2/2}dx\). Write \(\sigma x-\frac{x^2}2=-\frac{(x-\sigma)^2}2+\frac{\sigma^2}2\). The remaining integrand is a normal density centred at \(\sigma\), which integrates to 1, so \(E[e^{\sigma Z}]=e^{\sigma^2/2}\). For \(\sigma=0.2\) this is \(1.0202\). This is why a lognormal stock price \(S_0e^{\mu T+\sigma\sqrt TZ}\) has mean \(S_0e^{(\mu+\sigma^2/2)T}\), and why the \(-\sigma^2/2\) correction appears in geometric Brownian motion.</p>

<h3>Worked example: a full solution, start to finish</h3>
<p>Evaluate \(\int_0^1\frac{x^3}{\sqrt{1+x^2}}\,dx\). The square root suggests \(u=1+x^2\), \(du=2x\,dx\). Write \(x^3\,dx=x^2\cdot x\,dx=(u-1)\frac{du}2\). Limits: \(x=0\to u=1\), \(x=1\to u=2\). The integral becomes \(\frac12\int_1^2\frac{u-1}{\sqrt u}\,du=\frac12\int_1^2\left(u^{1/2}-u^{-1/2}\right)du=\frac12\left[\frac23u^{3/2}-2u^{1/2}\right]_1^2\). At 2: \(\frac23\cdot2.8284-2\cdot1.4142=1.8856-2.8284=-0.9428\). At 1: \(\frac23-2=-1.3333\). The difference is \(0.3905\), and half of it is \(0.1953\). Exact form: \(\frac{2-\sqrt2}{3}=0.1953\). A quick numerical check with Simpson's rule agrees, which is the habit worth keeping: <b>every analytic answer should survive a numerical sanity check</b>.</p>

<h3>Habits to build</h3>
<p>Write down which technique you are using and what \(u\) is. Change limits when you substitute. Differentiate your answer to check. When an integral appears again on the right-hand side, solve for it algebraically.</p>`,
practice: [
[r`Evaluate \(\int_0^{\sqrt{\pi/2}}2x\cos(x^2)\,dx\).`, r`\(u=x^2\): \(\int_0^{\pi/2}\cos u\,du=1\).`],
[r`Evaluate \(\int_0^1xe^x\,dx\).`, r`Parts: \([xe^x]_0^1-\int_0^1e^xdx=e-(e-1)=1\).`],
[r`Evaluate \(\int_1^e\ln x\,dx\).`, r`Parts with \(u=\ln x\): \([x\ln x-x]_1^e=(e-e)-(0-1)=1\).`],
[r`Find \(\int\frac{dx}{x^2-1}\).`, r`\(\frac12\ln\left|\frac{x-1}{x+1}\right|+C\), using \(\frac1{x^2-1}=\frac12\left(\frac1{x-1}-\frac1{x+1}\right)\).`],
[r`Evaluate \(\int_1^2\frac{dx}{x(x+1)}\).`, r`\(\ln\frac x{x+1}\Big|_1^2=\ln\frac23-\ln\frac12=\ln\frac43\approx0.2877\).`],
[r`Evaluate \(\int_0^\pi\sin^2x\,dx\).`, r`\(\frac12\int_0^\pi(1-\cos2x)dx=\frac\pi2\).`],
[r`Evaluate \(\int_0^\pi e^x\sin x\,dx\).`, r`Parts twice and the cyclic trick: \(\frac{e^x(\sin x-\cos x)}2\Big|_0^\pi=\frac{e^\pi+1}2\approx12.07\).`],
[r`Evaluate \(\int_0^1\sqrt{1-x^2}\,dx\) by a substitution, and interpret it.`, r`\(x=\sin\theta\) gives \(\int_0^{\pi/2}\cos^2\theta d\theta=\frac\pi4\), the area of a quarter of the unit disc.`],
[r`Evaluate \(\int_0^2\frac{dx}{x^2+4}\).`, r`\(\frac12\arctan\frac x2\Big|_0^2=\frac\pi8\).`],
[r`Evaluate \(\int_1^2x\ln x\,dx\).`, r`Parts with \(u=\ln x\): \(2\ln2-\frac34\approx0.6363\).`],
[r`Show that a standard normal variable has variance 1, given \(\int e^{-x^2/2}dx=\sqrt{2\pi}\).`, r`Parts with \(u=x\), \(dv=xe^{-x^2/2}dx\): \(\int x^2e^{-x^2/2}dx=\left[-xe^{-x^2/2}\right]+\sqrt{2\pi}=\sqrt{2\pi}\). Dividing by \(\sqrt{2\pi}\) gives 1.`],
],
};
