from authoring import Q
import math
TOPIC = ("t2", "m2", "Bending Stress and Section Properties",
         "Module 2 · flexure formula, neutral axis, second moment of area, unsymmetric and composite sections",
         [("2.1", "Assumptions and the flexure formula"), ("2.2", "Neutral axis and centroid"), ("2.3", "Second moment of area"),
          ("2.4", "Sagging, hogging and sign convention"), ("2.5", "Unsymmetric sections and allowable stresses"), ("2.6", "Efficiency and scaling")])
C, M_, N_ = "conceptual", "mathematical", "observation"
qs = []

qs.append(Q(1, "recall", 1, 1, "2.1",
  "The flexure formula for a beam of second moment of area $I$ bent to radius of curvature $R$ is:",
  r"$\dfrac{M}{I}=\dfrac{\sigma}{y}=\dfrac{E}{R}$",
  [(r"$\dfrac{M}{y}=\dfrac{\sigma}{I}=\dfrac{E}{R}$", "The moment pairs with $I$ and the stress with $y$. Check the units: $M/y$ is a force, $\\sigma/I$ is not.", "swapped-pairing", M_),
   (r"$M\,I=\sigma\,y=E\,R$", "The relation is a set of **ratios**: stress grows with $y$ and the moment is resisted by $I$. A product form has the wrong units.", "product-form", M_),
   (r"$\dfrac{M}{I}=\dfrac{y}{\sigma}=\dfrac{R}{E}$", "Inverted. Stress is $\\sigma=My/I=Ey/R$, which increases with $y$.", "inverted", M_)],
  "Strain from geometry is $\\varepsilon=y/R$, Hooke's law gives $\\sigma=Ey/R$, and moment equilibrium $M=\\iint\\sigma y\\,dA=EI/R$ completes the chain: $M/I=\\sigma/y=E/R$.",
  r"$\dfrac MI=\dfrac\sigma y=\dfrac ER$", ["revision", "formula"]))

qs.append(Q(2, "concept", 2, 2, "2.2",
  "Why does the neutral axis of a homogeneous beam in pure bending pass through the centroid of the section?",
  "With no net axial force the stresses must sum to zero, $\\iint\\sigma\\,dA=0$, and since $\\sigma\\propto y$ this requires $\\iint y\\,dA=0$, which defines the centroid",
  [("Because the shear stress is zero on the centroidal axis", "Shear stress is generally **largest** near the neutral axis. The location of the axis follows from the axial force balance, not from shear.", "shear-zero", C),
   ("Because the bending stress is greatest at the centroid", "The bending stress is **zero** on the neutral axis and greatest at the outer fibres.", "stress-max-at-NA", C),
   ("Because every section is symmetric about its centroid", "The result holds for unsymmetric sections as well; symmetry is not required.", "symmetry-needed", C)],
  "$\\sum F_x=0$ with no external axial load gives $\\iint\\sigma\\,dA=\\dfrac ER\\iint y\\,dA=0$. $E$ and $R$ are constants for a homogeneous section, so the first moment of area about the neutral axis vanishes.",
  r"$\iint y\,dA=0$", ["revision"]))

qs.append(Q(3, "recall", 1, 1, "2.1",
  "In a beam bent to radius $R$, the longitudinal strain at a distance $y$ from the neutral layer is:",
  r"$\varepsilon=\dfrac{y}{R}$",
  [(r"$\varepsilon=\dfrac{R}{y}$", "Inverted. The strain must be zero at $y=0$ and grow with $y$.", "inverted", M_),
   (r"$\varepsilon=\dfrac{Ey}{R}$", "$Ey/R$ is the **stress**. Strain is dimensionless; multiplying by $E$ converts it to stress.", "stress-vs-strain", C),
   (r"$\varepsilon=yR$", "Dimensionally impossible: strain would have units of length squared.", "dimension", M_)],
  "The neutral layer keeps its length $R\\beta$. A fibre at distance $y$ has length $(R+y)\\beta$, so $\\varepsilon=\\dfrac{(R+y)\\beta-R\\beta}{R\\beta}=\\dfrac yR$.",
  r"$\varepsilon=y/R$", ["revision"]))

