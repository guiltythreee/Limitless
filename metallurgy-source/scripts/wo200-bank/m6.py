from authoring import Q
import math
TOPIC = ("t6", "m6", "Stress Transformation and Principal Stresses",
         "Module 6 · complementary shear, oblique planes, principal stresses, maximum shear and Mohr's circle",
         [("6.1", "Stress at a point and complementary shear"), ("6.2", "Stresses on an oblique plane"), ("6.3", "Principal stresses and planes"),
          ("6.4", "Maximum shear stress"), ("6.5", "Mohr's circle and invariants"), ("6.6", "Pure shear and shaft surfaces")])
C, M_, N_ = "conceptual", "mathematical", "observation"
qs = []

qs.append(Q(1, "recall", 1, 1, "6.1",
  "In the notation $\\sigma_{xy}$, the **first** subscript indicates:",
  "the axis to which the face is perpendicular, and the second gives the direction of the stress",
  [("the direction of the stress, and the second the face", "Reversed. The first subscript names the face (by its normal) and the second the direction in which the stress acts.", "reversed", C),
   ("the plane in which the principal stress lies", "Subscripts here only identify the face and the direction; principal stresses use the numbers 1 and 2.", "principal-confusion", C),
   ("whether the stress is tensile or compressive", "The sign of the stress carries tension or compression; the subscripts do not.", "sign-in-subscript", C)],
  "$\\sigma_{xx}$ and $\\sigma_{yy}$ are normal stresses; $\\sigma_{xy}$ and $\\sigma_{yx}$ are tangential (shear) stresses. $\\sigma_{xy}$ acts on the face perpendicular to $x$, in the $y$ direction.",
  "first subscript = face, second = direction", ["revision"]))

qs.append(Q(2, "concept", 2, 2, "6.1",
  "Complementary shear states that $\\sigma_{xy}=\\sigma_{yx}$. This follows from:",
  "moment equilibrium of a small element: the couple from shear on one pair of faces must be balanced by the couple from the other pair",
  [("force equilibrium in the $x$ direction only", "Force equilibrium does not involve the couples of the shear stresses; it is moment equilibrium that links the two.", "force-equilibrium", C),
   ("the symmetry of the material", "No material symmetry is required; the equality is purely a statement of rotational equilibrium.", "material-symmetry", C),
   ("Hooke's law relating $\\tau$ and $\\gamma$", "Hooke's law is not used; the result holds for any material.", "hooke", C)],
  "Taking moments about the centre of the element: $\\sigma_{xy}\\,l_2\\,l_1-\\sigma_{yx}\\,l_1\\,l_2=0$. The element does not spin, so $\\sigma_{xy}=\\sigma_{yx}$.",
  r"$\sigma_{xy}=\sigma_{yx}$", ["revision"]))

s_x, s_y, t_xy = 80.0, 20.0, 30.0
cen = (s_x + s_y) / 2; R = math.hypot((s_x - s_y) / 2, t_xy)
qs.append(Q(3, "numerical", 2, 2, "6.3",
  "An element carries $\\sigma_{xx}=80$ MPa, $\\sigma_{yy}=20$ MPa and shear $\\sigma_{xy}=30$ MPa. The principal stresses are:",
  f"{cen+R:.2f} MPa and {cen-R:.2f} MPa",
  [("80 MPa and 20 MPa", "The given normal stresses are only principal when the shear stress is zero. With shear present, $\\sigma_1$ is larger and $\\sigma_2$ smaller than the normal stresses.", "normals-as-principal", C),
   ("110 MPa and −10 MPa", "That adds the full 60 MPa to and from the mean. The radius is $\\sqrt{30^2+30^2}=42.43$ MPa, not $30+30$.", "radius-added", M_),
   ("95 MPa and 5 MPa", "That takes the radius as 45 MPa (adding $30+15$). The radius is the root of the sum of squares, 42.43 MPa.", "radius-guessed", M_)],
  f"$\\sigma_{{1,2}}=\\dfrac{{\\sigma_{{xx}}+\\sigma_{{yy}}}}{{2}}\\pm\\sqrt{{\\left(\\dfrac{{\\sigma_{{xx}}-\\sigma_{{yy}}}}{{2}}\\right)^2+\\sigma_{{xy}}^2}}=50\\pm{R:.2f}$, i.e. {cen+R:.2f} and {cen-R:.2f} MPa. Check: their sum is 100 MPa $=\\sigma_{{xx}}+\\sigma_{{yy}}$.",
  r"$\sigma_{1,2}=\dfrac{\sigma_{xx}+\sigma_{yy}}{2}\pm R$", ["numeric", "formula"]))

