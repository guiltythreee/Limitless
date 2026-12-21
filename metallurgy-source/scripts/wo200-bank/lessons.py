# WO200 lesson theory. Prose uses the shared markdown dialect: $inline$, $$display$$, **bold**, *italic*,
# tables and :::warning / :::takeaway / :::definition / :::example containers.
L = []

L.append(dict(id="m1", num=1, title="Beam Statics and Diagrams",
 subtitle="Reactions, determinacy, internal forces and the load–shear–moment relations",
 aim="Find the reactions of a beam, build the shear force and bending moment diagrams for point loads, couples and distributed loads, and locate the maximum moment and the points of contraflexure.",
 sections=[
 ("Supports, reactions and determinacy",
  r"""A beam is held in place by **supports**, and each support supplies reaction components. In a plane problem:

| Support | Reactions | Count |
|---|---|---|
| Roller | one vertical force | 1 |
| Pin | horizontal and vertical force | 2 |
| Fixed (built-in) | horizontal force, vertical force and moment | 3 |

Plane equilibrium gives **three equations**: $\sum F_x=0$, $\sum F_y=0$ and $\sum M=0$. If the unknown reactions number three the beam may be *statically determinate*; more than three means it is *indeterminate* to a degree equal to the excess.

| Arrangement | Unknowns | Verdict |
|---|---|---|
| pin + roller | 3 | determinate |
| fixed end only (cantilever) | 3 | determinate |
| fixed + roller (propped cantilever) | 4 | indeterminate, 1st degree |
| pin + two rollers | 4 | indeterminate, 1st degree |
| two rollers only | 2 | mechanism |

:::warning Counting is not enough
Three **vertical** rollers give three unknowns, but every reaction is vertical, so $\sum F_x=0$ contains no unknown and the beam cannot resist a horizontal load. It is unstable, and for vertical loads it is also first-degree indeterminate. Always check that the equations are independent and that each contains unknowns.
:::"""),
 ("Method of sections and the sign convention",
  r"""Find the reactions once from a free-body diagram of the whole beam. To find the **internal** shear force $V$ and bending moment $M$ at a section, cut the beam there, keep one piece, draw $V$ and $M$ on the cut face and apply $\sum F_y=0$ and $\sum M=0$ to that piece.

The convention used throughout WO200: $x$ runs from the left; $V$ is the net upward force on the portion to the **left** of the cut; **sagging** moment is positive (concave up, top fibres in compression) and **hogging** is negative (top fibres in tension).

For a cantilever of length $l$ with a downward tip load $P$ the free-body of the piece beyond the cut gives

$$V=P,\qquad M(x)=-P(l-x)$$

so the moment is hogging and largest, $Pl$, at the wall. A negative answer for an internal force only means the arrow was drawn the wrong way."""),
 ("Load, shear and moment relations",
  r"""Take a slice of length $dx$ under a downward load $q(x)$. Vertical equilibrium and moment equilibrium (dropping the term $\tfrac12q\,dx^2$ because it varies as $dx^2$ while the others vary as $dx$) give

$$\frac{dV}{dx}=-q,\qquad \frac{dM}{dx}=V$$

Consequences:
- The slope of the SFD at a point equals minus the load intensity; the slope of the BMD equals the shear force.
- $V$ is one polynomial degree above the load, and $M$ two: none → $V$ constant, $M$ linear; UDL → $V$ linear, $M$ parabolic; triangular → $V$ parabolic, $M$ cubic.
- A **point load** $P$ (down) makes $V$ jump **down** by $P$; $M$ is continuous with a kink.
- A **clockwise couple** $M_0$ leaves $V$ continuous and makes $M$ jump **up** by $M_0$.

:::takeaway Quick habit
A downward load steps the SFD down. A clockwise couple steps the BMD up. The area under the SFD between two sections is the change in $M$.
:::"""),
 ("Standard loadings and extrema",
  r"""**Simply supported beam, UDL $w$:** $R=wL/2$, $V=wL/2-wx$, $M=\dfrac{wL}{2}x-\dfrac{w}{2}x^2$, $M_{max}=\dfrac{wL^2}{8}$ at midspan.

**Triangular load, zero at A to $q_0$ at B:** the resultant $\tfrac12q_0l$ acts at $2l/3$ from A, so $R_A=\dfrac{q_0l}{6}$ and $R_B=\dfrac{q_0l}{3}$. Then

$$V(x)=\frac{q_0l}{6}-\frac{q_0x^2}{2l},\qquad M(x)=\frac{q_0lx}{6}-\frac{q_0x^3}{6l}$$

$V=0$ at $x=l/\sqrt3$, giving $M_{max}=\dfrac{q_0l^2}{9\sqrt3}\approx0.0642\,q_0l^2$: shifted toward the heavier end. For $l=6$ m and $q_0=12$ kN/m this is 27.7 kN·m at 3.46 m (not the 27.0 kN·m at midspan).

**Couple at midspan** of a beam of span $2l$ (clockwise $M_0$): $R_A=-M_0/2l$ (down), $R_C=+M_0/2l$, $M(B^-)=-M_0/2$, $M(B^+)=+M_0/2$. The beam hogs to the left of B and sags to the right; B is a **point of contraflexure**.

**Where is $|M|$ largest?** Where $V$ changes sign (including a jump through zero), but also check supports and point-load sections. A *point of contraflexure* is where $M$ changes sign, which is not the same as $V=0$."""),
 ],
 formulas=[
  dict(name="Load–shear–moment", expr=r"\dfrac{dV}{dx}=-q,\quad \dfrac{dM}{dx}=V", note="Sagging M and upward V on the left portion are positive."),
  dict(name="Simply supported, UDL", expr=r"M_{max}=\dfrac{wL^2}{8}", note="at midspan, where V = 0"),
  dict(name="Triangular load", expr=r"M_{max}=\dfrac{q_0l^2}{9\sqrt3}\ \text{at}\ x=\dfrac{l}{\sqrt3}", note="load zero at A"),
  dict(name="Cantilever, tip load P", expr=r"V=P,\quad M=-P(l-x)", note="largest |M| = Pl at the wall"),
  dict(name="Couple M₀ (clockwise)", expr=r"\Delta V=0,\quad \Delta M=+M_0"),
 ],
 memorise=["Pin 2, roller 1, fixed 3 reactions; plane equilibrium 3 equations", "Counting is necessary, not sufficient: check stability", "dM/dx = V and dV/dx = −q", "Point load: V jumps, M kinks. Couple: M jumps, V continuous", "Max M where V changes sign; check supports and point loads too", "Contraflexure = M changes sign"]))

