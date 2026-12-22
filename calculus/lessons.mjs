/** Calculus lessons: HTML + TeX. quiz = [question, options, answerIndex, explanation] */
import integrals from "./lesson-extensions/integrals.mjs";
import techniques from "./lesson-extensions/techniques.mjs";
import intApps from "./lesson-extensions/int-apps.mjs";
import sequences from "./lesson-extensions/sequences.mjs";
import taylor from "./lesson-extensions/taylor.mjs";
import partials from "./lesson-extensions/partials.mjs";
import multiple from "./lesson-extensions/multiple.mjs";
import vector from "./lesson-extensions/vector.mjs";
import odes from "./lesson-extensions/odes.mjs";
const r = String.raw;
export const LESSONS = {
limits: { html: r`
<h3>1. Start with a function</h3>
<p>A function is a machine: you put in a number \(x\), and it gives back exactly one number \(f(x)\). For \(f(x)=2x+1\), putting in 3 gives 7.</p>
<p>Some inputs break the machine. The set of inputs that work is the <b>domain</b>. You cannot divide by zero, take a real square root of a negative number, or take the logarithm of zero or a negative number.</p>
<h3>2. Why do we need limits?</h3>
<p>Look at \(f(x)=\frac{x^2-1}{x-1}\). At \(x=1\) it gives \(\frac00\), which has no meaning. But we can still ask what happens <i>near</i> 1:</p>
<p>\(x=0.9 \to 1.9\)<br>\(x=0.99 \to 1.99\)<br>\(x=1.01 \to 2.01\)<br>\(x=1.1 \to 2.1\)</p>
<p>From both sides the outputs crowd around 2. We write \(\lim_{x\to1}f(x)=2\) and read it as "the limit of \(f(x)\), as \(x\) approaches 1, is 2".</p>
<p><b>Key point:</b> a limit describes where the function is <i>heading</i>, not where it is. \(f(1)\) may be missing, or may be something else, and the limit is still 2.</p>
<h3>3. Making "close" exact</h3>
<p>"Close" is vague, so picture a challenge. You pick how near to \(L\) the output must be: a tolerance \(\varepsilon\). I must reply with a distance \(\delta\) around \(a\) such that every input within it (except \(a\) itself) meets your tolerance. If I can always reply, the limit is \(L\).</p>
<p><b>Example.</b> Show \(\lim_{x\to2}(3x-1)=5\). The output error is \(|3x-1-5|=3|x-2|\). To keep it below \(\varepsilon\), choose \(\delta=\varepsilon/3\).</p>
<h3>4. Left and right</h3>
<p>You can walk towards \(a\) from below (\(a^-\)) or above (\(a^+\)). The limit exists only if both walks reach the same height. For \(\frac{|x|}{x}\), every negative input gives \(-1\) and every positive input gives \(1\). The two disagree, so the limit at 0 does not exist.</p>
<h3>5. How to solve a limit</h3>
<p><b>Step 1: substitute.</b> If you get an ordinary number and the function is built from continuous pieces, you are done.</p>
<p><b>Step 2: if you get \(\frac00\),</b> the answer is still hidden. Rewrite the expression.</p>
<p><b>Factor:</b> \(\frac{x^2-5x+6}{x-2}=\frac{(x-2)(x-3)}{x-2}=x-3\to-1\) as \(x\to2\). Cancelling is allowed because \(x\ne2\).</p>
<p><b>Rationalise:</b> \(\frac{\sqrt{1+x}-1}{x}=\frac{x}{x(\sqrt{1+x}+1)}\to\frac12\) as \(x\to0\).</p>
<p><b>Standard limit:</b> \(\frac{\sin x}{x}\to1\) as \(x\to0\), with \(x\) in radians. So \(\frac{\sin3x}{2x}=\frac32\cdot\frac{\sin3x}{3x}\to\frac32\).</p>
<h3>6. Squeeze theorem</h3>
<p>If a function is trapped between two others that head to the same value, it must go there too. \(\sin(1/x)\) oscillates wildly near 0 but stays between \(-1\) and \(1\). So \(-x^2\le x^2\sin(1/x)\le x^2\), and the middle is forced to 0.</p>
<h3>7. Going to infinity</h3>
<p>\(x\to\infty\) means \(x\) grows without bound, so \(1/x\to0\). Divide by the highest power in the denominator: \(\frac{3x^2+1}{x^2-x}=\frac{3+1/x^2}{1-1/x}\to3\).</p>
<h3>Common mistakes</h3>
<p>Reading \(\frac00\) as 0 or 1. Checking only one side. Writing \(\infty-\infty=0\).</p>`,
quiz: [
[r`\(\lim_{x\to2}\frac{x^2-4}{x-2}\)`,["0","2","4","Does not exist"],2,r`Factor: \((x-2)(x+2)/(x-2)=x+2\to4\).`],
[r`\(\lim_{x\to0}\frac{\sin 5x}{x}\)`,["1","5",r`\(1/5\)`,"0"],1,r`Write it as \(5\cdot\frac{\sin5x}{5x}\to5\).`],
[r`\(\lim_{x\to0}\frac{\sqrt{x+4}-2}{x}\)`,[r`\(1/4\)`,r`\(1/2\)`,"0","4"],0,r`Multiply by the conjugate to get \(1/(\sqrt{x+4}+2)\to1/4\).`]]},
continuity: { html: r`
<h3>1. The picture</h3>
<p>A function is continuous if you can draw its graph without lifting your pen: no holes, jumps or blow-ups. In other words, a small change in input causes only a small change in output.</p>
<h3>2. The three checks</h3>
<p>\(f\) is continuous at \(a\) when: (1) \(f(a)\) exists, (2) \(\lim_{x\to a}f(x)\) exists, and (3) they are equal. In words: where the graph is heading is where it actually is.</p>
<h3>3. How it can fail</h3>
<p><b>Removable (a hole):</b> \(\frac{x^2-1}{x-1}\) at 1. The limit is 2 but there is no value. Defining \(f(1)=2\) fills the hole.</p>
<p><b>Jump:</b> the floor function at 1 is 0 from the left and 1 from the right. No single value can join them.</p>
<p><b>Infinite:</b> \(1/x\) at 0 shoots off to \(\mp\infty\).</p>
<h3>4. Worked example: joining two pieces</h3>
<p>Let \(f(x)=x^2\) for \(x\le2\) and \(f(x)=kx-2\) for \(x>2\). Find \(k\).</p>
<p>Left side: \(2^2=4\). Right side: \(2k-2\). To join, \(2k-2=4\), so \(k=3\).</p>
<h3>5. Building continuous functions</h3>
<p>Polynomials, \(\sin\), \(\cos\) and \(e^x\) are continuous everywhere. Adding, multiplying and composing them keeps continuity. Dividing does too, except where the denominator is 0.</p>
<h3>6. Intermediate value theorem</h3>
<p>If \(f\) is continuous on \([a,b]\), it cannot get from \(f(a)\) to \(f(b)\) without passing every height between. So if the signs at the two ends differ, there is a root inside.</p>
<p><b>Example.</b> \(f(x)=x^3+x-1\): \(f(0)=-1\), \(f(1)=1\), so a root lies in \((0,1)\). Now \(f(0.5)=-0.375\), so it lies in \((0.5,1)\). Repeating this halving is the <b>bisection method</b>.</p>
<p>The theorem needs continuity: \(1/x\) changes sign between \(-1\) and \(1\) but has no root.</p>`,
quiz: [
[r`Find \(k\) making \(f(x)=\frac{x^2-1}{x-1}\) for \(x\ne1\), \(f(1)=k\), continuous.`,["0","1","2","No such k"],2,r`The limit is \(x+1\to2\), so \(k=2\).`],
[r`The floor function at \(x=1\) has which discontinuity?`,["Removable","Jump","Infinite","None"],1,"The left limit is 0 and the right limit is 1."],
[r`Which interval must contain a root of \(x^3-x-2\)?`,["(−1, 0)","(0, 1)","(1, 2)","(2, 3)"],2,r`\(f(1)=-2\) and \(f(2)=4\) have opposite signs.`]]},
derivatives: { html: r`
<h3>1. From average to instant</h3>
<p>The average rate over \([x,x+h]\) is \(\frac{f(x+h)-f(x)}{h}\), the slope of a chord. Letting \(h\to0\) gives the tangent slope:</p>
\[f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}\]
<p><b>Example.</b> For \(x^2\): \(\frac{2xh+h^2}{h}=2x+h\to2x\).</p>
<h3>2. Differentiable implies continuous</h3>
<p>The reverse is false: \(|x|\) is continuous at 0 but has a corner.</p>
<h3>3. Standard results</h3>
<p>\((x^n)'=nx^{n-1}\), \((e^x)'=e^x\), \((\ln x)'=1/x\), \((\sin x)'=\cos x\), \((\cos x)'=-\sin x\), \((\tan x)'=\sec^2x\).</p>
<h3>4. Rules</h3>
<p>Product: \((uv)'=u'v+uv'\). Quotient: \((u/v)'=\frac{u'v-uv'}{v^2}\). Chain: \(\frac{dy}{dx}=\frac{dy}{du}\frac{du}{dx}\).</p>
<h3>5. Implicit differentiation</h3>
<p>Differentiate both sides, treating \(y\) as a function of \(x\). From \(x^2+y^2=25\): \(2x+2yy'=0\), so \(y'=-x/y\).</p>`,
quiz: [
[r`Derivative of \(\sin(x^2)\)`,[r`\(\cos(x^2)\)`,r`\(2x\cos(x^2)\)`,r`\(2\sin x\cos x\)`,r`\(-2x\cos(x^2)\)`],1,r`Chain rule: outer \(\cos(x^2)\) times inner \(2x\).`],
[r`Derivative of \(xe^x\)`,[r`\(e^x\)`,r`\(xe^{x-1}\)`,r`\((1+x)e^x\)`,r`\(xe^x\)`],2,r`Product rule: \(e^x+xe^x\).`],
[r`Slope of \(x^2+y^2=25\) at \((3,4)\)`,[r`\(3/4\)`,r`\(-3/4\)`,r`\(-4/3\)`,r`\(4/3\)`],1,r`\(y'=-x/y=-3/4\).`]]},
applications: { html: r`
<h3>1. Sign of the derivative</h3>
<p>\(f'>0\) means increasing; \(f'<0\) means decreasing. A <b>critical point</b> has \(f'=0\) or undefined.</p>
<h3>2. Mean value theorem</h3>
<p>If \(f\) is continuous on \([a,b]\) and differentiable inside, some \(c\) has \(f'(c)=\frac{f(b)-f(a)}{b-a}\): somewhere the instant rate equals the average rate.</p>
<h3>3. Maxima and minima</h3>
<p>\(f'\) changing from + to − gives a local maximum; − to + gives a minimum. At a critical point, \(f''<0\) means maximum, \(f''>0\) minimum, and \(f''=0\) decides nothing.</p>
<p>On a closed interval, compare critical points <b>and end points</b>.</p>
<h3>4. Curve sketching</h3>
<p>Domain, intercepts, asymptotes, sign of \(f'\), then sign of \(f''\) (concavity).</p>
<h3>5. Optimisation</h3>
<p>Name the variable, write the quantity, use the constraint to leave one variable, differentiate, check.</p>
<p><b>Example.</b> Rectangle with perimeter 20: \(A=x(10-x)\), \(A'=10-2x=0\), so \(x=5\) and \(A=25\).</p>`,
quiz: [
[r`\(f(x)=x^3-3x\) has a local maximum at`,["x = 1","x = −1","x = 0","nowhere"],1,r`\(f'=3x^2-3=0\) at \(\pm1\); \(f''=6x<0\) at \(-1\).`],
[r`Maximum of \(x^2\) on \([-1,3]\)`,["0","1","9","3"],2,"Compare −1, 0 and 3: values 1, 0, 9."],
[r`For \(f=x^2\) on \([0,4]\), the mean value point \(c\) is`,["1","2","3","4"],1,r`Average slope is 4, and \(2c=4\).`]]}
};

