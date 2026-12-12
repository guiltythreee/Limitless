// Original Limitless curriculum modules. A module is a full course for one topic: outcomes, lessons that teach from the
// ground up with worked examples and graded exercises (answers included), a project and a closing checkpoint.
// Every number below was checked by computation before it was written here.
export const QUANT_CURRICULUM = {
  calculus: {
    title: "Single-variable Calculus: a complete course",
    level: "Starts from school algebra and functions",
    hours: "About 40 hours over 4 weeks (7 lessons, a project and a checkpoint)",
    intro: "Calculus is the mathematics of change and accumulation. In quant work it shows up everywhere: a position's sensitivity is a derivative, the best bet size is a maximum, an expected value is an integral and a bond's price is a series. This course builds each idea from the one before it, so work the lessons in order and do the exercises before you open the answers.",
    outcomes: [
      "Evaluate limits and explain continuity, including the standard limits behind compounding.",
      "Differentiate any elementary function and read a derivative as a sensitivity.",
      "Find maxima and minima, linearise a function and apply Newton's method.",
      "Write Taylor series and use them to approximate and to compare simple and log returns.",
      "Integrate by substitution and by parts, and turn densities into probabilities and expectations.",
      "Handle improper integrals and the Gaussian integral, and derive E[e^(σZ)] = e^(σ²/2).",
      "Decide whether a series converges and sum geometric, telescoping and perpetuity series."
    ],
    lessons: [
      {
        title: "Lesson 1. Functions, limits and continuity",
        time: "5 hours",
        teach: [
          "A function is a rule that turns each input into exactly one output. We write f(x) for the output. Calculus asks what happens to f(x) as x gets close to some value a, without necessarily reaching it. That question is a limit, written lim f(x) as x → a.",
          "The informal meaning is: f(x) is as close as you like to L once x is close enough to a (and x ≠ a). The precise version says: for every tolerance ε > 0 there is a distance δ > 0 such that 0 < |x − a| < δ forces |f(x) − L| < ε. You do not need to prove things with ε and δ yet. You do need to know that a limit describes the approach, not the value at the point. For f(x) = (x² − 4)/(x − 2), f(2) does not exist, yet the limit as x → 2 does: factor x² − 4 = (x − 2)(x + 2), cancel, and the function is x + 2 near 2, so the limit is 4.",
          "Limits obey simple laws. The limit of a sum, a product or a quotient (when the bottom limit is not zero) is the sum, product or quotient of the limits. When direct substitution gives 0/0, the expression is an indeterminate form: it can be anything, so rewrite it by factoring, cancelling or using a standard limit. At infinity, divide top and bottom by the highest power of x.",
          "Three standard limits do most of the work. First, sin x / x → 1 as x → 0 (x in radians). Second, (e^x − 1)/x → 1 as x → 0. Third, (1 + r/n)^n → e^r as n → ∞. The third is compounding: investing 1 at rate r compounded n times a year grows to (1 + r/n)^n, and as the compounding becomes continuous this tends to e^r.",
          "A function is continuous at a if lim f(x) = f(a): no jump, no hole. Polynomials, exponentials, sines and cosines are continuous everywhere. The intermediate value theorem says that a continuous function that takes the values f(a) < 0 and f(b) > 0 must cross zero somewhere between a and b. It is the reason bisection and every root-finding method can work."
        ],
        worked: [
          { q: "Find the limit as x → 2 of (x² − 4)/(x − 2).", a: "Direct substitution gives 0/0. Factor: (x − 2)(x + 2)/(x − 2) = x + 2 for x ≠ 2. The limit is 2 + 2 = 4." },
          { q: "Find the limit as x → 0 of sin(3x)/x.", a: "Write sin(3x)/x = 3 · sin(3x)/(3x). As x → 0, 3x → 0, so sin(3x)/(3x) → 1. The limit is 3." },
          { q: "An account pays 5% a year. What does 1 grow to after one year as the compounding becomes continuous?", a: "(1 + 0.05/n)^n → e^0.05 = 1.0512711. Compounding once a year gives 1.05; continuous compounding gives 1.05127." }
        ],
        exercises: [
          { q: "Find the limit as x → 3 of (x² − 9)/(x − 3).", a: "Factor: (x − 3)(x + 3)/(x − 3) = x + 3, so the limit is 6." },
          { q: "Find the limit as x → 0 of (1 − cos x)/x².", a: "Multiply top and bottom by (1 + cos x): (1 − cos²x)/(x²(1 + cos x)) = (sin x/x)² · 1/(1 + cos x) → 1 · 1/2 = 1/2." },
          { q: "Find the limit as x → ∞ of (3x² + 2x)/(5x² − 1).", a: "Divide top and bottom by x²: (3 + 2/x)/(5 − 1/x²) → 3/5." },
          { q: "Find the limit as x → 0 of sin(5x)/sin(2x).", a: "Write it as (sin 5x/5x) · (2x/sin 2x) · (5x/2x) → 1 · 1 · 5/2 = 5/2." },
          { q: "Show that x³ + x − 1 = 0 has a root between 0 and 1, and bisect twice to narrow it.", a: "f(0) = −1 and f(1) = 1 and f is continuous, so by the intermediate value theorem there is a root in (0, 1). f(0.5) = −0.375 < 0, so the root is in (0.5, 1). f(0.75) = 0.1719 > 0, so it is in (0.5, 0.75). The root is 0.6823." },
          { q: "Find the limit as n → ∞ of (1 + 0.08/n)^n.", a: "e^0.08 = 1.0832871, so 8% a year compounded continuously gives about 8.33% over a year." }
        ]
      },
      {
        title: "Lesson 2. The derivative: definition and rules",
        time: "6 hours",
        teach: [
          "Take a function f and two points x and x + h. The secant line through them has slope (f(x + h) − f(x))/h, the average rate of change over that step. Shrink h towards zero and the secant turns into the tangent line. The derivative is the limit of the secant slope: f'(x) = lim (f(x + h) − f(x))/h as h → 0. It is the instantaneous rate of change: if f is a position's value and x is the price of the underlying, f'(x) is how much the value moves per unit move in price, which traders call delta.",
          "Derive the power rule once from the definition so that it stops being magic. For f(x) = x², (x + h)² − x² = 2xh + h², so the secant slope is 2x + h, and as h → 0 it becomes 2x. In general d/dx x^n = n x^(n−1). Derivatives of the basic functions you should know cold: e^x → e^x, ln x → 1/x, sin x → cos x, cos x → −sin x.",
          "Rules let you differentiate anything built from those pieces. The sum rule: (f + g)' = f' + g'. The product rule: (fg)' = f'g + fg'. The quotient rule: (f/g)' = (f'g − fg')/g². The chain rule handles a function inside a function: d/dx f(g(x)) = f'(g(x)) · g'(x). Think of it as differentiating the outside while leaving the inside alone, then multiplying by the derivative of the inside.",
          "Logarithmic differentiation handles awkward powers such as x^x: take ln of both sides, differentiate (using the chain rule on the left), then multiply back. A differentiable function is always continuous, but not the reverse: |x| is continuous at 0 and has a corner there, so no derivative exists at that point."
        ],
        worked: [
          { q: "Differentiate x² from the definition.", a: "(x + h)² − x² = 2xh + h². Divide by h: 2x + h. Let h → 0: f'(x) = 2x." },
          { q: "Differentiate e^(−x²/2).", a: "Outside function e^u with u = −x²/2. By the chain rule the derivative is e^u · u' = e^(−x²/2) · (−x) = −x e^(−x²/2)." },
          { q: "Differentiate x ln x.", a: "Product rule: (1)(ln x) + x(1/x) = ln x + 1." }
        ],
        exercises: [
          { q: "Differentiate x³ e^(2x).", a: "Product rule: 3x² e^(2x) + x³ · 2e^(2x) = e^(2x)(3x² + 2x³) = x² (2x + 3) e^(2x)." },
          { q: "Differentiate ln(1 + x²).", a: "Chain rule: (1/(1 + x²)) · 2x = 2x/(1 + x²)." },
          { q: "Differentiate (x² + 1)/(x − 1).", a: "Quotient rule: (2x(x − 1) − (x² + 1))/(x − 1)² = (x² − 2x − 1)/(x − 1)²." },
          { q: "Differentiate √(1 + e^x).", a: "Chain rule: (1/(2√(1 + e^x))) · e^x = e^x/(2√(1 + e^x))." },
          { q: "Differentiate x^x for x > 0.", a: "Let y = x^x, so ln y = x ln x. Differentiate: y'/y = ln x + 1. So y' = x^x (ln x + 1)." },
          { q: "The standard normal density is φ(x) = e^(−x²/2)/√(2π). Show that φ'(x) = −x φ(x).", a: "The constant 1/√(2π) stays. The chain rule on e^(−x²/2) gives e^(−x²/2) · (−x). So φ'(x) = −x · e^(−x²/2)/√(2π) = −x φ(x). This identity is used in many probability derivations." }
        ]
      },
      {
        title: "Lesson 3. Using derivatives: optimisation, linearisation and convexity",
        time: "6 hours",
        teach: [
          "At a smooth maximum or minimum the tangent line is flat, so f'(x) = 0. Such a point is a critical point. To tell what kind it is, look at the second derivative: f'' < 0 means the graph bends downward (concave), so the critical point is a maximum; f'' > 0 means it bends upward (convex), a minimum. To optimise on an interval, compare the critical points with the end points.",
          "Near a point a, the tangent line is a good copy of the function: f(a + h) ≈ f(a) + f'(a) h. This is linearisation. Keep the next term and you get f(a + h) ≈ f(a) + f'(a) h + ½ f''(a) h². In finance this is how a bond's price change is estimated from its duration (the first derivative) and convexity (the second), and how an option's value change is estimated from delta and gamma.",
          "Convexity has a powerful consequence called Jensen's inequality. For a concave function such as ln, the average of the function is at most the function of the average: E[ln X] ≤ ln E[X]. Applied to returns it says that the growth you actually compound is below what the average return suggests, and the gap grows with volatility. This 'volatility drag' is the reason betting too much destroys growth, which is the heart of the Kelly criterion.",
          "Newton's method solves f(x) = 0 by repeating the linearisation trick: from a guess xₙ, take the tangent line, and let its root be the next guess, xₙ₊₁ = xₙ − f(xₙ)/f'(xₙ). Near a simple root it roughly doubles the number of correct digits each step."
        ],
        worked: [
          { q: "A repeated even-money bet wins with probability p = 0.6 and loses with probability 0.4. Betting a fraction f of capital each time, the expected log growth is g(f) = 0.6 ln(1 + f) + 0.4 ln(1 − f). Find the best f.", a: "g'(f) = 0.6/(1 + f) − 0.4/(1 − f). Set to zero: 0.6(1 − f) = 0.4(1 + f), so 0.6 − 0.6f = 0.4 + 0.4f, so f = 0.2. g'' is negative (both terms are concave), so it is a maximum. In general f = p − q." },
          { q: "Use Newton's method to estimate √2, starting at 1.", a: "Solve x² − 2 = 0, so xₙ₊₁ = xₙ − (xₙ² − 2)/(2xₙ). x₁ = 1.5, x₂ = 1.41667, x₃ = 1.414216, and the true value is 1.414214." }
        ],
        exercises: [
          { q: "Find the maximum of f(x) = x e^(−x) for x ≥ 0.", a: "f'(x) = e^(−x)(1 − x) = 0 at x = 1. f'' is negative there, so it is a maximum, f(1) = 1/e = 0.3679." },
          { q: "Linearise √(1 + x) near x = 0 and use it to estimate √1.04.", a: "f(0) = 1, f'(x) = 1/(2√(1 + x)), f'(0) = 1/2, so √(1 + x) ≈ 1 + x/2. With x = 0.04: 1.02. The exact value is 1.0198039." },
          { q: "Minimise A/x + Bx for x > 0. Then evaluate it for A = 100, B = 0.04.", a: "Derivative: −A/x² + B = 0, so x = √(A/B), and the minimum value is 2√(AB). With A = 100, B = 0.04: x = 50 and the minimum is 4. (This is the shape of the cost trade-off in trade execution: a cost that falls with x plus one that rises with x.)" },
          { q: "A fund's return is +50% or −50% with equal probability each period. What is the average return, and what is the typical compounded growth per period?", a: "The average return is 0. The expected log growth is ½ ln(1.5) + ½ ln(0.5) = ½ ln(0.75) = −0.1438, so the typical growth factor is e^(−0.1438) = √0.75 = 0.866, a loss of 13.4% per period. This is Jensen's inequality at work: E[ln X] = −0.1438 < ln E[X] = 0." },
          { q: "Use Newton's method on f(x) = x² − 5, starting at x₀ = 2, for three steps.", a: "xₙ₊₁ = xₙ − (xₙ² − 5)/(2xₙ). x₁ = 2.25, x₂ = 2.236111, x₃ = 2.236068, which is √5 to six decimals." },
          { q: "Show that ln x is concave and explain in one sentence what that says about E[ln X] and ln E[X].", a: "(ln x)'' = −1/x² < 0, so ln is concave. A concave function lies above its chords, so the average of the function values is below the function of the average: E[ln X] ≤ ln E[X]." }
        ]
      },
      {
        title: "Lesson 4. Taylor series and approximation",
        time: "5 hours",
        teach: [
          "Linearisation copies a function's value and slope at a point. Taylor's idea is to copy more: the value, the slope, the curvature and so on. The Taylor series of f about 0 is f(0) + f'(0)x + f''(0)x²/2! + f'''(0)x³/3! + ... The partial sum up to degree n is a polynomial that agrees with f to n derivatives, so near 0 it is a very good copy.",
          "Learn these five by heart. e^x = 1 + x + x²/2! + x³/3! + ... for all x. sin x = x − x³/3! + x⁵/5! − ... for all x. cos x = 1 − x²/2! + x⁴/4! − ... for all x. ln(1 + x) = x − x²/2 + x³/3 − ... for −1 < x ≤ 1. And 1/(1 − x) = 1 + x + x² + ... for |x| < 1. The last one is the geometric series, and the binomial series (1 + x)^a = 1 + ax + a(a − 1)x²/2! + ... generalises it.",
          "Series turn hard limits into easy ones. To find lim (e^x − 1 − x)/x² as x → 0, replace e^x by its series: (x²/2 + x³/6 + ...)/x² → 1/2. They also let you size an error: if you keep terms up to xⁿ, the first term you dropped tells you the size of what you are neglecting.",
          "A finance use you will meet constantly: a simple return r and the matching log return ln(1 + r) differ slightly. ln(1 + r) = r − r²/2 + r³/3 − ..., so for a small return the log return is smaller than the simple return by about r²/2. For a 10% return, ln 1.1 = 0.0953, which is 0.0047 below 0.10."
        ],
        worked: [
          { q: "Estimate ln(1.05) with the first three terms of the series.", a: "ln(1 + x) ≈ x − x²/2 + x³/3 with x = 0.05: 0.05 − 0.00125 + 0.0000417 = 0.0487917. The exact value is 0.0487902." },
          { q: "Find lim (e^x − 1 − x)/x² as x → 0.", a: "e^x − 1 − x = x²/2 + x³/6 + ..., so dividing by x² gives 1/2 + x/6 + ... → 1/2." }
        ],
        exercises: [
          { q: "Write the Taylor polynomial of cos x up to degree 4.", a: "1 − x²/2 + x⁴/24." },
          { q: "Use the first four terms of the series for e^x to estimate e^0.1.", a: "1 + 0.1 + 0.005 + 0.0001667 = 1.1051667. The exact value is 1.1051709, so the error is 0.000004." },
          { q: "A 10% simple return corresponds to what log return? How far is the quick estimate r − r²/2 from it?", a: "ln 1.1 = 0.09531. The estimate 0.10 − 0.005 = 0.095, so the estimate is within 0.0003." },
          { q: "Use 1/(1 − x) = 1 + x + x² + ... to sum 1 + 0.9 + 0.9² + ...", a: "With x = 0.9: 1/(1 − 0.9) = 10." },
          { q: "Use the binomial series (1 + x)^(1/2) = 1 + x/2 − x²/8 + ... to estimate √1.1.", a: "With x = 0.1: 1 + 0.05 − 0.00125 = 1.04875. The exact value is 1.0488088." },
          { q: "Explain why e^x ≥ 1 + x for all x, using the series for x ≥ 0 and the idea of convexity for x < 0.", a: "For x ≥ 0 every term of the series is non-negative, so e^x ≥ 1 + x. For any x, e^x is convex and 1 + x is its tangent line at 0, and a convex function lies above its tangent lines, so the inequality holds for negative x too." }
        ]
      },
      {
        title: "Lesson 5. Integration: accumulation and the fundamental theorem",
        time: "6 hours",
        teach: [
          "The derivative breaks a quantity into rates. The integral puts rates back together. The definite integral of f from a to b is the signed area under the graph. Cut [a, b] into thin strips, add width times height for each, and take the limit as the strips get thinner: that is a Riemann sum, and its limit is ∫ₐᵇ f(x) dx.",
          "The fundamental theorem of calculus links the two halves. Part one: if F(x) = ∫ₐˣ f(t) dt, then F'(x) = f(x): differentiating an accumulated area gives back the height. Part two: if G' = f, then ∫ₐᵇ f(x) dx = G(b) − G(a). That is why we hunt for antiderivatives, and why a derivative table read backwards is an integral table: ∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C for n ≠ −1, ∫ 1/x dx = ln|x| + C, ∫ eˣ dx = eˣ + C, ∫ sin x dx = −cos x + C.",
          "Two techniques cover most of what you will meet. Substitution undoes the chain rule: if the integrand contains g(x) and its derivative g'(x), set u = g(x), so du = g'(x) dx. Integration by parts undoes the product rule: ∫ u dv = uv − ∫ v du. Choose u to be the factor that gets simpler when differentiated (a power of x or a logarithm) and dv the part you can integrate.",
          "Integrals are how probability works. A density f(x) with f ≥ 0 and total area 1 gives probabilities as areas: P(a ≤ X ≤ b) = ∫ₐᵇ f(x) dx. The mean is E[X] = ∫ x f(x) dx and the variance is E[X²] − (E[X])². The cumulative distribution F(x) = ∫ f is the integral and the density is its derivative, which is the fundamental theorem again."
        ],
        worked: [
          { q: "Compute ∫ from 0 to 1 of x² dx.", a: "An antiderivative is x³/3, so the integral is 1/3 − 0 = 1/3." },
          { q: "Compute ∫ 2x e^(x²) dx.", a: "Let u = x², du = 2x dx. The integral becomes ∫ eᵘ du = eᵘ + C = e^(x²) + C." },
          { q: "Compute ∫ x eˣ dx.", a: "Take u = x, dv = eˣ dx, so du = dx and v = eˣ. Then ∫ x eˣ dx = x eˣ − ∫ eˣ dx = (x − 1)eˣ + C." }
        ],
        exercises: [
          { q: "Compute ∫ from 0 to π of sin x dx.", a: "[−cos x] from 0 to π = −(−1) − (−1) = 2." },
          { q: "Compute ∫ x ln x dx.", a: "Take u = ln x, dv = x dx, so du = dx/x and v = x²/2. Then ∫ x ln x dx = (x²/2) ln x − ∫ x/2 dx = (x²/2) ln x − x²/4 + C." },
          { q: "An exponential random variable has density λe^(−λx) for x ≥ 0. Check that it integrates to 1 and find its mean.", a: "∫ from 0 to ∞ of λe^(−λx) dx = [−e^(−λx)] = 1. The mean is ∫ x λ e^(−λx) dx; by parts with u = x, dv = λe^(−λx) dx this is [−x e^(−λx)] + ∫ e^(−λx) dx = 0 + 1/λ. So the mean is 1/λ." },
          { q: "Compute ∫ from 0 to 1 of 1/(1 + x²) dx.", a: "An antiderivative is arctan x, so the integral is arctan 1 − arctan 0 = π/4." },
          { q: "Find d/dx of ∫ from 0 to x² of e^(−t²) dt.", a: "By the fundamental theorem and the chain rule: e^(−(x²)²) · 2x = 2x e^(−x⁴)." },
          { q: "Let X be uniform on [0, 1] (density 1). Find E[X] and Var(X).", a: "E[X] = ∫ x dx = 1/2. E[X²] = ∫ x² dx = 1/3. Var(X) = 1/3 − 1/4 = 1/12." }
        ]
      },
      {
        title: "Lesson 6. Improper integrals and the Gaussian integral",
        time: "6 hours",
        teach: [
          "An improper integral has an infinite range or an integrand that blows up. We define it as a limit: ∫₁^∞ f = lim ∫₁ᵇ f as b → ∞. The test case is ∫₁^∞ x^(−p) dx, which equals 1/(p − 1) when p > 1 and diverges for p ≤ 1. Near zero the story reverses: ∫₀¹ x^(−p) dx converges for p < 1 and diverges for p ≥ 1. The borderline p = 1 diverges both ways because ∫ 1/x dx = ln x.",
          "The gamma function generalises the factorial: Γ(s) = ∫₀^∞ x^(s−1) e^(−x) dx, and integration by parts gives Γ(s + 1) = s Γ(s), so Γ(n + 1) = n! for whole n. It appears in the moments of exponential and gamma distributions.",
          "The most important improper integral in quantitative finance is the Gaussian integral: ∫ from −∞ to ∞ of e^(−x²/2) dx = √(2π). No elementary antiderivative exists, yet the value is exact. The standard proof squares the integral and switches to polar coordinates in two dimensions; you will meet that in multivariable calculus. For now, accept the value: it is why the standard normal density is e^(−x²/2)/√(2π), so that it integrates to 1.",
          "Completing the square lets you compute expectations of exponentials of a normal variable. For Z ~ N(0, 1), E[e^(σZ)] = ∫ e^(σz) e^(−z²/2)/√(2π) dz. Combine the exponents: σz − z²/2 = −(z − σ)²/2 + σ²/2. So the integral is e^(σ²/2) times the integral of a normal density centred at σ, which is 1. Hence E[e^(σZ)] = e^(σ²/2). This single result underlies lognormal prices and the Black–Scholes formula."
        ],
        worked: [
          { q: "Evaluate ∫ from 1 to ∞ of x^(−2) dx, and ∫ from 0 to 1 of x^(−1/2) dx. Does ∫ from 1 to ∞ of 1/x dx converge?", a: "First: [−1/x] from 1 to ∞ = 0 − (−1) = 1. Second: [2√x] from 0 to 1 = 2. Third: [ln x] from 1 to b is ln b → ∞, so it diverges." },
          { q: "Show E[e^(σZ)] = e^(σ²/2) for Z ~ N(0, 1).", a: "E[e^(σZ)] = ∫ e^(σz − z²/2)/√(2π) dz. Since σz − z²/2 = −(z − σ)²/2 + σ²/2, this is e^(σ²/2) ∫ e^(−(z − σ)²/2)/√(2π) dz = e^(σ²/2) · 1." }
        ],
        exercises: [
          { q: "For which p does ∫ from 1 to ∞ of x^(−p) dx converge, and what is the value?", a: "It converges exactly when p > 1, and equals 1/(p − 1)." },
          { q: "Compute ∫ from 0 to ∞ of x² e^(−x) dx.", a: "This is Γ(3) = 2! = 2. (By parts twice: 2 ∫ x e^(−x) dx = 2 · 1.)" },
          { q: "Given ∫ from −∞ to ∞ of e^(−x²/2) dx = √(2π), find ∫ from −∞ to ∞ of e^(−x²) dx.", a: "Substitute x = y/√2, dx = dy/√2: the integral becomes (1/√2) ∫ e^(−y²/2) dy = √(2π)/√2 = √π." },
          { q: "For Z ~ N(0, 1), show E[Z²] = 1 using integration by parts.", a: "E[Z²] = ∫ z · zφ(z) dz. Since φ'(z) = −zφ(z), take u = z, dv = zφ dz so v = −φ. Then E[Z²] = [−zφ(z)] + ∫ φ(z) dz = 0 + 1 = 1." },
          { q: "A stock's log return over a year is N(−σ²/2, σ²) with σ = 0.2. Find the expected gross return E[e^(log return)].", a: "Write the log return as −σ²/2 + σZ. Then E[e^(−σ²/2 + σZ)] = e^(−σ²/2) e^(σ²/2) = 1. So the expected gross return is exactly 1 (a 0% expected rate); the −σ²/2 drift is the correction that makes the lognormal mean equal 1. The same calculation with E[e^(0.2Z)] gives e^0.02 = 1.0202." },
          { q: "Compute ∫ from 0 to ∞ of e^(−x²/2) dx.", a: "By symmetry it is half of √(2π), so √(π/2) = 1.2533." }
        ]
      },
      {
        title: "Lesson 7. Sequences, series and convergence",
        time: "6 hours",
        teach: [
          "A sequence is a list a₁, a₂, a₃, ... and it converges if the terms settle on one number. A series is the sum of a sequence's terms, Σ aₖ, and it converges if the running totals (the partial sums) settle. A series can only converge if its terms go to zero, but that is not enough: the harmonic series 1 + 1/2 + 1/3 + ... has terms going to zero and still grows without bound.",
          "Three families are enough to start. The geometric series Σ rᵏ (k from 0) equals 1/(1 − r) when |r| < 1 and diverges otherwise. The p-series Σ 1/kᵖ converges exactly when p > 1 (the integral test links it to ∫ x^(−p)). A telescoping series cancels in the middle: Σ 1/(k(k + 1)) = Σ (1/k − 1/(k + 1)), so the partial sum up to N is 1 − 1/(N + 1) → 1.",
          "The ratio test compares neighbouring terms: if |aₖ₊₁/aₖ| tends to L < 1, the series converges; if L > 1, it diverges; if L = 1, the test says nothing. It also gives the radius of convergence of a power series Σ cₖ xᵏ, the range of x for which the series works. Differentiating the geometric series term by term gives Σ k xᵏ⁻¹ = 1/(1 − x)², a useful trick for sums with a factor k.",
          "Finance is full of series. A perpetuity paying C each year, discounted at rate r, is worth Σ C/(1 + r)ᵏ = C/r. A perpetuity whose payment grows at rate g is worth C/(r − g) when r > g, where C is the first payment. A bond is a finite geometric series plus the redemption value. The expected number of tosses of a fair coin until the first head is Σ k (1/2)ᵏ = 2, a classic interview result."
        ],
        worked: [
          { q: "Sum Σ from k = 1 to ∞ of 1/(k(k + 1)).", a: "Write 1/(k(k + 1)) = 1/k − 1/(k + 1). The partial sum to N is 1 − 1/(N + 1), which tends to 1." },
          { q: "What is a perpetuity paying 5 a year worth when the discount rate is 8%?", a: "C/r = 5/0.08 = 62.5." }
        ],
        exercises: [
          { q: "Sum Σ from k = 0 to ∞ of (2/3)ᵏ.", a: "1/(1 − 2/3) = 3." },
          { q: "Does Σ 1/√k converge?", a: "It is a p-series with p = 1/2 ≤ 1, so it diverges." },
          { q: "Find the radius of convergence of Σ k xᵏ using the ratio test, and the sum at x = 0.5.", a: "|aₖ₊₁/aₖ| = (k + 1)|x|/k → |x|, so it converges for |x| < 1: radius 1. Differentiating 1/(1 − x) gives Σ k xᵏ⁻¹ = 1/(1 − x)², so Σ k xᵏ = x/(1 − x)². At x = 0.5 this is 0.5/0.25 = 2." },
          { q: "A growing perpetuity pays 10 next year and grows 4% a year. At a 9% discount rate, what is it worth?", a: "C/(r − g) = 10/(0.09 − 0.04) = 200." },
          { q: "Find Σ from k = 1 to ∞ of k/2ᵏ.", a: "This is Σ k (1/2)ᵏ = x/(1 − x)² at x = 1/2, which equals 2." },
          { q: "A fair coin is tossed until the first head. What is the expected number of tosses?", a: "The number of tosses is k with probability (1/2)ᵏ, so the mean is Σ k (1/2)ᵏ = 2." }
        ]
      }
    ],
    project: {
      title: "Project: a numerical calculus toolkit in Python",
      time: "5 hours",
      goal: "Rebuild the main ideas of the course as code and check each against the exact answer you derived by hand.",
      tasks: [
        "Write central_diff(f, x, h) = (f(x + h) − f(x − h))/(2h). For f = sin at x = 1, compare its error with the one-sided formula (f(x + h) − f(x))/h for h = 1e-1, 1e-3, 1e-5, 1e-7, 1e-9. Explain why the error first falls and then rises.",
        "Write newton(f, df, x0) and use it to compute √2, √5 and the root of x³ + x − 1 = 0. Count the iterations to reach 1e-12.",
        "Write trapezoid(f, a, b, n) and simpson(f, a, b, n). Integrate sin from 0 to π with n = 4, 8, 16, 32 and print the errors. Which method improves faster when n doubles?",
        "Approximate ∫ from −8 to 8 of e^(−x²/2) dx numerically and compare it with √(2π).",
        "Estimate E[e^(σZ)] for σ = 0.2 by averaging e^(0.2Z) over 1,000,000 normal samples and compare it with e^0.02.",
        "Plot (or tabulate) the partial sums of Σ 1/k and Σ 1/k² for k up to 10,000 and say which converges and to what."
      ],
      check: "For sin at x = 1, the central-difference error is about 1e-11 at h = 1e-5 and the one-sided error about 4e-6; at h = 1e-9 rounding makes both worse (about 3e-9 and 5e-8). Newton gives 1.4142135624, 2.2360679775 and 0.6823278038 in 5, 4 and 5 steps from starting guesses 1, 2 and 1 (stopping when |f| < 1e-12). Simpson's error shrinks about 16 times per doubling of n (4.6e-3 at n = 4 to 1.0e-6 at n = 32) and the trapezoid error about 4 times (0.104 to 0.0016). The Gaussian integral comes to 2.5066 and the Monte Carlo average is about 1.020, close to e^0.02 = 1.0202 but not exact because it is a random estimate. The harmonic sum to 10,000 is about 9.79 and still growing, while Σ 1/k² is about 1.6448, approaching π²/6 = 1.6449."
    },
    checkpoint: {
      title: "Checkpoint test",
      time: "90 minutes, closed book. Pass mark: 8 out of 10.",
      questions: [
        { q: "Find the limit as x → 0 of (e^(3x) − 1)/x.", a: "3, using (eᵘ − 1)/u → 1 with u = 3x." },
        { q: "Differentiate f(x) = ln(x² + 1) e^(−x).", a: "f'(x) = e^(−x)(2x/(x² + 1) − ln(x² + 1))." },
        { q: "Find the maximum of g(f) = 0.55 ln(1 + f) + 0.45 ln(1 − f) and its value.", a: "f = p − q = 0.1. The value is 0.55 ln 1.1 + 0.45 ln 0.9 = 0.05242 − 0.04741 = 0.00501." },
        { q: "Use a two-term Taylor estimate to approximate ln(0.96).", a: "ln(1 + x) ≈ x − x²/2 with x = −0.04: −0.04 − 0.0008 = −0.0408. The exact value is −0.040822." },
        { q: "Compute ∫ from 0 to 1 of x e^(x²) dx.", a: "Let u = x², du = 2x dx: ½ ∫ eᵘ du from 0 to 1 = ½(e − 1) = 0.8591." },
        { q: "Compute ∫ from 1 to ∞ of 1/x³ dx.", a: "[−1/(2x²)] from 1 to ∞ = 1/2." },
        { q: "If Z ~ N(0, 1), find E[e^(0.5Z)] to four decimals.", a: "e^(0.125) = 1.1331." },
        { q: "Does Σ from k = 1 to ∞ of k/(k² + 1) converge? Give the reason.", a: "No. The terms behave like 1/k, so by comparison with the harmonic series it diverges." },
        { q: "A perpetuity pays 3 next year and grows at 2% a year. The discount rate is 7%. What is it worth?", a: "3/(0.07 − 0.02) = 60." },
        { q: "Apply Newton's method to f(x) = x² − 3 from x₀ = 2 for two steps.", a: "x₁ = 2 − 1/4 = 1.75, x₂ = 1.75 − (3.0625 − 3)/3.5 = 1.732143, compared with √3 = 1.732051." }
      ]
    }
  }
};
