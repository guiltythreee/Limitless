from authoring import Q
import math

TOPIC = ("t1", "m1", "Beam Statics and Diagrams",
         "Module 1 · reactions, determinacy, internal forces and the load–shear–moment relations",
         [("1.1", "Supports and static determinacy"), ("1.2", "Reactions"), ("1.3", "Method of sections and sign convention"),
          ("1.4", "Load, shear and moment relations"), ("1.5", "Diagrams for standard loadings"), ("1.6", "Maximum moment and contraflexure")])

C, M_, N_ = "conceptual", "mathematical", "observation"
qs = []

qs.append(Q(1, "recall", 1, 1, "1.1",
  "In a two-dimensional beam problem, which reactions does a **fixed** (built-in) support provide?",
  "A horizontal force, a vertical force and a moment",
  [("A vertical force only", "That is a **roller**. A fixed support also prevents horizontal movement and rotation.", "roller-vs-fixed", C),
   ("A horizontal force and a vertical force, but no moment", "That is a **pin**. The pin lets the beam rotate freely; a fixed support does not.", "pin-vs-fixed", C),
   ("A moment only", "A moment alone would leave the beam free to slide, so it cannot hold the beam in place.", "moment-only", C)],
  "A fixed support removes all three rigid-body motions of the beam end in a plane: horizontal translation, vertical translation and rotation. It therefore supplies three reactions: $H$, $V$ and $M$. A pin gives two ($H$, $V$) and a roller gives one ($V$).",
  "Pin = 2, roller = 1, fixed = 3 unknowns", ["revision"]))

qs.append(Q(2, "concept", 2, 2, "1.1",
  "A horizontal beam rests on one pin support and two roller supports. Counting the reaction components against the three equilibrium equations of a plane problem, the beam is:",
  "statically indeterminate to the first degree",
  [("statically determinate, because the supports are all on one straight line", "Collinear supports do not reduce the number of unknown reactions: there are still four unknowns and only three independent equations.", "geometry-not-count", C),
   ("a mechanism, because rollers cannot carry load", "Rollers do carry vertical load. The beam is stable; it simply has more reactions than equations.", "roller-no-load", C),
   ("statically indeterminate to the second degree", "Four unknowns minus three equations gives one extra, not two.", "degree-miscount", M_)],
  "Pin $2$ + two rollers $1+1$ gives **4 unknown reactions**. Plane equilibrium supplies **3 equations** ($\\sum F_x$, $\\sum F_y$, $\\sum M$). The excess is $4-3=1$, so the beam is first-degree indeterminate (a two-span continuous beam). Extra information, such as compatibility of deflection, is needed.",
  "degree = unknowns − 3", ["revision"]))

qs.append(Q(3, "concept", 3, 3, "1.1",
  "A beam is held by three vertical roller supports. A student argues it is statically determinate because there are three unknown reactions and three equilibrium equations. Which statement is correct?",
  "The count is misleading: all reactions are vertical, so $\\sum F_x=0$ contains no unknown and the beam cannot resist a horizontal load",
  [("The student is right; three unknowns and three equations always guarantee a determinate, stable beam", "Equal counts are necessary but not sufficient. The equations must be independent and each must contain unknowns.", "count-sufficient", C),
   ("The beam is determinate for vertical loads because the horizontal equation is not needed", "Dropping $\\sum F_x$ leaves only two useful equations for three unknowns, so the vertical reactions cannot be found from statics alone.", "drop-equation", C),
   ("The beam is determinate but only when the load is at midspan", "Determinacy is a property of the supports, not of where the load acts.", "load-position", C)],
  "With only vertical reactions, $\\sum F_x=0$ cannot be satisfied for any horizontal load, so the beam is **geometrically unstable**. For vertical loads only $\\sum F_y=0$ and $\\sum M=0$ involve the unknowns: three unknowns and two usable equations, so it is also first-degree indeterminate. Always check stability as well as the count.",
  "count is necessary, not sufficient", ["trap"]))

