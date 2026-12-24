/** Deep-dive for "Functions and limits": proofs, technique, growth rates, quant link, graded practice. */
const r = String.raw;
export default {
html: r`
<h3>1. The ε–δ definition, read slowly</h3>
<p>The statement \(\lim_{x\to a}f(x)=L\) means: <b>for every</b> \(\varepsilon>0\) <b>there is</b> a \(\delta>0\) such that \(0<|x-a|<\delta\) implies \(|f(x)-L|<\varepsilon\). The order of the quantifiers is the whole idea. The tolerance \(\varepsilon\) is chosen first, by an adversary, and \(\delta\) may depend on it. The condition \(0<|x-a|\) excludes \(x=a\), so the value \(f(a)\) never matters.</p>
<p><b>A proof where \(\delta\) needs care.</b> Show \(\lim_{x\to3}x^2=9\). The error is \(|x^2-9|=|x-3|\,|x+3|\). The factor \(|x-3|\) is the one we control, but \(|x+3|\) can grow. Fix this by first insisting \(|x-3|<1\). Then \(2<x<4\), so \(|x+3|<7\), and the error is less than \(7|x-3|\). To make that smaller than \(\varepsilon\) we need \(|x-3|<\varepsilon/7\). Take \(\delta=\min(1,\varepsilon/7)\). Both requirements hold, so \(|x^2-9|<7\cdot\varepsilon/7=\varepsilon\).</p>
<p>The habit to learn is: <i>factor the error as (small thing you control) × (thing you can bound)</i>, bound the second factor on a first window, then choose \(\delta\) as a minimum.</p>
<p><b>How to show a limit does not exist.</b> Exhibit two ways of approaching \(a\) that give different answers. For \(\sin(1/x)\), take \(x_n=\frac{1}{n\pi}\to0\), where \(\sin(1/x_n)=0\) always, and \(y_n=\frac{1}{2n\pi+\pi/2}\to0\), where \(\sin(1/y_n)=1\) always. Two sequences, two limits (0 and 1), so no single limit \(L\) can exist.</p>

<h3>2. The limit laws and why they are safe</h3>
<p>If \(\lim f=L\) and \(\lim g=M\) then the limit of \(f+g\) is \(L+M\), of \(fg\) is \(LM\), of \(f/g\) is \(L/M\) provided \(M\ne0\), and of \(cf\) is \(cL\). The product law is the one that needs a real argument: \(|fg-LM|=|f(g-M)+M(f-L)|\le|f||g-M|+|M||f-L|\). Near \(a\), \(|f|\) is bounded (it is close to \(L\)), and each of the other two terms can be made as small as we like. Everything else in this lesson is built from these laws, which is why <b>direct substitution works for polynomials and rational functions</b>: each is assembled from \(x\) and constants by sums, products and quotients.</p>
<p><b>Composition.</b> If \(\lim_{x\to a}g(x)=b\) and \(f\) is <i>continuous</i> at \(b\), then \(\lim f(g(x))=f(b)\). Continuity is a sufficient condition, not a necessary one in every individual case. To see why it matters, take \(g(x)=x\) as \(x\to0\), and define \(f(0)=0\) but \(f(y)=1\) for every \(y\ne0\). Then \(g(x)\to0\), while \(f(g(x))=1\) for every \(x\ne0\), so \(\lim_{x\to0}f(g(x))=1\ne f(0)=0\). The composition limit fails because the outer function is discontinuous at the limiting inner value.</p>

<h3>3. The squeeze theorem in action: why \(\sin x/x\to1\)</h3>
<p>Draw the unit circle with a small angle \(x\) in radians, \(0<x<\pi/2\). Three areas are nested: the triangle with sides 1, 1 and angle \(x\) has area \(\frac12\sin x\); the circular sector has area \(\frac12x\); the larger right triangle touching the circle has area \(\frac12\tan x\). Hence \(\sin x<x<\tan x\). Dividing by \(\sin x\) and inverting gives \(\cos x<\frac{\sin x}{x}<1\). As \(x\to0^+\), \(\cos x\to1\), so the middle term is squeezed to 1. Both sides use the evenness of \(\frac{\sin x}{x}\), so the two-sided limit is 1.</p>
<p>Two consequences are used constantly. First, \(\frac{1-\cos x}{x}=\frac{\sin^2x}{x(1+\cos x)}=\frac{\sin x}{x}\cdot\frac{\sin x}{1+\cos x}\to1\cdot0=0\). Second, \(\frac{1-\cos x}{x^2}=\frac{\sin^2 x}{x^2(1+\cos x)}\to\frac12\). Numerically, at \(x=0.01\) the ratio is 0.499996.</p>

<h3>4. Indeterminate forms: a field guide</h3>
<p>The seven forms \(\frac00,\ \frac\infty\infty,\ 0\cdot\infty,\ \infty-\infty,\ 1^\infty,\ 0^0,\ \infty^0\) carry no information by themselves. The strategy is always to <b>rewrite until the cancellation is visible</b>.</p>
<p><b>\(\frac00\) by conjugates.</b> \(\frac{\sqrt{x+9}-3}{x}=\frac{(x+9)-9}{x(\sqrt{x+9}+3)}=\frac{1}{\sqrt{x+9}+3}\to\frac16\).</p>
<p><b>\(\frac00\) by factoring.</b> \(\frac{x^3-8}{x-2}=x^2+2x+4\to12\) as \(x\to2\).</p>
<p><b>\(\frac00\) with trig.</b> \(\frac{\sin3x}{\sin5x}=\frac{3}{5}\cdot\frac{\sin3x/3x}{\sin5x/5x}\to\frac35\).</p>
<p><b>\(\infty-\infty\).</b> \(\sqrt{x^2+x}-x=\frac{x}{\sqrt{x^2+x}+x}=\frac{1}{\sqrt{1+1/x}+1}\to\frac12\) as \(x\to\infty\). The two terms are each huge, and their difference is settled by the conjugate.</p>
<p><b>\(1^\infty\).</b> Take logarithms. Let \(y=(1+3/x)^x\). Then \(\ln y=x\ln(1+3/x)\). With \(u=3/x\to0\), this is \(3\cdot\frac{\ln(1+u)}{u}\to3\), so \(y\to e^3\). The fact \(\frac{\ln(1+u)}{u}\to1\) is the engine behind every compound-interest limit.</p>

<h3>5. Growth rates at infinity</h3>
<p>For any \(a>0\) and \(b>1\), as \(x\to\infty\): \(\ln x\ll x^a\ll b^x\). “\(\ll\)” means the ratio of the left to the right tends to 0. So \(\frac{x^{100}}{1.01^x}\to0\), even though \(x^{100}\) leads for a very long time. Likewise \(x\ln x\to0\) as \(x\to0^+\), because substituting \(x=1/t\) turns it into \(-\frac{\ln t}{t}\to0\). These comparisons are how an analyst decides which term of an expression dominates.</p>

<h3>6. Infinite limits, asymptotes and one-sided behaviour</h3>
<p>\(\lim_{x\to a}f(x)=\infty\) means: for every \(M\) there is a \(\delta>0\) with \(f(x)>M\) whenever \(0<|x-a|<\delta\). The limit does not “exist” as a number, but the notation records the behaviour exactly. Signs matter, so check both sides: \(\frac1{x-2}\to+\infty\) as \(x\to2^+\) and \(\to-\infty\) as \(x\to2^-\), while \(\frac1{(x-2)^2}\to+\infty\) from both sides. A vertical asymptote at \(x=a\) means at least one one-sided limit is infinite. A horizontal asymptote \(y=L\) means \(f(x)\to L\) as \(x\to\pm\infty\); for a rational function, compare degrees: the limit is 0 if the numerator has lower degree, the ratio of leading coefficients if the degrees are equal, and \(\pm\infty\) if the numerator is higher.</p>
<p><b>Worked example.</b> \(f(x)=\frac{2x^2+3x}{x^2-4}\). The denominator vanishes at \(x=\pm2\); the numerator \(x(2x+3)\) does not vanish at either point, so both are vertical asymptotes. Equal degrees give the horizontal asymptote \(y=2\). Near \(x=2\) from the right, the numerator is about 14 and the denominator is small and positive, so \(f\to+\infty\); from the left, \(f\to-\infty\).</p>
<h3>7. Quant connection: continuous compounding is a limit</h3>
<p>Invest 1 at annual rate \(r\), compounded \(n\) times a year: \((1+r/n)^n\). At \(r=8\%\): \(n=1\) gives 1.080000, \(n=12\) gives 1.082999, \(n=365\) gives 1.083278, and the limit \(e^{0.08}=1.083287\). The same limit, \(\frac{\ln(1+r)}{r}\to1\), explains why log returns and simple returns agree for small moves: at \(r=10\%\) the ratio is 0.9531, at 1% it is 0.9950, at 0.1% it is 0.9995. For daily returns the two are interchangeable; for a \(+50\%\) or \(-50\%\) move they are not.</p>

<h3>Habits to build</h3>
<p>Substitute first. If you get \(\frac00\), rewrite (factor, conjugate, trig identity, common denominator). For \(1^\infty\), take logs. At infinity, divide by the dominant term. To show non-existence, use two paths. To prove existence, give a squeeze or an ε–δ argument.</p>`,
practice: [
[r`Prove from the definition that \(\lim_{x\to2}(5x-3)=7\). State \(\delta\) in terms of \(\varepsilon\).`, r`Error \(=|5x-10|=5|x-2|\). Choose \(\delta=\varepsilon/5\). Then \(0<|x-2|<\delta\Rightarrow|5x-3-7|<\varepsilon\).`],
[r`Prove \(\lim_{x\to1}x^2=1\) with \(\delta=\min(1,\varepsilon/3)\). Say why the 3 appears.`, r`\(|x^2-1|=|x-1||x+1|\). If \(|x-1|<1\) then \(0<x<2\), so \(|x+1|<3\). The error is below \(3|x-1|<3\cdot\varepsilon/3=\varepsilon\). The 3 is the bound on the uncontrolled factor \(|x+1|\) on the first window.`],
[r`Evaluate \(\lim_{x\to4}\frac{\sqrt{x}-2}{x-4}\).`, r`Multiply by the conjugate: \(\frac{x-4}{(x-4)(\sqrt x+2)}=\frac1{\sqrt x+2}\to\frac14\).`],
[r`Evaluate \(\lim_{x\to0}\frac{\sin 7x}{\sin 2x}\).`, r`\(\frac72\cdot\frac{\sin7x/(7x)}{\sin2x/(2x)}\to\frac72\).`],
[r`Evaluate \(\lim_{x\to0}\frac{1-\cos 6x}{x^2}\).`, r`\(\frac{1-\cos u}{u^2}\to\frac12\) with \(u=6x\): the expression is \(36\cdot\frac{1-\cos u}{u^2}\to18\).`],
[r`Evaluate \(\lim_{x\to\infty}\left(\sqrt{x^2+5x}-x\right)\).`, r`Conjugate: \(\frac{5x}{\sqrt{x^2+5x}+x}=\frac5{\sqrt{1+5/x}+1}\to\frac52\).`],
[r`Evaluate \(\lim_{x\to\infty}\left(1+\frac{2}{x}\right)^{3x}\).`, r`Let \(u=2/x\). Then \(3x\ln(1+2/x)=6\cdot\frac{\ln(1+u)}{u}\to6\). The limit is \(e^6\).`],
[r`Show \(\lim_{x\to0}\cos(1/x)\) does not exist.`, r`Use \(x_n=\frac1{2n\pi}\) (cos = 1) and \(y_n=\frac1{(2n+1)\pi}\) (cos = −1). Both tend to 0 but give different limits.`],
[r`Evaluate \(\lim_{x\to0}x^2\sin(1/x)\) and justify it.`, r`\(-x^2\le x^2\sin(1/x)\le x^2\) and both bounds tend to 0, so by the squeeze theorem the limit is 0.`],
[r`Evaluate \(\lim_{x\to0^+}x\ln x\) by the substitution \(x=1/t\).`, r`It becomes \(-\frac{\ln t}{t}\) as \(t\to\infty\). Since \(\ln t\ll t\), the limit is 0.`],
[r`A bank offers 12% a year compounded monthly. Find the effective annual rate and compare with continuous compounding.`, r`\((1+0.12/12)^{12}-1=1.01^{12}-1\approx12.683\%\). Continuous: \(e^{0.12}-1\approx12.750\%\). Continuous compounding is the limit as \(n\to\infty\) and is only slightly larger.`],
],
};
