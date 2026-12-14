/** Reviewed Calculus lesson extension. */
export default {"html": "
<h3>1. What is it?</h3><p>An ordinary equation asks for a number. A differential equation asks for a <b>function</b>, given how it changes. \(y'=2x\) is solved by \(y=x^2+C\).</p>
<p>The <b>order</b> is the highest derivative. It is <b>linear</b> if \(y\) and its derivatives appear only to the first power and are not multiplied together. An initial condition fixes the constant.</p>
<h3>2. Separable</h3><p>If \(y'=g(x)h(y)\), put all \(y\) on one side and all \(x\) on the other, then integrate. Check \(h(y)=0\) separately, since it gives constant solutions.</p>
<h3>Illustration 1: growth and decay</h3><p>\(\frac{dy}{dt}=ky\) gives \(\ln|y|=kt+c\), so \(y=y_0e^{kt}\). Half-life for decay rate \(\lambda\) is \(\ln2/\lambda\).</p>
<h3>Illustration 2: Newton's cooling</h3><p>\(T'=-k(T-T_s)\), so \(T=T_s+(T_0-T_s)e^{-kt}\).</p>
<h3>3. First order linear</h3><p>For \(y'+P(x)y=Q(x)\), multiply by the <b>integrating factor</b> \(\mu=e^{\int P\,dx}\). The left side becomes \((\mu y)'\), so integrate once.</p>
<h3>Illustration 3</h3><p>\(y'+y=x\): \(\mu=e^x\), \((e^xy)'=xe^x\), so \(y=x-1+Ce^{-x}\).</p>
<h3>4. Exact equations</h3><p>\(M\,dx+N\,dy=0\) is exact if \(M_y=N_x\) (region without holes). Then find \(F\) with \(F_x=M\), \(F_y=N\); the solution is \(F=C\).</p>
<h3>Illustration 4</h3><p>\(2xy\,dx+x^2dy=0\) is exact, with solution \(x^2y=C\).</p>
<h3>5. Second order, constant coefficients</h3><p>For \(ay''+by'+cy=0\), try \(y=e^{mx}\). This gives \(am^2+bm+c=0\).</p><p>Distinct real roots: \(C_1e^{m_1x}+C_2e^{m_2x}\). Repeated root: \((C_1+C_2x)e^{mx}\). Roots \(\alpha\pm i\beta\): \(e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)\).</p>
<h3>Illustration 5: oscillator</h3><p>\(y''+\omega^2y=0\): \(m=\pm i\omega\), so \(y=C_1\cos\omega x+C_2\sin\omega x\).</p>
<h3>6. Forced equations</h3><p>General solution = solution of the zero-right-side equation + one particular solution. Guess the particular one in the same shape as the right side; if it already solves the zero equation, multiply by \(x\).</p>
<h3>Illustration 6</h3><p>\(y''-y=e^{2x}\). Try \(Ae^{2x}\): \(3A=1\). So \(y=C_1e^x+C_2e^{-x}+\frac13e^{2x}\).</p>
<h3>Common mistakes</h3><p>Not dividing into standard form before finding \(\mu\). Losing constant solutions. Forgetting the homogeneous part.</p>", "quiz": [["\(y'=3y\), \(y(0)=2\)", ["\(2e^{3x}\)", "\(3e^{2x}\)", "\(e^{3x}+1\)", "\(6x+2\)"], 0, "Exponential growth with starting value 2."], ["Integrating factor of \(y'+\frac2xy=x\), \(x\gt0\)", ["\(2x\)", "\(x^2\)", "\(e^{2x}\)", "\(1/x^2\)"], 1, "\(e^{2\ln x}=x^2\)."], ["\(y''-4y'+4y=0\)", ["\(C_1e^{2x}+C_2e^{-2x}\)", "\((C_1+C_2x)e^{2x}\)", "\(C_1\cos2x+C_2\sin2x\)", "\(Ce^{4x}\)"], 1, "Repeated root 2."]]};
