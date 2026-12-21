from authoring import Q
import math
TOPIC = ("t4", "m4", "Curvature and Deflection of Beams",
         "Module 4 · EI y″ = M, integration, Macaulay's method, standard results and validity of the small-slope theory",
         [("4.1", "Curvature and the deflection equation"), ("4.2", "Boundary conditions"), ("4.3", "Standard deflection results"),
          ("4.4", "Macaulay's method"), ("4.5", "Cantilever with tip moment and rigid arm"), ("4.6", "Validity, superposition and shear deflection")])
C, M_, N_ = "conceptual", "mathematical", "observation"
qs = []

qs.append(Q(1, "recall", 1, 1, "4.1",
  "With $y$ measured upward and sagging bending moment positive, the differential equation of the deflection curve of a beam of flexural rigidity $EI$ is:",
  r"$EI\,\dfrac{d^2y}{dx^2}=M(x)$",
  [(r"$EI\,\dfrac{dy}{dx}=M(x)$", "The slope $dy/dx$ is the first integral of the curvature; the moment is proportional to the **curvature** $y''$.", "slope-for-curvature", C),
   (r"$EI\,\dfrac{d^2y}{dx^2}=V(x)$", "The shear force is related to the **third** derivative: $EI\\,y'''=V$.", "shear-for-moment", C),
   (r"$EI\,\dfrac{d^4y}{dx^4}=M(x)$", "The fourth derivative corresponds to the load: $EI\\,y''''=q$.", "fourth-derivative", C)],
  "From the flexure formula $M/I=E/R$ and the small-slope curvature $1/R\\approx y''$: $EI\\,y''=M$. Differentiating gives $EI\\,y'''=V$ and $EI\\,y''''=-q$.",
  r"$EI\,y''=M$", ["revision", "formula"]))

qs.append(Q(2, "concept", 2, 2, "4.2",
  "Which pair of boundary conditions applies at a **fixed** (built-in) end of a beam?",
  "zero deflection and zero slope",
  [("zero deflection and zero bending moment", "That is a **pin or roller**: free to rotate, so there is no moment, but deflection is prevented.", "pin-conditions", C),
   ("zero slope only", "A fixed end also prevents deflection, so $y=0$ as well.", "slope-only", C),
   ("zero deflection only", "That is a pin or roller condition. The built-in end also prevents rotation, so $y'=0$.", "deflection-only", C)],
  "A fixed end holds the beam against both translation and rotation: $y=0$ and $y'=0$. A pin or roller gives $y=0$ only. At midspan of a symmetric beam under symmetric load $y'=0$ by symmetry.",
  r"fixed: $y=y'=0$", ["revision"]))

qs.append(Q(3, "concept", 2, 2, "4.1",
  "The approximation $1/R\\approx y''$ is acceptable when:",
  "the slope is small, $(y')^2\\ll1$, because the exact curvature $y''/[1+(y')^2]^{3/2}$ then reduces to $y''$",
  [("the material is linear elastic", "Linear elasticity is needed for $M=EI/R$, but the approximation concerns the **geometry** of the curve: the exact curvature formula holds for any material.", "material-condition", C),
   ("the beam is statically determinate", "Determinacy has no bearing on the curvature approximation.", "determinacy", C),
   ("the deflection is much larger than the depth", "That would make the slopes large and the approximation worse.", "large-deflection", C)],
  "The exact curvature $\\dfrac{y''}{[1+(y')^2]^{3/2}}$ is pure geometry. For slopes below about 0.1 the bracket is within 1.5% of 1.",
  r"$\dfrac1R=\dfrac{y''}{[1+(y')^2]^{3/2}}$", ["revision"]))

err = ((1 + 0.3**2)**1.5 - 1) * 100
qs.append(Q(4, "numerical", 3, 3, "4.1",
  "By what percentage does the approximation $1/R\\approx y''$ overestimate the exact curvature where the slope is $y'=0.3$?",
  f"{err:.1f}%",
  [("9.0%", "That is $(y')^2$ as a percentage. The exact bracket is raised to the power $3/2$: $(1+0.09)^{3/2}=1.138$.", "forgot-3-2-power", M_),
   ("30%", "That equates the percentage error with the slope itself. The error is $(1+y'^2)^{3/2}-1$.", "slope-as-error", M_),
   ("1.5%", "That is the error at $y'=0.1$, not 0.3.", "wrong-slope", M_)],
  f"Approximate/exact $=(1+y'^2)^{{3/2}}=(1.09)^{{1.5}}=1.138$, so the error is {err:.1f}%. At $y'=0.1$ it is 1.5% and at 0.5 it is 39.8%.",
  r"$(1+y'^2)^{3/2}$", ["numeric"]))

