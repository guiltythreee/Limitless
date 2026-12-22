from authoring import Q
import math
TOPIC = ("t3", "m3", "Shear Stress in Beams",
         "Module 3 · τ = VQ/(Ib), rectangle, circle, I-section, glued sections and shear flow",
         [("3.1", "Where τ = VQ/(Ib) comes from"), ("3.2", "Rectangular and circular sections"), ("3.3", "Flanged and I-sections"),
          ("3.4", "Glued and laminated beams"), ("3.5", "Shear flow and complementary shear"), ("3.6", "Shear versus bending")])
C, M_, N_ = "conceptual", "mathematical", "observation"
qs = []

qs.append(Q(1, "recall", 1, 1, "3.1",
  "In the shear stress formula $\\tau=VQ/(Ib)$, the quantity $Q$ is:",
  "the first moment, about the neutral axis, of the area of the section lying beyond the level being examined",
  [("the second moment of area of the whole cross-section", "That is $I$, which also appears in the formula. $Q$ is a **first** moment of a **part** of the area.", "Q-vs-I", C),
   ("the area of the section lying beyond the level being examined", "$Q$ is that area **multiplied by the distance of its centroid** from the neutral axis, $Q=A'\\bar y'$.", "area-only", C),
   ("the shear force per unit width of the section", "That would be $V/b$. $Q$ is a geometric property of the section and does not depend on the load.", "force-per-width", C)],
  "Cut the section at a level and look at everything beyond the cut, of area $A'$. Then $Q=A'\\bar y'=\\int_{A'}y\\,dA$. It is zero at the outer fibre (nothing beyond) and largest at the neutral axis.",
  r"$Q=A'\bar y'$", ["revision"]))

qs.append(Q(2, "concept", 2, 2, "3.1",
  "Why is the shear stress zero at the top and bottom surfaces of a beam?",
  "There is no area beyond the outer surface, so $Q=0$; equivalently, a traction-free surface has no horizontal shear, and complementary shear gives zero on the vertical section",
  [("Because the bending stress is greatest there, and shear and bending stress are largest at the same place", "They peak at **opposite** places: bending stress is zero on the neutral axis and greatest at the outer fibre; shear is largest at the neutral axis.", "same-place", C),
   ("Because the width $b$ of the section is greatest at the outer surface", "The width is not what makes $\\tau$ vanish; for an I-section the top flange is the widest part and $\\tau$ is still zero at its outer face.", "width-reason", C),
   ("Because the shear force $V$ is zero at the outer fibres", "$V$ is a property of the whole section, not of a fibre. It is the same at every level of the section.", "V-per-fibre", C)],
  "From $\\tau=VQ/(Ib)$ with $Q=0$ at the outer face. Physically, nothing is pushing horizontally on a free surface, and complementary shear $\\tau_{xy}=\\tau_{yx}$ makes the vertical shear at that height vanish as well.",
  r"$\tau_{xy}=\tau_{yx}$", ["revision"]))

qs.append(Q(3, "concept", 2, 2, "3.2",
  "For a rectangular beam section carrying a shear force $V$, the shear stress varies over the depth:",
  "parabolically, zero at the top and bottom and greatest at the neutral axis",
  [("uniformly, equal to $V/A$ at every level", "$V/A$ is only the **average**. The actual stress is non-uniform and exceeds the average at the neutral axis.", "uniform", C),
   ("linearly, zero at the neutral axis and greatest at the outer fibres", "That describes the **bending** stress. Shear stress is the opposite way round.", "bending-pattern", C),
   ("parabolically, greatest at the top and bottom surfaces", "The parabola opens the other way: $\\tau=\\dfrac V{2I}\\left(\\dfrac{D^2}4-y^2\\right)$ is zero at $y=\\pm D/2$.", "parabola-inverted", C)],
  "For constant width $b$, $Q(y)=\\dfrac b2\\left(\\dfrac{D^2}{4}-y^2\\right)$, so $\\tau$ is a parabola in $y$ with $\\tau_{max}=1.5\\,V/A$ at $y=0$.",
  r"$\tau_{max}=1.5\,V/A$", ["revision"]))