L.append(dict(id="m2", num=2, title="Bending Stress and Section Properties",
 subtitle="Flexure formula, neutral axis, second moment of area, unsymmetric and composite sections",
 aim="Derive and apply the flexure formula, compute centroids and second moments of area for composite sections, and apply separate tension and compression limits to unsymmetric sections.",
 sections=[
 ("The flexure formula from three layers",
  r"""Bending theory is three layers stacked: **geometry** gives strain, **Hooke's law** turns strain into stress, **equilibrium** ties the stress to the moment.

Assumptions (Euler–Bernoulli): the beam is in pure bending so $R$ is constant over the element; plane sections stay plane and rotate rigidly; the section does not distort; the material is linear elastic, homogeneous and isotropic.

1. **Geometry.** The neutral layer keeps its length $R\beta$. A fibre at distance $y$ has length $(R+y)\beta$, so $\varepsilon=\dfrac{y}{R}$.
2. **Hooke.** $\sigma=E\varepsilon=\dfrac{Ey}{R}$.
3. **Axial balance.** With no external axial force, $\iint\sigma\,dA=\dfrac ER\iint y\,dA=0$, so $\iint y\,dA=0$: the neutral axis passes through the **centroid**.
4. **Moment balance.** $M=\iint\sigma y\,dA=\dfrac ER\iint y^2dA=\dfrac{EI}{R}$.

$$\frac MI=\frac\sigma y=\frac ER$$

Stress is zero on the neutral axis and largest at the outermost fibre, $\sigma_{max}=Mc/I$. Taking $y$ upward and sagging $M$ positive, the correctly signed form is $\sigma=-My/I$: a sagging beam is compressed at the top and stretched at the bottom.

:::warning Where the formula is exact
Only in a region of pure bending ($V=0$). Where $V\neq0$ the sections warp slightly (the E–B kinematics imply zero shear strain although $\tau=VQ/Ib\neq0$). For slender beams the error is of relative order $(D/l)^2$."""+"\n:::"),
 ("Centroid and second moment of area",
  r"""**Centroid** of a composite section from any reference line: $\bar y=\dfrac{\sum A_iy_i}{\sum A_i}$. A section symmetric about the horizontal axis has its neutral axis at mid-height.

**Second moment of area:** $I=\iint y^2\,dA$. Only the distance perpendicular to the axis matters.
- Rectangle about its centroid: $I=\dfrac{bh^3}{12}$; about its base: $\dfrac{bh^3}{3}$.
- Circle: $I=\dfrac{\pi D^4}{64}$, $J=\dfrac{\pi D^4}{32}$.
- **Parallel-axis theorem:** $I=I_c+Ad^2$.
- Notches: $I=I_{full}-\sum I_{notch}$ (all about the same axis).
- From the base to the neutral axis: $I_{NA}=I_{base}-A\bar y^2$.

:::example Inverted T
Flange $120\times30$ at the bottom and web $20\times170$ on top. $\bar y=\dfrac{3600(15)+3400(115)}{7000}=63.57$ mm above the base (below mid-height because the flange is heavy), and

$$I=\left[\tfrac{120(30)^3}{12}+3600(48.57)^2\right]+\left[\tfrac{20(170)^3}{12}+3400(51.43)^2\right]=25.94\times10^6\ \text{mm}^4$$
:::"""),
 ("Unsymmetric sections and two allowable stresses",
  r"""When the neutral axis is not at mid-height, the two extreme fibres sit at different distances $y_t$ and $y_b$ from it, so they see different stresses, and tension and compression usually have different limits.

For each fibre, the moment allowed is $M=\dfrac{\sigma_{limit}\,I}{y}$. Compute both and take the **smaller**.

For the inverted T on an 8 m span, sagging puts the web tip (136.43 mm) in compression:

| Limit | Fibre distance | Moment allowed |
|---|---|---|
| compression 90 MPa | 136.43 mm | 17.11 kN·m (governs) |
| tension 180 MPa | 63.57 mm | 73.46 kN·m |

So $w=\dfrac{8M}{L^2}=\dfrac{8(17.11\times10^6)}{8000^2}=2.14$ kN/m.

:::takeaway Orientation matters
Flip the T (flange on top) and the weak compression side lies near the neutral axis (64 mm) while tension is far: the allowable moment becomes 34.2 kN·m and the load roughly doubles. A larger moment does not automatically govern; check each stress type at each fibre in each load case (sagging and hogging)."""+"\n:::"),
 ("Efficiency and scaling",
  r"""$I=\iint y^2dA$ rewards material far from the neutral axis, so I-sections put area in the flanges: they carry about 88% of $I$ in the standard example. Compare sections at equal weight, not equal moment: the I-section's $12\times$ section modulus advantage over a $30\times120$ rectangle uses 3.2 times the area; the shape-only measure $S/A^{3/2}$ gives about $2.1\times$.

For a rectangular cantilever with a tip load $P$:

$$\sigma_{max}=\frac{6Pl}{BD^2},\qquad \tau_{max}=\frac{3P}{2BD},\qquad \delta_{tip}=\frac{4Pl^3}{EBD^3}$$

Doubling $D$ gives stress $\times\tfrac14$, shear $\times\tfrac12$ and deflection $\times\tfrac18$. Depth is the most effective dimension.

**Axial force plus bending.** With a net axial force $N$ the neutral axis shifts away from the centroid to $y=-NI/(AM)$. In two-material sections, area-weighting is replaced by modulus-weighting."""),
 ],
 formulas=[
  dict(name="Flexure formula", expr=r"\dfrac MI=\dfrac\sigma y=\dfrac ER"),
  dict(name="Rectangle I", expr=r"I=\dfrac{bh^3}{12}", note="own centroid; bh³/3 about the base"),
  dict(name="Parallel axis", expr=r"I=I_c+Ad^2"),
  dict(name="Allowed moment", expr=r"M=\dfrac{\sigma_{limit}I}{y}", note="check both fibres; smaller wins"),
  dict(name="Units", expr=r"1\ \text{kN·m}=10^6\ \text{N·mm}", note="N and mm → stress in MPa"),
 ],
 memorise=["σ = My/I; zero on the neutral axis, largest at the outer fibre", "Neutral axis = centroid (no axial force)", "Sagging: top compression, bottom tension", "Tension and compression limits are separate checks", "Orientation decides which fibre is critical", "Depth is the most effective dimension: σ ∝ D⁻²"]))

