from authoring import Q
import math
pi = math.pi
TOPIC = ("t5", "m5", "Torsion of Circular Shafts",
         "Module 5 · torsion formula, shear distribution, stepped and hollow shafts, power transmission",
         [("5.1", "Assumptions and the torsion formula"), ("5.2", "Shear stress distribution"), ("5.3", "Angle of twist and stiffness"),
          ("5.4", "Stepped shafts"), ("5.5", "Hollow versus solid shafts"), ("5.6", "Power transmission and design")])
C, M_, N_ = "conceptual", "mathematical", "observation"
qs = []

qs.append(Q(1, "recall", 1, 1, "5.1",
  "For a circular shaft of polar moment of area $J$, shear modulus $G$ and length $l$, twisted by a torque $T$, the torsion formula is:",
  r"$\dfrac{T}{J}=\dfrac{\tau}{r}=\dfrac{G\theta}{l}$",
  [(r"$\dfrac{T}{I}=\dfrac{\tau}{r}=\dfrac{E\theta}{l}$", "That uses the **bending** quantities $I$ and $E$. Torsion involves the polar moment $J$ and the shear modulus $G$.", "bending-letters", C),
   (r"$\dfrac{T}{J}=\dfrac{r}{\tau}=\dfrac{l}{G\theta}$", "Inverted. The shear stress grows with $r$, so the ratio is $\\tau/r$.", "inverted", M_),
   (r"$T\,J=\tau\,r=G\,\theta\,l$", "A product form has the wrong units: $T/J$ is N/mm³, as are $\\tau/r$ and $G\\theta/l$.", "product-form", M_)],
  "Geometry gives $\\gamma=r\\,d\\theta/dx$; Hooke's law gives $\\tau=Gr\\,d\\theta/dx$; equilibrium $T=\\iint\\tau\\,r\\,dA$ gives $T=G\\dfrac{d\\theta}{dx}J$. Combining: $T/J=\\tau/r=G\\theta/l$.",
  r"$\dfrac TJ=\dfrac\tau r=\dfrac{G\theta}{l}$", ["revision", "formula"]))

qs.append(Q(2, "concept", 2, 2, "5.1",
  "The torsion formula $T/J=\\tau/r$ is derived for circular shafts only because:",
  "a circular section does not warp: by axial symmetry plane sections remain plane when twisted",
  [("only circular sections have a polar moment of area", "Every section has a polar moment of area. What fails for non-circular sections is the assumption of no warping.", "J-only-circular", C),
   ("only circular shafts obey Hooke's law", "Hooke's law is a material property and has nothing to do with the section shape.", "hooke-circular", C),
   ("only circular shafts can carry a torque", "Non-circular shafts carry torque too, but with a different stress distribution (and warping).", "only-circular-carry", C)],
  "The assumptions are: linear twist along the length, constant rate of twist, plane sections remain plane, no warping (out-of-plane deformation), Hooke's law, homogeneous material. Warping is always zero for a circular section; for a square or other section it is not.",
  "no warping ⇔ circular", ["revision"]))

qs.append(Q(3, "concept", 2, 2, "5.2",
  "In a solid circular shaft under pure torque, the shear stress over the cross-section is:",
  "zero at the centre and increasing linearly with radius to a maximum at the surface",
  [("uniform over the cross-section", "The strain, and hence the stress, increases with distance from the axis: $\\tau=Gr\\,d\\theta/dx$.", "uniform", C),
   ("greatest at the centre and zero at the surface", "Reversed. The fibres at the centre barely move; those at the surface suffer the largest shear strain.", "reversed", C),
   ("parabolic, greatest at the centre", "A parabolic distribution describes **beam shear** in a rectangle, not torsion.", "beam-shear-pattern", C)],
  "From the kinematics $\\gamma=r\\,d\\theta/dx$, the strain is proportional to $r$. Hooke's law makes the stress proportional to $r$ as well.",
  r"$\tau=\dfrac{Tr}{J}$", ["revision"]))