w, L, E, Ib = 10.0, 4000.0, 2e5, 100 * 200**3 / 12
EI = E * Ib
ymid = 5 * w * L**4 / (384 * EI)
qs.append(Q(5, "numerical", 2, 2, "4.3",
  "A simply supported beam of span 4 m carries a UDL of 10 kN/m. Its section is 100 × 200 mm (deep side vertical) and $E=200$ GPa. The midspan deflection is:",
  f"{ymid:.2f} mm",
  [(f"{w*L**4/(384*EI):.2f} mm", "The factor 5 in $5wL^4/384EI$ was dropped.", "dropped-five", M_),
   (f"{5*w*L**4/(48*EI):.2f} mm", "The denominator 48 belongs to the central point load result $PL^3/48EI$; for a UDL it is 384.", "wrong-denominator", M_),
   (f"{w*L**4/(8*EI):.2f} mm", "$wL^4/8EI$ is the tip deflection of a **cantilever** under a UDL, not a simply supported beam.", "cantilever-formula", C)],
  f"$I=\\dfrac{{100(200)^3}}{{12}}=6.667\\times10^7$ mm⁴, $EI=1.3333\\times10^{{13}}$ N·mm², and $y_{{mid}}=\\dfrac{{5wL^4}}{{384EI}}=\\dfrac{{5(10)(4000)^4}}{{384(1.3333\\times10^{{13}})}}={ymid:.2f}$ mm. Span/deflection $=1600$.",
  r"$y_{mid}=\dfrac{5wL^4}{384EI}$", ["numeric", "formula"]))

thA = w * L**3 / (24 * EI)
qs.append(Q(6, "numerical", 2, 2, "4.3",
  "For the beam in the previous question the slope at the support is:",
  f"{thA:.4f} rad",
  [(f"{w*L**3/(6*EI):.4f} rad", "$wL^3/6EI$ is the tip slope of a **cantilever** under a UDL, not the support slope of a simply supported beam.", "cantilever-formula", C),
   (f"{w*L**3/(16*EI):.4f} rad", "$PL^2/16EI$ is the support slope for a **central point load** $P$. Substituting $P=wL$ treats the UDL as a point load at midspan.", "point-load-formula", C),
   (f"{w*L**3/(48*EI):.4f} rad", "The factor 48 belongs to the central point load deflection $PL^3/48EI$; it has no meaning for the slope under a UDL.", "wrong-denominator", M_)],
  f"Integrating $EI\\,y''=\\tfrac{{wl}}2x-\\tfrac w2x^2$ with $y(0)=y(l)=0$ gives $C_1=-wl^3/24$, so $\\theta_A=-\\dfrac{{wl^3}}{{24EI}}$, magnitude {thA:.4f} rad. This small slope justifies the small-slope theory.",
  r"$\theta_A=\dfrac{wL^3}{24EI}$", ["numeric", "formula"]))

qs.append(Q(7, "concept", 3, 3, "4.3",
  "A simply supported beam carries a load that rises linearly from zero at A to a maximum at B. The point of maximum deflection is:",
  "not at midspan, but at about $0.519\\,L$ from A, shifted toward the heavier end B",
  [("exactly at midspan, because the supports are symmetric", "The **supports** are symmetric, the **load** is not. The deflected shape is not symmetric about midspan.", "supports-symmetry", C),
   ("at about $0.481\\,L$ from A, shifted toward the lighter end", "The maximum shifts toward the **heavier** end, where more load sits.", "wrong-side", C),
   ("at support B, where the load is greatest", "Deflection is zero at a support. The maximum is where the slope is zero, inside the span.", "at-support", C)],
  "Setting $y'=0$ in the triangular-load solution gives $15u^2-30u+7=0$ with $u=x^2/L^2$, whose root below 1 is $u=1-\\sqrt{8/15}$, so $x=0.519L$. At midspan the slope is still $-0.0012\\,q_0L^3/EI$.",
  r"$y'=0\Rightarrow x=0.519L$", ["trap"]))