L.append(dict(id="m3", num=3, title="Shear Stress in Beams",
 subtitle="τ = VQ/(Ib), rectangle, circle, I-section, glued sections and shear flow",
 aim="Derive τ = VQ/(Ib), draw shear stress distributions for rectangular, circular and flanged sections (including the jumps at width changes), and relate shear stress to shear flow and complementary shear.",
 sections=[
 ("Where τ = VQ/(Ib) comes from",
  r"""Take a slice of length $dx$ between sections carrying moments $M$ and $M+dM$, cut it horizontally at height $y$ and look at the part above, of area $A'$.

The bending force on the left face is $\int_{A'}\dfrac{My'}{I}dA=\dfrac MIQ$ with $Q=\int_{A'}y'\,dA=A'\bar y'$. On the right face it is $\dfrac{M+dM}{I}Q$. The difference $\dfrac{dM}{I}Q$ must be carried by the shear on the cut face of area $b\,dx$:

$$\tau\,b\,dx=\frac{dM}{I}Q\ \Rightarrow\ \tau=\frac{VQ}{Ib}$$

- $Q$ is the **first moment** about the neutral axis of the area **beyond** the cut. It is zero at the outer fibre and largest at the neutral axis.
- $I$ is for the whole section; $b$ is the **width at the cut**.
- The formula assumes $\tau$ is uniform across $b$ (an average over the chord).

:::warning Peaks are in different places
$\sigma$ peaks where $\tau=0$ (outer fibre) and $\tau$ peaks where $\sigma=0$ (neutral axis). The two stresses are not largest at the same point.
:::"""),
 ("Rectangle and circle",
  r"""**Rectangle $B\times D$:** $Q=\dfrac B2\left(\dfrac{D^2}{4}-y^2\right)$, so

$$\tau=\frac{V}{2I}\left(\frac{D^2}{4}-y^2\right),\qquad \tau_{max}=\frac{3V}{2BD}=1.5\,\frac VA$$

a parabola, zero at the surfaces. Check: $\int\tau B\,dy=V$.

**Circle of radius $R$:** the chord width is $b=2\sqrt{R^2-y^2}$ and the cap above it has $Q=\tfrac23(R^2-y^2)^{3/2}=\dfrac{b^3}{12}$ (using $y\,b\,dy=-\tfrac{b^2}{4}db$). With $I=\pi R^4/4$,

$$\tau=\frac{4V}{3\pi}\frac{R^2-y^2}{R^4},\qquad \tau_{max}=\frac{4V}{3\pi R^2}=\frac43\tau_{avg}$$

For $D=100$ mm and $V=20$ kN: $\tau_{avg}=2.55$ MPa, $\tau_{max}=3.40$ MPa, and $\tau=\tau_{avg}$ at $y=R/2=25$ mm."""),
 ("Flanged sections: the jumps",
  r"""Evaluate $\tau$ at every level where the width changes, on **both sides** of the change. $Q$ is unchanged across a step (no new area is added) but $b$ jumps, so $\tau\propto1/b$ jumps.

:::example Flanged section (V = 1000 N, I = 25.195×10⁶ mm⁴)
Flanges $100\times30$, steps $80\times10$, web $20\times70$:

| Level | b (mm) | Q (mm³) | τ (MPa) |
|---|---|---|---|
| flange base, flange side | 100 | 180 000 | 0.0714 |
| same level, step side | 80 | 180 000 | 0.0893 |
| step base, step side | 80 | 212 000 | 0.1052 |
| same level, web side | 20 | 212 000 | 0.4207 |
| neutral axis | 20 | 224 250 | 0.4450 |

The narrow web carries the peak, about four times the average $V/A=0.111$ MPa.
:::

**Shear flow** $q=VQ/I$ (force per unit length along the cut) is continuous across a junction; the stress is $\tau=q/b$. For an I-section with flanges $150\times25$ and web $20\times200$, $\tau$ jumps from 0.129 MPa (flange side) to 0.971 MPa (web side), a factor $150/20=7.5$. The web carries about 90% of $V$ while the flanges carry about 88% of $I$."""),
 ("Glued sections, shear versus bending",
  r"""**Glued beams.** Three $50\times100$ mm planks glued into $100\times150$ mm: at a glue line (25 mm from the neutral axis) $Q=100(50)(50)=250\,000$ mm³ and $I=28.125\times10^6$ mm⁴, so $\tau_{glue}=0.343$ MPa permits $V=\dfrac{\tau Ib}{Q}=3.86$ kN and, for a central load on a simply supported beam, $P=2V=7.72$ kN. The maximum stress at the neutral axis, 0.386 MPa, does not govern because the glue is not there.

**Unglued stack of $n$ planks** vs glued: bending stress is $n$ times larger and stiffness $1/n^2$ times; the glue carries the shear flow between planks.

**Shear versus bending.** For a rectangular cantilever, $\dfrac{\tau_{max}}{\sigma_{max}}=\dfrac{D}{4l}$ at the wall: only 2.5% for $l/D=10$. Slender beams are designed for bending, and E–B deflection theory can ignore shear.

**Complementary shear** $\tau_{xy}=\tau_{yx}$ (moment equilibrium of an element) explains why $\tau=0$ on a free surface: no horizontal shear on the surface means no vertical shear at that height.

:::warning Limits of the formula
Uniform-across-$b$ is poor in a wide thin flange (the chord is much longer than the thickness) and at the ends of a chord in a circle (the boundary is inclined, so the shear there is tangent to the surface). It is best for deep, narrow sections."""+"\n:::"),
 ],
 formulas=[
  dict(name="Shear stress", expr=r"\tau=\dfrac{VQ}{Ib}", note="Q = A′ȳ′, b = width at the cut"),
  dict(name="Rectangle", expr=r"\tau_{max}=\dfrac{3V}{2BD}=1.5\dfrac VA"),
  dict(name="Circle", expr=r"\tau_{max}=\dfrac{4V}{3\pi R^2}=\dfrac43\dfrac VA"),
  dict(name="Shear flow", expr=r"q=\dfrac{VQ}{I},\quad \tau=\dfrac qb"),
  dict(name="Slender cantilever", expr=r"\dfrac{\tau_{max}}{\sigma_{max}}=\dfrac{D}{4l}"),
 ],
 memorise=["τ = VQ/(Ib); Q = area beyond the cut × its centroid distance", "τ = 0 at the free surfaces; maximum at the neutral axis", "Rectangle 1.5 × average; circle 4/3 × average", "Same Q, different b: τ jumps by the width ratio", "Shear flow q is continuous; τ = q/b", "Web carries ≈ 90% of V in an I-section"]))