B_, D_, Mk = 30.0, 120.0, 10.0
I = B_ * D_**3 / 12; sig = Mk * 1e6 * (D_ / 2) / I
qs.append(Q(4, "numerical", 2, 2, "2.1",
  f"A rectangular beam {B_:g} mm wide and {D_:g} mm deep carries a bending moment of {Mk:g} kN·m about its horizontal centroidal axis. The maximum bending stress is:",
  f"{sig:.1f} MPa",
  [(f"{Mk*1e6*(B_/2)/(D_*B_**3/12):.1f} MPa", "The 30 mm side was used as the depth. Bending about the horizontal axis uses the **vertical** dimension: $I=BD^3/12$ with $D=120$ mm.", "dimensions-swapped", M_),
   (f"{Mk*1e6*D_/I:.1f} MPa", "The distance to the extreme fibre is $D/2=60$ mm, not the full depth.", "c-equals-D", M_),
   (f"{Mk*1e6*(D_/2)/(B_*D_**3/3):.1f} MPa", "$BD^3/3$ is the second moment about the **base**, not the centroidal axis.", "base-axis", M_)],
  f"$I=\\dfrac{{BD^3}}{{12}}={I:,.0f}$ mm⁴, so $\\sigma_{{max}}=\\dfrac{{M\\,(D/2)}}{{I}}=\\dfrac{{10\\times10^6\\times60}}{{{I:,.0f}}}={sig:.1f}$ MPa. Equivalent form: $6M/(BD^2)$.",
  r"$\sigma_{max}=\dfrac{6M}{BD^2}$", ["numeric"]))

b, h = 100.0, 200.0
qs.append(Q(5, "numerical", 1, 1, "2.3",
  f"The second moment of area of a rectangle {b:g} mm wide and {h:g} mm deep about its own horizontal centroidal axis is:",
  f"{b*h**3/12/1e6:.2f} × 10⁶ mm⁴",
  [(f"{b*h**3/3/1e6:.2f} × 10⁶ mm⁴", "$bh^3/3$ is the second moment about the **bottom edge**, not the centroidal axis.", "base-axis", M_),
   (f"{h*b**3/12/1e6:.2f} × 10⁶ mm⁴", "Width and depth are swapped. The depth, measured in the direction perpendicular to the axis, is cubed.", "dimensions-swapped", M_),
   (f"{b*h**3/36/1e6:.2f} × 10⁶ mm⁴", "$bh^3/36$ belongs to a **triangle**, not a rectangle.", "triangle-formula", C)],
  f"$I=\\dfrac{{bh^3}}{{12}}=\\dfrac{{100(200)^3}}{{12}}={b*h**3/12/1e6:.2f}\\times10^6$ mm⁴.",
  r"$I=\dfrac{bh^3}{12}$", ["formula"]))

A = 20 * 40; d = 50.0; Io = 20 * 40**3 / 12
qs.append(Q(6, "numerical", 3, 3, "2.3",
  "A rectangular block 20 mm wide and 40 mm tall has its centre 50 mm above the neutral axis of a built-up section. Its contribution to the second moment of area about the neutral axis is:",
  f"{Io + A*d*d:,.0f} mm⁴",
  [(f"{Io:,.0f} mm⁴", "That is only the block's own $I$. The parallel-axis term $Ad^2$ must be added because the block is not centred on the axis.", "forgot-Ad2", M_),
   (f"{A*d*d:,.0f} mm⁴", "That is only the transfer term. The block's own second moment $bh^3/12$ must also be included.", "forgot-own-I", M_),
   (f"{40*20**3/12 + A*d*d:,.0f} mm⁴", "The block's own $I$ used the wrong dimension: the **40 mm** height is cubed, $20\\times40^3/12$, not the 20 mm width.", "dimensions-swapped", M_)],
  f"$I=\\dfrac{{20(40)^3}}{{12}}+(20\\times40)(50)^2={Io:,.0f}+{A*d*d:,.0f}={Io+A*d*d:,.0f}$ mm⁴. Only the **vertical** distance matters: sliding the block sideways does not change $I$ about a horizontal axis.",
  r"$I=I_c+Ad^2$", ["numeric", "formula"]))