thp = 0.5 * math.degrees(math.atan2(t_xy, (s_x - s_y) / 2))
qs.append(Q(4, "numerical", 2, 2, "6.3",
  "For the same element ($\\sigma_{xx}=80$, $\\sigma_{yy}=20$, $\\sigma_{xy}=30$ MPa), the angle $\\theta_p$ of the first principal plane, from $\\tan2\\theta_p=\\dfrac{\\sigma_{xy}}{(\\sigma_{xx}-\\sigma_{yy})/2}$, is:",
  f"{thp:.1f}°",
  [("45°", "That would need $\\sigma_{xx}=\\sigma_{yy}$ (pure shear). Here $\\tan2\\theta_p=1$ gives $2\\theta_p=45^\\circ$, so $\\theta_p=22.5^\\circ$.", "double-angle-missed", M_),
   ("11.25°", "That halves the angle twice. $\\tan2\\theta_p=1$ gives $2\\theta_p=45^\\circ$ and **one** halving yields 22.5°.", "double-halved", M_),
   ("67.5°", "That is the plane of **maximum shear** ($22.5^\\circ+45^\\circ$), not the principal plane.", "max-shear-plane", C)],
  "$\\tan2\\theta_p=\\dfrac{30}{30}=1\\Rightarrow2\\theta_p=45^\\circ\\Rightarrow\\theta_p=22.5^\\circ$ (this plane carries $\\sigma_1$; the other principal plane is at 112.5°).",
  r"$\tan2\theta_p=\dfrac{\sigma_{xy}}{(\sigma_{xx}-\sigma_{yy})/2}$", ["numeric"]))

qs.append(Q(5, "numerical", 2, 2, "6.4",
  "For the same element, the maximum shear stress and the normal stress acting on the same plane are:",
  f"{R:.2f} MPa and 50 MPa",
  [(f"{R:.2f} MPa and 0 MPa", "On planes of maximum shear the normal stress is not zero: it equals the average $(\\sigma_{xx}+\\sigma_{yy})/2=50$ MPa.", "zero-normal", C),
   ("30 MPa and 50 MPa", "30 MPa is the applied shear on the original faces. The maximum is the radius $R=42.43$ MPa.", "applied-shear", C),
   ("60 MPa and 50 MPa", "60 MPa is $\\sigma_{xx}-\\sigma_{yy}$, the full difference; the maximum shear uses **half** the difference combined with $\\sigma_{xy}$.", "difference-not-half", M_)],
  "$\\tau_{max}=R=\\dfrac{\\sigma_1-\\sigma_2}{2}=42.43$ MPa on planes 45° from the principal planes, where the normal stress is $\\dfrac{\\sigma_{xx}+\\sigma_{yy}}{2}=50$ MPa.",
  r"$\tau_{max}=R$", ["numeric"]))

sn = cen + (s_x - s_y) / 2 * math.cos(math.radians(120)) + t_xy * math.sin(math.radians(120))
qs.append(Q(6, "numerical", 3, 3, "6.2",
  "For the same element, the normal stress on a plane whose normal makes $\\theta=60^\\circ$ with the $x$-axis is:",
  f"{sn:.2f} MPa",
  [(f"{cen+(s_x-s_y)/2*math.cos(math.radians(60))+t_xy*math.sin(math.radians(60)):.2f} MPa", "The angle $\\theta$ was used where $2\\theta$ belongs. In the half-angle form the arguments are $2\\theta=120^\\circ$.", "angle-not-doubled", M_),
   (f"{100-sn:.2f} MPa", "That is the normal stress on the **perpendicular** plane (normal at 150°). The sum on perpendicular planes is 100 MPa.", "perpendicular-plane", C),
   ("80 MPa", "That is the stress on the original $x$-face ($\\theta=0$).", "original-face", C)],
  f"$\\sigma_{{nn}}=50+30\\cos120^\\circ+30\\sin120^\\circ=50-15+25.98={sn:.2f}$ MPa. The shear on this plane is $\\sigma_{{nt}}=-30\\sin120^\\circ+30\\cos120^\\circ=-40.98$ MPa.",
  r"$\sigma_{nn}=\dfrac{\sigma_{xx}+\sigma_{yy}}{2}+\dfrac{\sigma_{xx}-\sigma_{yy}}{2}\cos2\theta+\sigma_{xy}\sin2\theta$", ["numeric", "formula"]))

