/** Deep-dive for "Applications and improper integrals": area, volume, arc length, work, improper integrals, heavy tails. */
const r = String.raw;
export default {
html: r`
<h3>1. The slice-and-add method</h3>
<p>Every application of the integral follows one recipe: cut the object into thin pieces, write the size of a typical piece as \(g(x)\,dx\), and add up with \(\int g(x)\,dx\). The art is choosing the slicing direction and the formula for one slice. Draw the picture, label one slice, then integrate.</p>

<h3>2. Area between curves</h3>
<p>If \(f(x)\ge g(x)\) on \([a,b]\), the area is \(\int_a^b[f(x)-g(x)]\,dx\). First find where the curves meet. For \(y=x\) and \(y=x^2\): \(x=x^2\) at \(x=0,1\), and on \((0,1)\) the line is above, so the area is \(\int_0^1(x-x^2)\,dx=\frac12-\frac13=\frac16\). If the curves cross inside the interval, split it at the crossing, or integrate \(|f-g|\). Sometimes integrating with respect to \(y\) is simpler (when the region is bounded by \(x=h(y)\) curves).</p>

<h3>3. Volumes of revolution</h3>
<p><b>Discs (washers).</b> Rotating \(y=f(x)\) about the \(x\)-axis, a slice at \(x\) is a disc of area \(\pi f(x)^2\): \(V=\int_a^b\pi f(x)^2\,dx\). For \(y=x\) on \([0,2]\) (a cone): \(\int_0^2\pi x^2dx=\frac{8\pi}3\), which matches \(\frac13\pi r^2h=\frac13\pi\cdot4\cdot2\). If there is a hole, subtract the inner disc: \(\pi(R^2-r^2)\).</p>
<p><b>Shells.</b> Rotating the region under \(y=f(x)\) about the \(y\)-axis, a slice is a thin cylinder of radius \(x\), height \(f(x)\) and thickness \(dx\), with volume \(2\pi x f(x)\,dx\). For \(y=x^2\) on \([0,1]\): \(V=\int_0^12\pi x^3dx=\frac\pi2\). Shells are the natural choice when slicing parallel to the axis of rotation avoids solving for \(x\) in terms of \(y\).</p>

<h3>4. Arc length and work</h3>
<p>A tiny piece of curve has length \(\sqrt{dx^2+dy^2}=\sqrt{1+f'(x)^2}\,dx\) by Pythagoras, so \(L=\int_a^b\sqrt{1+f'(x)^2}\,dx\). For \(y=x^{3/2}\) on \([0,\frac43]\): \(f'=\frac32x^{1/2}\), \(1+f'^2=1+\frac94x\), and \(L=\int_0^{4/3}\sqrt{1+\frac94x}\,dx=\frac{8}{27}\left[(1+\frac94x)^{3/2}\right]_0^{4/3}=\frac{8}{27}(4^{3/2}-1)=\frac{8}{27}\cdot7=\frac{56}{27}\approx2.074\). <b>Work</b> is force times distance, and when the force varies, \(W=\int_a^bF(x)\,dx\). A spring with \(F=kx\) stretched from 0 to \(d\) takes work \(\frac12kd^2\).</p>

<h3>5. Improper integrals: infinite ranges and infinite integrands</h3>
<p>An integral over an unbounded interval is defined as a limit: \(\int_1^\infty f=\lim_{b\to\infty}\int_1^bf\). Likewise for a singular endpoint: \(\int_0^1f=\lim_{a\to0^+}\int_a^1f\). If the limit is finite the integral <b>converges</b>, otherwise it <b>diverges</b>.</p>
<p><b>The \(p\)-test.</b> \(\int_1^\infty\frac{dx}{x^p}\) converges exactly when \(p>1\) (its value is \(\frac1{p-1}\)); \(\int_0^1\frac{dx}{x^p}\) converges exactly when \(p<1\) (value \(\frac1{1-p}\)). Examples: \(\int_1^\infty x^{-2}dx=1\); \(\int_1^\infty x^{-1}dx=\lim\ln b=\infty\), divergent; \(\int_0^1x^{-1/2}dx=2\); \(\int_0^\infty e^{-2x}dx=\frac12\). The boundary case \(p=1\) diverges in both settings, which is surprising: the area is infinite although the height tends to 0.</p>
<p><b>Comparison test.</b> If \(0\le f\le g\) and \(\int g\) converges, so does \(\int f\); if \(\int f\) diverges, so does \(\int g\). For example \(\int_1^\infty\frac{2+\sin x}{x^2}dx\) converges, because \(0\le\frac{2+\sin x}{x^2}\le\frac{3}{x^2}\) and \(\int_1^\infty\frac3{x^2}dx=3\). Compare with a \(p\)-integral or an exponential, whose behaviour you know. The <b>limit comparison test</b> extends this: if \(\frac{f(x)}{g(x)}\to c\) with \(0<c<\infty\), then \(\int f\) and \(\int g\) converge or diverge together. So \(\int_1^\infty\frac{x+1}{x^3+5}dx\) converges, since the integrand behaves like \(\frac1{x^2}\).</p>

<h3>6. Densities: where integrals become probabilities</h3>
<p>A probability density \(p(x)\) must satisfy \(p\ge0\) and \(\int p=1\). Normalisation determines unknown constants: if \(p(x)=cx^{-3}\) on \([1,\infty)\), then \(c\int_1^\infty x^{-3}dx=\frac c2=1\), so \(c=2\). The cumulative distribution is \(F(x)=\int_1^x2t^{-3}dt=1-x^{-2}\), the median solves \(F=\frac12\), giving \(x=\sqrt2\), and the probability of exceeding 3 is \(3^{-2}=\frac19\). Here the mean \(\int_1^\infty x\cdot2x^{-3}dx=2\) exists but the variance does not, since \(\int x^2\cdot2x^{-3}dx=2\int\frac{dx}x\) diverges: the tail index is \(\alpha=2\), exactly on the boundary of the variance condition.</p>
<h3>7. Quant connection: moments, tails and expected payoffs</h3>
<p><b>Exponential waiting times.</b> With density \(\lambda e^{-\lambda x}\) on \(x\ge0\), the mean is \(\int_0^\infty x\lambda e^{-\lambda x}dx=\frac1\lambda\). For \(\lambda=2\) trades per second the mean wait is 0.5 s. This uses integration by parts and an improper integral.</p>
<p><b>Heavy tails.</b> The Pareto density \(\alpha x^{-\alpha-1}\) on \(x\ge1\) has mean \(\int_1^\infty x\cdot\alpha x^{-\alpha-1}dx=\alpha\int_1^\infty x^{-\alpha}dx\). By the \(p\)-test this converges only for \(\alpha>1\), where it equals \(\frac\alpha{\alpha-1}\); for \(\alpha=1.5\) the mean is 3. For \(\alpha\le1\) the mean does not exist. Heavy-tailed losses with \(\alpha\) close to 1 are why averages of extreme events are unstable and why “expected loss” can be meaningless. The variance requires \(\int x^2\cdot x^{-\alpha-1}dx\), which converges only for \(\alpha>2\). Whether a moment exists is exactly a question about the convergence of an improper integral.</p>
<p><b>Expected payoff.</b> A call payoff \((S-K)^+\) integrates only over the region \(S>K\); the improper upper limit is handled by the exponential decay of the density. That is the integral that produces the Black–Scholes formula.</p>

<h3>Common mistakes</h3>
<p>Using \(\pi f^2\) when the slice is a shell, or the reverse. Forgetting to subtract the inner radius in washers. Treating \(\int_{-1}^{1}\frac{dx}{x^2}\) as \(-2\): the integrand blows up at 0, so it is improper at an interior point and diverges. Declaring an improper integral convergent because the integrand tends to 0: \(\frac1x\to0\) yet \(\int_1^\infty\frac{dx}x=\infty\).</p>

<h3>Habits to build</h3>
<p>Draw the region and one slice. Name the variable of integration and its limits before writing any formula. For an improper integral, write the limit explicitly and evaluate it; never plug in \(\infty\) blindly. Sanity-check: a volume must be positive, and a cone should match \(\frac13\pi r^2h\).</p>`,
practice: [
[r`Find the area enclosed by \(y=x\) and \(y=x^2\).`, r`\(\int_0^1(x-x^2)dx=\frac12-\frac13=\frac16\).`],
[r`Find the volume when the region under \(y=x\), \(0\le x\le2\), is rotated about the \(x\)-axis. Check against the cone formula.`, r`\(\int_0^2\pi x^2dx=\frac{8\pi}{3}\). Cone: \(\frac13\pi(2)^2(2)=\frac{8\pi}3\). ✓`],
[r`Find the volume when the region under \(y=x^2\), \(0\le x\le1\), is rotated about the \(y\)-axis (use shells).`, r`\(\int_0^12\pi x\cdot x^2dx=2\pi\cdot\frac14=\frac\pi2\).`],
[r`Find the arc length of \(y=x^{3/2}\) for \(0\le x\le\frac43\).`, r`\(\int_0^{4/3}\sqrt{1+\frac94x}\,dx=\frac{56}{27}\approx2.074\).`],
[r`A spring needs force \(F=50x\) newtons at extension \(x\) metres. Find the work to stretch it from 0 to 0.2 m.`, r`\(\int_0^{0.2}50x\,dx=25(0.04)=1\) joule.`],
[r`Evaluate \(\int_1^\infty\frac{dx}{x^2}\).`, r`\(\lim_{b\to\infty}\left(1-\frac1b\right)=1\).`],
[r`Does \(\int_1^\infty\frac{dx}{x}\) converge? Justify.`, r`No. \(\int_1^b\frac{dx}{x}=\ln b\to\infty\). It is the borderline \(p=1\) case.`],
[r`Evaluate \(\int_0^1\frac{dx}{\sqrt x}\).`, r`\(\lim_{a\to0^+}2\sqrt x\Big|_a^1=2\).`],
[r`Decide whether \(\int_1^\infty\frac{dx}{x^2+1}\) converges and give a bound.`, r`It converges since \(\frac1{x^2+1}\le\frac1{x^2}\) and \(\int_1^\infty x^{-2}dx=1\). In fact its value is \(\frac\pi4\approx0.785<1\).`],
[r`Trades arrive as a Poisson process with rate 2 per second. Find the mean waiting time using the density \(2e^{-2x}\).`, r`\(\int_0^\infty x\cdot2e^{-2x}dx=\frac12\) second.`],
[r`A loss variable has Pareto density \(\alpha x^{-\alpha-1}\), \(x\ge1\). For which \(\alpha\) does the mean exist, and what is it for \(\alpha=1.5\)?`, r`The mean is \(\alpha\int_1^\infty x^{-\alpha}dx\), convergent iff \(\alpha>1\), equal to \(\frac\alpha{\alpha-1}\). For \(\alpha=1.5\): \(3\).`],
[r`A stock at expiry is uniform on \([80,120]\). Find the expected payoff of a call with strike 100, and of a put with strike 100.`, r`Call: \(\int_{100}^{120}\frac{x-100}{40}dx=5\). Put: \(\int_{80}^{100}\frac{100-x}{40}dx=5\). They are equal because the mean 100 equals the strike (put–call parity with zero rate).`],
],
};