A1, A2 = 120 * 30, 20 * 170
yb = (A1 * 15 + A2 * 115) / (A1 + A2)
qs.append(Q(7, "numerical", 3, 3, "2.2",
  "An inverted T-section has a bottom flange 120 mm × 30 mm and a web 20 mm × 170 mm standing on it. The neutral axis lies, above the bottom face, at:",
  f"{yb:.2f} mm",
  [("100 mm", "That is mid-height of the 200 mm overall depth. The section is not symmetric: the heavy flange pulls the centroid down.", "midheight-assumed", C),
   (f"{200-yb:.2f} mm", "That is the distance from the **top** fibre to the neutral axis, not from the bottom.", "measured-from-top", M_),
   (f"{(A1*15+A2*115)/(A1+A2)+ (115-15)/2:.2f} mm", "The average of the two piece-centroids was biased the wrong way. The centroid is the **area-weighted** mean, which lies between 15 and 115 mm, nearer the flange.", "unweighted-mean", M_)],
  f"$\\bar y=\\dfrac{{3600(15)+3400(115)}}{{7000}}={yb:.2f}$ mm. It is below mid-height (100 mm) because the larger weight sits in the flange at the bottom.",
  r"$\bar y=\dfrac{\sum A_iy_i}{\sum A_i}$", ["numeric", "revision"]))

I_T = 120 * 30**3 / 12 + A1 * (yb - 15)**2 + 20 * 170**3 / 12 + A2 * (115 - yb)**2
Mc = 90 * I_T / (200 - yb); Mt_ = 180 * I_T / yb
w = lambda M: 8 * M / 8000**2
qs.append(Q(8, "numerical", 4, 4, "2.5",
  "The inverted T-section above (flange 120 × 30 at the bottom, web 20 × 170, overall depth 200 mm) is used as a simply supported beam of span 8 m. The limiting stresses are 90 MPa in compression and 180 MPa in tension. The maximum safe UDL is:",
  f"{w(Mc):.2f} kN/m",
  [(f"{w(90*I_T/100):.2f} kN/m", "That puts the neutral axis at mid-height (100 mm). The real extreme-fibre distance to the compression face is 136.43 mm.", "NA-at-midheight", M_),
   (f"{w(8*Mt_/8*1)*1:.2f} kN/m".replace(f"{w(Mt_):.2f}", f"{w(Mt_):.2f}"), "That is the tension limit alone. The compression fibre is farther from the neutral axis **and** has the lower limit, so it reaches its allowable stress first.", "only-tension-checked", C),
   (f"{w(Mc)*2:.2f} kN/m", "That is the answer for the **upright** T, where the weak compression side is close to the neutral axis. Here the section is inverted.", "orientation-ignored", C)],
  f"Sagging puts the web tip (136.43 mm from the neutral axis) in compression: $M_c=\\dfrac{{90\\,I}}{{136.43}}={Mc/1e6:.2f}$ kN·m. The flange (63.57 mm) in tension allows $M_t=\\dfrac{{180\\,I}}{{63.57}}={Mt_/1e6:.2f}$ kN·m. The smaller governs, and $w=\\dfrac{{8M}}{{L^2}}={w(Mc):.2f}$ kN/m. Here $I={I_T/1e6:.2f}\\times10^6$ mm⁴.",
  r"$M=\dfrac{\sigma_{lim}I}{y},\ w=\dfrac{8M}{L^2}$", ["numeric", "trap"]))