L.append(dict(id="m4", num=4, title="Curvature and Deflection of Beams",
 subtitle="EI y″ = M, integration, Macaulay's method, standard results and validity of the small-slope theory",
 aim="Obtain slope and deflection by integrating the moment equation, use Macaulay's brackets for several loads, recall the standard results, and judge when small-slope and no-shear theory is justified.",
 sections=[
 ("Curvature and the deflection equation",
  r"""The **exact curvature** of a curve $y(x)$ follows from the osculating circle $(x-a)^2+(y-b)^2=R^2$ (differentiate twice, eliminate $a$ and $b$) or from $\kappa=d\varphi/ds$ with $\tan\varphi=y'$:

$$\frac1R=\frac{y''}{\left[1+(y')^2\right]^{3/2}}$$

It is pure geometry and involves no $E$. For small slopes $(y')^2\ll1$ the bracket tends to 1 and $1/R\approx y''$. The error from using $y''$ is $(1+y'^2)^{3/2}-1$: 1.5% at slope 0.1, 13.8% at 0.3, 39.8% at 0.5.

Combining with the flexure formula $M/I=E/R$:

$$EI\,y''=M(x)\quad(y\text{ upward, sagging positive})$$

If hogging is taken positive, $EI\,y''=-M_h$: the sign convention of $M$ must match the direction of $y$. Differentiating: $EI\,y'''=V$ and $EI\,y''''=-q$."""),
 ("Integration and boundary conditions",
  r"""Two integrations give two constants per region.

| Location | Conditions |
|---|---|
| Fixed end | $y=0$ and $y'=0$ |
| Pin or roller | $y=0$ |
| Midspan, symmetric beam and load | $y'=0$ |
| Interface between regions | continuity of $y$ and $y'$ |

With $n$ separately integrated regions there are $2n$ constants, closed by the supports and the continuity conditions. **Macaulay's method** writes one expression using $\langle x-a\rangle^n$ (zero for $x<a$), leaving only two constants. A point load gives $\langle x-a\rangle^1$, a clockwise couple $+M_0\langle x-a\rangle^0$, a UDL from $a$ gives $-\tfrac w2\langle x-a\rangle^2$, and a ramp of slope $k$ from $a$ gives $-\tfrac k6\langle x-a\rangle^3$.

A force moved sideways to a new point needs a couple added: a 50 kN load 0.5 m left of C is equivalent to 50 kN at C plus a 25 kN·m counter-clockwise couple.

:::example UDL, simply supported
$EI\,y''=\tfrac{wl}2x-\tfrac w2x^2$; with $y(0)=y(l)=0$, $C_1=-\tfrac{wl^3}{24}$, so $\theta_A=-\tfrac{wl^3}{24EI}$ and $y_{mid}=-\tfrac{5wl^4}{384EI}$. $y'=0$ only at $x=l/2$.
:::"""),
 ("Standard results",
  r"""| Case | Result |
|---|---|
| UDL, simply supported | $y_{mid}=\dfrac{5wL^4}{384EI}$, $\theta_A=\dfrac{wL^3}{24EI}$ |
| Triangular load (0 at A, $w$ at B) | $\theta_A=\dfrac{7wL^3}{360EI}$, $\theta_B=\dfrac{wL^3}{45EI}$ (maximum), $y_{max}$ at $x=0.519L$ |
| Cantilever, tip load | $y=\dfrac{Pl^3}{3EI}$ |
| Cantilever, tip moment | $\theta=\dfrac{M_0l}{EI}$, $y=\dfrac{M_0l^2}{2EI}$ |

For the triangular load $y(x)=\dfrac{q_0x}{360EIl}(10l^2x^2-3x^4-7l^4)$. The maximum deflection is not at midspan: the load is not symmetric, so $y'=0$ at $x=l\sqrt{1-\sqrt{8/15}}$, toward the heavier end.

**Trapezoidal load** (200 N/m flat over the first 1 m, then rising to 600 N/m at B, span 4 m): treat it as a 200 N/m UDL on the whole span plus a ramp starting at $x=1$ m, $EI\,y''=550x-100x^2-\tfrac{200}{9}\langle x-1\rangle^3$. Then $\theta_B=950.8/EI$ and the ratio of midspan deflection to the deflection at 1 m is 1.448.

:::warning Read the load carefully
Treating the extra load as a triangle over the **whole** span would give a different ratio (1.435). Decompose from the figure."""+"\n:::"),
 ("Tip moment, rigid arm, validity",
  r"""A tip moment gives $M=-M_0$ everywhere: constant curvature, a circular arc of radius $EI/M_0$. A **rigid arm** of length $a$ beyond the tip tilts with the tip: far-end deflection $=y_{tip}+\theta_{tip}a=\dfrac{M_0l}{EI}\left(\dfrac l2+a\right)$, which for $a=l$ is $\dfrac{3M_0l^2}{2EI}$ (small-angle $\tan\theta\approx\theta$; 3.1% error even at 0.3 rad). It works equally for a flexible arm carrying **no moment**: $M=0\Rightarrow y''=0$, a straight tangent.

**Superposition** holds when the response is linear: linear elastic material, small deflections, supports unchanged. It fails with a large axial compressive force because $M=M_{transverse}+Py$ depends on the deflection itself.

**Shear deflection.** For a rectangular cantilever, $\dfrac{\delta_s}{\delta_b}=\dfrac{\kappa}{4}\dfrac EG\left(\dfrac Dl\right)^2=0.78\left(\dfrac Dl\right)^2$: 3.1% for $l/D=5$, 0.78% for 10, 0.195% for 20. Ignore shear deflection beyond $l/D\approx10$; for deep short beams use Timoshenko theory."""),
 ],
 formulas=[
  dict(name="Deflection equation", expr=r"EI\,y''=M(x)"),
  dict(name="Exact curvature", expr=r"\dfrac1R=\dfrac{y''}{[1+(y')^2]^{3/2}}"),
  dict(name="UDL, simply supported", expr=r"y_{mid}=\dfrac{5wL^4}{384EI},\ \theta_A=\dfrac{wL^3}{24EI}"),
  dict(name="Triangular load", expr=r"\theta_B=\dfrac{wL^3}{45EI}", note="at the heavier end; y_max at 0.519 L"),
  dict(name="Tip moment, rigid arm a", expr=r"\delta=\dfrac{M_0l}{EI}\left(\dfrac l2+a\right)"),
  dict(name="Shear deflection ratio", expr=r"\dfrac{\delta_s}{\delta_b}\approx0.78\left(\dfrac Dl\right)^2"),
 ],
 memorise=["EI y″ = M with sagging positive and y up", "Fixed: y = y′ = 0; pin: y = 0; symmetric midspan: y′ = 0", "n regions → 2n constants; Macaulay → 2", "Triangular load: max slope at the heavier end, max deflection at 0.519 L", "Force moved sideways: add a couple F × offset", "Superposition needs linearity (fails with large axial compression)"]))