d, T = 100.0, 2e6
J = pi * d**4 / 32
tau_s = T * (d / 2) / J
qs.append(Q(4, "numerical", 2, 2, "5.2",
  "A solid steel shaft of diameter 100 mm carries a torque of 2 kN·m. The maximum shear stress is:",
  f"{tau_s:.2f} MPa",
  [(f"{T*(d/2)/(pi*d**4/64):.2f} MPa", "The second moment $\\pi d^4/64$ (used for bending) was used in place of the polar moment $J=\\pi d^4/32$.", "I-for-J", M_),
   (f"{T*(d/4)/J:.2f} MPa", "That is the shear stress at **half** the radius ($r=25$ mm). The maximum is at the surface, $r=50$ mm.", "mid-radius", C),
   (f"{2e3*(d/2)/J:.4f} MPa", "The torque was entered as $2\\times10^3$ N·mm. One kN·m is $10^6$ N·mm.", "unit-slip", M_)],
  f"$J=\\dfrac{{\\pi d^4}}{{32}}={J:,.0f}$ mm⁴, so $\\tau_{{max}}=\\dfrac{{Tr}}{{J}}=\\dfrac{{16T}}{{\\pi d^3}}={tau_s:.2f}$ MPa. At $r=25$ mm it is {tau_s/2:.2f} MPa.",
  r"$\tau_{max}=\dfrac{16T}{\pi d^3}$", ["numeric", "formula"]))

G, L = 72e3, 300.0
th = T * L / (G * J)
qs.append(Q(5, "numerical", 3, 3, "5.3",
  "The shaft of the previous question is 300 mm long, fixed at one end, with $G=72$ GPa. The angle of twist of the free end is:",
  f"{th:.2e} rad".replace("e-04", "×10⁻⁴"),
  [(f"{T*L/(G*pi*d**4/64):.2e} rad".replace("e-03", "×10⁻³"), "That uses $\\pi d^4/64$ instead of the polar moment, doubling the twist.", "I-for-J", M_),
   (f"{math.degrees(th):.4f} rad", "That number is the angle in **degrees**; the twist in radians is $8.49\\times10^{-4}$.", "degrees-as-radians", M_),
   (f"{th/2:.2e} rad".replace("e-04", "×10⁻⁴"), "That halves the answer, as if the torque were spread over twice the length.", "halved", M_)],
  f"$\\theta=\\dfrac{{TL}}{{GJ}}=\\dfrac{{2\\times10^6(300)}}{{72\\,000({J:,.0f})}}={th:.3e}$ rad $={math.degrees(th):.3f}^\\circ$.",
  r"$\theta=\dfrac{TL}{GJ}$", ["numeric", "formula"]))

J1, J2 = pi * 100**4 / 32, pi * 50**4 / 32
t1 = 50e3 * 250 / (G * J1); t2 = 100e3 * 300 / (G * J2)
qs.append(Q(6, "numerical", 4, 4, "5.4",
  "A shaft fixed at one end has a 250 mm length of diameter 100 mm carrying an internal torque of 50 N·m, then a 300 mm length of diameter 50 mm carrying 100 N·m in the same sense ($G=72$ GPa). The total twist at the free end is:",
  f"{t1+t2:.2e} rad".replace("e-04", "×10⁻⁴"),
  [(f"{t2:.2e} rad".replace("e-04", "×10⁻⁴"), "That is the thin segment alone. The thick segment also twists, although much less ($1.77\\times10^{-5}$ rad).", "one-segment", C),
   (f"{t1:.2e} rad".replace("e-05", "×10⁻⁵"), "That is the thick segment alone; the thin segment twists 38 times as much.", "wrong-segment", C),
   (f"{(t1+t2)/2:.2e} rad".replace("e-04", "×10⁻⁴"), "Twist angles of segments in series **add**; they are not averaged.", "averaged", C)],
  f"$\\theta_1=\\dfrac{{T_1l_1}}{{GJ_1}}={t1:.3e}$ rad and $\\theta_2=\\dfrac{{T_2l_2}}{{GJ_2}}={t2:.3e}$ rad, so $\\theta={t1+t2:.3e}$ rad. The thin segment dominates because its $J$ is 16 times smaller. Its maximum shear stress is $16T/\\pi d^3=4.07$ MPa against 0.255 MPa in the thick segment.",
  r"$\theta=\sum\dfrac{T_il_i}{GJ_i}$", ["numeric"]))