Mc_up = 90 * I_T / yb; Mt_up = 180 * I_T / (200 - yb)
qs.append(Q(9, "concept", 3, 3, "2.5",
  "If the inverted T-section in the previous question is turned upside down (an upright T, flange on top), the permissible load roughly doubles for the same material because:",
  "the weaker, compression side is now the face close to the neutral axis, so it carries less stress, while the stronger tension side is the far fibre",
  [("the section modulus of a T-section is larger when the flange is on top", "The second moment $I$ and the centroid location do not change when the section is flipped; only which fibre is in tension changes.", "I-changes", C),
   ("the neutral axis moves to mid-height when the section is inverted", "The neutral axis is at the same distance from the flange face in both orientations.", "NA-moves", C),
   ("the bending moment is reduced by the extra weight of the flange", "The loading and the span are unchanged; self-weight is neglected.", "self-weight", C)],
  f"Upright, compression sits at the flange face (63.57 mm) and tension at the web tip (136.43 mm): $M_c={Mc_up/1e6:.1f}$ and $M_t={Mt_up/1e6:.1f}$ kN·m, so $M={min(Mc_up,Mt_up)/1e6:.1f}$ kN·m against {Mc/1e6:.1f} kN·m inverted. Always put the weaker side near the neutral axis.",
  "which fibre is critical depends on orientation", ["trap"]))

qs.append(Q(10, "recall", 1, 1, "2.4",
  "A simply supported beam carries a downward load. Under this loading the bottom fibres of the beam are in:",
  "tension, because the beam sags and the lower fibres lengthen",
  [("compression, because the load pushes downward", "The downward load makes the beam sag (concave upward): the **top** is squeezed and the **bottom** is stretched.", "load-direction-confusion", C),
   ("zero stress, because they lie below the neutral axis", "Stress is zero only **on** the neutral axis; fibres below it are in tension and the outermost ones are the most stressed.", "below-NA-zero", C),
   ("tension in the left half and compression in the right half", "Along a simply supported beam under a downward load the moment is sagging everywhere, so the bottom is in tension everywhere.", "tension-switches", C)],
  "Sagging (concave up) shortens the top fibres (compression) and lengthens the bottom fibres (tension). A quick physical check catches any sign error in a calculation.",
  "sagging: top compression, bottom tension", ["revision"]))

qs.append(Q(11, "concept", 2, 2, "2.4",
  "With $y$ measured upward from the neutral axis and sagging bending moment taken positive, the correctly signed flexure formula is $\\sigma=-My/I$. At the top fibre of a sagging beam the stress is:",
  "compressive, because $M>0$ and $y>0$ give $\\sigma<0$",
  [("tensile, because both $M$ and $y$ are positive", "The minus sign matters: positive $M$ and positive $y$ give a **negative** (compressive) stress.", "ignored-minus", C),
   ("zero, because the top fibre is at the surface", "Stress is largest at the surface; it is shear stress that vanishes there.", "shear-confusion", C),
   ("tensile if the section is unsymmetric", "The sign of the top-fibre stress depends only on the sense of the moment; unsymmetry changes the magnitude, not the sign.", "symmetry-sign", C)],
  "A sagging beam is concave upward, so fibres above the neutral axis are on the inside of the curve and shorten. A classmate who writes $\\sigma=+My/I$ is not wrong if $M$ is defined positive when hogging; what matters is a single consistent convention.",
  r"$\sigma=-My/I$", ["trap"]))