th_neg = 0.5 * math.degrees(math.atan2(-25, 100))
qs.append(Q(7, "higher", 4, 5, "6.3",
  "An element carries 100 MPa tension on its left and right faces and zero on its top and bottom faces. The shear stress of 25 MPa on the right face points **downward** (so $\\sigma_{xy}=-25$ MPa). The first principal plane has its normal at:",
  f"{th_neg:.2f}°, that is {abs(th_neg):.2f}° clockwise from the $x$-axis",
  [(f"+{abs(th_neg):.2f}°, anticlockwise from the $x$-axis", "That corresponds to a shear of the opposite sense ($\\sigma_{xy}=+25$ MPa). A downward arrow on the right face is negative.", "sign-of-shear", C),
   ("−26.57°", "That is $2\\theta_p$. The principal plane angle is half of it.", "double-angle-reported", M_),
   ("+26.57°", "That is both the wrong sign and the double angle; $\\tan2\\theta_p=-0.5$ gives $2\\theta_p=-26.57^\\circ$ and $\\theta_p=-13.28^\\circ$.", "both-errors", M_)],
  "A shear stress is positive when it acts in $+y$ on the face whose normal is $+x$. Here it acts in $-y$ on the $+x$ face, so $\\sigma_{xy}=-25$. Then $\\tan2\\theta_p=\\dfrac{-25}{50}=-0.5$ and $\\theta_p=-13.28^\\circ$. The principal stresses are $105.9$ and $-5.9$ MPa regardless of the sign of the shear.",
  "sign of τ fixes the rotation direction", ["trap"]))

qs.append(Q(8, "numerical", 3, 3, "6.5",
  "For the element in the previous question ($\\sigma_x=100$, $\\sigma_y=0$, $|\\tau_{xy}|=25$ MPa) Mohr's circle has:",
  "centre at 50 MPa on the $\\sigma$-axis and radius 55.9 MPa",
  [("centre at 100 MPa and radius 25 MPa", "The centre is the **average** of the two normal stresses, 50 MPa, and the radius is $\\sqrt{50^2+25^2}$, not the applied shear.", "givens-as-circle", C),
   ("centre at 50 MPa and radius 25 MPa", "The centre is right but the radius uses only the shear. It must also include half the difference of the normal stresses.", "radius-shear-only", M_),
   ("centre at 0 and radius 55.9 MPa", "A circle centred at the origin represents pure shear. Here the average normal stress is 50 MPa.", "pure-shear-assumed", C)],
  "The circle passes through $(\\sigma_x,\\tau)=(100,25)$ and $(\\sigma_y,-\\tau)=(0,-25)$ as the ends of a diameter. The centre is $(100+0)/2=50$ and the radius is $\\sqrt{50^2+25^2}=55.9$. It meets the $\\sigma$-axis at $105.9$ and $-5.9$ MPa.",
  r"centre $=\dfrac{\sigma_x+\sigma_y}{2}$, radius $=R$", ["numeric"]))