qs.append(Q(7, "concept", 3, 3, "5.4",
  "In the stepped shaft of the previous question (thick segment carrying 50 N·m, thin segment carrying 100 N·m), the larger maximum shear stress occurs in:",
  "the thin segment, which carries the larger torque on a much smaller section",
  [("the thick segment, because it has the larger diameter", "A larger diameter gives a lower stress for the same torque: $\\tau=16T/\\pi d^3$.", "diameter-larger-stress", C),
   ("both segments equally, because the same shaft carries the torque", "The torque and the section differ in the two segments, so the stresses differ: 0.255 MPa and 4.07 MPa.", "equal-assumed", C),
   ("at the step, where the two diameters meet, by exactly the average of the two", "Elementary torsion theory gives each segment its own stress; stress concentration at a step is beyond this model and not an average.", "average-at-step", C)],
  "$\\tau_1=\\dfrac{16(50\\,000)}{\\pi(100)^3}=0.255$ MPa and $\\tau_2=\\dfrac{16(100\\,000)}{\\pi(50)^3}=4.07$ MPa. Since $\\tau\\propto T/d^3$, halving the diameter raises the stress eight-fold at the same torque.",
  r"$\tau\propto T/d^3$", ["trap"]))

qs.append(Q(8, "numerical", 2, 2, "5.5",
  "A hollow shaft of outer diameter $D$ and inner diameter $d=0.6D$ is compared with a solid shaft of diameter $D$ (same length and material). The weight ratio hollow : solid is:",
  "0.64",
  [("0.36", "$k^2=0.36$ is the weight of the **removed** core. The hollow shaft keeps $1-k^2=0.64$.", "removed-core", M_),
   ("0.87", "$1-k^4=0.87$ is the torque (and stiffness) ratio, not the weight ratio.", "torque-ratio", C),
   ("0.40", "$1-k=0.40$ treats the weight as proportional to the diameter ratio, but weight is proportional to **area**, which varies as the square of the diameter.", "linear-ratio", M_)],
  "Weight is proportional to cross-sectional area: $\\dfrac{W_h}{W_s}=\\dfrac{\\pi(D^2-d^2)/4}{\\pi D^2/4}=1-k^2=1-0.36=0.64$.",
  r"$\dfrac{W_h}{W_s}=1-k^2$", ["numeric", "formula"]))

qs.append(Q(9, "numerical", 2, 2, "5.5",
  "For the hollow shaft with $d=0.6D$ of the previous question, the torque it can carry at the same maximum shear stress, as a fraction of the solid shaft of diameter $D$, is:",
  "0.87",
  [("0.64", "That is the weight ratio $1-k^2$. The torque capacity depends on $J$, which scales with the fourth power of the diameter.", "weight-ratio", C),
   ("0.36", "$k^2$ is the fraction of area removed, not the fraction of torque retained.", "removed-fraction", C),
   ("0.13", "$k^4=0.13$ is the fraction of torque capacity **lost**; the hollow shaft keeps $1-k^4$.", "lost-fraction", M_)],
  "$T=\\dfrac{\\tau J}{D/2}$ with $J_h=\\dfrac{\\pi(D^4-d^4)}{32}$: $\\dfrac{T_h}{T_s}=1-k^4=1-0.1296=0.8704$. Torsional stiffness $GJ/l$ has the same ratio.",
  r"$\dfrac{T_h}{T_s}=1-k^4$", ["numeric", "formula"]))

qs.append(Q(10, "numerical", 3, 3, "5.5",
  "For the hollow shaft with $d=0.6D$, the torque carried per unit weight, compared with the solid shaft, is greater by a factor of:",
  "1.36",
  [("0.73", "That inverts the ratio ($0.64/0.87$). The hollow shaft carries **more** torque per unit weight.", "ratio-inverted", M_),
   ("0.87", "$0.87$ is the torque ratio alone; the comparison per unit weight must divide by the weight ratio.", "torque-only", C),
   ("2.00", "A factor of 2 would need the shaft to be half the weight while keeping its capacity; the numbers are $0.87/0.64$.", "arbitrary", M_)],
  "Torque per weight $\\propto\\dfrac{1-k^4}{1-k^2}=1+k^2=1.36$. Material near the axis carries little stress, so removing it costs little capacity but saves much weight.",
  r"$\dfrac{1-k^4}{1-k^2}=1+k^2$", ["numeric"]))