qs.append(Q(8, "numerical", 4, 4, "4.3",
  "A simply supported beam of span $L$ carries a load rising from zero at A to $w$ per unit length at B. The slope of largest magnitude is:",
  r"$\dfrac{wL^3}{45EI}$ at B",
  [(r"$\dfrac{wL^3}{45EI}$ at A", "The value is right but the end is wrong. The heavier end B rotates more: $\\theta_B=8wL^3/360EI$ against $\\theta_A=7wL^3/360EI$.", "end-swapped", C),
   (r"$\dfrac{7wL^3}{360EI}$ at B", "$7wL^3/360EI$ is the slope at **A**. At B the slope is $8wL^3/360EI=wL^3/45EI$.", "value-swapped", M_),
   (r"$\dfrac{wL^3}{24EI}$ at B", "$wL^3/24EI$ is the UDL result with total load $wL$. The triangular load is only half as heavy and unsymmetric.", "udl-value", M_)],
  "With $M=\\dfrac{wL}6x-\\dfrac{w}{6L}x^3$: $EI\\,\\theta=\\dfrac{wL}{12}x^2-\\dfrac{w}{24L}x^4+C_1$ and $y(L)=0$ gives $C_1=-\\dfrac{7wL^3}{360}$. So $\\theta_A=-\\dfrac{7wL^3}{360EI}$ and $\\theta_B=+\\dfrac{wL^3}{45EI}$, larger at the heavier end.",
  r"$\theta_B=\dfrac{wL^3}{45EI}$", ["numeric", "trap"]))

EI2, l2, M0 = 1.3333e13, 1000.0, 5e6
th = M0 * l2 / EI2
qs.append(Q(9, "numerical", 3, 3, "4.5",
  "A cantilever with $EI=1.3333\\times10^{13}$ N·mm² and length 1 m carries a hogging couple of 5 kN·m at its free end. The tip slope has magnitude:",
  f"{th:.2e} rad".replace("e-04", "×10⁻⁴"),
  [(f"{th/2:.3e} rad".replace("e-04", "×10⁻⁴"), "That divides by 2, as for the tip **deflection** $M_0l^2/2EI$. The slope is $M_0l/EI$.", "deflection-formula", M_),
   (f"{th*2:.2e} rad".replace("e-04", "×10⁻⁴"), "Doubling the answer corresponds to no standard cantilever result; with constant moment the slope grows linearly to $M_0l/EI$.", "doubled", M_),
   (f"{th/3:.3e} rad".replace("e-04", "×10⁻⁴"), "$M_0l/3EI$ is the end slope in a different problem (a simply supported beam with an end couple).", "other-case", C)],
  f"$M=-M_0$ everywhere, so $EI\\,y'=-M_0x$ and the tip slope is $M_0l/EI=\\dfrac{{5\\times10^6(1000)}}{{1.3333\\times10^{{13}}}}={th:.3e}$ rad. The beam bends into a circular arc of radius $EI/M_0$.",
  r"$\theta=\dfrac{M_0l}{EI},\ y=\dfrac{M_0l^2}{2EI}$", ["numeric", "formula"]))

yt = M0 * l2**2 / (2 * EI2)
qs.append(Q(10, "numerical", 3, 3, "4.5",
  "For the cantilever of the previous question, a rigid arm of length 1 m continues from the tip. The deflection of the far end of the arm is:",
  f"{3*yt:.4f} mm",
  [(f"{yt:.4f} mm", "That is the deflection of the cantilever tip alone. The rigid arm rotates with the tip and adds a further $\\theta_{tip}\\,l$.", "tip-only", C),
   (f"{2*yt:.4f} mm", "The arm adds $\\theta l=M_0l^2/EI=2y_{tip}$, so the total is $y_{tip}+2y_{tip}=3y_{tip}$, not $2y_{tip}$.", "added-once", M_),
   (f"{1.5*yt:.4f} mm", "Taking the arm's contribution as half its length (as if its tilt acted at its midpoint) is wrong: a rigid arm tilts as a whole, so its far end moves $\\theta l$.", "half-arm", C)],
  f"$y_{{tip}}=\\dfrac{{M_0l^2}}{{2EI}}={yt:.4f}$ mm and $\\theta_{{tip}}=\\dfrac{{M_0l}}{{EI}}={th:.3e}$ rad. The arm adds $\\theta_{{tip}}\\,l={2*yt:.4f}$ mm, so $\\delta=\\dfrac{{3M_0l^2}}{{2EI}}={3*yt:.4f}$ mm (small-angle assumption $\\tan\\theta\\approx\\theta$).",
  r"$\delta=\dfrac{3M_0l^2}{2EI}$", ["numeric"]))

