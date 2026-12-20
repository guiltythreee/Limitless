/** Deep-dive for "Continuity": types of breaks, IVT and bisection, EVT, implied-volatility link, graded practice. */
const r = String.raw;
export default {
html: r`
<h3>1. Continuity as three checks</h3>
<p>A function \(f\) is continuous at \(a\) when all three hold: (i) \(f(a)\) exists, (ii) \(\lim_{x\to a}f(x)\) exists, (iii) the two are equal. Equivalently, in ε–δ form: for every \(\varepsilon>0\) there is \(\delta>0\) with \(|x-a|<\delta\Rightarrow|f(x)-f(a)|<\varepsilon\). Compare this with the limit definition: the only difference is that \(x=a\) is allowed and the target value is \(f(a)\) itself. A function is continuous on a set when it is continuous at every point of it.</p>
<p>Sums, products, quotients (where the denominator is nonzero) and compositions of continuous functions are continuous. This follows directly from the limit laws, and it is why polynomials, \(e^x\), \(\sin x\), \(\cos x\), \(\ln x\) (for \(x>0\)) and everything built from them are continuous on their domains.</p>

<h3>2. A catalogue of discontinuities</h3>
<p><b>Removable.</b> \(f(x)=\frac{x^2-1}{x-1}\) at \(x=1\): the limit is 2 but \(f(1)\) is undefined. Define \(f(1)=2\) and the hole is repaired.</p>
<p><b>Jump.</b> The floor function \(\lfloor x\rfloor\) at an integer: the left limit is one less than the right limit. In finance, a stock that gaps from 100 to 92 overnight is a jump in the price path, and it is exactly what continuous models cannot capture.</p>
<p><b>Infinite.</b> \(\frac1x\) at 0, where the function blows up.</p>
<p><b>Oscillating.</b> \(\sin(1/x)\) at 0: no limit exists at all, although the function stays bounded.</p>
<p><b>Making a piecewise function continuous.</b> Let \(f(x)=ax+1\) for \(x\le2\) and \(f(x)=x^2-b\) for \(x>2\). Matching the two sides at \(x=2\) requires \(2a+1=4-b\). One equation, two unknowns: pick \(a=1\) and you need \(b=1\). If we also demand a smooth join (equal slopes, \(a=2x|_{x=2}=4\)), then \(a=4\) and \(b=4-9=-5\). Continuity fixes the values; smoothness fixes the slopes.</p>

<h3>3. The Intermediate Value Theorem (IVT)</h3>
<p><b>Statement.</b> If \(f\) is continuous on \([a,b]\) and \(y\) lies between \(f(a)\) and \(f(b)\), then \(f(c)=y\) for some \(c\in[a,b]\). In words: a continuous function cannot skip a value. Its graph can be drawn without lifting the pen.</p>
<p><b>Why it is true (the bisection argument).</b> Suppose \(f(a)<0<f(b)\). Look at the midpoint \(m\). If \(f(m)=0\) we are done. Otherwise, one of the two halves still has a sign change; keep it. Repeat. The intervals shrink to a single point \(c\), and continuity forces \(f(c)\le0\) (as a limit of negative values) and \(f(c)\ge0\) (as a limit of positive values), so \(f(c)=0\). This argument is not only a proof but an algorithm.</p>
<p><b>Worked example.</b> Show \(x^3+x-1=0\) has a root in \([0,1]\) and locate it. Here \(f(0)=-1<0\) and \(f(1)=1>0\), so a root exists. Bisection: \(m=0.5\), \(f=-0.375\) (root is in \([0.5,1]\)); \(m=0.75\), \(f=0.172\) (\([0.5,0.75]\)); \(m=0.625\), \(f=-0.131\) (\([0.625,0.75]\)); \(m=0.6875\), \(f=0.0125\) (\([0.625,0.6875]\)); \(m=0.65625\), \(f=-0.0611\); \(m=0.671875\), \(f=-0.0248\). After 6 steps the root is in \([0.671875,0.6875]\), and the true root is 0.682328. Each step halves the interval, so \(n\) steps give accuracy \((b-a)/2^n\). To reach 6 decimal places from an interval of length 1, you need \(2^{-n}<10^{-6}\), i.e. \(n\ge20\).</p>
<p><b>The hypotheses matter.</b> \(f(x)=\frac{1}{x}\) takes values \(-1\) at \(x=-1\) and \(1\) at \(x=1\) but never 0, because it is not continuous on \([-1,1]\).</p>

<h3>4. The Extreme Value Theorem (EVT)</h3>
<p>A continuous function on a <b>closed, bounded</b> interval \([a,b]\) attains a maximum and a minimum. Both conditions matter. \(f(x)=x\) on \((0,1)\) has neither a maximum nor a minimum (the endpoints are not included). \(f(x)=\frac1x\) on \((0,1]\) is continuous, but it is unbounded above. This theorem is what guarantees that “find the maximum” problems on closed intervals have answers, and it is the foundation of optimisation in the next lesson.</p>

<h3>5. Fixed points: an IVT application that powers iteration</h3>
<p>A <b>fixed point</b> of \(g\) is a number with \(g(x)=x\). If \(g\) is continuous on \([a,b]\) and maps \([a,b]\) into itself, a fixed point exists: define \(h(x)=g(x)-x\). Then \(h(a)=g(a)-a\ge0\) and \(h(b)=g(b)-b\le0\), so the IVT gives a zero of \(h\). For \(g=\cos\) on \([0,1]\) the fixed point is 0.739085. Repeatedly applying \(g\) from \(x_0=1\) gives 0.5403, 0.8576, 0.6543, 0.7935, 0.7014, 0.7640, 0.7221, 0.7504, and so on: the values alternate above and below the fixed point and close in on it. Iteration of this kind converges when \(|g'|<1\) near the fixed point; it is the idea behind many numerical solvers and behind the long-run (steady-state) value of a mean-reverting process.</p>

<h3>6. Discontinuities in markets</h3>
<p>Real prices are not continuous. Earnings announcements, overnight gaps and halts produce jumps, so a hedge that works for small continuous moves (delta hedging) leaves a residual after a jump. Models that allow jumps add a separate term for them. Continuity is therefore not a technicality but a modelling assumption: whenever a method says “continuous path”, ask what happens when the price jumps. Bid–ask prices are also discrete, since quotes live on a tick grid, so even “smooth” price processes are approximations.</p>
<h3>7. Quant connection: finding implied volatility by bisection</h3>
<p>A trader sees an at-the-money one-year call (spot 100, strike 100, zero interest) quoted at 10. The Black–Scholes price is a continuous, increasing function of volatility \(\sigma\): at \(\sigma=0.20\) it is 7.9656, at \(\sigma=0.40\) it is 15.852. Since 10 lies between 7.97 and 15.85, the IVT guarantees a \(\sigma\) between 0.20 and 0.40 matching the quote. Strictly increasing means the solution is unique. Bisect on \(\sigma\in[0.1,0.4]\): the midpoint 0.25 gives 9.9476 (too low, so \(\sigma\) is in \([0.25,0.4]\)); 0.325 gives 12.909 (too high); 0.2875 gives 11.430 (too high); 0.26875 gives 10.689 (too high); 0.2594 gives 10.319; 0.2547 gives 10.133; 0.2523 gives 10.040; 0.2512 gives 9.994. After eight halvings we are bracketing \(\sigma\approx0.2513\). Real trading systems use faster methods (Newton, covered later), but bisection never fails when a sign change is bracketed, which is why it is the fallback.</p>

<h3>Habits to build</h3>
<p>To prove continuity, check the three conditions. To prove a root exists, find two points with opposite signs and cite the IVT, mentioning continuity. To find it, bisect. For a maximum on a closed interval, cite the EVT before searching.</p>`,
practice: [
[r`Classify the discontinuity of \(f(x)=\frac{x^2-9}{x-3}\) at \(x=3\) and say how to repair it.`, r`Removable: \(f(x)=x+3\) for \(x\ne3\), so the limit is 6. Define \(f(3)=6\).`],
[r`Find \(k\) so that \(f(x)=\begin{cases}kx+2 & x\le1\\ x^2+k & x>1\end{cases}\) is continuous at 1.`, r`Left value \(k+2\). Right limit \(1+k\). Equating gives \(k+2=1+k\), which is impossible. No value of \(k\) works: the jump of size 1 is independent of \(k\).`],
[r`Find \(a,b\) so that \(f(x)=ax+1\) for \(x\le2\), \(x^2-b\) for \(x>2\) is continuous and has equal slopes at 2.`, r`Continuity: \(2a+1=4-b\). Equal slopes: \(a=2\cdot2=4\). Then \(b=4-9=-5\).`],
[r`Show \(x^3+x-1=0\) has a root in \([0,1]\) and find the interval after one bisection step.`, r`\(f(0)=-1\), \(f(1)=1\), \(f\) is continuous, so the IVT gives a root. At 0.5, \(f=-0.375<0\), so the root is in \([0.5,1]\).`],
[r`How many bisection steps guarantee error below \(10^{-3}\) starting from an interval of length 1?`, r`Need \(2^{-n}<10^{-3}\), i.e. \(n>\log_2 1000\approx9.97\). So \(n=10\) steps.`],
[r`Prove that \(\cos x=x\) has a solution in \([0,1]\).`, r`Let \(g(x)=\cos x-x\), continuous. \(g(0)=1>0\) and \(g(1)=\cos1-1\approx-0.46<0\). By the IVT there is a root in \([0,1]\).`],
[r`Give an example of a continuous function on \((0,1]\) with no maximum, and explain which EVT hypothesis fails.`, r`\(f(x)=\frac1x\) is continuous on \((0,1]\) and unbounded above. The interval is not closed at 0, so the EVT does not apply.`],
[r`A function is continuous on \([1,5]\) with \(f(1)=-3\) and \(f(5)=8\). Must it take the value 4? The value 10? Explain.`, r`Yes for 4, since 4 lies between \(-3\) and 8 (IVT). Not necessarily for 10, which lies outside that range; the function may go above 8 in between, but nothing forces it to.`],
[r`Is \(f(x)=x\sin(1/x)\) for \(x\ne0\), \(f(0)=0\), continuous at 0? Justify.`, r`Yes. \(|x\sin(1/x)|\le|x|\to0=f(0)\), so by the squeeze theorem the limit equals \(f(0)\).`],
[r`The Black–Scholes price of a call is increasing in volatility. If \(C(0.2)=7.97\) and \(C(0.4)=15.85\), what does the IVT say about a market quote of 12, and what extra fact gives uniqueness?`, r`A volatility \(\sigma\in(0.2,0.4)\) with \(C(\sigma)=12\) exists because \(C\) is continuous. Uniqueness follows from \(C\) being strictly increasing.`],
],
};