Bw, Dw, Vk = 100.0, 150.0, 20.0e3
tmax = 1.5 * Vk / (Bw * Dw)
qs.append(Q(4, "numerical", 2, 2, "3.2",
  f"A rectangular beam section {Bw:g} mm wide and {Dw:g} mm deep carries a shear force of {Vk/1e3:g} kN. The maximum shear stress is:",
  f"{tmax:.2f} MPa",
  [(f"{Vk/(Bw*Dw):.2f} MPa", "That is the **average** shear stress $V/A$. The maximum is 1.5 times larger for a rectangle.", "average-used", C),
   (f"{2*Vk/(Bw*Dw):.2f} MPa", "The factor 2 is not the rectangular result; the correct factor is 3/2.", "wrong-factor", M_),
   (f"{4/3*Vk/(Bw*Dw):.2f} MPa", "The factor 4/3 belongs to a **solid circular** section, not a rectangle.", "circle-factor", C)],
  f"$\\tau_{{max}}=\\dfrac{{3V}}{{2BD}}=\\dfrac{{3(20\\,000)}}{{2(100)(150)}}={tmax:.2f}$ MPa, at the neutral axis.",
  r"$\tau_{max}=\dfrac{3V}{2BD}$", ["numeric", "formula"]))

Dc, Vc = 100.0, 20e3
Ac = math.pi * (Dc / 2)**2; tavg = Vc / Ac; tmx = 4 / 3 * tavg
qs.append(Q(5, "numerical", 3, 3, "3.2",
  f"A solid circular shaft-like beam of diameter {Dc:g} mm carries a shear force of {Vc/1e3:g} kN. The maximum shear stress is:",
  f"{tmx:.2f} MPa",
  [(f"{tavg:.2f} MPa", "That is the average $V/A$. For a solid circle the maximum is $4/3$ of the average.", "average-used", C),
   (f"{1.5*tavg:.2f} MPa", "The factor 1.5 is for a rectangle. The circle is less peaked because material thins towards the top and bottom.", "rectangle-factor", C),
   (f"{2*tavg:.2f} MPa", "A factor of 2 corresponds to no standard section here; the circular result is $\\tau_{max}=\\dfrac{4V}{3\\pi R^2}=\\dfrac43\\tau_{avg}$.", "wrong-factor", M_)],
  f"$A=\\pi R^2={Ac:,.0f}$ mm², $\\tau_{{avg}}=V/A={tavg:.3f}$ MPa and $\\tau_{{max}}=\\dfrac{{4V}}{{3\\pi R^2}}={tmx:.2f}$ MPa. This comes from $Q=b^3/12$, $I=\\pi R^4/4$ and $\\tau=\\dfrac{{4V}}{{3\\pi}}\\dfrac{{R^2-y^2}}{{R^4}}$.",
  r"$\tau_{max}=\dfrac43\tau_{avg}$", ["numeric", "formula"]))

qs.append(Q(6, "higher", 4, 4, "3.2",
  "In the solid circular section of radius $R=50$ mm of the previous question, at what height $y$ above the neutral axis does the shear stress equal the average value $V/A$?",
  "$y=R/2=25$ mm",
  [("$y=R/\\sqrt2=35.4$ mm", "That is where $y^2=R^2/2$. Setting $\\tau=\\tau_{avg}$ gives $1-y^2/R^2=3/4$, so $y^2=R^2/4$.", "algebra-slip", M_),
   ("$y=R/3=16.7$ mm", "A third of the radius would need $1-y^2/R^2=8/9$, which corresponds to a stress of $\\tfrac{32}{27}\\tau_{avg}$, not $\\tau_{avg}$.", "wrong-fraction", M_),
   ("$y=0$, at the neutral axis", "At the neutral axis the stress is $\\tfrac43\\tau_{avg}$, the maximum, not the average.", "NA-assumed", C)],
  "$\\tau=\\tau_{max}(1-y^2/R^2)=\\tfrac43\\tau_{avg}(1-y^2/R^2)$. Setting this equal to $\\tau_{avg}$ gives $1-y^2/R^2=\\tfrac34$, so $y=R/2=25$ mm.",
  r"$\tau=\tau_{max}(1-y^2/R^2)$", ["numeric"]))

