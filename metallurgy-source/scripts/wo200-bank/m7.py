from authoring import Q
import math
TOPIC = ("t7", "m7", "Constant-Strength Beams",
         "Module 7 · sections shaped so the maximum bending stress is the same everywhere",
         [("7.1", "The idea of uniform strength"), ("7.2", "Variable depth for a central point load"), ("7.3", "Shear limit and material saving")])
C, M_, N_ = "conceptual", "mathematical", "observation"
qs = []

qs.append(Q(1, "recall", 1, 1, "7.1",
  "A constant-strength (uniform-strength) beam is one in which:",
  "the maximum bending stress is the same at every cross-section along the length",
  [("the bending moment is the same at every section only", "Constant moment gives constant strength in a **prismatic** beam; the general idea is a stress that is constant even when the moment varies, by shaping the section.", "constant-moment", C),
   ("the deflection is the same at every section", "Uniform strength concerns stress, not deflection. A constant-strength beam does not deflect uniformly.", "deflection-uniform", C),
   ("the shear stress is zero everywhere", "Shear stress cannot vanish where a shear force is present.", "shear-zero", C)],
  "The aim is to save material: shape the section so $\\sigma_{max}=M(x)/S(x)$ equals the allowable stress everywhere, making all the material equally stressed. Leaf springs and aircraft members are examples.",
  r"$\sigma_{max}=\dfrac{M(x)}{S(x)}=\text{const}$", ["revision"]))

qs.append(Q(2, "concept", 2, 2, "7.1",
  "In a prismatic beam subjected to a constant bending moment (pure bending), the maximum bending stress is:",
  "the same at every section, so the beam is already of constant strength",
  [("largest at the middle and zero at the ends", "With a constant moment and a constant section, $\\sigma=My/I$ does not vary along the length.", "varies", C),
   ("zero everywhere along the length", "A constant moment produces a non-zero stress $My/I$ at every section.", "zero", C),
   ("greater near the supports than at midspan", "No position along the length is special when $M$ and $I$ are constant.", "supports-special", C)],
  "$\\sigma_{max}=M/S$ with both $M$ and $S$ constant. Variable sections are only needed when $M$ varies along the beam.",
  "constant M, constant S", ["revision"]))

P, l, B, sig, tau_al = 20e3, 600.0, 40.0, 120.0, 60.0
D0 = math.sqrt(3 * P * l / (B * sig))
qs.append(Q(3, "numerical", 3, 3, "7.2",
  "A simply supported beam of span 1.2 m carries a central load of 20 kN. Its width is constant at 40 mm and the allowable bending stress is 120 MPa. The depth required at midspan is:",
  f"{D0:.1f} mm",
  [(f"{math.sqrt(3*P*2*l/(B*sig)):.1f} mm", "The full span (1200 mm) was used as the half-span $l$. The formula $D=\\sqrt{3Px/B\\sigma}$ uses $x=l=600$ mm at midspan.", "full-span-used", M_),
   (f"{math.sqrt(3*P*(l/2)/(B*sig)):.1f} mm", "That is the depth at $x=300$ mm, a quarter of the span, not at midspan.", "wrong-section", M_),
   (f"{math.sqrt(3*P*(l/4)/(B*sig)):.1f} mm", "That is the depth at $x=150$ mm.", "wrong-section", M_)],
  f"The moment at $x$ from the left support is $M=Px/2$. With $\\sigma=\\dfrac{{6M}}{{BD^2}}=\\dfrac{{3Px}}{{BD^2}}$, $D(x)=\\sqrt{{\\dfrac{{3Px}}{{B\\sigma}}}}$. At midspan $x=600$ mm: $D_0=\\sqrt{{\\dfrac{{3(20\\,000)(600)}}{{40(120)}}}}={D0:.1f}$ mm.",
  r"$D(x)=\sqrt{\dfrac{3Px}{B\sigma}}$", ["numeric", "formula"]))

qs.append(Q(4, "numerical", 3, 3, "7.2",
  "For the beam of the previous question, the depth required at $x=150$ mm from a support is:",
  f"{math.sqrt(3*P*150/(B*sig)):.1f} mm",
  [(f"{D0*150/600:.1f} mm", "That assumes the depth varies **linearly** with $x$. Because $\\sigma\\propto x/D^2$, the depth varies as $\\sqrt x$.", "linear", C),
   (f"{D0*(150/600)**2:.1f} mm", "That assumes $D\\propto x^2$, the opposite of the square root relationship.", "squared", C),
   (f"{math.sqrt(3*P*300/(B*sig)):.1f} mm", "That is the depth at $x=300$ mm.", "wrong-section", M_)],
  f"$D(150)=D_0\\sqrt{{150/600}}={D0:.1f}\\times0.5={D0*0.5:.1f}$ mm. The depth profile is a parabola, $D\\propto\\sqrt x$: it falls off quickly near the supports.",
  r"$D\propto\sqrt x$", ["numeric"]))