T_, d_ = 1.2e6, 60.0
t0 = 16 * T_ / (math.pi * d_**3)
qs.append(Q(9, "numerical", 3, 3, "6.6",
  "A solid shaft of diameter 60 mm carries a pure torque of 1.2 kN·m. The principal stresses at a point on its surface are:",
  f"+{t0:.1f} MPa and −{t0:.1f} MPa, at 45° to the axis",
  [(f"+{t0:.1f} MPa and 0, along the axis", "The surface element is in pure shear; there is no axial or hoop normal stress, and the principal stresses are equal and opposite.", "uniaxial-assumed", C),
   (f"+{2*t0:.1f} MPa and −{2*t0:.1f} MPa, at 45° to the axis", "The principal stresses equal the surface shear stress $\\tau_0=16T/\\pi d^3$, not twice it.", "doubled", M_),
   (f"+{t0/2:.1f} MPa and −{t0/2:.1f} MPa, at 45° to the axis", "The surface shear is $16T/\\pi d^3=28.3$ MPa, and the principal stresses equal it in magnitude.", "halved", M_)],
  f"$\\tau_0=\\dfrac{{16T}}{{\\pi d^3}}=\\dfrac{{16(1.2\\times10^6)}}{{\\pi(60)^3}}={t0:.1f}$ MPa. In pure shear $\\sigma_x=\\sigma_y=0$, so $R=\\tau_0$, $\\sigma_{{1,2}}=\\pm\\tau_0$ and $\\tan2\\theta_p=\\infty$, so $\\theta_p=45^\\circ$.",
  r"pure shear: $\sigma_{1,2}=\pm\tau_0$", ["numeric"]))

qs.append(Q(10, "concept", 3, 3, "6.6",
  "A stick of chalk, which is weak in tension, is twisted until it breaks. The fracture surface is:",
  "a helical surface at 45° to the axis, normal to the tensile principal stress",
  [("a flat cut square to the axis, along the plane of maximum shear", "That is the typical failure of a **ductile** bar, which fails in shear. Chalk fails by tension on the 45° plane.", "ductile-failure", C),
   ("a split along the axis of the stick", "An axial split occurs when the longitudinal shear on planes parallel to the axis controls, as in timber with a grain; for chalk the tensile principal plane governs.", "axial-split", C),
   ("a surface at 30° to the axis, the plane of maximum normal stress", "In pure shear the tensile principal stress acts on planes at exactly 45°, not 30°.", "wrong-angle", C)],
  "The surface of a twisted shaft is in pure shear: the principal stresses are $+\\tau_0$ on one 45° plane and $-\\tau_0$ on the other. A brittle material cracks across the tensile plane, giving a 45° helix.",
  "brittle: tension plane at 45°", ["revision"]))

qs.append(Q(11, "numerical", 2, 2, "6.5",
  "Normal stresses on two perpendicular planes through a point are 70 MPa on one plane; the normal stresses on the original faces are $\\sigma_{xx}=60$ and $\\sigma_{yy}=40$ MPa. The normal stress on the other plane is:",
  "30 MPa",
  [("70 MPa", "The two perpendicular planes cannot carry the same normal stress in general; their sum is the invariant $\\sigma_{xx}+\\sigma_{yy}$.", "equal-assumed", C),
   ("−70 MPa", "A sign reversal is not implied; the sum, not the difference, is invariant.", "sign-flipped", C),
   ("100 MPa", "That is the **sum** of the two, which is the invariant $\\sigma_{xx}+\\sigma_{yy}$; the second plane carries $100-70=30$ MPa.", "sum-reported", M_)],
  "$\\sigma_{nn}(\\theta)+\\sigma_{nn}(\\theta+90^\\circ)=\\sigma_{xx}+\\sigma_{yy}=100$ MPa, so the other plane has $100-70=30$ MPa. This also gives $\\sigma_1+\\sigma_2=\\sigma_{xx}+\\sigma_{yy}$.",
  r"$\sigma_{nn}(\theta)+\sigma_{nn}(\theta+90^\circ)=\sigma_{xx}+\sigma_{yy}$", ["numeric"]))