qs.append(Q(12, "concept", 3, 3, "2.1",
  "A beam is subjected to bending together with a net axial tensile force $N$. Compared with pure bending, the neutral axis (the line of zero stress):",
  "no longer passes through the centroid; it is displaced by $NI/(AM)$",
  [("still passes through the centroid, because $E$ is constant", "The centroid result relied on $\\iint\\sigma\\,dA=0$. With an axial force the stresses sum to $N$, not zero.", "centroid-always", C),
   ("moves to the outer fibre on the tension side for any value of $N$", "The shift is finite, $NI/(AM)$. Only if $N$ is large enough does the whole section go into tension.", "moves-to-surface", C),
   ("is replaced by the equal-area axis", "The equal-area axis belongs to **fully plastic** bending, not to elastic bending with axial load.", "plastic-axis", C)],
  "Superposing $\\sigma=N/A+My/I$ gives zero stress at $y=-NI/(AM)$, not at $y=0$. The neutral axis also moves away from the centroid in unsymmetric two-material sections, where area-weighting is replaced by modulus-weighting.",
  r"$\sigma=\dfrac NA+\dfrac{My}{I}$", ["trap"]))

qs.append(Q(13, "concept", 4, 4, "2.6",
  "A notes example shows that an I-section gives about 12 times the section modulus of a $30\\times120$ mm rectangle. Is it fair to say it gives 12 times lower bending stress for the same moment?",
  "For the same moment, yes, but it is not a fair efficiency claim: the I-section has 3.2 times the area, and at equal area the gain is only about 2 times",
  [("Yes, because section modulus is a pure shape property and area does not matter", "Section modulus grows with size as $\\lambda^3$ while area grows as $\\lambda^2$, so a larger section always has a larger $S$. A fair comparison fixes the area.", "size-ignored", C),
   ("No, because the I-section's section modulus is actually smaller than the rectangle's", "The section modulus values are $869\\,167$ and $72\\,000$ mm³, so the I-section is much larger.", "reversed", M_),
   ("No, because stress does not depend on the section modulus", "$\\sigma_{max}=M/S$, so stress depends directly on the section modulus.", "S-irrelevant", C)],
  "$S_{rect}=72\\,000$ mm³, $S_I=869\\,167$ mm³ (ratio 12.07), but areas are 3600 and 11 500 mm², so $S/A$ gives a ratio of 3.8, and the dimensionless $S/A^{3/2}$ (0.333 against 0.705) gives about 2.1. Compare at equal weight.",
  r"$S/A^{3/2}$ is a pure shape number", ["trap"]))

qs.append(Q(14, "numerical", 3, 3, "2.6",
  "For a rectangular cantilever with a tip load, the depth $D$ is doubled with everything else unchanged. The factors by which the maximum bending stress, maximum shear stress and tip deflection change are, respectively:",
  r"$\tfrac14,\ \tfrac12,\ \tfrac18$",
  [(r"$\tfrac12,\ \tfrac12,\ \tfrac14$", "That treats every quantity as inversely proportional to $D$ or $D^2$ one power too low. Bending stress goes as $1/D^2$ and deflection as $1/D^3$.", "powers-low", M_),
   (r"$\tfrac14,\ \tfrac14,\ \tfrac18$", "Shear stress $\\tau_{max}=3P/(2BD)$ is inversely proportional to $D$, so it halves.", "shear-as-D2", M_),
   (r"$\tfrac18,\ \tfrac14,\ \tfrac1{16}$", "Each exponent is one too high. With $\\sigma\\propto1/D^2$, $\\tau\\propto1/D$ and $\\delta\\propto1/D^3$ the factors are 1/4, 1/2 and 1/8.", "powers-high", M_)],
  "$\\sigma_{max}=\\dfrac{6Pl}{BD^2},\\ \\tau_{max}=\\dfrac{3P}{2BD},\\ \\delta=\\dfrac{4Pl^3}{EBD^3}$. Doubling $D$ gives $1/4,\\,1/2,\\,1/8$. Depth is the most effective dimension; shear stress does not depend on span at all.",
  r"$\sigma\propto D^{-2},\ \tau\propto D^{-1},\ \delta\propto D^{-3}$", ["numeric"]))

