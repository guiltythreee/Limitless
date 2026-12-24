/** Limits: the standard illustrations, each labelled, with a text alternative and a "what to notice" explanation. */
import { figure, tableFigure } from "./figure-kit.mjs";
const { sin, cos, tan, sqrt, PI } = Math;
/** x-values sampled uniformly in u = 1/x so that rapid oscillation near 0 is drawn faithfully. */
const recip = (uMax, step, sign = 1) => Array.from({ length: Math.floor((uMax - 2) / step) + 1 }, (_, i) => sign / (uMax - i * step));
const pi = (k) => [k * PI, (k === 1 ? "" : k === -1 ? "−" : k) + (k < 0 ? "" : "") + "π"];

const x0 = 0.9; // radians used in the unit-circle picture
const P = [cos(x0), sin(x0)], T = [1, tan(x0)];

export const LIMITS_FIGURES = [
  tableFigure({
    title: "Numerical evidence for lim (x² − 1)/(x − 1) as x → 1",
    alt: "Table of values of f(x) = (x²−1)/(x−1) for x close to 1 from both sides; the outputs approach 2 and f(1) is undefined.",
    headers: ["x", "0.9", "0.99", "0.999", "1", "1.001", "1.01", "1.1"],
    rows: [["f(x)", "1.9", "1.99", "1.999", "undefined (0/0)", "2.001", "2.01", "2.1"]],
    notice: "As x gets closer to 1 from the left (0.9, 0.99, 0.999) and from the right (1.1, 1.01, 1.001), the outputs close in on 2. At x = 1 itself the formula gives 0/0, so there is no value at all. A table can suggest the limit but never prove it: the algebra \\(\\frac{x^2-1}{x-1}=x+1\\) (valid for \\(x\\neq1\\)) is what proves it.",
  }),
  figure({
    title: "The graph of (x² − 1)/(x − 1) has a hole at (1, 2)",
    alt: "A straight line y = x + 1 with a single open circle at the point (1, 2), where the function is undefined. Dashed lines mark x = 1 and the height 2.",
    win: [-2, 4, -1, 5], xt: [-2, -1, 1, 2, 3, 4], yt: [1, 2, 3, 4, 5],
    curves: [{ fn: (x) => x + 1, label: [2.2, 4.3, "f(x) = x + 1 for x ≠ 1"] }],
    lines: [{ x1: -2, x2: 1, y: 2, label: [-1.9, 2.25, "L = 2"] }, { x: 1, y1: -1, y2: 2, label: [1.1, -0.55, "a = 1"] }],
    points: [{ x: 1, y: 2, open: true, label: "hole: f(1) undefined", dx: 8, dy: 16 }],
    notice: "Away from \\(x=1\\) the function is the straight line \\(y=x+1\\). The open circle marks the single missing point. Follow the curve towards \\(x=1\\) from either side and you arrive at height 2, the limit \\(L\\), even though the function has no value there. <b>A limit describes where the graph is heading, not whether the point is on it.</b>",
  }),
  figure({
    title: "The ε–δ picture: lim (3x − 1) = 5 as x → 2",
    alt: "The line y = 3x − 1. A horizontal shaded band shows heights between 4 and 6 (epsilon equals 1 around L equals 5). A vertical shaded window shows x between 5/3 and 7/3 (delta equals 1/3 around a equals 2). The part of the line over the window stays inside the band.",
    win: [0, 4, -1, 9], xt: [0, 1, 2, 3, 4], yt: [2, 4, 5, 6, 8],
    bands: [{ y0: 4, y1: 6, label: "tolerance band: |y − 5| < ε = 1", lx: 3.0, ly: 6.9 }, { x0: 5 / 3, x1: 7 / 3, y0: -1, y1: 9 }],
    curves: [{ fn: (x) => 3 * x - 1, to: 3.3, label: [0.1, 0.6, "y = 3x − 1"] }],
    lines: [{ x: 2, y1: -1, y2: 5, dash: true }],
    points: [{ x: 2, y: 5, label: "(a, L) = (2, 5)", dx: 8, dy: -10 }],
    texts: [{ x: 5 / 3, y: -0.6, text: "2 − δ", anchor: "end" }, { x: 7 / 3, y: -0.6, text: "2 + δ" }, { x: 2, y: 8.3, text: "input window, δ = 1/3", anchor: "middle" }],
    notice: "An adversary chooses the tolerance \\(\\varepsilon=1\\): the output must stay within the horizontal band \\(4<y<6\\). We answer with a window around \\(a=2\\): every \\(x\\) with \\(|x-2|<\\delta=\\tfrac13\\) is mapped inside the band (check: \\(|3x-1-5|=3|x-2|<1\\)). Because the slope is 3, the output band is three times as wide as the input window, so <b>halving \\(\\varepsilon\\) halves \\(\\delta\\)</b>. The definition says such a \\(\\delta\\) exists for <i>every</i> \\(\\varepsilon>0\\).",
  }),
  figure({
    title: "ε–δ for a curved function: lim x² = 9 as x → 3, with ε = 1",
    alt: "The parabola y = x squared near x = 3. A horizontal band marks heights between 8 and 10. The matching input window runs from the square root of 8, about 2.83, to the square root of 10, about 3.16. The window is slightly wider on the left of 3 than on the right.",
    win: [2.6, 3.4, 6, 12], xt: [2.6, 3, 3.4], yt: [6, 8, 9, 10, 12],
    bands: [{ y0: 8, y1: 10, label: "ε-band: 8 < y < 10", lx: 3.28, ly: 11.3 }, { x0: sqrt(8), x1: sqrt(10), y0: 6, y1: 12 }],
    curves: [{ fn: (x) => x * x, label: [2.62, 7.2, "y = x²"] }],
    points: [{ x: 3, y: 9, label: "(3, 9)", dx: 8, dy: 14 }],
    texts: [{ x: sqrt(8), y: 6.5, text: "√8 ≈ 2.828", anchor: "end" }, { x: sqrt(10), y: 6.5, text: "√10 ≈ 3.162" }],
    notice: "For \\(f(x)=x^2\\) the allowed window is not symmetric: the left side extends \\(3-\\sqrt8=0.172\\) and the right side \\(\\sqrt{10}-3=0.162\\). A valid \\(\\delta\\) must fit inside <b>both</b>, so the best \\(\\delta\\) is the smaller one, \\(0.162\\). The algebraic choice from the lesson, \\(\\delta=\\min(1,\\varepsilon/7)=0.143\\), is smaller than needed but safe: <b>any smaller \\(\\delta\\) also works</b>, so we only need one that is small enough, not the largest.",
  }),
  figure({
    title: "One-sided limits disagree: |x|/x at 0",
    alt: "Two horizontal half-lines: height −1 for x less than 0 and height +1 for x greater than 0, with open circles at (0, −1) and (0, 1). No point is drawn at x = 0.",
    win: [-3, 3, -2, 2], xt: [-3, -2, -1, 1, 2, 3], yt: [-1, 1],
    curves: [{ fn: () => -1, to: -0.001, label: [-2.9, -1.35, "f(x) = −1 for x < 0"] }, { fn: () => 1, from: 0.001, label: [0.2, 1.4, "f(x) = +1 for x > 0"] }],
    points: [{ x: 0, y: -1, open: true, label: "left limit = −1", dx: 8, dy: 14 }, { x: 0, y: 1, open: true, label: "right limit = +1", dx: -8, dy: -8, anchor: "end" }],
    notice: "Approaching 0 from the left the heights are all \\(-1\\); from the right they are all \\(+1\\). Write \\(\\lim_{x\\to0^-}f=-1\\) and \\(\\lim_{x\\to0^+}f=+1\\). <b>A two-sided limit exists only if both one-sided limits exist and are equal.</b> Here \\(-1\\neq1\\), so \\(\\lim_{x\\to0}\\frac{|x|}{x}\\) does not exist, whatever value (or lack of one) the function has at 0.",
  }),
  figure({
    title: "sin x / x: the limit at 0 is 1",
    alt: "The graph of sin x divided by x. It has a peak of height 1 at x = 0, marked with an open circle because the function is undefined there, and decaying oscillations to both sides that cross zero at multiples of pi.",
    win: [-12, 12, -0.45, 1.25], xt: [pi(-3), pi(-2), pi(-1), pi(1), pi(2), pi(3)], yt: [-0.2, 0.5, 1],
    curves: [{ fn: (x) => sin(x) / x, N: 480, label: [2.6, 1.08, "f(x) = sin x / x"] }],
    points: [{ x: 0, y: 1, open: true, label: "hole at x = 0, limit 1", dx: -8, dy: -8, anchor: "end" }],
    lines: [{ y: 1, x1: -12, x2: 12 }],
    notice: "Near \\(x=0\\) the curve rises to height 1 from both sides; values: \\(x=0.5\\to0.9589\\), \\(0.1\\to0.99833\\), \\(0.01\\to0.99998\\). Away from 0 the wiggles shrink like \\(1/x\\) and cross zero at \\(x=\\pm\\pi,\\pm2\\pi,\\dots\\). The limit is 1, but \\(f(0)\\) is undefined (it is \\(0/0\\)). The next picture shows <i>why</i> it is exactly 1.",
  }),
  figure({
    title: "Why sin x / x → 1: three nested areas in the unit circle",
    alt: "A quarter of the unit circle with centre O at the origin. A point A at (1, 0) and a point P on the circle at angle x radians. The vertical segment P to Q drops to the x-axis and has length sin x. A vertical tangent segment from A up to a point T on the line through O and P has length tan x. The arc from A to P has length x. The triangle OAP lies inside the circular sector OAP, which lies inside the larger triangle OAT.",
    win: [-0.3, 2.2, -0.15, 1.45], xt: [[0, "O"], [1, "1"]], yt: [],
    curves: [{ fn: (x) => sqrt(Math.max(0, 1 - x * x)), from: 0, to: 1, dash: "2 3", width: 1.4 }, { fn: (x) => sqrt(Math.max(0, 1 - x * x)), from: cos(x0), to: 1, width: 3.4, label: [1.02, 0.4, "arc length = x"] }],
    lines: [
      { x1: 0, y1: 0, x2: P[0], y2: P[1], dash: false, width: 1.8 },
      { x1: 0, y1: 0, x2: T[0], y2: T[1], dash: true },
      { x1: 1, y1: 0, x2: T[0], y2: T[1], dash: false, width: 1.8, label: [1.05, 0.62, "tan x", "start"] },
      { x1: P[0], y1: 0, x2: P[0], y2: P[1], dash: false, width: 1.8, label: [P[0] - 0.04, 0.3, "sin x", "end"] },
    ],
    points: [{ x: P[0], y: P[1], label: "P", dx: -12, dy: -6 }, { x: 1, y: 0, label: "A", dx: 6, dy: 14 }, { x: T[0], y: T[1], label: "T", dx: 8, dy: 4 }, { x: P[0], y: 0, label: "Q", dx: -4, dy: 14, anchor: "end", r: 2.5 }],
    texts: [{ x: 0.2, y: 0.07, text: "x", italic: true }, { x: 1.35, y: 1.2, text: "triangle OAP ⊂ sector OAP ⊂ triangle OAT", size: 10 }, { x: 1.35, y: 1.1, text: "½ sin x  <  ½ x  <  ½ tan x", size: 11 }],
    notice: "For a small angle \\(x\\) (in radians), compare areas: triangle \\(OAP=\\tfrac12\\cdot1\\cdot\\sin x\\); the sector \\(OAP=\\tfrac12x\\) (a fraction \\(x/2\\pi\\) of the disc \\(\\pi\\)); triangle \\(OAT=\\tfrac12\\cdot1\\cdot\\tan x\\). Each region contains the previous one, so \\(\\sin x<x<\\tan x\\). Divide by \\(\\sin x\\) and invert: \\(\\cos x<\\frac{\\sin x}{x}<1\\). As \\(x\\to0\\), \\(\\cos x\\to1\\), so the middle is <b>squeezed</b> to 1. This proof is why angles must be in radians: the sector area \\(\\tfrac12x\\) only holds in radian measure.",
    w: 400, h: 270,
  }),
  figure({
    title: "Squeeze theorem: x² sin(1/x) is trapped between −x² and x²",
    alt: "The curve y = x squared times sine of one over x oscillates infinitely often near the origin but its wiggles stay between two dashed parabolas y = x squared and y = minus x squared, which both pass through the origin.",
    win: [-0.4, 0.4, -0.2, 0.2], xt: [-0.4, -0.2, 0.2, 0.4], yt: [-0.15, 0.15],
    curves: [{ fn: (x) => x * x * sin(1 / x), pts: [recip(120, 0.35, -1), recip(120, 0.35, 1)], label: [0.02, -0.11, "f(x) = x² sin(1/x)"] }, { fn: (x) => x * x, dash: "6 4", width: 1.6, label: [0.3, 0.135, "y = x²"] }, { fn: (x) => -x * x, dash: "6 4", width: 1.6, label: [0.3, -0.115, "y = −x²"] }],
    points: [{ x: 0, y: 0, label: "limit = 0", dx: 8, dy: -8 }],
    notice: "Since \\(-1\\le\\sin(1/x)\\le1\\), multiplying by \\(x^2\\) gives \\(-x^2\\le f(x)\\le x^2\\): the graph can never leave the dashed parabolas. Both parabolas shrink to 0 (at \\(x=0.1\\) the bound is \\(\\pm0.01\\); at \\(x=0.01\\) it is \\(\\pm0.0001\\)), so \\(f\\) is forced to 0 even though it oscillates infinitely often. <b>The squeeze theorem proves a limit without computing the middle function.</b> Contrast with \\(\\sin(1/x)\\) below, which has no such bound shrinking to 0.",
  }),
  figure({
    title: "No limit: sin(1/x) oscillates forever near 0",
    alt: "The graph of sine of one over x for x between −0.5 and 0.5. Near x = 0 it oscillates faster and faster between −1 and 1. Marked points on the positive side show heights 1 at x = 1/(2nπ+π/2) and height 0 at x = 1/(nπ), both sequences tending to 0.",
    win: [-0.5, 0.5, -1.45, 1.45], xt: [-0.5, -0.25, 0.25, 0.5], yt: [-1, 1],
    curves: [{ fn: (x) => sin(1 / x), pts: [recip(400, 0.4, -1), recip(400, 0.4, 1)], label: [-0.48, 1.25, "f(x) = sin(1/x)"] }],
    lines: [{ y: 1, x1: -0.5, x2: 0.5 }, { y: -1, x1: -0.5, x2: 0.5 }],
    points: [
      ...[2, 3, 4].map((n) => ({ x: 1 / (2 * n * PI + PI / 2) * 1, y: 1, r: 3 })),
      ...[2, 3, 4, 5].map((n) => ({ x: 1 / (n * PI), y: 0, r: 3 })),
      { x: 1 / (2 * PI + PI / 2), y: 1, r: 3, label: "heights 1 at x = 1/(2nπ + π/2)", dx: 8, dy: -8 },
      { x: 1 / (2 * PI), y: 0, r: 3, label: "height 0 at x = 1/(nπ)", dx: 10, dy: 18 },
    ],
    notice: "Take the inputs \\(x_n=\\frac{1}{n\\pi}\\): they tend to 0 and \\(f(x_n)=0\\) every time. Take \\(y_n=\\frac1{2n\\pi+\\pi/2}\\): they also tend to 0, and \\(f(y_n)=1\\) every time. Two ways of approaching 0 give two different answers, 0 and 1, so no single number \\(L\\) can be the limit. <b>To show a limit does not exist, exhibit two approaches with different outputs.</b> (Near 0 the true curve oscillates far faster than any drawing can show.)",
  }),
  figure({
    title: "Infinite limit: 1/x² as x → 0",
    alt: "The graph of one over x squared: two branches, both rising without bound towards the vertical line x = 0 from the left and from the right, and flattening towards the x-axis far away.",
    win: [-3, 3, -1, 9], xt: [-3, -2, -1, 1, 2, 3], yt: [2, 4, 6, 8],
    curves: [{ fn: (x) => 1 / (x * x), label: [1.2, 3.0, "f(x) = 1/x²"] }],
    lines: [{ x: 0, y1: -1, y2: 9, label: [0.1, 8.5, "vertical asymptote x = 0"] }],
    notice: "Both sides climb: \\(f(\\pm0.1)=100\\), \\(f(\\pm0.01)=10{,}000\\). We write \\(\\lim_{x\\to0}\\frac1{x^2}=+\\infty\\). The symbol \\(\\infty\\) records <i>how</i> the limit fails to exist (the values exceed every bound), not a number. The line \\(x=0\\) is a <b>vertical asymptote</b>. Compare the next picture, where the two sides disagree in sign.",
  }),
  figure({
    title: "Opposite infinite one-sided limits: 1/(x − 2)",
    alt: "The graph of one over x minus 2: a left branch falling to minus infinity as x approaches 2 from below, and a right branch rising from plus infinity as x approaches 2 from above, with a dashed vertical asymptote at x = 2.",
    win: [-1, 5, -6, 6], xt: [-1, 1, 2, 3, 4, 5], yt: [-4, -2, 2, 4],
    curves: [{ fn: (x) => 1 / (x - 2), label: [3.3, 1.2, "f(x) = 1/(x − 2)"] }],
    lines: [{ x: 2, y1: -6, y2: 6 }],
    texts: [{ x: 1.85, y: -4.5, text: "x → 2⁻ : f → −∞", anchor: "end" }, { x: 2.15, y: 4.5, text: "x → 2⁺ : f → +∞" }],
    notice: "From the left, \\(x-2\\) is a small negative number, so \\(f\\to-\\infty\\); from the right it is a small positive number, so \\(f\\to+\\infty\\). The one-sided limits are different infinities, so the two-sided limit does not exist, not even as \\(\\pm\\infty\\). <b>Always check the sign on each side before writing an infinite limit.</b>",
  }),
  figure({
    title: "Limits at infinity and asymptotes: (3x² + 1)/(x² − x)",
    alt: "A rational function graph with two vertical dashed asymptotes at x = 0 and x = 1, and a horizontal dashed asymptote at y = 3. On the far right the curve approaches 3 from above; on the far left it approaches 3 from below.",
    win: [-8, 8, -4, 10], xt: [-8, -4, -2, 2, 4, 8], yt: [-2, 3, 6, 9],
    curves: [{ fn: (x) => (3 * x * x + 1) / (x * x - x), N: 900, label: [4.5, 4.6, "f(x) = (3x² + 1)/(x² − x)"] }],
    lines: [{ y: 3, x1: -8, x2: 8, label: [-7.8, 3.5, "horizontal asymptote y = 3"] }, { x: 0, y1: -4, y2: 10 }, { x: 1, y1: -4, y2: 10 }],
    texts: [{ x: 1.15, y: 9, text: "x = 1" }, { x: -0.15, y: 9, text: "x = 0", anchor: "end" }],
    notice: "Divide top and bottom by \\(x^2\\): \\(\\frac{3+1/x^2}{1-1/x}\\to3\\) as \\(x\\to\\pm\\infty\\). The curve hugs \\(y=3\\) at both ends, but from different sides: \\(f(10)=3.34\\) (above) and \\(f(-10)=2.74\\) (below). The denominator \\(x(x-1)\\) vanishes at 0 and 1 while the numerator does not, giving the two vertical asymptotes. <b>Rule for rational functions:</b> equal degrees give a horizontal asymptote at the ratio of leading coefficients.",
  }),
];