qs.append(Q(12, "concept", 3, 3, "6.5",
  "On Mohr's circle, a rotation of the plane by $\\theta$ in the physical element corresponds to a rotation of the diameter by:",
  "$2\\theta$, in the same sense",
  [("$\\theta$, in the same sense", "A rotation of $\\theta$ in the element appears as $2\\theta$ on the circle because the stress equations contain $\\cos2\\theta$ and $\\sin2\\theta$.", "half-angle", C),
   ("$2\\theta$, in the opposite sense", "The sense is the same when the circle is drawn with the convention that shear plotted corresponds to the rotation of the element; a sign flip would give the wrong plane.", "opposite-sense", C),
   ("$\\theta/2$, in the same sense", "That halves instead of doubling.", "halved", M_)],
  "Because $\\sigma_{nn}$ and $\\sigma_{nt}$ depend on $2\\theta$, the principal planes are $90^\\circ$ apart in the element but $180^\\circ$ apart (the ends of a diameter) on Mohr's circle.",
  "element θ ↔ circle 2θ", ["revision"]))

qs.append(Q(13, "numerical", 2, 2, "6.4",
  "A point is in biaxial stress with $\\sigma_{xx}=60$ MPa, $\\sigma_{yy}=-20$ MPa and no shear stress. The maximum shear stress is:",
  "40 MPa",
  [("80 MPa", "That is $\\sigma_{xx}-\\sigma_{yy}$. The maximum shear is **half** the difference of the principal stresses.", "difference-not-half", M_),
   ("20 MPa", "That is the magnitude of $\\sigma_{yy}$; the maximum shear depends on both principal stresses.", "one-stress", C),
   ("60 MPa", "That is the larger principal stress alone.", "larger-stress", C)],
  "With no shear, $\\sigma_{xx}$ and $\\sigma_{yy}$ are the principal stresses. $\\tau_{max}=\\dfrac{\\sigma_1-\\sigma_2}{2}=\\dfrac{60-(-20)}{2}=40$ MPa, on planes at 45° to the axes.",
  r"$\tau_{max}=\dfrac{\sigma_1-\sigma_2}{2}$", ["numeric"]))

qs.append(Q(14, "concept", 3, 3, "6.4",
  "The planes of maximum shear stress are located:",
  "$45^\\circ$ from the principal planes",
  [("on the principal planes themselves", "Principal planes have **zero** shear stress by definition.", "principal-plane", C),
   ("$90^\\circ$ from the principal planes", "A plane $90^\\circ$ from a principal plane is the other principal plane, again with zero shear.", "ninety", C),
   ("$30^\\circ$ from the principal planes", "Setting $d\\sigma_{nt}/d\\theta=0$ gives $\\tan2\\theta_s=-1/\\tan2\\theta_p$, which places the planes at 45°.", "thirty", C)],
  "$\\tan2\\theta_s=-\\dfrac{\\sigma_{xx}-\\sigma_{yy}}{2\\sigma_{xy}}$ is the negative reciprocal of $\\tan2\\theta_p$, so $\\theta_s=\\theta_p\\pm45^\\circ$.",
  r"$\theta_s=\theta_p\pm45^\circ$", ["revision"]))

qs.append(Q(15, "concept", 3, 3, "6.2",
  "In the wedge derivation of the stress on an oblique plane of area $dA$, the vertical and horizontal faces of the wedge have areas:",
  "$dA\\cos\\theta$ and $dA\\sin\\theta$ respectively",
  [("$dA\\sin\\theta$ and $dA\\cos\\theta$ respectively", "The vertical face is the projection of the oblique face onto the $y$ axis. With the normal at $\\theta$ from $x$ its area is $dA\\cos\\theta$.", "swapped", C),
   ("both equal to $dA$", "The faces are projections of the oblique face; their areas are smaller than $dA$.", "same-area", C),
   ("$dA\\cos2\\theta$ and $dA\\sin2\\theta$", "Double angles appear only **after** combining terms; the face areas use $\\theta$.", "double-angle", M_)],
  "Force equilibrium along the normal gives $\\sigma_{nn}\\,dA=\\sigma_{xx}\\cos\\theta\\,(dA\\cos\\theta)+\\sigma_{yy}\\sin\\theta\\,(dA\\sin\\theta)+2\\sigma_{xy}\\sin\\theta\\cos\\theta\\,dA$, hence $\\sigma_{nn}=\\sigma_{xx}\\cos^2\\theta+\\sigma_{yy}\\sin^2\\theta+\\sigma_{xy}\\sin2\\theta$.",
  r"$dA_x=dA\cos\theta,\ dA_y=dA\sin\theta$", ["revision"]))