L.append(dict(id="m5", num=5, title="Torsion of Circular Shafts",
 subtitle="Torsion formula, shear distribution, stepped and hollow shafts, power transmission",
 aim="Derive and apply T/J = τ/r = Gθ/l, analyse stepped and hollow shafts, and size shafts for a given power and speed.",
 sections=[
 ("Assumptions and kinematics",
  r"""A shaft of length $l$ fixed at $x=0$ is twisted by a torque $T$ (a twisting moment) at the free end.

**Assumptions:** (1) the angle of twist varies linearly along the length, $\theta(0)=0$, $\theta(l)=\theta_0$; (2) the **rate of twist** $k=d\theta/dx$ is constant; (3) plane sections remain plane; (4) there is **no warping** (out-of-plane deformation); (5) Hooke's law holds (elastic region); (6) the material is homogeneous.

Warping is always zero for a **circular** section (axial symmetry) and present for non-circular sections, which is why the elementary formulas are for circular shafts only.

**Kinematics.** $\theta=a_0+a_1x$ with $a_0=0$ and $a_1=\theta_0/l$. Two sections $dx$ apart rotate relative to each other by $d\theta$; a point at radius $r$ moves $r\,d\theta$, so

$$\gamma=r\frac{d\theta}{dx},\qquad \tau=G\gamma=Gr\frac{d\theta}{dx}$$

Shear strain and stress grow linearly with radius: zero on the axis, maximum at the surface."""),
 ("The torsion formula",
  r"""Equilibrium requires the moment of the shear stresses to equal $T$. With $dA=r\,d\beta\,dr$:

$$T=\iint\tau\,r\,dA=G\frac{d\theta}{dx}\int_0^{2\pi}\!\!\int_0^Rr^3\,dr\,d\beta=G\frac{d\theta}{dx}\cdot\frac{\pi R^4}{2}$$

so with the **polar moment of area** $J=\dfrac{\pi R^4}{2}=\dfrac{\pi D^4}{32}$:

$$\boxed{\frac TJ=\frac\tau r=\frac{G\theta}{l}=G\frac{d\theta}{dx}}$$

- $\tau_{max}=\dfrac{TR}{J}=\dfrac{16T}{\pi D^3}$ at the surface.
- $\theta=\dfrac{TL}{GJ}$; **torsional stiffness** $K_T=\dfrac{T}{\theta}=\dfrac{GJ}{L}$ (compare axial stiffness $P/\delta$).
- Doubling $D$: torque capacity $\times8$ ($\propto D^3$), stiffness $\times16$ ($\propto D^4$), twist angle $\times\tfrac1{16}$ at the same torque.

:::example Solid shaft
$D=100$ mm, $L=300$ mm, $T=2$ kN·m, $G=72$ GPa: $J=9.817\times10^6$ mm⁴, $\tau_{max}=10.19$ MPa, $\tau(25\text{ mm})=5.09$ MPa, $\theta=\dfrac{2\times10^6(300)}{72\,000(J)}=8.49\times10^{-4}$ rad.
:::"""),
 ("Stepped shafts and hollow shafts",
  r"""**Stepped shaft.** Each uniform segment has its own $J$ and internal torque; the twists of segments in series **add**: $\theta=\sum\dfrac{T_il_i}{GJ_i}$.

:::example Two segments
Segment 1: $d=100$ mm, $l=250$ mm, $T=50$ N·m; segment 2: $d=50$ mm, $l=300$ mm, $T=100$ N·m; $G=72$ GPa. $\theta_1=1.77\times10^{-5}$ rad and $\theta_2=6.79\times10^{-4}$ rad, so $\theta=6.97\times10^{-4}$ rad. The thin segment has the larger stress (4.07 against 0.255 MPa) since $\tau\propto T/d^3$.
:::

**Hollow shaft** of diameters $D$ and $d=kD$ against a solid shaft of diameter $D$:

$$\frac{W_h}{W_s}=1-k^2,\qquad \frac{T_h}{T_s}=\frac{K_h}{K_s}=1-k^4\ \ (\text{same }\tau_{max})$$

For $k=0.6$: weight $0.64$, torque and stiffness $0.87$, so torque per unit weight is $1.36$ times larger. Material near the axis carries little stress ($\tau\propto r$) and contributes little to $J\propto D^4$."""),
 ("Power transmission and design",
  r"""$P=T\omega$ with $\omega=\dfrac{2\pi N}{60}$ ($N$ in rpm), so

$$T=\frac{60\,P}{2\pi N}$$

**Design example (end-semester).** 50 kW at 120 rpm: $T_{mean}=3979$ N·m; the maximum torque is 20% larger, $T_{max}=4775$ N·m; with $\tau_{allow}=65$ MPa,

$$d^3=\frac{16T_{max}}{\pi\tau}=3.74\times10^5\ \text{mm}^3\ \Rightarrow\ d=72.1\ \text{mm}$$

and for $L=2.5$ m, $G=80$ GPa: $\theta=0.0564$ rad $=3.23^\circ$.

**Hollow tube versus solid shaft.** For a tube of $D=100$, $d=80$ mm at $\tau_{max}=50$ MPa: $J=5.796\times10^6$ mm⁴, $T=5.80$ kN·m, twist over 2.5 m ($G=28$ GPa) $5.12^\circ$; the equivalent solid shaft has $d=83.9$ mm and the tube weighs $0.511$ of it.

:::warning Units
Torque in N·mm (1 kN·m = $10^6$ N·mm), $J$ in mm⁴, $G$ in N/mm² (GPa × 1000), twist in **radians**."""+"\n:::"),
 ],
 formulas=[
  dict(name="Torsion formula", expr=r"\dfrac TJ=\dfrac\tau r=\dfrac{G\theta}{l}"),
  dict(name="Polar moment (solid)", expr=r"J=\dfrac{\pi D^4}{32}"),
  dict(name="Maximum shear stress", expr=r"\tau_{max}=\dfrac{16T}{\pi D^3}"),
  dict(name="Hollow vs solid", expr=r"\dfrac{W_h}{W_s}=1-k^2,\ \dfrac{T_h}{T_s}=1-k^4"),
  dict(name="Power", expr=r"T=\dfrac{60P}{2\pi N}"),
 ],
 memorise=["τ grows linearly with r: zero at the axis, max at the surface", "θ = TL/GJ; stiffness GJ/L", "J = πD⁴/32; T ∝ D³, stiffness ∝ D⁴", "Stepped shafts: add twists of segments in series", "Hollow k = d/D: weight 1 − k², torque 1 − k⁴", "No warping ⇒ circular sections only"]))