P_, N_rpm = 50e3, 120.0
Tm = 60 * P_ / (2 * pi * N_rpm)
qs.append(Q(11, "numerical", 2, 2, "5.6",
  "A shaft transmits 50 kW at 120 rpm. The mean torque is:",
  f"{Tm:,.0f} N·m",
  [(f"{P_/(2*pi*N_rpm):.1f} N·m", "The speed was used in rpm directly. Convert to rad/s, $\\omega=2\\pi N/60$, or equivalently multiply by 60.", "rpm-as-rad-s", M_),
   (f"{P_/N_rpm:.0f} N·m", "Dividing power by rpm is not a torque: the factor $2\\pi/60$ converting rpm to rad/s is missing.", "no-conversion", M_),
   (f"{P_*2*pi*N_rpm/60/1e3:.0f} kN·m", "That multiplies power by $\\omega$ instead of dividing. Torque is $P/\\omega$.", "multiplied", M_)],
  f"$P=T\\omega$ with $\\omega=\\dfrac{{2\\pi N}}{{60}}={2*pi*N_rpm/60:.2f}$ rad/s, so $T=\\dfrac{{P}}{{\\omega}}=\\dfrac{{50\\,000}}{{{2*pi*N_rpm/60:.2f}}}={Tm:,.0f}$ N·m.",
  r"$P=T\,\dfrac{2\pi N}{60}$", ["numeric", "formula"]))

Tmax = 1.2 * Tm
dd = (16 * Tmax * 1e3 / (pi * 65))**(1 / 3)
dmean = (16 * Tm * 1e3 / (pi * 65))**(1 / 3)
dalt = (32 * Tmax * 1e3 / (pi * 65))**(1 / 3)
qs.append(Q(12, "numerical", 4, 4, "5.6",
  "A shaft transmits 50 kW at 120 rpm. The maximum torque may exceed the mean by 20% and the permissible shear stress is 65 MPa. The required solid diameter is:",
  f"{dd:.1f} mm",
  [(f"{dmean:.1f} mm", "That designs for the **mean** torque. The question requires the maximum torque, $1.2\\times$ the mean.", "mean-torque", C),
   (f"{dalt:.1f} mm", "That uses $32T/\\pi d^3$, which is the formula with the wrong constant. For a solid shaft $\\tau_{max}=16T/\\pi d^3$.", "wrong-constant", M_),
   (f"{dd/2:.1f} mm", "That is the **radius**. The formula $d^3=16T/\\pi\\tau$ gives the diameter.", "radius-reported", M_)],
  f"$T_{{max}}=1.2(3979)=4775$ N·m. $d^3=\\dfrac{{16T_{{max}}}}{{\\pi\\tau}}=\\dfrac{{16(4.775\\times10^6)}}{{\\pi(65)}}=3.74\\times10^5$ mm³, so $d={dd:.1f}$ mm. The twist over 2.5 m with $G=80$ GPa is 0.0564 rad ($3.23^\\circ$).",
  r"$d^3=\dfrac{16T_{max}}{\pi\tau}$", ["numeric"]))

qs.append(Q(13, "numerical", 3, 3, "5.3",
  "The diameter of a solid shaft is doubled, with the same material and length. The torque it can carry at the same maximum shear stress, and its torsional stiffness, change by factors of:",
  "8 and 16",
  [("4 and 8", "That treats torque as $\\propto d^2$ and stiffness as $\\propto d^3$, one power too low. $T\\propto d^3$ and $GJ/l\\propto d^4$.", "powers-low", M_),
   ("16 and 8", "The two are swapped: torque capacity scales as $d^3$ (8) and stiffness as $d^4$ (16).", "swapped", M_),
   ("2 and 4", "Those would be the factors if capacity were proportional to $d$ and stiffness to $d^2$; both depend on the section's second moment.", "linear-guess", M_)],
  "$T=\\dfrac{\\pi d^3}{16}\\tau\\propto d^3$ and $K=\\dfrac{GJ}{l}=\\dfrac{G\\pi d^4}{32l}\\propto d^4$. Doubling $d$ gives $2^3=8$ and $2^4=16$.",
  r"$T\propto d^3,\ K\propto d^4$", ["numeric"]))

qs.append(Q(14, "concept", 3, 3, "5.1",
  "The assumption that the angle of twist varies linearly with distance along a shaft, $\\theta=a_0+a_1x$, holds for a shaft with:",
  "a uniform cross-section carrying a constant torque along the segment",
  [("any variation of torque along its length", "If the torque changes along the shaft (for example with intermediate pulleys), the rate of twist changes and $\\theta(x)$ is only piecewise linear.", "any-torque", C),
   ("a step change in diameter at its midpoint", "A step changes $J$, so the rate of twist differs on either side; each segment is linear but with a different slope.", "stepped", C),
   ("a non-circular section, as long as the torque is constant", "Non-circular sections warp, which violates the plane-sections assumption behind the elementary theory.", "non-circular", C)],
  "A constant rate of twist $d\\theta/dx=T/GJ$ needs constant $T$ and constant $J$. For stepped shafts or torques applied along the length, treat each uniform segment separately and add the twists.",
  r"$\dfrac{d\theta}{dx}=\dfrac{T}{GJ}$", ["trap"]))