qs.append(Q(16, "concept", 3, 3, "6.5",
  "For a stress state $\\sigma_{xx},\\sigma_{yy},\\sigma_{xy}$, the product of the two principal stresses is:",
  "$\\sigma_1\\sigma_2=\\sigma_{xx}\\sigma_{yy}-\\sigma_{xy}^2$",
  [("$\\sigma_1\\sigma_2=\\sigma_{xx}\\sigma_{yy}+\\sigma_{xy}^2$", "The shear term is subtracted: $\\sigma_1\\sigma_2=\\left(\\frac{\\sigma_{xx}+\\sigma_{yy}}2\\right)^2-R^2$ and $R^2$ contains $+\\sigma_{xy}^2$.", "sign", M_),
   ("$\\sigma_1\\sigma_2=\\sigma_{xx}\\sigma_{yy}$", "That is true only when the shear stress is zero, when the principal stresses are the normal stresses themselves.", "shear-ignored", C),
   ("$\\sigma_1\\sigma_2=\\sigma_{xx}+\\sigma_{yy}$", "That is the **sum**, which is also invariant ($\\sigma_1+\\sigma_2$), but not the product.", "sum-for-product", C)],
  "$\\sigma_{1,2}=c\\pm R$ with $c=\\frac{\\sigma_{xx}+\\sigma_{yy}}{2}$ and $R^2=\\left(\\frac{\\sigma_{xx}-\\sigma_{yy}}{2}\\right)^2+\\sigma_{xy}^2$. So $\\sigma_1\\sigma_2=c^2-R^2=\\sigma_{xx}\\sigma_{yy}-\\sigma_{xy}^2$. Check: $92.43\\times7.57=700=80(20)-30^2$.",
  "invariants", ["revision"]))

qs.append(Q(17, "numerical", 3, 3, "6.5",
  "For $\\sigma_1=105.9$ MPa and $\\sigma_2=-5.9$ MPa, the maximum in-plane shear stress is:",
  "55.9 MPa",
  [("111.8 MPa", "That is $\\sigma_1-\\sigma_2$, the full difference. The maximum shear is half of it.", "difference-not-half", M_),
   ("50.0 MPa", "That is the average normal stress, the centre of Mohr's circle, not its radius.", "centre-for-radius", C),
   ("105.9 MPa", "That is the larger principal stress; the maximum shear is the radius of the circle.", "principal-for-shear", C)],
  "$\\tau_{max}=\\dfrac{\\sigma_1-\\sigma_2}{2}=\\dfrac{105.9-(-5.9)}{2}=55.9$ MPa, the radius of Mohr's circle.",
  r"$R=\dfrac{\sigma_1-\sigma_2}{2}$", ["numeric"]))

qs.append(Q(18, "higher", 4, 4, "6.6",
  "At a point on the neutral axis of a loaded beam (no axial load), the stress element is in pure shear $\\tau$. Which pair of statements is correct?",
  "The principal stresses are $+\\tau$ and $-\\tau$, acting on planes at 45° to the beam axis",
  [("The principal stresses are $\\tau$ and zero, acting along the beam axis", "In pure shear $\\sigma_x=\\sigma_y=0$, so the principal stresses are equal and opposite, not $\\tau$ and zero.", "uniaxial-assumed", C),
   ("The principal stresses are $+\\tau$ and $-\\tau$, acting along and across the beam axis", "That would be the case for no shear and bending stress $\\pm\\tau$. In pure shear the principal planes are rotated by 45°.", "wrong-planes", C),
   ("The principal stresses are both zero because the bending stress is zero there", "The bending stress is zero on the neutral axis, but the shear stress is at its maximum, so the principal stresses are $\\pm\\tau$.", "zero-assumed", C)],
  "At the neutral axis $\\sigma=0$ and $\\tau=\\tau_{max}=VQ/Ib$. With $\\sigma_x=\\sigma_y=0$: $R=\\tau$, $\\sigma_{1,2}=\\pm\\tau$ and $\\theta_p=45^\\circ$. Away from the neutral axis both stresses act and the principal angle is smaller than 45°.",
  "pure shear at the neutral axis", ["trap"]))