qs.append(Q(11, "concept", 3, 3, "4.5",
  "The 'rigid arm' result for the deflection of the far end would be unchanged if the extension beyond the tip were flexible instead, provided that:",
  "the extension carries no bending moment, so it stays straight along the tangent at the tip",
  [("the extension has the same $EI$ as the cantilever", "Its stiffness does not matter if the moment in it is zero; with zero moment it is straight whatever its $EI$.", "same-EI", C),
   ("the extension is shorter than the cantilever", "Length does not matter either; the far end simply lies along the straight tangent.", "shorter", C),
   ("the tip slope is zero", "The tip slope is not zero: it is the very quantity that tilts the arm.", "slope-zero", C)],
  "Beyond the tip, $M=0$ so $y''=M/EI=0$: the extension is a straight line continuing at the tip's slope. Far-end deflection is $y_{tip}+\\theta_{tip}\\,l$ either way. Rigidity matters only if the arm itself carries load.",
  "M = 0 ⇒ straight", ["revision"]))

qs.append(Q(12, "concept", 3, 3, "4.4",
  "In Macaulay's method, a UDL $w$ that starts at $x=a$ and runs to the end of the span contributes which term to the bending moment expression $M(x)$ (sagging positive)?",
  r"$-\dfrac{w}{2}\langle x-a\rangle^{2}$",
  [(r"$-w\langle x-a\rangle$", "That is the term for a **point load** $w$ at $x=a$. A distributed load gives a squared term because its resultant and lever arm both grow with $x-a$.", "point-load-term", C),
   (r"$-\dfrac{w}{6}\langle x-a\rangle^{3}$", "A cubic term arises from a **linearly varying** load, one degree higher.", "ramp-term", C),
   (r"$+\dfrac{w}{2}\langle x-a\rangle^{2}$", "The magnitude is right but the sign is not: a downward load reduces the sagging moment of the left-hand forces.", "sign", C)],
  "The load on the left of a section is $w(x-a)$ acting at $(x-a)/2$ from the section, so its moment is $-\\dfrac w2(x-a)^2$. The bracket $\\langle x-a\\rangle$ is zero for $x<a$, which lets one expression cover the whole beam.",
  r"$\langle x-a\rangle^n$", ["revision"]))

qs.append(Q(13, "concept", 3, 3, "4.4",
  "A clockwise couple $M_0$ is applied at $x=a$ of a simply supported beam. In the Macaulay expression for $EI\\,y''$ (sagging positive) it appears as:",
  r"$+M_0\langle x-a\rangle^{0}$",
  [(r"$+M_0\langle x-a\rangle^{1}$", "A first-power term would increase linearly with $x$, which is the signature of a force, not a couple.", "force-term", C),
   (r"$-M_0\langle x-a\rangle^{0}$", "The power is right but the sign is reversed: a clockwise couple on the left of a section adds to the sagging moment.", "sign", C),
   (r"$+\dfrac{M_0}{2}\langle x-a\rangle^{2}$", "A squared term belongs to a uniformly distributed load.", "udl-term", C)],
  "A couple makes $M$ jump by $+M_0$ (clockwise) and then stay constant, so its Macaulay term has power zero: $\\langle x-a\\rangle^0=0$ before $a$ and $1$ after. On integrating it becomes $M_0\\langle x-a\\rangle$ in the slope and $\\tfrac{M_0}{2}\\langle x-a\\rangle^2$ in the deflection.",
  r"$M_0\langle x-a\rangle^0$", ["trap"]))