// Publish only the reviewed extensions supplied for the Calculus section.
Object.assign(LESSONS, { integrals, techniques, "int-apps": intApps, sequences, taylor, partials, multiple, vector, odes });

// Canonical metadata for the lessons actually published by the Calculus reader.
// The reader and shared Studies registry both consume this list.
export const PUBLISHED_CALCULUS_TOPICS = [
  { id: "limits", title: "Functions and limits", summary: "How a function behaves near a point" },
  { id: "continuity", title: "Continuity", summary: "Functions with no breaks" },
  { id: "derivatives", title: "Derivatives", summary: "Instantaneous rate of change" },
  { id: "applications", title: "Applications of derivatives", summary: "What the derivative says about a graph" },
  { id: "integrals", title: "Definite and indefinite integrals", summary: "Area as a limit of sums" },
  { id: "techniques", title: "Techniques of integration", summary: "Turning hard integrals into known ones" },
  { id: "int-apps", title: "Applications and improper integrals", summary: "Using integrals to measure" },
  { id: "sequences", title: "Sequences and series", summary: "Adding infinitely many terms" },
  { id: "taylor", title: "Power and Taylor series", summary: "Polynomials that approximate functions" },
  { id: "partials", title: "Partial derivatives", summary: "Change in one direction at a time" },
  { id: "multiple", title: "Multiple integrals", summary: "Accumulation over regions" },
  { id: "vector", title: "Vector calculus", summary: "Fields, flux and circulation" },
  { id: "odes", title: "Differential equations", summary: "Equations involving derivatives" },
].filter((topic) => Object.prototype.hasOwnProperty.call(LESSONS, topic.id));