I_pi = 2 * (10 * 40**3 / 12 + 400 * 12.5**2) + 80 * 10**3 / 12 + 800 * 12.5**2
sb, st = 75000 * 32.5 / I_pi, 75000 * 17.5 / I_pi
qs.append(Q(15, "numerical", 3, 3, "2.5",
  "A Π-section has a top plate 80 × 10 mm on two legs each 10 × 40 mm (overall height 50 mm). Its neutral axis is 32.5 mm above the bottom and $I=363\\,333$ mm⁴. Under a **sagging** moment of 75 N·m the extreme-fibre stresses are:",
  f"bottom: {sb:.2f} MPa tension; top: {st:.2f} MPa compression",
  [(f"bottom: {st:.2f} MPa tension; top: {sb:.2f} MPa compression", "The two distances were swapped. The bottom fibre is the **far** fibre, 32.5 mm from the neutral axis, and carries the larger stress.", "distances-swapped", M_),
   (f"bottom: {sb:.2f} MPa compression; top: {st:.2f} MPa tension", "The magnitudes are right but the signs are reversed: a sagging moment stretches the bottom.", "sign-reversed", C),
   (f"both fibres: {75000*25/I_pi:.2f} MPa", "That assumes the neutral axis is at mid-height (25 mm). The plate pulls the centroid up to 32.5 mm from the bottom.", "midheight-assumed", C)],
  f"$\\sigma_{{bottom}}=\\dfrac{{75\\,000(32.5)}}{{363\\,333}}={sb:.2f}$ MPa (T); $\\sigma_{{top}}=\\dfrac{{75\\,000(17.5)}}{{363\\,333}}={st:.2f}$ MPa (C). The far fibre sees the larger stress.",
  r"$\sigma=\dfrac{My}{I}$", ["numeric"]))

sh_b, sh_t = 100000 * 32.5 / I_pi, 100000 * 17.5 / I_pi
qs.append(Q(16, "higher", 4, 5, "2.5",
  f"The Π-section above carries {75} N·m sagging in one region and {100} N·m hogging in another. The allowable stresses are 5 MPa in tension and 10 MPa in compression. Which conclusion is correct?",
  f"Not safe: the sagging region puts {sb:.2f} MPa of tension in the bottom fibre, above 5 MPa, even though its moment is the smaller",
  [(f"Safe: the larger moment (hogging) gives the worst compression, {sh_b:.2f} MPa, which is below 10 MPa", "The compression check passes, but the tension limit must also be checked in **both** regions. Sagging tension is 6.71 MPa > 5 MPa.", "only-one-check", C),
   (f"Not safe: the hogging region puts {sh_b:.2f} MPa in the bottom fibre, above the 5 MPa limit", "That fibre is in **compression** in the hogging region, where the limit is 10 MPa, so it passes.", "limit-mismatch", C),
   (f"Not safe: hogging tension, {sh_t:.2f} MPa, exceeds the 10 MPa limit", "Hogging tension is 4.82 MPa, below even the 5 MPa tension limit, and the limit for tension is not 10 MPa.", "numbers-mixed", M_)],
  f"Sagging: bottom +{sb:.2f} (T), top −{st:.2f} (C). Hogging: bottom −{sh_b:.2f} (C), top +{sh_t:.2f} (T). Maximum tension is {sb:.2f} MPa (sagging, bottom) against a 5 MPa limit: fails. Maximum compression is {sh_b:.2f} MPa (hogging, bottom) against 10 MPa: passes. The larger moment does not automatically govern: check each stress type at each fibre in each load case.",
  "tension and compression limits are separate checks", ["trap"]))