# numerical: simply supported 6 m, 12 kN at 2 m from A
L, P, a = 6.0, 12.0, 2.0
RB = P * a / L; RA = P - RB
qs.append(Q(4, "numerical", 2, 2, "1.2",
  f"A simply supported beam of span {L:g} m carries a single {P:g} kN downward load at {a:g} m from the left support A. The reactions $R_A$ and $R_B$ are:",
  f"$R_A={RA:g}$ kN and $R_B={RB:g}$ kN",
  [(f"$R_A={RB:g}$ kN and $R_B={RA:g}$ kN", "The moment arms are reversed. The support **nearer** the load carries the **larger** reaction.", "arm-reversed", M_),
   (f"$R_A=R_B={P/2:g}$ kN", "Equal shares occur only for a load at midspan. Here the load is off-centre.", "equal-split", C),
   ("$R_A=12$ kN and $R_B=0$", "Sending the whole load to the nearer support ignores moment equilibrium: B must carry part of the load to stop the beam rotating.", "nearest-support-only", C)],
  f"Take moments about A: $R_B(6)=12(2)$, so $R_B={RB:g}$ kN. Vertical equilibrium gives $R_A=12-{RB:g}={RA:g}$ kN. Check: moments about B give $R_A(6)=12(4)$, so $R_A={RA:g}$ kN ✓.",
  r"$\sum M_A=0,\ \sum F_y=0$", ["numeric"]))

w, L2 = 10.0, 8.0
Mmax = w * L2**2 / 8
qs.append(Q(5, "numerical", 2, 2, "1.2",
  f"A simply supported beam of span {L2:g} m carries a UDL of {w:g} kN/m over its whole length. The maximum bending moment is:",
  f"{Mmax:g} kN·m",
  [(f"{w*L2**2/4:g} kN·m", "$wL^2/4$ is not the UDL result; it is double the correct value. Check: $M=R\\,x-wx^2/2$ at $x=L/2$ gives $wL^2/8$.", "wl2-over-4", M_),
   (f"{w*L2**2/12:g} kN·m", "$wL^2/12$ is the fixed-end moment of a fixed–fixed beam, not the midspan moment of a simply supported beam.", "fixed-end-moment", C),
   (f"{w*L2/2:g} kN·m", "$wL/2=40$ is the **reaction** in kN, not a moment. The unit should have warned you.", "reaction-as-moment", M_)],
  f"$R=wL/2={w*L2/2:g}$ kN. At midspan, where $V=0$: $M_{{max}}=R\\,(L/2)-w(L/2)^2/2=wL^2/8={Mmax:g}$ kN·m.",
  r"$M_{max}=\dfrac{wL^2}{8}$", ["numeric", "formula"]))

qs.append(Q(6, "concept", 2, 2, "1.4",
  "A downward point load $P$ acts at a section of a beam. Moving left to right across that section, the shear force diagram:",
  "drops suddenly by $P$",
  [("rises suddenly by $P$", "An upward jump would correspond to an upward load such as a support reaction. A downward load decreases $V$.", "jump-direction", C),
   ("stays continuous but changes slope", "A change of slope in $V$ is produced by a distributed load. A point load gives a jump in $V$ and a kink in $M$.", "point-vs-distributed", C),
   ("stays continuous, while the bending moment jumps by $P$", "Reversed: $V$ jumps and $M$ is continuous (with a change of slope).", "V-M-swap", C)],
  "From $\\dfrac{dV}{dx}=-q$ and a point load $q=P\\,\\delta(x-x_0)$ we get $\\Delta V=-P$. Because $M$ is the integral of $V$, a finite jump in $V$ makes $M$ continuous with a kink.",
  r"$\Delta V=-P$ at a downward point load", ["revision"]))

qs.append(Q(7, "concept", 3, 3, "1.4",
  "A clockwise couple $M_0$ is applied at an interior point of a beam. With sagging moment positive and $x$ measured left to right, what happens at that point?",
  "$V$ is continuous and $M$ jumps upward by $M_0$",
  [("$V$ jumps by $M_0$ and $M$ is continuous", "A couple has no vertical force, so it cannot change $V$. The couple acts on the moment diagram.", "couple-as-force", C),
   ("$V$ is continuous and $M$ jumps downward by $M_0$", "The size of the jump is right but the direction is reversed. A clockwise couple on the left of a section adds to the sagging moment.", "sign-reversed", C),
   ("both $V$ and $M$ are continuous", "A concentrated couple produces a finite jump in $M$.", "no-effect", C)],
  "A couple adds no vertical force, so $V$ is unchanged. Moment balance of a thin slice gives $\\Delta M=+M_0$ for a clockwise couple. A quick habit: a downward load steps the SFD down; a clockwise couple steps the BMD up.",
  r"$\Delta M=+M_0$ (clockwise), $\Delta V=0$", ["trap"]))

