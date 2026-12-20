/** Deep-dive for "Sequences and series": convergence proofs, tests, error estimates, perpetuities and bond pricing. */
const r = String.raw;
export default {
html: r`
<h3>1. Sequences and the meaning of convergence</h3>
<p>A sequence \((a_n)\) converges to \(L\) if for every \(\varepsilon>0\) there is an \(N\) such that \(|a_n-L|<\varepsilon\) for all \(n\ge N\). This is the limit definition from the first lesson, with \(x\to\infty\) replaced by \(n\to\infty\). Example: \(a_n=\frac n{n+1}\to1\) because \(|a_n-1|=\frac1{n+1}\). For \(\varepsilon=0.01\) we need \(n+1>100\), so \(N=99\) works.</p>
<p><b>Monotone convergence theorem.</b> A sequence that is increasing and bounded above converges. It is the reason that decimal expansions and iterative algorithms settle on a number. Example: \(a_1=\sqrt2\), \(a_{n+1}=\sqrt{2+a_n}\) is increasing and bounded by 2, so it converges to \(L\) with \(L=\sqrt{2+L}\), giving \(L=2\).</p>

<h3>2. Series, partial sums and the first test</h3>
<p>A series \(\sum a_k\) converges when its partial sums \(S_n=a_1+\cdots+a_n\) converge. <b>Divergence test:</b> if \(a_k\not\to0\), the series diverges. The converse is false: the harmonic series \(\sum\frac1k\) has terms tending to 0 but diverges, because \(S_{2^m}\ge1+\frac m2\) (group terms \(\frac13+\frac14\ge\frac12\), then the next four terms \(\ge\frac12\), and so on). Numerically \(H_{1000}=7.4855\), consistent with the growth \(\ln n+\gamma=\ln1000+0.5772=7.4850\): it grows without bound, but only logarithmically.</p>

<h3>3. The families you must know</h3>
<p><b>Geometric.</b> \(\sum_{k=0}^\infty ar^k=\frac a{1-r}\) when \(|r|<1\). Proof: \(S_n=\frac{a(1-r^{n+1})}{1-r}\) and \(r^{n+1}\to0\). With \(r=\frac12\): the eleven terms \(k=0,\dots,10\) sum to 1.99902, against the limit 2.</p>
<p><b>Telescoping.</b> \(\frac1{k(k+1)}=\frac1k-\frac1{k+1}\), so \(S_n=1-\frac1{n+1}\to1\).</p>
<p><b>The \(p\)-series.</b> \(\sum\frac1{k^p}\) converges iff \(p>1\). For \(p=2\), the sum is \(\frac{\pi^2}6=1.644934\) (the Basel problem); 100,000 terms give 1.644924.</p>

<h3>4. Convergence tests, with when to use each</h3>
<p><b>Integral test.</b> If \(f\) is positive and decreasing, \(\sum f(k)\) and \(\int^\infty f\) converge together. This gives the \(p\)-series, and shows \(\sum\frac1{k(\ln k)^2}\) converges (the integral is \(\frac1{\ln2}\)), while \(\sum\frac1{k\ln k}\) diverges.</p>
<p><b>Comparison and limit comparison.</b> Compare with a series you know. \(\sum\frac1{k^2+k}\) converges because \(\frac1{k^2+k}\le\frac1{k^2}\). \(\sum\frac{2k+1}{k^3-5}\) behaves like \(\sum\frac2{k^2}\), so it converges.</p>
<p><b>Ratio test.</b> If \(\left|\frac{a_{k+1}}{a_k}\right|\to\rho\), the series converges for \(\rho<1\), diverges for \(\rho>1\), and the test is silent at \(\rho=1\). Best for factorials and exponentials: for \(\sum\frac{2^k}{k!}\) the ratio is \(\frac2{k+1}\to0\), so it converges (its sum is \(e^2\approx7.389\)). For \(\sum\frac{k^2}{2^k}\) the ratio tends to \(\frac12\), and the sum is 6.</p>
<p><b>Alternating series test.</b> If the terms \(b_k\) are positive, decreasing and tend to 0, then \(\sum(-1)^{k+1}b_k\) converges, and the error after \(n\) terms is at most the first omitted term. For \(1-\frac12+\frac13-\cdots=\ln2\): ten terms give 0.64563, the true error is 0.0475, and the bound is \(\frac1{11}=0.0909\).</p>
<p><b>Absolute versus conditional convergence.</b> If \(\sum|a_k|\) converges, so does \(\sum a_k\). The alternating harmonic series converges but not absolutely, and rearranging its terms can change the sum, so conditional series must be handled carefully.</p>

<h3>5. Error control</h3>
<p>How far is a partial sum from the total? For a geometric series the tail is \(\frac{ar^{n}}{1-r}\) exactly. For a decreasing \(f\), the integral test brackets the tail: \(\int_{n+1}^\infty f\le\sum_{k>n}f(k)\le\int_n^\infty f\). For \(\sum\frac1{k^2}\) with \(n=10\) the tail is between \(\frac1{11}=0.0909\) and \(\frac1{10}=0.1\) (true value 0.0952). Knowing the size of the tail tells you how many terms to compute for a desired accuracy.</p>

<h3>6. Two more tools: the number e and the root test</h3>
<p><b>The number \(e\) as a sequence.</b> \(a_n=\left(1+\frac1n\right)^n\) is increasing and bounded above (by 3), so it converges by the monotone convergence theorem; its limit is called \(e\). Numerically \(a_1=2\), \(a_{10}=2.5937\), \(a_{100}=2.7048\), \(a_{1000}=2.7169\), \(a_{10^6}=2.71828\). The convergence is slow (error about \(\frac e{2n}\)), so \(e\) is computed instead from the fast series \(e=\sum\frac1{k!}\), where the ratio test shows the terms collapse quickly.</p>
<p><b>Root test.</b> If \(\sqrt[k]{|a_k|}\to\rho\), the series converges for \(\rho<1\) and diverges for \(\rho>1\). It suits terms that are \(k\)-th powers: for \(\sum\left(\frac{k}{2k+1}\right)^k\), the \(k\)-th root tends to \(\frac12\), so the series converges. <b>Cauchy criterion.</b> A sequence converges exactly when its terms eventually get arbitrarily close to <i>each other</i>: for every \(\varepsilon\) there is \(N\) with \(|a_m-a_n|<\varepsilon\) for all \(m,n\ge N\). Its advantage is that you can prove convergence without knowing the limit, which is the situation in most algorithms.</p>
<h3>7. Quant connection: present values are series</h3>
<p>A perpetuity paying \(C\) a year at discount rate \(r\) is worth \(\sum_{k=1}^\infty\frac C{(1+r)^k}=\frac Cr\) (geometric with ratio \(\frac1{1+r}\)). For \(C=5\) and \(r=5\%\): 100. A bond with coupon 5, face 100, maturity 10 years, discounted at 4%: \(\sum_{k=1}^{10}\frac5{1.04^k}+\frac{100}{1.04^{10}}=108.11\). Using the finite geometric formula, \(5\cdot\frac{1-1.04^{-10}}{0.04}+100\cdot1.04^{-10}=108.11\). Price above par because the coupon exceeds the yield. Convergence matters for a growing perpetuity: with growth \(g\), the value \(\frac{C}{r-g}\) only exists when \(g<r\); otherwise the series diverges, which is the Gordon growth model's requirement.</p>

<h3>Habits to build</h3>
<p>First check whether the terms tend to 0. Then classify: geometric, \(p\)-series, factorials (ratio test), or a comparison. Write down which test and why its hypotheses hold. When you need a number, bound the tail.</p>`,
practice: [
[r`Show \(\frac n{n+1}\to1\) by finding \(N\) for \(\varepsilon=0.01\).`, r`\(|a_n-1|=\frac1{n+1}<0.01\) when \(n>99\). So \(N=99\) (all \(n\ge100\) work).`],
[r`Find the limit of \(a_1=\sqrt2,\ a_{n+1}=\sqrt{2+a_n}\).`, r`The sequence is increasing and bounded by 2, so it converges to \(L\) with \(L=\sqrt{2+L}\), i.e. \(L^2-L-2=0\), \(L=2\).`],
[r`Find the sum \(\sum_{k=1}^\infty\frac1{k(k+1)}\).`, r`Telescoping: \(S_n=1-\frac1{n+1}\to1\).`],
[r`Evaluate \(\sum_{k=0}^\infty0.9^k\) and the sum of the first 10 terms.`, r`The limit is \(\frac1{1-0.9}=10\). The first 10 terms sum to \(10(1-0.9^{10})=6.513\).`],
[r`Does \(\sum\frac{2^k}{k!}\) converge? Use the ratio test.`, r`The ratio is \(\frac2{k+1}\to0<1\), so it converges. Its sum is \(e^2\approx7.389\).`],
[r`Test \(\sum\frac1{k(\ln k)^2}\) (\(k\ge2\)) by the integral test.`, r`\(\int_2^\infty\frac{dx}{x(\ln x)^2}=\left[-\frac1{\ln x}\right]_2^\infty=\frac1{\ln2}<\infty\). It converges.`],
[r`Does \(\sum\frac{k}{k^2+1}\) converge?`, r`It behaves like \(\sum\frac1k\): limit comparison with \(\frac1k\) gives ratio \(\to1\), so it diverges.`],
[r`Estimate the error after 10 terms of \(1-\frac12+\frac13-\cdots\) (sum \(\ln2\)) using the alternating series bound, and compare with the actual error.`, r`The bound is the first omitted term, \(\frac1{11}=0.0909\). The partial sum is 0.64563 and \(\ln2=0.69315\), so the actual error is 0.0475, within the bound.`],
[r`A perpetuity pays 5 a year with discount rate 5%. What is it worth? What if the payments grow 2% a year (first payment 5)?`, r`\(\frac5{0.05}=100\). With growth: \(\frac5{0.05-0.02}=166.67\).`],
[r`Price a 10-year bond with annual coupon 5 and face 100 at a yield of 4%.`, r`\(5\cdot\frac{1-1.04^{-10}}{0.04}+100\cdot1.04^{-10}=40.55+67.56=108.11\).`],
[r`Why does \(\sum\frac1k\) diverge although \(\frac1k\to0\)? Give the grouping argument.`, r`\(S_{2^m}\ge1+\frac m2\): after the first term, each group \(\frac1{2^{j-1}+1}+\cdots+\frac1{2^j}\) has \(2^{j-1}\) terms each at least \(\frac1{2^j}\), so it is at least \(\frac12\). Infinitely many groups of size \(\frac12\) give an unbounded sum.`],
[r`Find \(\sum_{k=1}^\infty\frac{k^2}{2^k}\), given that the ratio test shows convergence.`, r`The sum is 6 (it can be found by differentiating the geometric series twice). Numerically, 200 terms give 6.0000.`],
],
};