I_f = 2 * (100 * 30**3 / 12 + 3000 * 60**2) + 2 * (80 * 10**3 / 12 + 800 * 40**2) + 20 * 70**3 / 12
Qna = 212000 + 20 * 35 * 17.5
t_na = 1000 * Qna / (I_f * 20)
qs.append(Q(7, "numerical", 3, 3, "3.3",
  "A symmetric flanged section has flanges 100 × 30 mm, steps 80 × 10 mm and a web 20 mm wide and 70 mm high (overall depth 150 mm). It carries $V=1000$ N and has $I=25.195\\times10^6$ mm⁴. The shear stress at the neutral axis is:",
  f"{t_na:.3f} MPa",
  [(f"{1000*212000/(I_f*20):.3f} MPa", "That uses $Q=212\\,000$ mm³, the value at the step/web level. At the neutral axis the web adds a further $20\\times35\\times17.5=12\\,250$ mm³.", "Q-too-small", M_),
   (f"{1000*Qna/(I_f*100):.3f} MPa", "The width at the neutral axis is the web width, 20 mm, not the flange width 100 mm.", "wrong-width", M_),
   (f"{1000/9000:.3f} MPa", "That is the average $V/A$ with $A=9000$ mm². The peak in a thin-webbed section is about four times the average.", "average-used", C)],
  f"At the neutral axis $Q=212\\,000+20(35)(17.5)={Qna:,.0f}$ mm³ and $b=20$ mm, so $\\tau=\\dfrac{{VQ}}{{Ib}}=\\dfrac{{1000({Qna:,.0f})}}{{25.195\\times10^6(20)}}={t_na:.3f}$ MPa.",
  r"$\tau=\dfrac{VQ}{Ib}$", ["numeric"]))

t_step = 1000 * 212000 / (I_f * 80); t_web = 1000 * 212000 / (I_f * 20)
qs.append(Q(8, "numerical", 3, 3, "3.3",
  f"In the same section, at the level where the 80 mm-wide step meets the 20 mm web, the shear stress just inside the step is {t_step:.4f} MPa. Just inside the web, at the same level, it is:",
  f"{t_web:.4f} MPa",
  [(f"{t_step:.4f} MPa", "The stress is **not** continuous: $Q$ is the same on both sides but the width $b$ drops from 80 to 20 mm, so $\\tau$ jumps.", "continuity-assumed", C),
   (f"{t_step/4:.4f} MPa", "The ratio is inverted. A narrower section means the same shear flow is spread over less width, so $\\tau$ **increases**.", "ratio-inverted", M_),
   (f"{t_step*2:.4f} MPa", "The jump is by the width ratio $80/20=4$, not 2.", "wrong-ratio", M_)],
  f"$Q$ is the same on both sides (212 000 mm³), so $\\tau\\propto1/b$ and $\\tau_{{web}}=\\tau_{{step}}\\times\\dfrac{{80}}{{20}}=4\\times{t_step:.4f}={t_web:.4f}$ MPa.",
  r"$\tau\propto 1/b$ when $Q$ is unchanged", ["numeric", "trap"]))