qs.append(Q(5, "concept", 3, 3, "7.2",
  "For a simply supported beam of constant width $B$ with a central point load, the variation of depth $D$ with distance $x$ from a support that gives uniform bending stress is:",
  "$D\\propto\\sqrt{x}$, a parabolic profile",
  [("$D\\propto x$, a straight taper", "A linear taper would give $\\sigma\\propto x/D^2\\propto1/x$, not constant.", "linear", C),
   ("$D\\propto x^2$", "That would make $x/D^2\\propto x^{-3}$, far from constant.", "squared", C),
   ("$D$ constant, equal to the midspan depth", "That is the prismatic beam, which is understressed away from midspan.", "constant", C)],
  "$\\sigma=\\dfrac{M}{BD^2/6}=\\dfrac{3Px}{BD^2}$. Setting this equal to a constant gives $x=CD^2$ with $C=B\\sigma/3P$, so $D=\\sqrt{x/C}$.",
  r"$x=CD^2$", ["revision"]))

qs.append(Q(6, "concept", 3, 3, "7.2",
  "If the depth is held constant instead and the width $b(x)$ is varied to give uniform strength under a central point load, the width varies as:",
  "$b\\propto x$, a triangular plan",
  [("$b\\propto\\sqrt x$", "That is the depth law for constant width. With depth fixed, $S=bD^2/6$ is proportional to $b$, so $b$ must follow $M\\propto x$.", "depth-law", C),
   ("$b\\propto x^2$", "$S$ is linear in $b$, so $b$ follows $M(x)=Px/2$, which is linear in $x$.", "squared", C),
   ("$b$ constant", "That gives the prismatic beam again, not uniform strength.", "constant", C)],
  "$\\sigma=\\dfrac{M}{S}=\\dfrac{Px/2}{bD^2/6}=\\dfrac{3Px}{bD^2}$, so for constant $D$ the width must be proportional to $x$. This is the shape of a leaf-spring blade.",
  r"$b\propto x$ for constant $D$", ["revision"]))

Dmin = 3 * P / (4 * B * tau_al)
qs.append(Q(7, "numerical", 3, 3, "7.3",
  "For the same beam (central load 20 kN, width 40 mm, allowable shear stress 60 MPa), the depth near the supports must not be less than the value needed to carry the shear force. That minimum depth is:",
  f"{Dmin:.2f} mm",
  [(f"{P/(B*tau_al):.2f} mm", "That uses $\\tau=V/A$ with $V=P$ (the load) and the **average** stress. The support shear is $P/2$ and the peak stress is $1.5V/A$.", "average-and-wrong-V", M_),
   (f"{1.5*P/(B*tau_al):.2f} mm", "That uses $1.5\\,P/(B\\tau)$ but with the full load $P$; the shear force at the support is $V=P/2$.", "wrong-V", M_),
   (f"{P/(4*B*tau_al):.2f} mm", "The factor $3/4$ is missing: $\\tau_{max}=1.5V/(BD)$ with $V=P/2$ gives $D=3P/(4B\\tau)$.", "factor-missing", M_)],
  f"At a support $V=P/2$, and for a rectangle $\\tau_{{max}}=\\dfrac{{1.5V}}{{BD}}\\le\\tau_{{allow}}$, so $D_{{min}}=\\dfrac{{3P}}{{4B\\tau_{{allow}}}}=\\dfrac{{3(20\\,000)}}{{4(40)(60)}}={Dmin:.2f}$ mm.",
  r"$D_{min}=\dfrac{3P}{4B\tau_{allow}}$", ["numeric"]))

qs.append(Q(8, "concept", 3, 3, "7.3",
  "Why can the bending-stress formula $D=\\sqrt{3Px/B\\sigma}$ not be used all the way to the support?",
  "Because it gives $D\\to0$ as $x\\to0$, while the shear force $P/2$ is still there and needs enough section area; near the support the depth is fixed by the shear limit",
  [("Because the bending moment is largest at the support", "In a simply supported beam the moment is **zero** at the support and largest at midspan.", "moment-at-support", C),
   ("Because the formula is only valid for the cantilever", "The formula is derived for a simply supported beam with a central load; it breaks near the support for the reason of shear.", "cantilever-only", C),
   ("Because the width must also go to zero", "The width is held constant in this design.", "width-zero", C)],
  "Bending alone would allow a depth of zero where $M=0$, but $\\tau_{max}=1.5V/(BD)$ becomes unbounded as $D\\to0$. Fix $D=D_{min}=3P/4B\\tau$ near the supports; here the parabola meets this value at $x=l(D_{min}/D_0)^2\\approx3.1$ mm.",
  "bending governs inside, shear at the ends", ["trap"]))