L.append(dict(id="m6", num=6, title="Stress Transformation and Principal Stresses",
 subtitle="Complementary shear, oblique planes, principal stresses, maximum shear and Mohr's circle",
 aim="Transform stresses to any plane, find principal stresses and maximum shear, and use Mohr's circle and the invariants to check results.",
 sections=[
 ("Stress at a point; complementary shear",
  r"""A **stress element** carries normal stresses $\sigma_{xx}$, $\sigma_{yy}$ and tangential (shear) stresses $\sigma_{xy}$, $\sigma_{yx}$. The **first subscript** names the face (by the axis it is perpendicular to) and the **second** the direction in which the stress acts.

Moments about the centre of an element with sides $l_1,l_2$ (unit thickness) give $\sigma_{xy}l_2l_1-\sigma_{yx}l_1l_2=0$, so

$$\sigma_{xy}=\sigma_{yx}$$

(**complementary shear**: the applied shear is always accompanied by an equal complementary shear on the perpendicular faces).

A shear stress is positive when it acts in $+y$ on the face with normal $+x$. In a twisted shaft, the surface element is in **pure shear** (applied shear $\tau_0$, no normal stress)."""),
 ("Stresses on an oblique plane",
  r"""Cut a wedge by a plane whose normal makes angle $\theta$ with the $x$-axis. If the oblique face has area $dA$, the vertical face has area $dA\cos\theta$ and the horizontal face $dA\sin\theta$. Equilibrium along the normal and along the tangent gives

$$\sigma_{nn}=\sigma_{xx}\cos^2\theta+\sigma_{yy}\sin^2\theta+\sigma_{xy}\sin2\theta=\frac{\sigma_{xx}+\sigma_{yy}}{2}+\frac{\sigma_{xx}-\sigma_{yy}}{2}\cos2\theta+\sigma_{xy}\sin2\theta$$

$$\sigma_{nt}=\frac{\sigma_{yy}-\sigma_{xx}}{2}\sin2\theta+\sigma_{xy}\cos2\theta$$

Adding $\sigma_{nn}$ for $\theta$ and $\theta+90^\circ$ gives $\sigma_{xx}+\sigma_{yy}$: the sum of normal stresses is **invariant**.

:::example $\sigma_{xx}=80$, $\sigma_{yy}=20$, $\sigma_{xy}=30$ MPa, plane at $\theta=60^\circ$
$\sigma_{nn}=50+30\cos120^\circ+30\sin120^\circ=60.98$ MPa and $\sigma_{nt}=-30\sin120^\circ+30\cos120^\circ=-40.98$ MPa. On the perpendicular plane $\sigma_{nn}=39.02$ MPa (and $60.98+39.02=100$).
:::"""),
 ("Principal stresses and maximum shear",
  r"""**Principal planes** have no shear stress. Setting $\sigma_{nt}=0$:

$$\tan2\theta_p=\frac{\sigma_{xy}}{(\sigma_{xx}-\sigma_{yy})/2}$$

Two solutions $90^\circ$ apart. With $R=\sqrt{\left(\dfrac{\sigma_{xx}-\sigma_{yy}}{2}\right)^2+\sigma_{xy}^2}$,

$$\sigma_{1,2}=\frac{\sigma_{xx}+\sigma_{yy}}{2}\pm R,\qquad \sigma_1+\sigma_2=\sigma_{xx}+\sigma_{yy},\quad \sigma_1\sigma_2=\sigma_{xx}\sigma_{yy}-\sigma_{xy}^2$$

**Maximum shear:** $d\sigma_{nt}/d\theta=0$ gives $\tan2\theta_s=-\dfrac{\sigma_{xx}-\sigma_{yy}}{2\sigma_{xy}}$, which is $45^\circ$ from the principal planes, with

$$\tau_{max}=R=\frac{\sigma_1-\sigma_2}{2},\qquad \sigma=\frac{\sigma_{xx}+\sigma_{yy}}{2}\ \text{on those planes}$$

:::example Numbers
$\sigma_{xx}=80$, $\sigma_{yy}=20$, $\sigma_{xy}=30$: $R=\sqrt{30^2+30^2}=42.43$, $\sigma_1=92.43$, $\sigma_2=7.57$ MPa, $\theta_p=22.5^\circ$, $\tau_{max}=42.43$ MPa with a normal stress of 50 MPa.
:::

:::warning Watch the sign of the shear
For $\sigma_x=100$, $\sigma_y=0$ with the shear on the right face pointing **down**, $\sigma_{xy}=-25$: $\tan2\theta_p=-0.5$ so $\theta_p=-13.28^\circ$ (clockwise). The principal stresses (105.9 and −5.9 MPa) do not depend on the sign, but the planes and the stresses on an oblique plane do."""+"\n:::"),
 ("Mohr's circle, pure shear and shaft surfaces",
  r"""**Mohr's circle:** centre at $\dfrac{\sigma_{xx}+\sigma_{yy}}{2}$ on the $\sigma$-axis, radius $R$. The points $(\sigma_{xx},\tau_{xy})$ and $(\sigma_{yy},-\tau_{xy})$ are the ends of a diameter. A rotation of $\theta$ in the element is a rotation of $2\theta$ on the circle. It meets the $\sigma$-axis at the principal stresses; the top and bottom give $\pm\tau_{max}$.

**Pure shear** ($\sigma_{xx}=\sigma_{yy}=0$): $R=\tau_0$, $\sigma_{1,2}=\pm\tau_0$ on planes at $45^\circ$. This is the state of a shaft surface (with $\tau_0=16T/\pi d^3$) and of the neutral axis of a beam. A brittle shaft (chalk, cast iron) cracks along the tensile principal plane: a $45^\circ$ helix. A ductile shaft shears across a plane square to the axis.

For a beam: at the outer fibre the element is uniaxial ($\sigma$ only); at the neutral axis it is pure shear; between them both act and the principal angle is less than $45^\circ$.

:::takeaway Checks
$\sigma_1+\sigma_2=\sigma_{xx}+\sigma_{yy}$; $\tau_{max}=(\sigma_1-\sigma_2)/2$; the planes of $\tau_{max}$ are $45^\circ$ from the principal planes; with no shear, $\sigma_{xx}$ and $\sigma_{yy}$ **are** the principal stresses.
:::"""),
 ],
 formulas=[
  dict(name="Complementary shear", expr=r"\sigma_{xy}=\sigma_{yx}"),
  dict(name="Normal stress, plane θ", expr=r"\sigma_{nn}=\dfrac{\sigma_{xx}+\sigma_{yy}}{2}+\dfrac{\sigma_{xx}-\sigma_{yy}}{2}\cos2\theta+\sigma_{xy}\sin2\theta"),
  dict(name="Shear stress, plane θ", expr=r"\sigma_{nt}=\dfrac{\sigma_{yy}-\sigma_{xx}}{2}\sin2\theta+\sigma_{xy}\cos2\theta"),
  dict(name="Principal stresses", expr=r"\sigma_{1,2}=\dfrac{\sigma_{xx}+\sigma_{yy}}{2}\pm R", note="tan 2θp = σxy / ((σxx−σyy)/2)"),
  dict(name="Maximum shear", expr=r"\tau_{max}=R=\dfrac{\sigma_1-\sigma_2}{2}", note="on planes 45° from the principal planes"),
 ],
 memorise=["σxy = σyx", "Sum of normal stresses on perpendicular planes is invariant", "Principal planes: zero shear; max shear 45° away", "Pure shear: principal stresses ±τ at 45°", "Mohr's circle: element θ = circle 2θ", "Sign of the shear fixes the rotation direction of the planes"]))