qs.append(Q(8, "recall", 1, 1, "1.4",
  "The slope of the bending-moment diagram at any section of a beam is equal to:",
  "the shear force at that section",
  [("the intensity of the distributed load at that section", "The load intensity is minus the slope of the **shear** diagram, $q=-dV/dx$, not the slope of $M$.", "q-vs-V", C),
   ("the reaction at the nearer support", "The reaction is one contribution to $V$ but not equal to it in general.", "reaction-vs-V", C),
   ("the area of the shear diagram up to the section", "The area under the SFD equals the **change in $M$**, not its slope.", "area-vs-slope", C)],
  "From moment equilibrium of a thin slice, $\\dfrac{dM}{dx}=V$. Hence $M$ is largest where $V$ passes through zero, and a straight BMD segment means $V$ is constant there.",
  r"$\dfrac{dM}{dx}=V,\ \dfrac{dV}{dx}=-q$", ["revision"]))

qs.append(Q(9, "concept", 3, 3, "1.5",
  "A simply supported beam carries a load that rises linearly from zero at one end to $q_0$ at the other. What are the shapes of the shear force and bending moment curves?",
  "$V$ is parabolic and $M$ is cubic",
  [("$V$ is linear and $M$ is parabolic", "That pair belongs to a **uniform** load. A triangular load is one degree higher.", "udl-pattern", C),
   ("$V$ is constant and $M$ is linear", "That pair belongs to the region between point loads, where $q=0$.", "point-load-pattern", C),
   ("$V$ is cubic and $M$ is quartic", "Each integration raises the degree by one starting from the load: linear $q$ gives parabolic $V$ and cubic $M$, not cubic and quartic.", "degree-overcount", M_)],
  "$q$ is linear, so $V=-\\int q\\,dx$ is parabolic and $M=\\int V\\,dx$ is cubic. In general $V$ is one polynomial degree above the load and $M$ two.",
  "degree: q → V (+1) → M (+2)"))

q0, l = 12.0, 6.0
VA, VB = q0 * l / 6, q0 * l / 3
qs.append(Q(10, "numerical", 3, 3, "1.2",
  f"A simply supported beam of span {l:g} m carries a load that rises uniformly from zero at A to {q0:g} kN/m at B. The reactions $R_A$ and $R_B$ are:",
  f"$R_A={VA:g}$ kN and $R_B={VB:g}$ kN",
  [(f"$R_A=R_B={q0*l/4:g}$ kN", "Equal reactions need a symmetric load. The resultant of a triangular load acts at two-thirds of the span from the zero end, nearer B.", "symmetric-assumed", C),
   (f"$R_A={VB:g}$ kN and $R_B={VA:g}$ kN", "Reversed. The heavier end B carries the larger reaction.", "reaction-reversed", M_),
   (f"$R_A={q0*l/3:g}$ kN and $R_B={2*q0*l/3:g}$ kN", "That treats the load as a full UDL of intensity $q_0$ (total 72 kN). The triangular load totals only $\\tfrac12 q_0 l=36$ kN, so the reactions must add to 36 kN.", "total-load-wrong", M_)],
  f"Resultant $=\\tfrac12 q_0 l={q0*l/2:g}$ kN acting at $\\tfrac23 l=4$ m from A. Moments about A: $R_B(6)=36(4)$, so $R_B={VB:g}$ kN; then $R_A=36-24={VA:g}$ kN.",
  r"$R_A=\dfrac{q_0l}{6},\ R_B=\dfrac{q_0l}{3}$", ["numeric"]))