qs.append(Q(9, "concept", 3, 3, "3.5",
  "At the junction between the web and a flange of an I-beam, the shear stress is found to be 0.129 MPa on the flange side and 0.971 MPa on the web side. Which statement explains this?",
  "The shear flow $q=VQ/I$ is continuous across the junction; the stress is that flow divided by the local width, so it jumps by the ratio of the widths",
  [("The shear flow is discontinuous because the section changes material at the junction", "The section is one material. $Q$ is identical on both sides, so $q$ is continuous.", "material-change", C),
   ("The formula is wrong at the junction and the true stress is continuous", "The jump is real in the elementary theory: the same shear flow is carried by a different thickness. (Real corners are smoothed by fillets.)", "formula-wrong", C),
   ("The flange carries no shear force, so its stress is smaller", "The flange does carry some shear; the jump is a consequence of $\\tau=q/b$, not of the flange being unloaded.", "no-flange-shear", C)],
  "At the junction $V$, $I$ and $Q=421\\,875$ mm³ are the same on both sides: $q=\\dfrac{5000(421\\,875)}{1.0865\\times10^8}=19.4$ N/mm. Spread over 150 mm this is 0.129 MPa; squeezed through 20 mm it is 0.971 MPa, and $150/20=7.5$.",
  r"$q=\dfrac{VQ}{I},\ \tau=\dfrac qb$", ["trap"]))

qs.append(Q(10, "numerical", 3, 3, "3.3",
  "For an I-section with flanges 150 × 25 mm and a web 20 × 200 mm carrying a vertical shear $V$, roughly what fraction of $V$ is carried by the web?",
  "about 90%",
  [("about 12%", "That is the fraction of $I$ carried by the **web** (the flanges carry about 88% of $I$). Bending stiffness and shear carrying are different jobs.", "I-share-as-V-share", C),
   ("about 50%", "There is no reason for an even split; shear stress in the wide flanges is small because they are thin and wide.", "even-split", C),
   ("100%, because the flanges carry no shear at all", "The flanges carry about 10%: a vertical shear stress exists in the flange but it is small and must vanish at both faces.", "all-in-web", C)],
  "Integrating $\\tau b$ over the web gives $\\dfrac VI(97\\,708\\,333)$ against $I=108\\,645\\,833$ mm⁴: 89.9%. The two flanges carry the remaining 10.1%. Flanges carry the bending; the web carries the shear.",
  r"$V_{web}=\int\tau b\,dy$", ["numeric"]))

Vglue = 0.343 * (100 * 150**3 / 12) * 100 / (100 * 50 * 50)
qs.append(Q(11, "numerical", 4, 4, "3.4",
  "Three 50 × 100 mm planks are glued to form a solid 100 × 150 mm section, simply supported over 1.8 m. The glue's allowable shear stress is 0.343 MPa. The safe load $P$ at midspan is:",
  f"{2*Vglue/1e3:.2f} kN",
  [(f"{Vglue/1e3:.2f} kN", "That is the allowable shear force $V$. For a central load the shear force is $V=P/2$, so $P=2V$.", "V-equals-P", M_),
   (f"{2*0.343*(100*150**3/12)*100/(100*75*37.5)/1e3:.2f} kN", "That takes $Q$ at the neutral axis ($100\\times75\\times37.5$). The glue lines are 25 mm above and below the axis, where $Q$ is $100\\times50\\times50=250\\,000$ mm³.", "wrong-level", M_),
   (f"{4*Vglue/1e3:.2f} kN", "A factor of 4 would require $V=P/4$. For a simply supported beam with a central load, $V=P/2$.", "V-quarter", M_)],
  f"At a glue line, $Q=100(50)(50)=250\\,000$ mm³ and $I=28.125\\times10^6$ mm⁴, so $V=\\dfrac{{\\tau Ib}}{{Q}}=\\dfrac{{0.343(28.125\\times10^6)(100)}}{{250\\,000}}={Vglue:,.0f}$ N. Then $P=2V={2*Vglue/1e3:.2f}$ kN. The maximum stress at the neutral axis is 0.386 MPa, but the glue is not there.",
  r"$V=\dfrac{\tau Ib}{Q}$, $P=2V$", ["numeric", "trap"]))