qs.append(Q(14, "apply", 3, 3, "4.4",
  "A 50 kN downward load acts at a point D on a bracket fixed to a beam at C, with D 0.5 m horizontally to the left of C. For the beam analysis this load is equivalent to:",
  "a 50 kN downward load at C together with a 25 kN·m counter-clockwise couple",
  [("a 50 kN downward load at C only", "Moving a force sideways to C adds a moment equal to the force times the offset: $50\\times0.5=25$ kN·m.", "no-couple", C),
   ("a 50 kN downward load at C together with a 25 kN·m clockwise couple", "A downward force to the **left** of C turns the beam anticlockwise about C, so the added couple is counter-clockwise.", "wrong-sense", C),
   ("a 25 kN downward load at C together with a 50 kN·m couple", "The force is unchanged by the transfer (50 kN) and the couple is force × offset (25 kN·m); the two numbers were swapped.", "numbers-swapped", M_)],
  "Replacing a force by a force at another point requires adding the moment of the original force about the new point: $50\\times0.5=25$ kN·m, anticlockwise for a load to the left of C. In Macaulay terms: $-50\\langle x-2\\rangle-25\\langle x-2\\rangle^0$.",
  "force + couple at the new point", ["trap"]))

qs.append(Q(15, "higher", 4, 5, "4.4",
  "A simply supported beam of span 4 m carries 200 N/m over its whole length plus an additional load rising from zero at $x=1$ m to 400 N/m at $x=4$ m. The ratio of the midspan deflection to the deflection at $x=1$ m is closest to:",
  "1.45",
  [("0.69, the deflection at 1 m divided by the midspan deflection", "That is the inverse ratio. The midspan deflection is the larger, so the stated ratio is greater than 1.", "ratio-inverted", M_),
   ("1.00", "The deflections differ: the beam is stiffest near the support, so the deflection at 1 m is much smaller than at midspan.", "equal", C),
   ("2.00", "A ratio of 2 would come from a deflection roughly proportional to $x$, which is not the case for a curve built from cubic and quartic terms.", "linear-assumed", M_)],
  "Reactions: $R_A=550$ N, $R_B=850$ N. $EI\\,y''=550x-100x^2-\\tfrac{200}{9}\\langle x-1\\rangle^3$. Integrating with $y(0)=y(4)=0$ gives $EI\\,y_{mid}=-1132.8$ and $EI\\,y(1)=-782.5$, so the ratio is 1.448. (The slope at B is $950.8/EI$.)",
  r"$\langle x-1\rangle^3$ for a ramp starting at C", ["trap", "numeric"]))

qs.append(Q(16, "concept", 3, 3, "4.6",
  "The deflections produced by separate loads on a beam can be added (superposition) only if:",
  "the material is linear elastic, deflections and slopes are small, and the supports and contact conditions do not change with load",
  [("the loads act at the same point", "Superposition works for loads at different points; that is its main use.", "same-point", C),
   ("the beam is statically determinate", "Superposition applies to indeterminate beams as well, as long as the response is linear.", "determinate-only", C),
   ("the beam carries a large axial compressive force", "An axial force adds a moment $Py$ that depends on the deflection itself, so the response becomes **nonlinear**; superposition fails.", "axial-force", C)],
  "Linearity of the governing equations is what permits adding responses. A beam-column breaks it: $M=M_{transverse}+Py(x)$ and the deflection grows without bound as $P$ approaches the Euler load.",
  "superposition ⇔ linearity", ["revision"]))