Mt = q0 * l**2 / (9 * math.sqrt(3)); xt = l / math.sqrt(3); Mmid = q0*l*(l/2)/6 - q0*(l/2)**3/(6*l)
qs.append(Q(11, "numerical", 4, 4, "1.6",
  f"For the beam in the previous question (span {l:g} m, load rising from 0 at A to {q0:g} kN/m at B), the maximum bending moment and its position from A are:",
  f"{Mt:.1f} kN·m at $x={xt:.2f}$ m",
  [(f"{Mmid:.1f} kN·m at $x={l/2:g}$ m", "Midspan is not where $V=0$ for an unsymmetric load. The maximum is shifted toward the heavier end B.", "maximum-at-midspan", C),
   (f"{q0*l**2/8:g} kN·m at $x={l/2:g}$ m", "That applies the UDL formula $wL^2/8$ with $w=q_0$. It overestimates because the load is only $q_0$ at one end.", "udl-formula-misapplied", M_),
   (f"{q0*l**2/(9*math.sqrt(3)):.1f} kN·m at $x={l-xt:.2f}$ m", "The value is right but the position is measured from the wrong end. The peak lies **0.577 l from A**, the zero-load end.", "position-mirrored", M_)],
  "$V(x)=\\dfrac{q_0l}{6}-\\dfrac{q_0x^2}{2l}=0\\Rightarrow x=\\dfrac{l}{\\sqrt3}=3.46$ m. Then $M_{max}=\\dfrac{q_0l\\,x}{6}-\\dfrac{q_0x^3}{6l}=\\dfrac{q_0l^2}{9\\sqrt3}=27.7$ kN·m. At midspan the moment is only 27.0 kN·m.",
  r"$V=0 \Rightarrow x=l/\sqrt3,\ M_{max}=\dfrac{q_0l^2}{9\sqrt3}$", ["numeric", "trap"]))

qs.append(Q(12, "concept", 3, 3, "1.6",
  "Where should you look for the largest magnitude of bending moment in a beam?",
  "At sections where the shear force changes sign (including a jump through zero), and also at supports and the free end",
  [("Only at midspan", "Midspan is the maximum only for symmetric loadings. Under an unsymmetric load it moves.", "always-midspan", C),
   ("Where the load intensity is greatest", "The moment depends on the integral of the load, not on its local intensity.", "load-intensity", C),
   ("Where the deflection is greatest", "Maximum deflection is where the **slope** is zero, which is generally a different section from maximum moment.", "deflection-vs-moment", C)],
  "Since $dM/dx=V$, an interior extremum of $M$ needs $V=0$ (or a jump of $V$ through zero, as under a point load). A smooth $V=0$ search can miss maxima at a fixed end or at a point-load jump, so check those too.",
  r"$dM/dx=V=0$", ["revision"]))

qs.append(Q(13, "recall", 1, 1, "1.6",
  "A point of contraflexure in a beam is a section at which:",
  "the bending moment changes sign",
  [("the shear force is zero", "Zero shear marks a stationary point of $M$, not a sign change of $M$.", "V-zero-vs-M-zero", C),
   ("the bending moment is a maximum", "A maximum of $M$ is where $V=0$. A point of contraflexure is where $M=0$ and changes sign.", "max-vs-zero", C),
   ("the deflection is zero", "Zero deflection occurs at supports and is unrelated to the sign of $M$.", "deflection-vs-curvature", C)],
  "At a point of contraflexure the beam changes from sagging (concave up) to hogging (convex up) or the reverse, so the curvature, and hence $M$, changes sign. It is a point of inflection of the deflected shape.",
  "M = 0 with sign change", ["revision"]))

M0, Lc = 20.0, 4.0
Rc = M0 / Lc
qs.append(Q(14, "numerical", 3, 3, "1.2",
  f"A simply supported beam AC of span {Lc:g} m carries a clockwise couple of {M0:g} kN·m at its midpoint B. The reactions are:",
  f"{Rc:g} kN downward at A and {Rc:g} kN upward at C",
  [(f"{M0/2:g} kN upward at A and {M0/2:g} kN upward at C", "A couple has no resultant force, so the reactions must sum to zero, not to the couple.", "couple-as-force", C),
   (f"{Rc:g} kN upward at A and {Rc:g} kN downward at C", "The magnitudes are right but the senses are reversed. A clockwise couple is resisted by an anticlockwise pair of reactions.", "sense-reversed", M_),
   ("zero at both supports, since a couple has no net force", "The couple has no net force, but it still tends to rotate the beam, so the supports must supply a counter-couple.", "no-reaction", C)],
  "Moments about A (anticlockwise positive): $R_C(4)-20=0$, so $R_C=5$ kN up. $\\sum F_y=0$ gives $R_A=-5$ kN, that is 5 kN **down**. The two reactions form a counter-clockwise couple of $5\\times4=20$ kN·m that balances the applied couple.",
  r"$R_C=\dfrac{M_0}{L},\ R_A=-\dfrac{M_0}{L}$", ["numeric"]))