qs.append(Q(12, "numerical", 3, 3, "3.6",
  "For a rectangular cantilever of depth $D$ and length $l$ carrying a tip load, the ratio of the peak shear stress to the peak bending stress at the wall is $D/(4l)$. For a beam with $l/D=10$ this ratio is:",
  "0.025, so bending governs the strength design",
  [("0.25, so shear and bending are comparable", "That inverts the ratio ($l/4D$ would be 2.5; $D/4l$ is 0.025). The ratio is small for slender beams.", "slenderness-misread", M_),
   ("0.4, so shear governs", "$4/10$ is $4D/l$, not $D/(4l)$. The ratio of shear to bending stress scales with $D/l$, so it falls for long beams.", "four-misplaced", M_),
   ("1.0, because shear and bending stress are always equal at the wall", "They differ in kind and size; their ratio depends on the slenderness.", "equal-assumed", C)],
  "$\\sigma_{max}=\\dfrac{6Pl}{BD^2}$ and $\\tau_{max}=\\dfrac{3P}{2BD}$, so $\\dfrac{\\tau_{max}}{\\sigma_{max}}=\\dfrac D{4l}=\\dfrac1{40}=0.025$. Slender beams are designed for bending and Euler–Bernoulli deflection theory can ignore shear.",
  r"$\dfrac{\tau_{max}}{\sigma_{max}}=\dfrac{D}{4l}$", ["numeric"]))

qs.append(Q(13, "concept", 3, 3, "3.5",
  "A small element is taken at the outer fibre of a loaded beam, and another at the neutral axis. Which description of their stress states is correct?",
  "At the outer fibre the element is in uniaxial bending stress with no shear; at the neutral axis it is in pure shear with principal planes at 45°",
  [("Both elements carry the same bending stress but different shear", "The bending stress is zero on the neutral axis and largest at the outer fibre.", "bending-uniform", C),
   ("At the outer fibre the element is in pure shear; at the neutral axis it is in uniaxial bending stress", "Reversed. Shear vanishes on the free surface, and bending stress vanishes on the neutral axis.", "swapped-states", C),
   ("Both elements are in pure shear because the shear force is the same everywhere", "$V$ is the same at every level, but the **stress** from it, $VQ/Ib$, depends on $Q$ and $b$, and bending stress is also present away from the neutral axis.", "V-constant-means-stress-constant", C)],
  "Bending stress peaks where shear vanishes and vice versa. At the neutral axis $\\sigma=0$ and the element is in pure shear, so the principal stresses are $\\pm\\tau$ on planes at 45°. Between the two, both stresses act and the principal planes lie at less than 45°.",
  "σ peaks where τ = 0 and τ peaks where σ = 0", ["trap"]))

qs.append(Q(14, "numerical", 3, 3, "3.4",
  "$n=3$ identical planks are stacked and bent together by the same moment. Compared with the same planks glued into one solid beam, the unglued stack (no friction) has:",
  "3 times the maximum bending stress and one-ninth of the bending stiffness",
  [("the same maximum stress and one-third of the stiffness", "Unglued planks each carry only $M/3$ but have $I$ of a single plank, which is **smaller by $n^2$**, so the stress is larger.", "stress-same", C),
   ("one-third of the maximum stress and 9 times the stiffness", "That is backwards. Gluing is what makes the planks act together and **reduces** the stress and **increases** the stiffness.", "reversed", C),
   ("3 times the maximum stress and one-third of the bending stiffness", "The stiffness falls by $n^2=9$, not by $n$. Glued $I=n^3I_1$, unglued $nI_1$.", "stiffness-by-n", M_)],
  "Glued, $I_g=\\dfrac{b(nh)^3}{12}=n^3I_1$ and $\\sigma_g=\\dfrac{6M}{n^2bh^2}$. Unglued, each plank carries $M/n$: $\\sigma_u=\\dfrac{6M}{nbh^2}$ and $EI_u=nEI_1$. So $\\sigma_u/\\sigma_g=n$ and $EI_u/EI_g=1/n^2$. The glue carries the shear flow $VQ/I$ between planks.",
  r"$\sigma_u/\sigma_g=n,\ EI_u/EI_g=1/n^2$", ["numeric"]))