qs.append(Q(9, "numerical", 3, 3, "7.2",
  "At a section 300 mm from the support of the constant-strength beam above (load 20 kN, width 40 mm, midspan depth 86.6 mm), the maximum bending stress is:",
  "120 MPa, the same as at every other section",
  [("60 MPa, half of the midspan stress", "The depth is reduced to 61.2 mm at that section, exactly enough to bring the stress back to 120 MPa. Uniform strength is the whole point.", "half", C),
   ("240 MPa, double the allowable stress", "Nothing in a correctly designed beam exceeds the allowable stress; the depth at $x=300$ mm is sized to give exactly 120 MPa.", "double", C),
   ("30 MPa, a quarter of the midspan stress", "That would hold for a **prismatic** beam of depth 86.6 mm at $x=150$ mm. In a constant-strength beam the depth shrinks with the moment.", "prismatic-assumed", C)],
  "$M=Px/2=20\\,000(300)/2=3\\times10^6$ N·mm and $D=\\sqrt{3(20\\,000)(300)/(40\\cdot120)}=61.2$ mm. Then $\\sigma=\\dfrac{6M}{BD^2}=\\dfrac{6(3\\times10^6)}{40(61.2)^2}=120$ MPa ✓.",
  r"$\sigma=\dfrac{6M}{BD^2}$", ["numeric"]))

qs.append(Q(10, "numerical", 3, 3, "7.3",
  "Compared with a prismatic beam of constant depth $D_0$ (the midspan depth), a constant-strength beam of the parabolic profile $D=D_0\\sqrt{x/l}$ over each half-span saves, in material volume, about:",
  "one third",
  [("one half", "The mean depth over a half-span is $\\tfrac23D_0$, not $\\tfrac12D_0$.", "half", M_),
   ("two thirds", "Two thirds is the **fraction of material kept**; the saving is the remaining third.", "kept-for-saved", C),
   ("one quarter", "$\\int_0^l\\sqrt{x/l}\\,dx=\\tfrac23l$, so the saving is $1-\\tfrac23=\\tfrac13$.", "quarter", M_)],
  "Volume of one half $=B\\int_0^lD_0\\sqrt{x/l}\\,dx=\\tfrac23BD_0l$, against $BD_0l$ for the prismatic beam: a saving of $1/3$, slightly less once the shear minimum is added.",
  r"$\int_0^l\sqrt{x/l}\,dx=\tfrac23l$", ["numeric"]))

qs.append(Q(11, "higher", 4, 4, "7.1",
  "Is a beam of constant bending strength also a beam of constant deflection (the same deflection at every section)?",
  "No: uniform strength fixes the stress, not the curvature; the curvature $y''=M/EI$ varies along the beam and so does the deflection",
  [("Yes, because equal stress means equal strain and hence equal deflection", "Equal **peak** stress gives equal peak strain at the outer fibre, which is $y/R$, i.e. equal curvature only if the depth is equal. The depth varies, so the curvature does not remain constant.", "stress-implies-deflection", C),
   ("Yes, because the supports force every section to the same deflection", "The supports force zero deflection **at the supports** only.", "supports-force", C),
   ("No, because a constant-strength beam has no deflection", "It deflects like any other loaded beam.", "no-deflection", C)],
  "Outer-fibre strain is $\\varepsilon=\\sigma/E$, constant here, and the curvature is $1/R=\\varepsilon/(D/2)=2\\sigma/(ED)$, which increases where the beam is shallower. The deflection must be found by integrating the curvature as usual.",
  r"$\dfrac1R=\dfrac{2\sigma}{ED}$", ["trap"]))

qs.append(Q(12, "numerical", 4, 4, "7.3",
  "In the design above, the parabola $D=D_0\\sqrt{x/l}$ reaches the shear-limited minimum depth of 6.25 mm at a distance from the support of:",
  f"{600*(Dmin/D0)**2:.1f} mm",
  [(f"{600*(Dmin/D0):.1f} mm", "That assumes a linear relation between depth and distance. The relation is $D\\propto\\sqrt x$, so $x\\propto D^2$.", "linear", C),
   (f"{Dmin:.2f} mm", "That is the depth itself, not the distance at which this depth is reached.", "depth-for-distance", C),
   (f"{600*Dmin/D0*2:.1f} mm", "No such formula: the correct relation is $x=l\\,(D_{min}/D_0)^2$.", "no-formula", M_)],
  f"$x=l\\left(\\dfrac{{D_{{min}}}}{{D_0}}\\right)^2=600\\left(\\dfrac{{6.25}}{{{D0:.1f}}}\\right)^2={600*(Dmin/D0)**2:.1f}$ mm. Only the last few millimetres at each support are governed by shear; elsewhere bending controls.",
  r"$x=l\,(D_{min}/D_0)^2$", ["numeric"]))
