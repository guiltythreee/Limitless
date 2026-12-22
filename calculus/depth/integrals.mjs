/** Deep-dive for "Definite and indefinite integrals": Riemann sums, FTC proofs, numerical integration, discounting. */
const r = String.raw;
export default {
html: r`
<h3>1. Riemann sums: area as a limit, computed honestly</h3>
<p>Cut \([a,b]\) into \(n\) strips of width \(h=\frac{b-a}n\) and pick a sample point in each. The <b>left</b> sum uses the left endpoints, the <b>right</b> sum the right endpoints, the <b>midpoint</b> sum the centres. For \(f(x)=x^2\) on \([0,1]\) with \(n=4\): left \(=0.21875\), right \(=0.46875\), midpoint \(=0.328125\). The true area is \(\frac13=0.3333\). Because \(x^2\) is increasing, left sums underestimate and right sums overestimate, so the integral is trapped between them; the midpoint sum is much closer.</p>
<p><b>Getting the exact value.</b> With right endpoints \(x_i=i/n\): \(\sum_{i=1}^n\frac{i^2}{n^2}\cdot\frac1n=\frac{1}{n^3}\cdot\frac{n(n+1)(2n+1)}6=\frac{(n+1)(2n+1)}{6n^2}\). For \(n=10\) this is 0.385, for \(n=100\) it is 0.33835, and as \(n\to\infty\) it tends to \(\frac26=\frac13\). The sum formula \(\sum i^2=\frac{n(n+1)(2n+1)}6\) is the key; the Fundamental Theorem below saves us from doing this every time.</p>
<p><b>Which functions are integrable?</b> Every continuous function on \([a,b]\) is. So is a bounded function with finitely many jumps. A function such as “1 on rationals, 0 on irrationals” is not, because upper and lower sums never agree.</p>

<h3>2. The Fundamental Theorem of Calculus, with proofs</h3>
<p><b>Part 1.</b> If \(f\) is continuous, \(A(x)=\int_a^xf(t)\,dt\) satisfies \(A'(x)=f(x)\). Proof: \(A(x+h)-A(x)=\int_x^{x+h}f(t)\,dt\). On the small interval, \(f\) is between its minimum \(m_h\) and maximum \(M_h\), so the integral is between \(m_hh\) and \(M_hh\). Divide by \(h\): the difference quotient lies between \(m_h\) and \(M_h\), and both tend to \(f(x)\) by continuity. Squeeze.</p>
<p><b>Part 2.</b> If \(F'=f\), then \(\int_a^bf=F(b)-F(a)\). Proof: \(A\) and \(F\) have the same derivative, so by the Mean Value Theorem they differ by a constant. \(A(a)=0\), so \(A(b)=F(b)-F(a)\).</p>
<p><b>Chain-rule form.</b> \(\frac d{dx}\int_a^{g(x)}f(t)\,dt=f(g(x))\,g'(x)\). Example: \(\frac d{dx}\int_1^{x^2}\ln t\,dt=\ln(x^2)\cdot2x=4x\ln x\). Another: if \(\int_0^{x^2}f(t)\,dt=x^3\), differentiate: \(f(x^2)\cdot2x=3x^2\), so \(f(x^2)=\frac{3x}2\) and \(f(4)=f(2^2)=3\).</p>

<h3>3. Properties and averages</h3>
<p>Linearity, additivity over intervals, and \(\left|\int f\right|\le\int|f|\) hold. If \(f\le g\) then \(\int f\le\int g\). The <b>average value</b> of \(f\) on \([a,b]\) is \(\frac1{b-a}\int_a^bf\). For \(x^2\) on \([0,3]\): \(\frac13\cdot9=3\). The <b>Mean Value Theorem for integrals</b> says a continuous function actually takes its average at some \(c\): \(c^2=3\), \(c=\sqrt3\approx1.732\). Symmetry shortcuts: for odd \(f\), \(\int_{-a}^af=0\); for even \(f\), the integral is twice that over \([0,a]\). So \(\int_{-2}^2(x^3+x^2)\,dx=0+2\cdot\frac83=\frac{16}3\).</p>

<h3>4. Numerical integration</h3>
<p>Many integrands have no closed-form antiderivative (for example \(e^{-x^2}\)), so software uses sums. The <b>trapezoid rule</b> replaces each strip's top by a straight chord: \(T=h\left[\frac{f_0}2+f_1+\cdots+f_{n-1}+\frac{f_n}2\right]\), with error of order \(h^2\). <b>Simpson's rule</b> fits parabolas through three points: \(S=\frac h3\left[f_0+4f_1+2f_2+4f_3+\cdots+f_n\right]\) with \(n\) even, error of order \(h^4\). Test on \(\int_0^1e^x\,dx=e-1=1.718282\), \(n=4\): trapezoid gives 1.727222 (error 0.00894), Simpson gives 1.718319 (error \(3.7\times10^{-5}\)). Same number of function evaluations, about 240 times smaller error. Halving \(h\) divides the trapezoid error by about 4 and the Simpson error by about 16.</p>

<h3>5. Net change versus total change</h3>
<p>The integral of a rate is the <b>net change</b>: \(\int_a^bv(t)\,dt\) is displacement, not distance travelled. For \(v(t)=t^2-4t\) on \([0,5]\), which is negative on \((0,4)\) and positive on \((4,5)\): displacement \(=\int_0^5v\,dt=-\frac{25}3\), but distance \(=\int_0^5|v|\,dt=\frac{32}3+\frac73=13\). Split the integral at the sign change \(t=4\) whenever absolute values are involved. The same distinction separates the profit-and-loss of a strategy (net) from the total traded volume (gross).</p>

<h3>6. Monte Carlo integration</h3>
<p>If \(U\) is uniform on \([0,1]\), then \(\int_0^1g(x)\,dx=E[g(U)]\). Average \(g\) at \(n\) random points. The error is random with standard deviation \(\sigma_g/\sqrt n\), where \(\sigma_g^2=\mathrm{Var}(g(U))\). For \(g=e^x\): \(\sigma_g^2=\frac{e^2-1}2-(e-1)^2=0.2420\), so \(\sigma_g=0.492\). With \(n=10{,}000\) points the standard error is \(0.0049\); one run gave 1.7222 against the true 1.7183. To get one more digit you need 100 times more points, so Monte Carlo is slow in one dimension (Simpson wins), but its error does not depend on the dimension, which is why it dominates for pricing in many dimensions.</p>
<h3>7. Quant connection: discounting and expectations are integrals</h3>
<p>A continuous stream of cash paying 1 per year for \(T\) years, discounted at continuously compounded rate \(r\), has present value \(\int_0^Te^{-rt}\,dt=\frac{1-e^{-rT}}{r}\). For \(r=5\%\), \(T=10\): \(7.869\). As \(T\to\infty\) the value tends to \(\frac1r=20\), the continuous perpetuity. Likewise, for a random variable with density \(p(x)\), \(E[g(X)]=\int g(x)p(x)\,dx\). If a stock price at expiry is uniform on \([80,120]\) (density \(\frac1{40}\)), a call struck at 100 has expected payoff \(\int_{100}^{120}\frac{x-100}{40}\,dx=5\). Every price in quantitative finance is an integral of this type, which is why accurate numerical integration matters.</p>

<h3>Common mistakes</h3>
<p><b>Forgetting the sign below the axis:</b> \(\int_0^{2\pi}\sin x\,dx=0\), even though the area is not zero; use \(\int|\sin x|\,dx=4\) for total area. <b>Treating \(\int\frac1x\) as \(\frac{x^0}0\):</b> the power rule fails at \(n=-1\), where the answer is \(\ln|x|\). <b>Integrating across a singularity:</b> \(\int_{-1}^1\frac{dx}{x^2}\) is not \(-2\); the integrand is infinite at 0 and the integral diverges, which the Fundamental Theorem cannot see because \(F=-\frac1x\) is not continuous on \([-1,1]\). The FTC needs a continuous integrand on the interval. <b>Dropping the constant</b> in indefinite integrals, which matters as soon as an initial condition is given: if \(f'(x)=2x\) and \(f(1)=3\), then \(f(x)=x^2+2\).</p>

<h3>Habits to build</h3>
<p>Sketch the area and sign it. Use FTC Part 2 whenever an antiderivative is available, and check by differentiating it. For an unknown antiderivative, bound the integral with left and right sums, or compute it with Simpson. Always attach units, such as pounds per year times years.</p>`,
practice: [
[r`Compute the right Riemann sum for \(\int_0^2x\,dx\) with \(n=4\), and compare with the exact value.`, r`\(h=0.5\): \(0.5\,(0.5+1+1.5+2)=2.5\). Exact: 2. The right sum overestimates an increasing function by 0.5.`],
[r`Evaluate \(\int_0^2(3x^2+1)\,dx\).`, r`\([x^3+x]_0^2=8+2=10\).`],
[r`Find \(\frac d{dx}\int_1^{x^2}\ln t\,dt\) for \(x>0\).`, r`\(\ln(x^2)\cdot2x=4x\ln x\).`],
[r`Find the average value of \(x^2\) on \([0,3]\) and the point where it is attained.`, r`\(\frac13\int_0^3x^2dx=\frac13\cdot9=3\). \(c^2=3\), \(c=\sqrt3\).`],
[r`Evaluate \(\int_{-2}^{2}(x^3+x^2)\,dx\) using symmetry.`, r`The odd part \(x^3\) integrates to 0. The even part gives \(2\int_0^2x^2=2\cdot\frac83=\frac{16}3\).`],
[r`Use \(\sum i^2=\frac{n(n+1)(2n+1)}{6}\) to prove \(\int_0^1x^2dx=\frac13\) from right sums.`, r`The sum is \(\frac{(n+1)(2n+1)}{6n^2}=\frac{2n^2+3n+1}{6n^2}\to\frac26=\frac13\).`],
[r`If \(\int_0^{x^2}f(t)\,dt=x^3\) for \(x>0\), find \(f(4)\).`, r`Differentiate: \(f(x^2)\,2x=3x^2\), so \(f(x^2)=\frac{3x}{2}\). With \(x=2\): \(f(4)=3\).`],
[r`Apply the trapezoid rule with \(n=4\) to \(\int_0^1e^xdx\) and give the error.`, r`\(T=0.25\left[\frac{1}{2}+e^{0.25}+e^{0.5}+e^{0.75}+\frac{e}{2}\right]=1.7272\). Exact \(1.71828\), error \(\approx0.0089\). Simpson's rule with the same points gives 1.71832.`],
[r`Find the present value of a continuous income of 1 per year for 10 years at \(r=5\%\), and the perpetuity value.`, r`\(\frac{1-e^{-0.5}}{0.05}=7.869\). Perpetuity \(=\frac1{0.05}=20\).`],
[r`Find \(\frac d{dx}\int_0^xe^{-t^2}dt\) and say why you cannot write the integral in elementary terms.`, r`The derivative is \(e^{-x^2}\) by FTC Part 1. The antiderivative of \(e^{-x^2}\) is not an elementary function (it is the error function), so numerical integration is used.`],
[r`A stock at expiry is uniform on \([80,120]\). Find the expected payoff of a call struck at 100.`, r`\(\int_{100}^{120}\frac{x-100}{40}dx=\frac{1}{40}\cdot\frac{20^2}{2}=5\).`],
],
};
