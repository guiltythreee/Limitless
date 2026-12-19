/** Deep-dive for "Applications of derivatives": MVT, optimisation, Kelly, L'Hopital, Newton, convexity and Jensen. */
const r = String.raw;
export default {
html: r`
<h3>1. Rolle's theorem and the Mean Value Theorem (MVT)</h3>
<p><b>Rolle.</b> If \(f\) is continuous on \([a,b]\), differentiable on \((a,b)\), and \(f(a)=f(b)\), then \(f'(c)=0\) for some \(c\) in \((a,b)\). Reason: by the Extreme Value Theorem \(f\) has a maximum and a minimum on \([a,b]\). If both are at the endpoints, \(f\) is constant and \(f'=0\) everywhere. Otherwise one of them is at an interior point, and at an interior extremum the derivative must be 0 (Fermat's theorem: slopes on the two sides have opposite signs).</p>
<p><b>MVT.</b> If \(f\) is continuous on \([a,b]\) and differentiable on \((a,b)\), then \(f'(c)=\frac{f(b)-f(a)}{b-a}\) for some \(c\). Apply Rolle to \(g(x)=f(x)-\left[f(a)+\frac{f(b)-f(a)}{b-a}(x-a)\right]\), which subtracts the secant line so that \(g(a)=g(b)=0\). Geometrically, somewhere the tangent is parallel to the chord. If a car covers 120 km in 1.5 hours, at some instant its speed is exactly 80 km/h.</p>
<p><b>Consequences.</b> (1) If \(f'=0\) on an interval, \(f\) is constant there. (2) If \(f'>0\) on an interval, \(f\) is increasing, because \(f(y)-f(x)=f'(c)(y-x)>0\) for \(y>x\). (3) If \(f'=g'\), then \(f-g\) is constant, which is why antiderivatives are determined up to a constant.</p>

<h3>2. A reliable optimisation procedure</h3>
<p>(1) Write the quantity to optimise as a function of one variable, with its domain. (2) On a closed interval, the EVT guarantees a maximum and minimum exist; they occur at critical points (\(f'=0\) or \(f'\) undefined) or at endpoints. (3) Evaluate \(f\) at every candidate and compare. On an open domain, use the first derivative sign change or the second derivative test: \(f'(c)=0\) and \(f''(c)<0\) gives a local maximum; \(f''(c)>0\) a local minimum; \(f''(c)=0\) is inconclusive.</p>
<p><b>Worked example.</b> A rectangular pen against a wall uses 100 m of fence on three sides. With width \(x\), the area is \(A(x)=x(100-2x)\), \(0\le x\le50\). \(A'(x)=100-4x=0\) at \(x=25\), \(A''=-4<0\). \(A(25)=1250\), against \(A(0)=A(50)=0\). The best pen is 25 m by 50 m, which is 1250 m².</p>
<p><b>Curve sketching.</b> For \(f(x)=x^3-3x\): \(f'(x)=3x^2-3\) vanishes at \(x=\pm1\). \(f''(x)=6x\) is negative at \(-1\) (local maximum, \(f(-1)=2\)) and positive at 1 (local minimum, \(f(1)=-2\)). The sign of \(f''\) changes at 0, which is an inflection point where the curve switches from concave to convex.</p>

<h3>3. Quant connection: the Kelly fraction as an optimisation</h3>
<p>You repeatedly bet a fraction \(f\) of your wealth on a coin that wins with probability \(p\) and pays \(b\) per unit staked, losing the stake otherwise (\(q=1-p\)). After one bet, wealth is multiplied by \(1+bf\) or \(1-f\). The long-run growth rate per bet is \(g(f)=p\ln(1+bf)+q\ln(1-f)\), defined for \(0\le f<1\). Then \(g'(f)=\frac{pb}{1+bf}-\frac{q}{1-f}\). Setting it to zero gives \(pb(1-f)=q(1+bf)\), so \(f^*=\frac{pb-q}{b}\). Also \(g''(f)=-\frac{pb^2}{(1+bf)^2}-\frac{q}{(1-f)^2}<0\): \(g\) is concave, so the critical point is the global maximum.</p>
<p>For \(p=0.55\), \(b=1\): \(f^*=0.10\) and \(g(0.10)=0.005008\) per bet, about 0.5%. At \(f=0.20\), twice Kelly, the growth rate is \(-0.000138\): slightly negative. At \(f=0.30\) it is \(-0.0162\), and at \(f=0.40\) it is \(-0.0448\). Over-betting costs far more than under-betting, and doubling Kelly erases the entire edge. This asymmetry is a direct consequence of the concave shape. Practitioners often bet “half Kelly”.</p>

<h3>4. L'Hôpital's rule</h3>
<p>Suppose \(f(a)=g(a)=0\) (or both tend to \(\pm\infty\)), \(f,g\) are differentiable near \(a\), and \(\lim\frac{f'}{g'}\) exists. Then \(\lim\frac fg=\lim\frac{f'}{g'}\). Idea for the \(\frac00\) case: \(\frac{f(x)}{g(x)}=\frac{f(x)-f(a)}{g(x)-g(a)}\), and the Cauchy mean value theorem (the two-function version of the MVT) writes this as \(\frac{f'(c)}{g'(c)}\) for some \(c\) between \(a\) and \(x\); as \(x\to a\), \(c\to a\).</p>
<p><b>Examples.</b> \(\lim_{x\to0}\frac{e^x-1-x}{x^2}\): this is \(\frac00\). One application gives \(\frac{e^x-1}{2x}\), still \(\frac00\). A second gives \(\frac{e^x}{2}\to\frac12\). And \(\lim_{x\to\infty}\frac{\ln x}{x}=\lim\frac{1/x}{1}=0\).</p>
<p><b>Cautions.</b> The rule applies only to \(\frac00\) or \(\frac\infty\infty\); convert other forms first (\(x\ln x=\frac{\ln x}{1/x}\)). Check the limit of the derivative ratio exists, otherwise nothing is concluded. For \(\frac{x+\sin x}{x}\), the ratio \(\frac{1+\cos x}{1}\) has no limit as \(x\to\infty\), yet the original tends to 1. Do not differentiate the quotient; differentiate top and bottom separately.</p>

<h3>5. Newton's method</h3>
<p>To solve \(f(x)=0\), replace \(f\) by its tangent line at a guess \(x_n\) and take that line's root: \(x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}\). For \(\sqrt2\), use \(f(x)=x^2-2\): \(x_{n+1}=\frac12\left(x_n+\frac2{x_n}\right)\). Starting at 1: 1.5, 1.416667, 1.414216, 1.41421356, 1.4142135623731. The errors are 0.0858, 0.00245, \(2.1\times10^{-6}\), \(1.6\times10^{-12}\). Each error is about the square of the previous one (times a constant), so correct digits roughly double per step. This is called quadratic convergence, and it beats bisection by a wide margin. The price is risk: if \(f'(x_n)\) is near 0 the step is huge, and a poor start can diverge or cycle. Practical solvers combine Newton with a bisection safeguard on a bracketing interval.</p>

<h3>6. Convexity, Jensen's inequality and volatility drag</h3>
<p>If \(f''>0\) the curve lies above its tangents; this is convexity. <b>Jensen's inequality</b>: for convex \(f\), \(E[f(X)]\ge f(E[X])\); for concave \(f\) the inequality reverses. Why: take the tangent line at \(\mu=E[X]\), \(f(x)\ge f(\mu)+f'(\mu)(x-\mu)\), and take expectations; the last term vanishes.</p>
<p><b>Application.</b> Wealth is multiplied by \(1.5\) or \(0.5\) with equal chance. The average return is 0%, yet two periods, one up and one down, leave \(1.5\times0.5=0.75\): a 25% loss, or \(\sqrt{0.75}-1=-13.4\%\) per period. In general \(\ln\) is concave, so \(E[\ln(1+R)]\le\ln(1+E[R])\). For an asset following geometric Brownian motion with expected return \(\mu\) and volatility \(\sigma\), the long-run growth rate is \(\mu-\sigma^2/2\): with \(\mu=10\%\) and \(\sigma=20\%\) this is \(8\%\), not 10%. The 2% gap is the volatility drag, a direct consequence of concavity.</p>

<h3>Habits to build</h3>
<p>State the domain first. List every candidate (critical points and endpoints). Use the second derivative or sign changes to classify. Reduce other indeterminate forms to \(\frac00\) before using L'Hôpital. Before using Newton's method, plot or bracket the root.</p>`,
practice: [
[r`Show \(f(x)=x^3+x-1\) has exactly one real root. (Use the derivative.)`, r`\(f'(x)=3x^2+1>0\), so \(f\) is strictly increasing and crosses zero at most once; \(f(0)=-1<0<f(1)=1\) gives at least one. So exactly one.`],
[r`Verify the MVT for \(f(x)=x^2\) on \([1,4]\) and find \(c\).`, r`Chord slope \(\frac{16-1}{3}=5\). \(f'(c)=2c=5\Rightarrow c=2.5\in(1,4)\).`],
[r`Find the maximum and minimum of \(f(x)=x^3-3x\) on \([-2,3]\).`, r`Candidates: \(f(-2)=-2\), \(f(-1)=2\), \(f(1)=-2\), \(f(3)=18\). Maximum 18 at \(x=3\); minimum \(-2\) at \(x=-2\) and \(x=1\).`],
[r`A farmer has 200 m of fence to enclose a rectangle (all four sides). Maximise the area.`, r`Perimeter gives \(y=100-x\); \(A=x(100-x)\); \(A'=100-2x=0\Rightarrow x=50\). A 50 m square, area 2500 m².`],
[r`Evaluate \(\lim_{x\to0}\frac{e^x-1-x-x^2/2}{x^3}\).`, r`Three applications of L'Hôpital: \(\frac{e^x-1-x}{3x^2}\to\frac{e^x-1}{6x}\to\frac{e^x}{6}\to\frac16\).`],
[r`Evaluate \(\lim_{x\to0^+}x^x\).`, r`\(\ln x^x=x\ln x\to0\), so \(x^x\to e^0=1\).`],
[r`Do two Newton steps for \(x^3-2=0\) starting from \(x_0=1\).`, r`\(x_{n+1}=x_n-\frac{x_n^3-2}{3x_n^2}\). \(x_1=1-\frac{-1}{3}=1.3333\). \(x_2=1.3333-\frac{2.3704-2}{5.3333}=1.2639\). The true value is \(2^{1/3}=1.2599\).`],
[r`A bet wins with probability 0.6 at even money (\(b=1\)). Find the Kelly fraction and the growth rate at that fraction.`, r`\(f^*=(0.6-0.4)/1=0.2\). \(g=0.6\ln1.2+0.4\ln0.8=0.10939-0.08926=0.02014\) per bet, about 2%.`],
[r`For the bet in the previous question, compute the growth rate at \(f=0.4\) and comment.`, r`\(g(0.4)=0.6\ln1.4+0.4\ln0.6=0.20188-0.20433=-0.00245\). Twice Kelly gives a slightly negative growth rate: the edge is wiped out.`],
[r`Wealth rises 20% in one year and falls 20% the next. What is the net change and the average annual growth rate? Which inequality explains the difference from 0%?`, r`\(1.2\times0.8=0.96\), a 4% loss; per year \(\sqrt{0.96}-1=-2.02\%\). Jensen's inequality for the concave log: the geometric mean is below the arithmetic mean.`],
],
};