qs.append(Q(15, "higher", 4, 4, "1.5",
  "For the beam in the previous question, the bending moment just left and just right of the couple at B is:",
  "$-10$ kN·m and $+10$ kN·m, so $M$ jumps by 20 kN·m and changes sign",
  [("$0$ and $+20$ kN·m", "That would be the case if the couple were at the left end. Here the reaction at A already produces a moment of $-10$ kN·m at B.", "reaction-ignored", M_),
   ("$+10$ kN·m and $-10$ kN·m", "The signs are reversed. The downward reaction at A makes the left side hogging.", "sign-reversed", M_),
   ("$-20$ kN·m on both sides", "The couple changes the moment, so the two sides differ by exactly $M_0$.", "no-jump", C)],
  "From the left, $M(B^-)=R_A\\,x=(-5)(2)=-10$ kN·m. From the right, $M(B^+)=R_C(2)=+10$ kN·m. The jump is $+20=M_0$ and the sign change means the beam is hogging to the left of B and sagging to the right: B is a point of contraflexure.",
  r"$\Delta M=M_0$", ["trap"]))

qs.append(Q(16, "concept", 2, 2, "1.3",
  "In the method of sections, once the beam has been cut at a section, the internal shear force and bending moment are found from:",
  "equilibrium of one of the two pieces, with $V$ and $M$ drawn on the cut face",
  [("equilibrium of the whole beam again, using only the reactions", "The whole-beam equations are used once, for the reactions. Internal forces require a **separate** free-body of a piece.", "whole-beam-again", C),
   ("compatibility of the deflections of the two pieces at the cut", "Compatibility is used for indeterminate problems. Internal forces in a determinate beam come from equilibrium alone.", "compatibility", C),
   ("moment equilibrium only, because shear cannot be found from statics", "Both $\\sum F_y=0$ and $\\sum M=0$ on the piece are needed, giving $V$ and $M$ respectively.", "moment-only", C)],
  "Cut at $x$, keep either piece, draw the unknown $V$ and $M$ on the cut face and apply $\\sum F_y=0$ and $\\sum M=0$ to that piece. A negative result only means the arrow was drawn the wrong way round.",
  "free-body of the cut piece", ["revision"]))

qs.append(Q(17, "apply", 3, 3, "1.5",
  "A cantilever of length $l$ carries a downward load $P$ at its free end. At the fixed end the shear force and the magnitude and type of bending moment are:",
  "$V=P$ and $|M|=Pl$, hogging (top fibres in tension)",
  [("$V=0$ and $|M|=Pl/2$", "The shear cannot be zero: the free end load must be transmitted to the wall, so $V=P$ everywhere.", "V-zero", C),
   ("$V=P$ and $|M|=Pl/4$", "$Pl/4$ is the midspan moment of a simply supported beam with a central load, not a cantilever.", "wrong-beam", C),
   ("$V=P$ and $|M|=Pl$, sagging (bottom fibres in tension)", "The magnitude is right, but a downward tip load makes the cantilever bend like an arch over the wall, so the top is in tension (hogging).", "sagging-vs-hogging", C)],
  "Cut at $x$ and keep the free piece: it carries $P$ downward, so the cut face supplies $V=P$ for every $x$, and $M(x)=-P(l-x)$, which is hogging and largest, $Pl$, at the wall. Check: $dM/dx=+P=V$ ✓.",
  r"$V=P,\ M=-P(l-x)$", ["revision"]))

qs.append(Q(18, "higher", 4, 4, "1.5",
  "A beam's bending-moment diagram rises linearly from zero to $Pa$ over the first length $a$, stays constant over the middle, then falls linearly to zero over the last length $a$. Which loading produces this?",
  "Two equal downward point loads $P$ placed a distance $a$ from each support",
  [("A single downward load $2P$ at midspan", "A central load gives a triangular BMD with a single peak, not a flat top.", "single-load", C),
   ("A uniformly distributed load over the whole span", "A UDL gives a parabolic BMD, not straight lines.", "udl-shape", C),
   ("Two equal downward loads $P$ placed at the two supports", "Loads at the supports go straight into the supports and produce no bending moment.", "loads-at-supports", C)],
  "A straight BMD rising at slope $P$ means $V=+P$; the flat part means $V=0$; the falling part means $V=-P$. $V$ steps down by $P$ at $x=a$ and again at $x=l-a$, so there are two downward point loads $P$ and the supports each give $P$ upward. This is the four-point bending arrangement, with pure bending in the middle.",
  "slope of BMD = V", ["revision"]))