qs.append(Q(15, "numerical", 4, 4, "5.3",
  "Two shafts of the same material, length and torque have diameters $d$ and $2d$. The angle of twist of the larger shaft compared with the smaller is:",
  "$\\dfrac{1}{16}$",
  [(r"$\dfrac{1}{8}$", "That would be the ratio of the maximum **stresses**, $\\tau\\propto1/d^3$. The twist angle depends on $J\\propto d^4$.", "stress-ratio", C),
   (r"$\dfrac{1}{4}$", "That is the ratio of the areas and of the weights; the twist depends on the fourth power of the diameter.", "area-ratio", C),
   (r"$\dfrac{1}{2}$", "Linear scaling with diameter would be a coincidence of units; the angle is $\\propto1/d^4$.", "linear", M_)],
  "$\\theta=\\dfrac{TL}{GJ}\\propto\\dfrac1{d^4}$, so doubling $d$ gives $\\theta\\to\\theta/16$ while $\\tau\\to\\tau/8$.",
  r"$\theta\propto d^{-4}$", ["numeric"]))

qs.append(Q(16, "concept", 3, 3, "5.5",
  "Why is a hollow shaft a more efficient use of material than a solid shaft for carrying torque?",
  "Shear stress rises linearly with radius, so material near the axis is lightly stressed and contributes little to $J$; removing it saves weight with little loss of torque capacity",
  [("Because the shear stress is uniform, so only the thickness matters", "The shear stress is not uniform in a solid shaft; it is zero on the axis and largest at the surface.", "uniform-stress", C),
   ("Because a hollow shaft has a larger shear modulus", "$G$ is a property of the material and is the same for solid and hollow shafts of the same material.", "G-changes", C),
   ("Because warping is reduced in hollow shafts", "Circular sections of either type do not warp.", "warping-reduced", C)],
  "$J=\\int r^2\\,dA$ weights material by the square of its radius, so the outer material provides most of $J$. At $k=d/D=0.6$ the shaft is 36% lighter but loses only 13% of its capacity.",
  r"$J=\dfrac{\pi}{32}(D^4-d^4)$", ["revision"]))

qs.append(Q(17, "concept", 2, 2, "5.1",
  "Warping of a cross-section under torsion means:",
  "out-of-plane deformation: the section no longer remains a plane after twisting",
  [("a change in the diameter of the shaft under torque", "Warping concerns displacement **along the axis** of points in a section, not a change of diameter.", "diameter-change", C),
   ("a bending deflection of the shaft axis", "The axis does not deflect in pure torsion; warping is a distortion of the section itself.", "bending", C),
   ("the rotation of the section as a whole", "Rotation of the whole section is the angle of twist $\\theta$, which the theory allows. Warping is the **extra** out-of-plane deformation.", "rotation", C)],
  "For a circular section, axial symmetry means all points at a given radius displace identically, so the section stays flat. A square or rectangular section has non-uniform shear and warps.",
  "no warping for circles", ["revision"]))

qs.append(Q(18, "numerical", 3, 3, "5.2",
  "In a solid circular shaft the maximum shear stress at the surface is 10.19 MPa. At a radius equal to one quarter of the shaft diameter (half the outer radius) the shear stress is:",
  "5.09 MPa",
  [("10.19 MPa", "The stress is only at its maximum at the surface; at half the radius it is half the maximum.", "uniform-assumed", C),
   ("2.55 MPa", "That would be the stress at one quarter of the radius; the point in question is at **half** the radius.", "wrong-radius", M_),
   ("20.37 MPa", "The stress at an interior point cannot exceed the surface value; the distribution is linear from zero.", "greater-than-max", C)],
  "$\\tau=\\dfrac{Tr}{J}\\propto r$, so at $r=R/2$ the stress is $\\tau_{max}/2=5.09$ MPa.",
  r"$\tau\propto r$", ["numeric"]))