qs.append(Q(15, "concept", 2, 2, "3.2",
  "The assumption that the shear stress is uniform across the width $b$ at a given level is most reliable for:",
  "a deep, narrow rectangle (depth much greater than width)",
  [("a shallow, wide rectangle (depth much smaller than width)", "A wide plate-like section has shear and normal stresses that vary appreciably across the width, so the average-over-$b$ assumption is poorest here.", "wide-better", C),
   ("a solid circle, because the chord ends are vertical", "At the ends of a chord in a circle the boundary is inclined, so the shear there must be tangent to the surface and cannot match the centre value.", "circle-vertical", C),
   ("any section, because $\\tau=VQ/Ib$ is exact", "The formula is an average over the width, derived by equilibrium of a slice; it is accurate only when the stress does not vary much across $b$.", "exact-assumed", C)],
  "$\\tau=VQ/Ib$ is really the average over the chord. When $b$ is small compared with the depth over which $Q$ changes, the stress hardly varies across $b$, so the formula is faithful.",
  "average over the chord", ["revision"]))

I_pi = 2 * (10 * 40**3 / 12 + 400 * 12.5**2) + 80 * 10**3 / 12 + 800 * 12.5**2
tau_pi = 70 * 10562.5 / (I_pi * 20)
qs.append(Q(16, "numerical", 4, 4, "3.3",
  "A Π-section (plate 80 × 10 on two legs 10 × 40) has its neutral axis 32.5 mm above the bottom and $I=363\\,333$ mm⁴. With $V=70$ N, the shear stress at the neutral axis, where the section is the two legs together, is:",
  f"{tau_pi:.3f} MPa",
  [(f"{70*10562.5/(I_pi*10):.3f} MPa", "Only one leg's width (10 mm) was used. At the neutral axis the section is cut by **both** legs, so $b=2\\times10=20$ mm.", "single-leg", M_),
   (f"{70*10000/(I_pi*20):.4f} MPa", "That uses the junction value $Q=10\\,000$ mm³. At the neutral axis $Q$ is $10\\,562.5$ mm³ (two legs from 0 to 32.5 mm).", "Q-at-junction", M_),
   (f"{70*10562.5/(I_pi*80):.4f} MPa", "The width at the neutral axis is the two legs (20 mm), not the 80 mm plate.", "plate-width", M_)],
  f"Area below the neutral axis: two legs, $2(10)(32.5)=650$ mm², centroid 16.25 mm from the axis, so $Q=10\\,562.5$ mm³ (the part above gives the same). $\\tau=\\dfrac{{70(10\\,562.5)}}{{363\\,333(20)}}={tau_pi:.3f}$ MPa. At the leg–plate junction the stress is 0.0963 MPa on the leg side and 0.0241 MPa on the plate side.",
  r"$b=\sum$ widths cut at that level", ["numeric", "trap"]))

qs.append(Q(17, "concept", 4, 4, "3.3",
  "Why is applying $\\tau=VQ/(Ib)$ with a chord of $b=150$ mm deep inside a thin I-beam flange questionable?",
  "The chord is much longer than the flange is thick, and the dominant shear in a flange is horizontal, flowing in the plane of the flange, so a uniform vertical $\\tau$ across the chord is a poor model",
  [("Because $Q$ cannot be computed for a flange", "$Q$ can be computed for any level. The issue is the assumed stress distribution, not the arithmetic.", "Q-not-defined", C),
   ("Because the flange carries no bending stress", "The flanges carry most of the bending stress (about 88% of $I$).", "flange-no-bending", C),
   ("Because the formula needs the web width $b=20$ mm everywhere", "The formula uses the width at the level considered; in the flange that is the flange width. The concern is whether uniformity across that width is realistic.", "web-width-everywhere", C)],
  "A vertical shear stress in a thin flange must vanish at both faces, so it is small. The formula's 'uniform across $b$' assumption is least valid where the chord is much longer than the thickness. In a flange the significant shear is horizontal (out to the tips).",
  "limits of the average-over-b assumption", ["trap"]))