ratio = 1.2 / 4 * 2.6 * (1 / 10)**2 * 100
qs.append(Q(17, "numerical", 3, 3, "4.6",
  "For a rectangular cantilever with a tip load, the shear deflection divided by the bending deflection is approximately $0.78\\,(D/l)^2$. For a beam with $l/D=10$ the shear deflection is:",
  f"{ratio:.2f}% of the bending deflection",
  [(f"{ratio*10:.1f}% of the bending deflection", "The ratio varies as $(D/l)^2$, not $D/l$: $0.78\\times0.1=7.8\\%$ would be the first-power result.", "first-power", M_),
   (f"{ratio/10:.3f}% of the bending deflection", "That divides by a further factor of 10; $0.78\\times(0.1)^2=0.0078$, that is 0.78%.", "extra-factor", M_),
   ("3.1% of the bending deflection", "That is the value for $l/D=5$; the problem has $l/D=10$.", "wrong-ratio", M_)],
  "$\\delta_b=\\dfrac{4Pl^3}{EAD^2}$ and $\\delta_s=\\dfrac{\\kappa Pl}{GA}$ with $\\kappa=\\tfrac65$ and $E/G=2.6$ give $\\delta_s/\\delta_b=0.78(D/l)^2$. For $l/D=5,10,20$ this is 3.1%, 0.78% and 0.195%. Beyond $l/D\\approx10$ shear deflection can be ignored; below 5 a Timoshenko theory is needed.",
  r"$\dfrac{\delta_s}{\delta_b}=0.78\left(\dfrac Dl\right)^2$", ["numeric"]))

qs.append(Q(18, "numerical", 3, 3, "4.2",
  "A beam is integrated separately in three regions (for example a simply supported beam with two interior point loads). How many integration constants arise, and how many conditions are needed?",
  "6 constants; 2 support conditions plus continuity of $y$ and $y'$ at each of the 2 interfaces make 6",
  [("3 constants; one per region", "Each region needs **two** integrations of $EI\\,y''=M$, giving two constants per region.", "one-per-region", M_),
   ("4 constants; 2 supports plus 2 interfaces", "Each interface needs **two** continuity conditions (deflection and slope), not one.", "one-condition-per-interface", M_),
   ("2 constants, because only the supports matter", "That is the count for a single expression, as with Macaulay's method. Region-by-region integration produces $2n$ constants.", "macaulay-count", C)],
  "$n$ regions give $2n=6$ constants. Conditions: $y=0$ at the two supports (2) plus continuity of $y$ and $y'$ at each of 2 interfaces (4): 6. Macaulay's method writes one expression with singularity terms and leaves only two constants.",
  "constants = 2n", ["revision"]))

qs.append(Q(19, "higher", 4, 4, "4.4",
  "A load that increases linearly from zero at $x=a$ with slope $k$ (per unit length) contributes $-\\dfrac{k}{6}\\langle x-a\\rangle^3$ to $M$. Integrating twice more, what is its contribution to $EI\\,y$?",
  r"$-\dfrac{k}{120}\langle x-a\rangle^{5}$",
  [(r"$-\dfrac{k}{24}\langle x-a\rangle^{4}$", "That is the contribution to the **slope** $EI\\,y'$, after only one integration.", "one-integration", M_),
   (r"$-\dfrac{k}{6}\langle x-a\rangle^{3}$", "That is the moment itself; no integration has been done.", "no-integration", M_),
   (r"$-\dfrac{k}{720}\langle x-a\rangle^{6}$", "That integrates **three** times. Two integrations of a cubic give a fifth-power term.", "extra-integration", M_)],
  "$\\int-\\dfrac k6 u^3\\,du=-\\dfrac k{24}u^4$ and $\\int-\\dfrac k{24}u^4\\,du=-\\dfrac k{120}u^5$ with $u=x-a$. Every singularity term integrates like an ordinary power; the constant of integration is the same on both sides of $a$.",
  r"$\int u^n=\dfrac{u^{n+1}}{n+1}$", ["numeric"]))

qs.append(Q(20, "concept", 2, 2, "4.1",
  "If hogging bending moment $M_h$ is taken as positive instead of sagging, with $y$ still measured upward, the deflection equation becomes:",
  r"$EI\,y''=-M_h$",
  [(r"$EI\,y''=+M_h$", "That would make a hogging (convex-up, $y''<0$) beam have $y''>0$. The sign convention of $M$ must match the direction of $y$.", "sign-unchanged", C),
   (r"$EI\,y'=-M_h$", "The moment is related to the **curvature** $y''$, not the slope.", "slope-for-curvature", C),
   (r"$EI\,y''=-M_h/I$", "$EI$ already contains $I$; dividing by it again makes the units wrong.", "extra-I", M_)],
  "A sagging beam is concave up ($y''>0$) with $M>0$. With $M_h=-M$ the same physics reads $EI\\,y''=-M_h$. Whichever convention is used, a quick check is the shape: positive curvature = sagging.",
  "sign convention must match y", ["trap"]))