qs.append(Q(17, "concept", 2, 2, "2.6",
  "Why do I-beams place most of their material in the flanges?",
  "Material far from the neutral axis contributes most to $I$ (weighted by $y^2$) and carries the largest bending stress, so flanges resist bending efficiently",
  [("Because the flanges carry almost all of the shear force", "The opposite is true: the web carries about 90% of the vertical shear in a typical I-section.", "flange-shear", C),
   ("Because the neutral axis must lie in the flange", "The neutral axis passes through the centroid of the section, which for a symmetric I-beam is in the web.", "NA-in-flange", C),
   ("Because material near the neutral axis is overstressed", "Material near the neutral axis carries **little** bending stress, which is why it can be removed.", "NA-overstressed", C)],
  "$I=\\iint y^2\\,dA$ rewards area placed far from the neutral axis. The flanges of the standard example carry about 88% of $I$ but only about 10% of the vertical shear.",
  r"$I=\iint y^2\,dA$", ["revision"]))

qs.append(Q(18, "numerical", 1, 1, "2.1",
  "To get stress in MPa from the flexure formula with $I$ in mm⁴ and $y$ in mm, a bending moment of 17.11 kN·m must be entered as:",
  "$17.11\\times10^6$ N·mm",
  [("$17.11\\times10^3$ N·mm", "That is only 17.11 N·m. One kN·m is $10^3$ N × $10^3$ mm = $10^6$ N·mm.", "factor-1e3", M_),
   ("$17.11$ N·mm", "No conversion was applied; the number is off by a factor of one million.", "no-conversion", M_),
   ("$17.11\\times10^9$ N·mm", "That would be a conversion of kN·m to N·**µ**m. One kN·m is $10^6$ N·mm.", "factor-1e9", M_)],
  "$1\\ \\text{kN·m}=1000\\ \\text{N}\\times1000\\ \\text{mm}=10^6\\ \\text{N·mm}$. Working in N and mm makes stress come out in N/mm², which is MPa.",
  "1 kN·m = 10⁶ N·mm", ["numeric", "revision"]))

qs.append(Q(19, "recall", 2, 2, "2.1",
  "In which part of a loaded beam is the flexure formula $\\sigma=My/I$ exact rather than approximate?",
  "In a region of pure bending (zero shear force), such as the central segment between the two loads of a four-point bending test",
  [("Close to the supports, where the shear force is largest", "Shear warps the sections slightly there, so plane sections no longer remain exactly plane.", "near-supports", C),
   ("Only at the neutral axis", "The formula applies across the whole section; at the neutral axis it simply gives zero.", "NA-only", C),
   ("Only for beams with circular cross-sections", "The flexure formula applies to any section symmetric about the plane of loading.", "circle-only", C)],
  "Euler–Bernoulli assumes plane sections stay plane. That implies zero shear strain, which is inconsistent with $\\tau=VQ/Ib\\ne0$. With $V=0$ the contradiction disappears. For slender beams the shear warping affects the stresses only to relative order $(D/l)^2$.",
  "pure bending: V = 0", ["revision"]))

qs.append(Q(20, "concept", 4, 4, "2.1",
  "Which of the following is **not** one of the assumptions behind the Euler–Bernoulli flexure formula?",
  "The shear stress is uniform across the depth of the section",
  [("Plane sections remain plane and rotate rigidly about the neutral axis", "This is a core kinematic assumption: it makes the strain vary linearly with $y$.", "is-assumption-1", C),
   ("The material is linear elastic, homogeneous and isotropic", "These are needed for Hooke's law and for $E$ to come out of the integral.", "is-assumption-2", C),
   ("Bending is pure, so the radius of curvature is constant over the element", "Pure bending is assumed so that $R$ and $M$ are constant across the element.", "is-assumption-3", C)],
  "The flexure formula says nothing about shear stress, which is found separately by equilibrium ($\\tau=VQ/Ib$) and is certainly not uniform: it is zero at the outer fibres and largest at the neutral axis.",
  "assumptions of E–B bending", ["trap"]))