qs.append(Q(18, "concept", 3, 3, "3.1",
  "In the derivation of $\\tau=VQ/(Ib)$ from the equilibrium of a slice of length $dx$, which step introduces the shear force $V$?",
  "Using $dM/dx=V$ after writing $\\tau b\\,dx=(dM/I)\\,Q$",
  [("Computing the force on the left face as $MQ/I$", "That step gives the bending force on the area above the cut; $V$ has not appeared yet.", "wrong-step-1", C),
   ("Setting the area of the cut face equal to $b\\,dx$", "That step introduces the width $b$, which is the tangential area resisting the slide.", "wrong-step-2", C),
   ("Evaluating $Q$ as $A'\\bar y'$", "$Q$ is a geometric property of the section; it does not involve $V$.", "wrong-step-3", C)],
  "Force on the left face $=MQ/I$, on the right face $=(M+dM)Q/I$. Their difference $dM\\,Q/I$ is carried by the shear on the cut face, $\\tau b\\,dx$. Dividing by $b\\,dx$ and writing $dM/dx=V$ gives $\\tau=VQ/(Ib)$.",
  r"$\tau b\,dx=\dfrac{dM}{I}Q$", ["revision"]))

qs.append(Q(19, "numerical", 2, 2, "3.3",
  "At the junction between an I-beam's flange (150 mm wide) and its web (20 mm wide), $Q$ is the same on both sides. The ratio of the shear stress on the web side to that on the flange side is:",
  "7.5",
  [("1.0", "The stress is not continuous at the junction; the shear **flow** is. Different widths give different stresses.", "continuity-assumed", C),
   ("0.133", "That is $20/150$, the inverse. The narrower web carries the larger stress.", "ratio-inverted", M_),
   ("3.75", "The ratio is $150/20=7.5$; a factor of 3.75 would result from taking only half the flange width.", "half-width", M_)],
  "$\\tau=\\dfrac{VQ}{Ib}$ with the same $V$, $I$ and $Q$ gives $\\dfrac{\\tau_{web}}{\\tau_{flange}}=\\dfrac{b_{flange}}{b_{web}}=\\dfrac{150}{20}=7.5$.",
  r"$\tau_1b_1=\tau_2b_2$ for equal $Q$", ["numeric"]))

qs.append(Q(20, "concept", 3, 3, "3.5",
  "Complementary shear, $\\tau_{xy}=\\tau_{yx}$, follows from:",
  "moment equilibrium of a small element, since the couple formed by the shear on one pair of faces must be balanced by the couple on the other pair",
  [("force equilibrium in the $x$ direction", "Force equilibrium gives the relation between normal stresses and shear on opposite faces of the element, not the equality of the two shears.", "force-not-moment", C),
   ("Hooke's law for shear, $\\tau=G\\gamma$", "Hooke's law relates stress to strain; the equality is a statement of equilibrium and holds for any material.", "hooke-needed", C),
   ("the assumption that the material is isotropic", "Isotropy is not needed. An element cannot spin, so the two shears must be equal whatever the material.", "isotropy-needed", C)],
  "Take moments about the centre of an element $dx\\times dy$ of thickness $t$: $\\tau_{xy}t\\,dy\\,dx-\\tau_{yx}t\\,dx\\,dy=0$, so $\\tau_{xy}=\\tau_{yx}$. This is why a free surface (no horizontal shear) also has no vertical shear.",
  r"$\tau_{xy}=\tau_{yx}$", ["revision"]))