L.append(dict(id="m7", num=7, title="Constant-Strength Beams",
 subtitle="Sections shaped so the maximum bending stress is the same everywhere",
 aim="Design the depth (or width) profile of a beam so that its maximum bending stress equals the allowable value at every section, and account for the shear limit near the supports.",
 sections=[
 ("The idea of uniform strength",
  r"""In a **prismatic** beam under a **constant** bending moment (pure bending) the maximum stress $\sigma=M/S$ is the same at every section: it is already of *constant strength*. When the moment varies along the length, the section must vary too if every section is to be stressed to the same level and no material wasted. Leaf springs and aircraft members are shaped this way.

The requirement is

$$\sigma_{max}=\frac{M(x)}{S(x)}=\text{constant}$$

where $S=I/y_{max}$ is the section modulus (for a rectangle $S=BD^2/6$)."""),
 ("Central point load",
  r"""A simply supported beam of span $2l$ carries a central point load $P$. For $0\le x\le l$, $M=Px/2$. With constant width $B$:

$$\sigma=\frac{M}{BD^2/6}=\frac{3Px}{BD^2}=\sigma_{allow}\ \Rightarrow\ D(x)=\sqrt{\frac{3Px}{B\sigma_{allow}}}$$

so $x=CD^2$ with $C=B\sigma/3P$: the depth profile is a **parabola**, $D\propto\sqrt x$, mirrored about midspan. The midspan depth is $D_0=\sqrt{3Pl/B\sigma}$.

If the depth is fixed instead and the width varies, $S\propto b$ so $b\propto x$: a triangular plan, the shape of a leaf-spring blade.

:::example Numbers
$P=20$ kN, span 1.2 m ($l=600$ mm), $B=40$ mm, $\sigma_{allow}=120$ MPa: $D_0=\sqrt{7500}=86.6$ mm and $D=43.3,\,61.2,\,75.0$ mm at $x=150,\,300,\,450$ mm. At every section $\sigma=6M/BD^2=120$ MPa.
:::"""),
 ("Shear limit and material saving",
  r"""As $x\to0$ the bending-stress formula gives $D\to0$ but the shear force $P/2$ is still present. With $\tau_{max}=1.5V/(BD)$ and $V=P/2$ the depth near the supports must be at least

$$D_{min}=\frac{3P}{4B\tau_{allow}}=\frac{3(20\,000)}{4(40)(60)}=6.25\ \text{mm}$$

The parabola reaches this value at $x=l(D_{min}/D_0)^2\approx3.1$ mm, so only the last few millimetres at each support are governed by shear.

**Material saving.** One half has volume $B\int_0^lD_0\sqrt{x/l}\,dx=\tfrac23BD_0l$ against $BD_0l$ for a prismatic beam: a saving of **one third**, slightly less once the shear minimum is included.

:::warning Strength is not stiffness
Uniform strength does not give uniform deflection. The outer-fibre strain is constant but the curvature $1/R=2\sigma/(ED)$ is larger where the beam is shallower; deflection must still be found by integrating $EI\,y''=M$ with the varying $I(x)$."""+"\n:::"),
 ],
 formulas=[
  dict(name="Uniform strength", expr=r"\sigma_{max}=\dfrac{M(x)}{S(x)}=\text{const}"),
  dict(name="Depth, constant width", expr=r"D(x)=\sqrt{\dfrac{3Px}{B\sigma}}", note="central point load, 0 ≤ x ≤ l"),
  dict(name="Shear minimum", expr=r"D_{min}=\dfrac{3P}{4B\tau_{allow}}"),
  dict(name="Saving", expr=r"\text{one third of the volume}", note="against a prismatic beam of depth D₀"),
 ],
 memorise=["Constant strength: σ_max the same at every section", "Prismatic beam under constant M is already constant strength", "Central load, constant B: D ∝ √x (parabola)", "Constant D: B ∝ x", "Depth near the supports is fixed by shear", "Saving is one third; strength ≠ stiffness"]))
