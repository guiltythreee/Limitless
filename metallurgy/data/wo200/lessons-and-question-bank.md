# WO200 Mechanics of Materials — lessons and question bank

Math is written in LaTeX between $ signs.


---

# Module 1. Beam Statics and Diagrams

*Reactions, determinacy, internal forces and the load–shear–moment relations*

**Aim.** Find the reactions of a beam, build the shear force and bending moment diagrams for point loads, couples and distributed loads, and locate the maximum moment and the points of contraflexure.

## Supports, reactions and determinacy

A beam is held in place by **supports**, and each support supplies reaction components. In a plane problem:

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
:::

## Method of sections and the sign convention

Find the reactions once from a free-body diagram of the whole beam. To find the **internal** shear force $V$ and bending moment $M$ at a section, cut the beam there, keep one piece, draw $V$ and $M$ on the cut face and apply $\sum F_y=0$ and $\sum M=0$ to that piece.

The convention used throughout WO200: $x$ runs from the left; $V$ is the net upward force on the portion to the **left** of the cut; **sagging** moment is positive (concave up, top fibres in compression) and **hogging** is negative (top fibres in tension).

For a cantilever of length $l$ with a downward tip load $P$ the free-body of the piece beyond the cut gives

$$V=P,\qquad M(x)=-P(l-x)$$

so the moment is hogging and largest, $Pl$, at the wall. A negative answer for an internal force only means the arrow was drawn the wrong way.

## Load, shear and moment relations

Take a slice of length $dx$ under a downward load $q(x)$. Vertical equilibrium and moment equilibrium (dropping the term $\tfrac12q\,dx^2$ because it varies as $dx^2$ while the others vary as $dx$) give

$$\frac{dV}{dx}=-q,\qquad \frac{dM}{dx}=V$$

Consequences:
- The slope of the SFD at a point equals minus the load intensity; the slope of the BMD equals the shear force.
- $V$ is one polynomial degree above the load, and $M$ two: none → $V$ constant, $M$ linear; UDL → $V$ linear, $M$ parabolic; triangular → $V$ parabolic, $M$ cubic.
- A **point load** $P$ (down) makes $V$ jump **down** by $P$; $M$ is continuous with a kink.
- A **clockwise couple** $M_0$ leaves $V$ continuous and makes $M$ jump **up** by $M_0$.

:::takeaway Quick habit
A downward load steps the SFD down. A clockwise couple steps the BMD up. The area under the SFD between two sections is the change in $M$.
:::

## Standard loadings and extrema

**Simply supported beam, UDL $w$:** $R=wL/2$, $V=wL/2-wx$, $M=\dfrac{wL}{2}x-\dfrac{w}{2}x^2$, $M_{max}=\dfrac{wL^2}{8}$ at midspan.

**Triangular load, zero at A to $q_0$ at B:** the resultant $\tfrac12q_0l$ acts at $2l/3$ from A, so $R_A=\dfrac{q_0l}{6}$ and $R_B=\dfrac{q_0l}{3}$. Then

$$V(x)=\frac{q_0l}{6}-\frac{q_0x^2}{2l},\qquad M(x)=\frac{q_0lx}{6}-\frac{q_0x^3}{6l}$$

$V=0$ at $x=l/\sqrt3$, giving $M_{max}=\dfrac{q_0l^2}{9\sqrt3}\approx0.0642\,q_0l^2$: shifted toward the heavier end. For $l=6$ m and $q_0=12$ kN/m this is 27.7 kN·m at 3.46 m (not the 27.0 kN·m at midspan).

**Couple at midspan** of a beam of span $2l$ (clockwise $M_0$): $R_A=-M_0/2l$ (down), $R_C=+M_0/2l$, $M(B^-)=-M_0/2$, $M(B^+)=+M_0/2$. The beam hogs to the left of B and sags to the right; B is a **point of contraflexure**.

**Where is $|M|$ largest?** Where $V$ changes sign (including a jump through zero), but also check supports and point-load sections. A *point of contraflexure* is where $M$ changes sign, which is not the same as $V=0$.

## Formula cards

- **Load–shear–moment:** $\dfrac{dV}{dx}=-q,\quad \dfrac{dM}{dx}=V$ — Sagging M and upward V on the left portion are positive.
- **Simply supported, UDL:** $M_{max}=\dfrac{wL^2}{8}$ — at midspan, where V = 0
- **Triangular load:** $M_{max}=\dfrac{q_0l^2}{9\sqrt3}\ \text{at}\ x=\dfrac{l}{\sqrt3}$ — load zero at A
- **Cantilever, tip load P:** $V=P,\quad M=-P(l-x)$ — largest |M| = Pl at the wall
- **Couple M₀ (clockwise):** $\Delta V=0,\quad \Delta M=+M_0$

## Memorise cold

- Pin 2, roller 1, fixed 3 reactions; plane equilibrium 3 equations
- Counting is necessary, not sufficient: check stability
- dM/dx = V and dV/dx = −q
- Point load: V jumps, M kinks. Couple: M jumps, V continuous
- Max M where V changes sign; check supports and point loads too
- Contraflexure = M changes sign

## Questions (18)

### Q1 (t1-01) · Basic · recall

In a two-dimensional beam problem, which reactions does a **fixed** (built-in) support provide?

- (a) A vertical force only
- (b) A horizontal force and a vertical force, but no moment
- (c) A moment only
- (d) A horizontal force, a vertical force and a moment  ← **correct**

**Why:** A fixed support removes all three rigid-body motions of the beam end in a plane: horizontal translation, vertical translation and rotation. It therefore supplies three reactions: $H$, $V$ and $M$. A pin gives two ($H$, $V$) and a roller gives one ($V$).

- *(a) wrong:* That is a **roller**. A fixed support also prevents horizontal movement and rotation.
- *(b) wrong:* That is a **pin**. The pin lets the beam rotate freely; a fixed support does not.
- *(c) wrong:* A moment alone would leave the beam free to slide, so it cannot hold the beam in place.

*Reference:* Pin = 2, roller = 1, fixed = 3 unknowns

### Q2 (t1-02) · Intermediate · concept

A horizontal beam rests on one pin support and two roller supports. Counting the reaction components against the three equilibrium equations of a plane problem, the beam is:

- (a) statically determinate, because the supports are all on one straight line
- (b) statically indeterminate to the first degree  ← **correct**
- (c) a mechanism, because rollers cannot carry load
- (d) statically indeterminate to the second degree

**Why:** Pin $2$ + two rollers $1+1$ gives **4 unknown reactions**. Plane equilibrium supplies **3 equations** ($\sum F_x$, $\sum F_y$, $\sum M$). The excess is $4-3=1$, so the beam is first-degree indeterminate (a two-span continuous beam). Extra information, such as compatibility of deflection, is needed.

- *(a) wrong:* Collinear supports do not reduce the number of unknown reactions: there are still four unknowns and only three independent equations.
- *(c) wrong:* Rollers do carry vertical load. The beam is stable; it simply has more reactions than equations.
- *(d) wrong:* Four unknowns minus three equations gives one extra, not two.

*Reference:* degree = unknowns − 3

### Q3 (t1-03) · Advanced · concept

A beam is held by three vertical roller supports. A student argues it is statically determinate because there are three unknown reactions and three equilibrium equations. Which statement is correct?

- (a) The student is right; three unknowns and three equations always guarantee a determinate, stable beam
- (b) The beam is determinate for vertical loads because the horizontal equation is not needed
- (c) The beam is determinate but only when the load is at midspan
- (d) The count is misleading: all reactions are vertical, so $\sum F_x=0$ contains no unknown and the beam cannot resist a horizontal load  ← **correct**

**Why:** With only vertical reactions, $\sum F_x=0$ cannot be satisfied for any horizontal load, so the beam is **geometrically unstable**. For vertical loads only $\sum F_y=0$ and $\sum M=0$ involve the unknowns: three unknowns and two usable equations, so it is also first-degree indeterminate. Always check stability as well as the count.

- *(a) wrong:* Equal counts are necessary but not sufficient. The equations must be independent and each must contain unknowns.
- *(b) wrong:* Dropping $\sum F_x$ leaves only two useful equations for three unknowns, so the vertical reactions cannot be found from statics alone.
- *(c) wrong:* Determinacy is a property of the supports, not of where the load acts.

*Reference:* count is necessary, not sufficient

### Q4 (t1-04) · Intermediate · numerical

A simply supported beam of span 6 m carries a single 12 kN downward load at 2 m from the left support A. The reactions $R_A$ and $R_B$ are:

- (a) $R_A=8$ kN and $R_B=4$ kN  ← **correct**
- (b) $R_A=4$ kN and $R_B=8$ kN
- (c) $R_A=R_B=6$ kN
- (d) $R_A=12$ kN and $R_B=0$

**Why:** Take moments about A: $R_B(6)=12(2)$, so $R_B=4$ kN. Vertical equilibrium gives $R_A=12-4=8$ kN. Check: moments about B give $R_A(6)=12(4)$, so $R_A=8$ kN ✓.

- *(b) wrong:* The moment arms are reversed. The support **nearer** the load carries the **larger** reaction.
- *(c) wrong:* Equal shares occur only for a load at midspan. Here the load is off-centre.
- *(d) wrong:* Sending the whole load to the nearer support ignores moment equilibrium: B must carry part of the load to stop the beam rotating.

*Reference:* $\sum M_A=0,\ \sum F_y=0$

### Q5 (t1-05) · Intermediate · numerical

A simply supported beam of span 8 m carries a UDL of 10 kN/m over its whole length. The maximum bending moment is:

- (a) 160 kN·m
- (b) 53.3333 kN·m
- (c) 80 kN·m  ← **correct**
- (d) 40 kN·m

**Why:** $R=wL/2=40$ kN. At midspan, where $V=0$: $M_{max}=R\,(L/2)-w(L/2)^2/2=wL^2/8=80$ kN·m.

- *(a) wrong:* $wL^2/4$ is not the UDL result; it is double the correct value. Check: $M=R\,x-wx^2/2$ at $x=L/2$ gives $wL^2/8$.
- *(b) wrong:* $wL^2/12$ is the fixed-end moment of a fixed–fixed beam, not the midspan moment of a simply supported beam.
- *(d) wrong:* $wL/2=40$ is the **reaction** in kN, not a moment. The unit should have warned you.

*Reference:* $M_{max}=\dfrac{wL^2}{8}$

### Q6 (t1-06) · Intermediate · concept

A downward point load $P$ acts at a section of a beam. Moving left to right across that section, the shear force diagram:

- (a) drops suddenly by $P$  ← **correct**
- (b) rises suddenly by $P$
- (c) stays continuous but changes slope
- (d) stays continuous, while the bending moment jumps by $P$

**Why:** From $\dfrac{dV}{dx}=-q$ and a point load $q=P\,\delta(x-x_0)$ we get $\Delta V=-P$. Because $M$ is the integral of $V$, a finite jump in $V$ makes $M$ continuous with a kink.

- *(b) wrong:* An upward jump would correspond to an upward load such as a support reaction. A downward load decreases $V$.
- *(c) wrong:* A change of slope in $V$ is produced by a distributed load. A point load gives a jump in $V$ and a kink in $M$.
- *(d) wrong:* Reversed: $V$ jumps and $M$ is continuous (with a change of slope).

*Reference:* $\Delta V=-P$ at a downward point load

### Q7 (t1-07) · Advanced · concept

A clockwise couple $M_0$ is applied at an interior point of a beam. With sagging moment positive and $x$ measured left to right, what happens at that point?

- (a) $V$ jumps by $M_0$ and $M$ is continuous
- (b) $V$ is continuous and $M$ jumps downward by $M_0$
- (c) $V$ is continuous and $M$ jumps upward by $M_0$  ← **correct**
- (d) both $V$ and $M$ are continuous

**Why:** A couple adds no vertical force, so $V$ is unchanged. Moment balance of a thin slice gives $\Delta M=+M_0$ for a clockwise couple. A quick habit: a downward load steps the SFD down; a clockwise couple steps the BMD up.

- *(a) wrong:* A couple has no vertical force, so it cannot change $V$. The couple acts on the moment diagram.
- *(b) wrong:* The size of the jump is right but the direction is reversed. A clockwise couple on the left of a section adds to the sagging moment.
- *(d) wrong:* A concentrated couple produces a finite jump in $M$.

*Reference:* $\Delta M=+M_0$ (clockwise), $\Delta V=0$

### Q8 (t1-08) · Basic · recall

The slope of the bending-moment diagram at any section of a beam is equal to:

- (a) the intensity of the distributed load at that section
- (b) the shear force at that section  ← **correct**
- (c) the reaction at the nearer support
- (d) the area of the shear diagram up to the section

**Why:** From moment equilibrium of a thin slice, $\dfrac{dM}{dx}=V$. Hence $M$ is largest where $V$ passes through zero, and a straight BMD segment means $V$ is constant there.

- *(a) wrong:* The load intensity is minus the slope of the **shear** diagram, $q=-dV/dx$, not the slope of $M$.
- *(c) wrong:* The reaction is one contribution to $V$ but not equal to it in general.
- *(d) wrong:* The area under the SFD equals the **change in $M$**, not its slope.

*Reference:* $\dfrac{dM}{dx}=V,\ \dfrac{dV}{dx}=-q$

### Q9 (t1-09) · Advanced · concept

A simply supported beam carries a load that rises linearly from zero at one end to $q_0$ at the other. What are the shapes of the shear force and bending moment curves?

- (a) $V$ is linear and $M$ is parabolic
- (b) $V$ is constant and $M$ is linear
- (c) $V$ is cubic and $M$ is quartic
- (d) $V$ is parabolic and $M$ is cubic  ← **correct**

**Why:** $q$ is linear, so $V=-\int q\,dx$ is parabolic and $M=\int V\,dx$ is cubic. In general $V$ is one polynomial degree above the load and $M$ two.

- *(a) wrong:* That pair belongs to a **uniform** load. A triangular load is one degree higher.
- *(b) wrong:* That pair belongs to the region between point loads, where $q=0$.
- *(c) wrong:* Each integration raises the degree by one starting from the load: linear $q$ gives parabolic $V$ and cubic $M$, not cubic and quartic.

*Reference:* degree: q → V (+1) → M (+2)

### Q10 (t1-10) · Advanced · numerical

A simply supported beam of span 6 m carries a load that rises uniformly from zero at A to 12 kN/m at B. The reactions $R_A$ and $R_B$ are:

- (a) $R_A=R_B=18$ kN
- (b) $R_A=12$ kN and $R_B=24$ kN  ← **correct**
- (c) $R_A=24$ kN and $R_B=12$ kN
- (d) $R_A=24$ kN and $R_B=48$ kN

**Why:** Resultant $=\tfrac12 q_0 l=36$ kN acting at $\tfrac23 l=4$ m from A. Moments about A: $R_B(6)=36(4)$, so $R_B=24$ kN; then $R_A=36-24=12$ kN.

- *(a) wrong:* Equal reactions need a symmetric load. The resultant of a triangular load acts at two-thirds of the span from the zero end, nearer B.
- *(c) wrong:* Reversed. The heavier end B carries the larger reaction.
- *(d) wrong:* That treats the load as a full UDL of intensity $q_0$ (total 72 kN). The triangular load totals only $\tfrac12 q_0 l=36$ kN, so the reactions must add to 36 kN.

*Reference:* $R_A=\dfrac{q_0l}{6},\ R_B=\dfrac{q_0l}{3}$

### Q11 (t1-11) · Exam challenge · numerical

For the beam in the previous question (span 6 m, load rising from 0 at A to 12 kN/m at B), the maximum bending moment and its position from A are:

- (a) 27.0 kN·m at $x=3$ m
- (b) 54 kN·m at $x=3$ m
- (c) 27.7 kN·m at $x=3.46$ m  ← **correct**
- (d) 27.7 kN·m at $x=2.54$ m

**Why:** $V(x)=\dfrac{q_0l}{6}-\dfrac{q_0x^2}{2l}=0\Rightarrow x=\dfrac{l}{\sqrt3}=3.46$ m. Then $M_{max}=\dfrac{q_0l\,x}{6}-\dfrac{q_0x^3}{6l}=\dfrac{q_0l^2}{9\sqrt3}=27.7$ kN·m. At midspan the moment is only 27.0 kN·m.

- *(a) wrong:* Midspan is not where $V=0$ for an unsymmetric load. The maximum is shifted toward the heavier end B.
- *(b) wrong:* That applies the UDL formula $wL^2/8$ with $w=q_0$. It overestimates because the load is only $q_0$ at one end.
- *(d) wrong:* The value is right but the position is measured from the wrong end. The peak lies **0.577 l from A**, the zero-load end.

*Reference:* $V=0 \Rightarrow x=l/\sqrt3,\ M_{max}=\dfrac{q_0l^2}{9\sqrt3}$

### Q12 (t1-12) · Advanced · concept

Where should you look for the largest magnitude of bending moment in a beam?

- (a) At sections where the shear force changes sign (including a jump through zero), and also at supports and the free end  ← **correct**
- (b) Only at midspan
- (c) Where the load intensity is greatest
- (d) Where the deflection is greatest

**Why:** Since $dM/dx=V$, an interior extremum of $M$ needs $V=0$ (or a jump of $V$ through zero, as under a point load). A smooth $V=0$ search can miss maxima at a fixed end or at a point-load jump, so check those too.

- *(b) wrong:* Midspan is the maximum only for symmetric loadings. Under an unsymmetric load it moves.
- *(c) wrong:* The moment depends on the integral of the load, not on its local intensity.
- *(d) wrong:* Maximum deflection is where the **slope** is zero, which is generally a different section from maximum moment.

*Reference:* $dM/dx=V=0$

### Q13 (t1-13) · Basic · recall

A point of contraflexure in a beam is a section at which:

- (a) the bending moment changes sign  ← **correct**
- (b) the shear force is zero
- (c) the bending moment is a maximum
- (d) the deflection is zero

**Why:** At a point of contraflexure the beam changes from sagging (concave up) to hogging (convex up) or the reverse, so the curvature, and hence $M$, changes sign. It is a point of inflection of the deflected shape.

- *(b) wrong:* Zero shear marks a stationary point of $M$, not a sign change of $M$.
- *(c) wrong:* A maximum of $M$ is where $V=0$. A point of contraflexure is where $M=0$ and changes sign.
- *(d) wrong:* Zero deflection occurs at supports and is unrelated to the sign of $M$.

*Reference:* M = 0 with sign change

### Q14 (t1-14) · Advanced · numerical

A simply supported beam AC of span 4 m carries a clockwise couple of 20 kN·m at its midpoint B. The reactions are:

- (a) 10 kN upward at A and 10 kN upward at C
- (b) 5 kN downward at A and 5 kN upward at C  ← **correct**
- (c) 5 kN upward at A and 5 kN downward at C
- (d) zero at both supports, since a couple has no net force

**Why:** Moments about A (anticlockwise positive): $R_C(4)-20=0$, so $R_C=5$ kN up. $\sum F_y=0$ gives $R_A=-5$ kN, that is 5 kN **down**. The two reactions form a counter-clockwise couple of $5\times4=20$ kN·m that balances the applied couple.

- *(a) wrong:* A couple has no resultant force, so the reactions must sum to zero, not to the couple.
- *(c) wrong:* The magnitudes are right but the senses are reversed. A clockwise couple is resisted by an anticlockwise pair of reactions.
- *(d) wrong:* The couple has no net force, but it still tends to rotate the beam, so the supports must supply a counter-couple.

*Reference:* $R_C=\dfrac{M_0}{L},\ R_A=-\dfrac{M_0}{L}$

### Q15 (t1-15) · Exam challenge · higher

For the beam in the previous question, the bending moment just left and just right of the couple at B is:

- (a) $0$ and $+20$ kN·m
- (b) $+10$ kN·m and $-10$ kN·m
- (c) $-10$ kN·m and $+10$ kN·m, so $M$ jumps by 20 kN·m and changes sign  ← **correct**
- (d) $-20$ kN·m on both sides

**Why:** From the left, $M(B^-)=R_A\,x=(-5)(2)=-10$ kN·m. From the right, $M(B^+)=R_C(2)=+10$ kN·m. The jump is $+20=M_0$ and the sign change means the beam is hogging to the left of B and sagging to the right: B is a point of contraflexure.

- *(a) wrong:* That would be the case if the couple were at the left end. Here the reaction at A already produces a moment of $-10$ kN·m at B.
- *(b) wrong:* The signs are reversed. The downward reaction at A makes the left side hogging.
- *(d) wrong:* The couple changes the moment, so the two sides differ by exactly $M_0$.

*Reference:* $\Delta M=M_0$

### Q16 (t1-16) · Intermediate · concept

In the method of sections, once the beam has been cut at a section, the internal shear force and bending moment are found from:

- (a) equilibrium of the whole beam again, using only the reactions
- (b) compatibility of the deflections of the two pieces at the cut
- (c) moment equilibrium only, because shear cannot be found from statics
- (d) equilibrium of one of the two pieces, with $V$ and $M$ drawn on the cut face  ← **correct**

**Why:** Cut at $x$, keep either piece, draw the unknown $V$ and $M$ on the cut face and apply $\sum F_y=0$ and $\sum M=0$ to that piece. A negative result only means the arrow was drawn the wrong way round.

- *(a) wrong:* The whole-beam equations are used once, for the reactions. Internal forces require a **separate** free-body of a piece.
- *(b) wrong:* Compatibility is used for indeterminate problems. Internal forces in a determinate beam come from equilibrium alone.
- *(c) wrong:* Both $\sum F_y=0$ and $\sum M=0$ on the piece are needed, giving $V$ and $M$ respectively.

*Reference:* free-body of the cut piece

### Q17 (t1-17) · Advanced · apply

A cantilever of length $l$ carries a downward load $P$ at its free end. At the fixed end the shear force and the magnitude and type of bending moment are:

- (a) $V=0$ and $|M|=Pl/2$
- (b) $V=P$ and $|M|=Pl/4$
- (c) $V=P$ and $|M|=Pl$, sagging (bottom fibres in tension)
- (d) $V=P$ and $|M|=Pl$, hogging (top fibres in tension)  ← **correct**

**Why:** Cut at $x$ and keep the free piece: it carries $P$ downward, so the cut face supplies $V=P$ for every $x$, and $M(x)=-P(l-x)$, which is hogging and largest, $Pl$, at the wall. Check: $dM/dx=+P=V$ ✓.

- *(a) wrong:* The shear cannot be zero: the free end load must be transmitted to the wall, so $V=P$ everywhere.
- *(b) wrong:* $Pl/4$ is the midspan moment of a simply supported beam with a central load, not a cantilever.
- *(c) wrong:* The magnitude is right, but a downward tip load makes the cantilever bend like an arch over the wall, so the top is in tension (hogging).

*Reference:* $V=P,\ M=-P(l-x)$

### Q18 (t1-18) · Exam challenge · higher

A beam's bending-moment diagram rises linearly from zero to $Pa$ over the first length $a$, stays constant over the middle, then falls linearly to zero over the last length $a$. Which loading produces this?

- (a) A single downward load $2P$ at midspan
- (b) A uniformly distributed load over the whole span
- (c) Two equal downward point loads $P$ placed a distance $a$ from each support  ← **correct**
- (d) Two equal downward loads $P$ placed at the two supports

**Why:** A straight BMD rising at slope $P$ means $V=+P$; the flat part means $V=0$; the falling part means $V=-P$. $V$ steps down by $P$ at $x=a$ and again at $x=l-a$, so there are two downward point loads $P$ and the supports each give $P$ upward. This is the four-point bending arrangement, with pure bending in the middle.

- *(a) wrong:* A central load gives a triangular BMD with a single peak, not a flat top.
- *(b) wrong:* A UDL gives a parabolic BMD, not straight lines.
- *(d) wrong:* Loads at the supports go straight into the supports and produce no bending moment.

*Reference:* slope of BMD = V


---

# Module 2. Bending Stress and Section Properties

*Flexure formula, neutral axis, second moment of area, unsymmetric and composite sections*

**Aim.** Derive and apply the flexure formula, compute centroids and second moments of area for composite sections, and apply separate tension and compression limits to unsymmetric sections.

## The flexure formula from three layers

Bending theory is three layers stacked: **geometry** gives strain, **Hooke's law** turns strain into stress, **equilibrium** ties the stress to the moment.

Assumptions (Euler–Bernoulli): the beam is in pure bending so $R$ is constant over the element; plane sections stay plane and rotate rigidly; the section does not distort; the material is linear elastic, homogeneous and isotropic.

1. **Geometry.** The neutral layer keeps its length $R\beta$. A fibre at distance $y$ has length $(R+y)\beta$, so $\varepsilon=\dfrac{y}{R}$.
2. **Hooke.** $\sigma=E\varepsilon=\dfrac{Ey}{R}$.
3. **Axial balance.** With no external axial force, $\iint\sigma\,dA=\dfrac ER\iint y\,dA=0$, so $\iint y\,dA=0$: the neutral axis passes through the **centroid**.
4. **Moment balance.** $M=\iint\sigma y\,dA=\dfrac ER\iint y^2dA=\dfrac{EI}{R}$.

$$\frac MI=\frac\sigma y=\frac ER$$

Stress is zero on the neutral axis and largest at the outermost fibre, $\sigma_{max}=Mc/I$. Taking $y$ upward and sagging $M$ positive, the correctly signed form is $\sigma=-My/I$: a sagging beam is compressed at the top and stretched at the bottom.

:::warning Where the formula is exact
Only in a region of pure bending ($V=0$). Where $V\neq0$ the sections warp slightly (the E–B kinematics imply zero shear strain although $\tau=VQ/Ib\neq0$). For slender beams the error is of relative order $(D/l)^2$.
:::

## Centroid and second moment of area

**Centroid** of a composite section from any reference line: $\bar y=\dfrac{\sum A_iy_i}{\sum A_i}$. A section symmetric about the horizontal axis has its neutral axis at mid-height.

**Second moment of area:** $I=\iint y^2\,dA$. Only the distance perpendicular to the axis matters.
- Rectangle about its centroid: $I=\dfrac{bh^3}{12}$; about its base: $\dfrac{bh^3}{3}$.
- Circle: $I=\dfrac{\pi D^4}{64}$, $J=\dfrac{\pi D^4}{32}$.
- **Parallel-axis theorem:** $I=I_c+Ad^2$.
- Notches: $I=I_{full}-\sum I_{notch}$ (all about the same axis).
- From the base to the neutral axis: $I_{NA}=I_{base}-A\bar y^2$.

:::example Inverted T
Flange $120\times30$ at the bottom and web $20\times170$ on top. $\bar y=\dfrac{3600(15)+3400(115)}{7000}=63.57$ mm above the base (below mid-height because the flange is heavy), and

$$I=\left[\tfrac{120(30)^3}{12}+3600(48.57)^2\right]+\left[\tfrac{20(170)^3}{12}+3400(51.43)^2\right]=25.94\times10^6\ \text{mm}^4$$
:::

## Unsymmetric sections and two allowable stresses

When the neutral axis is not at mid-height, the two extreme fibres sit at different distances $y_t$ and $y_b$ from it, so they see different stresses, and tension and compression usually have different limits.

For each fibre, the moment allowed is $M=\dfrac{\sigma_{limit}\,I}{y}$. Compute both and take the **smaller**.

For the inverted T on an 8 m span, sagging puts the web tip (136.43 mm) in compression:

| Limit | Fibre distance | Moment allowed |
|---|---|---|
| compression 90 MPa | 136.43 mm | 17.11 kN·m (governs) |
| tension 180 MPa | 63.57 mm | 73.46 kN·m |

So $w=\dfrac{8M}{L^2}=\dfrac{8(17.11\times10^6)}{8000^2}=2.14$ kN/m.

:::takeaway Orientation matters
Flip the T (flange on top) and the weak compression side lies near the neutral axis (64 mm) while tension is far: the allowable moment becomes 34.2 kN·m and the load roughly doubles. A larger moment does not automatically govern; check each stress type at each fibre in each load case (sagging and hogging).
:::

## Efficiency and scaling

$I=\iint y^2dA$ rewards material far from the neutral axis, so I-sections put area in the flanges: they carry about 88% of $I$ in the standard example. Compare sections at equal weight, not equal moment: the I-section's $12\times$ section modulus advantage over a $30\times120$ rectangle uses 3.2 times the area; the shape-only measure $S/A^{3/2}$ gives about $2.1\times$.

For a rectangular cantilever with a tip load $P$:

$$\sigma_{max}=\frac{6Pl}{BD^2},\qquad \tau_{max}=\frac{3P}{2BD},\qquad \delta_{tip}=\frac{4Pl^3}{EBD^3}$$

Doubling $D$ gives stress $\times\tfrac14$, shear $\times\tfrac12$ and deflection $\times\tfrac18$. Depth is the most effective dimension.

**Axial force plus bending.** With a net axial force $N$ the neutral axis shifts away from the centroid to $y=-NI/(AM)$. In two-material sections, area-weighting is replaced by modulus-weighting.

## Formula cards

- **Flexure formula:** $\dfrac MI=\dfrac\sigma y=\dfrac ER$
- **Rectangle I:** $I=\dfrac{bh^3}{12}$ — own centroid; bh³/3 about the base
- **Parallel axis:** $I=I_c+Ad^2$
- **Allowed moment:** $M=\dfrac{\sigma_{limit}I}{y}$ — check both fibres; smaller wins
- **Units:** $1\ \text{kN·m}=10^6\ \text{N·mm}$ — N and mm → stress in MPa

## Memorise cold

- σ = My/I; zero on the neutral axis, largest at the outer fibre
- Neutral axis = centroid (no axial force)
- Sagging: top compression, bottom tension
- Tension and compression limits are separate checks
- Orientation decides which fibre is critical
- Depth is the most effective dimension: σ ∝ D⁻²

## Questions (20)

### Q1 (t2-01) · Basic · recall

The flexure formula for a beam of second moment of area $I$ bent to radius of curvature $R$ is:

- (a) $\dfrac{M}{y}=\dfrac{\sigma}{I}=\dfrac{E}{R}$
- (b) $M\,I=\sigma\,y=E\,R$
- (c) $\dfrac{M}{I}=\dfrac{\sigma}{y}=\dfrac{E}{R}$  ← **correct**
- (d) $\dfrac{M}{I}=\dfrac{y}{\sigma}=\dfrac{R}{E}$

**Why:** Strain from geometry is $\varepsilon=y/R$, Hooke's law gives $\sigma=Ey/R$, and moment equilibrium $M=\iint\sigma y\,dA=EI/R$ completes the chain: $M/I=\sigma/y=E/R$.

- *(a) wrong:* The moment pairs with $I$ and the stress with $y$. Check the units: $M/y$ is a force, $\sigma/I$ is not.
- *(b) wrong:* The relation is a set of **ratios**: stress grows with $y$ and the moment is resisted by $I$. A product form has the wrong units.
- *(d) wrong:* Inverted. Stress is $\sigma=My/I=Ey/R$, which increases with $y$.

*Reference:* $\dfrac MI=\dfrac\sigma y=\dfrac ER$

### Q2 (t2-02) · Intermediate · concept

Why does the neutral axis of a homogeneous beam in pure bending pass through the centroid of the section?

- (a) With no net axial force the stresses must sum to zero, $\iint\sigma\,dA=0$, and since $\sigma\propto y$ this requires $\iint y\,dA=0$, which defines the centroid  ← **correct**
- (b) Because the shear stress is zero on the centroidal axis
- (c) Because the bending stress is greatest at the centroid
- (d) Because every section is symmetric about its centroid

**Why:** $\sum F_x=0$ with no external axial load gives $\iint\sigma\,dA=\dfrac ER\iint y\,dA=0$. $E$ and $R$ are constants for a homogeneous section, so the first moment of area about the neutral axis vanishes.

- *(b) wrong:* Shear stress is generally **largest** near the neutral axis. The location of the axis follows from the axial force balance, not from shear.
- *(c) wrong:* The bending stress is **zero** on the neutral axis and greatest at the outer fibres.
- *(d) wrong:* The result holds for unsymmetric sections as well; symmetry is not required.

*Reference:* $\iint y\,dA=0$

### Q3 (t2-03) · Basic · recall

In a beam bent to radius $R$, the longitudinal strain at a distance $y$ from the neutral layer is:

- (a) $\varepsilon=\dfrac{y}{R}$  ← **correct**
- (b) $\varepsilon=\dfrac{R}{y}$
- (c) $\varepsilon=\dfrac{Ey}{R}$
- (d) $\varepsilon=yR$

**Why:** The neutral layer keeps its length $R\beta$. A fibre at distance $y$ has length $(R+y)\beta$, so $\varepsilon=\dfrac{(R+y)\beta-R\beta}{R\beta}=\dfrac yR$.

- *(b) wrong:* Inverted. The strain must be zero at $y=0$ and grow with $y$.
- *(c) wrong:* $Ey/R$ is the **stress**. Strain is dimensionless; multiplying by $E$ converts it to stress.
- *(d) wrong:* Dimensionally impossible: strain would have units of length squared.

*Reference:* $\varepsilon=y/R$

### Q4 (t2-04) · Intermediate · numerical

A rectangular beam 30 mm wide and 120 mm deep carries a bending moment of 10 kN·m about its horizontal centroidal axis. The maximum bending stress is:

- (a) 555.6 MPa
- (b) 138.9 MPa  ← **correct**
- (c) 277.8 MPa
- (d) 34.7 MPa

**Why:** $I=\dfrac{BD^3}{12}=4,320,000$ mm⁴, so $\sigma_{max}=\dfrac{M\,(D/2)}{I}=\dfrac{10\times10^6\times60}{4,320,000}=138.9$ MPa. Equivalent form: $6M/(BD^2)$.

- *(a) wrong:* The 30 mm side was used as the depth. Bending about the horizontal axis uses the **vertical** dimension: $I=BD^3/12$ with $D=120$ mm.
- *(c) wrong:* The distance to the extreme fibre is $D/2=60$ mm, not the full depth.
- *(d) wrong:* $BD^3/3$ is the second moment about the **base**, not the centroidal axis.

*Reference:* $\sigma_{max}=\dfrac{6M}{BD^2}$

### Q5 (t2-05) · Basic · numerical

The second moment of area of a rectangle 100 mm wide and 200 mm deep about its own horizontal centroidal axis is:

- (a) 266.67 × 10⁶ mm⁴
- (b) 16.67 × 10⁶ mm⁴
- (c) 22.22 × 10⁶ mm⁴
- (d) 66.67 × 10⁶ mm⁴  ← **correct**

**Why:** $I=\dfrac{bh^3}{12}=\dfrac{100(200)^3}{12}=66.67\times10^6$ mm⁴.

- *(a) wrong:* $bh^3/3$ is the second moment about the **bottom edge**, not the centroidal axis.
- *(b) wrong:* Width and depth are swapped. The depth, measured in the direction perpendicular to the axis, is cubed.
- *(c) wrong:* $bh^3/36$ belongs to a **triangle**, not a rectangle.

*Reference:* $I=\dfrac{bh^3}{12}$

### Q6 (t2-06) · Advanced · numerical

A rectangular block 20 mm wide and 40 mm tall has its centre 50 mm above the neutral axis of a built-up section. Its contribution to the second moment of area about the neutral axis is:

- (a) 106,667 mm⁴
- (b) 2,000,000 mm⁴
- (c) 2,106,667 mm⁴  ← **correct**
- (d) 2,026,667 mm⁴

**Why:** $I=\dfrac{20(40)^3}{12}+(20\times40)(50)^2=106,667+2,000,000=2,106,667$ mm⁴. Only the **vertical** distance matters: sliding the block sideways does not change $I$ about a horizontal axis.

- *(a) wrong:* That is only the block's own $I$. The parallel-axis term $Ad^2$ must be added because the block is not centred on the axis.
- *(b) wrong:* That is only the transfer term. The block's own second moment $bh^3/12$ must also be included.
- *(d) wrong:* The block's own $I$ used the wrong dimension: the **40 mm** height is cubed, $20\times40^3/12$, not the 20 mm width.

*Reference:* $I=I_c+Ad^2$

### Q7 (t2-07) · Advanced · numerical

An inverted T-section has a bottom flange 120 mm × 30 mm and a web 20 mm × 170 mm standing on it. The neutral axis lies, above the bottom face, at:

- (a) 100 mm
- (b) 63.57 mm  ← **correct**
- (c) 136.43 mm
- (d) 113.57 mm

**Why:** $\bar y=\dfrac{3600(15)+3400(115)}{7000}=63.57$ mm. It is below mid-height (100 mm) because the larger weight sits in the flange at the bottom.

- *(a) wrong:* That is mid-height of the 200 mm overall depth. The section is not symmetric: the heavy flange pulls the centroid down.
- *(c) wrong:* That is the distance from the **top** fibre to the neutral axis, not from the bottom.
- *(d) wrong:* The average of the two piece-centroids was biased the wrong way. The centroid is the **area-weighted** mean, which lies between 15 and 115 mm, nearer the flange.

*Reference:* $\bar y=\dfrac{\sum A_iy_i}{\sum A_i}$

### Q8 (t2-08) · Exam challenge · numerical

The inverted T-section above (flange 120 × 30 at the bottom, web 20 × 170, overall depth 200 mm) is used as a simply supported beam of span 8 m. The limiting stresses are 90 MPa in compression and 180 MPa in tension. The maximum safe UDL is:

- (a) 2.92 kN/m
- (b) 9.18 kN/m
- (c) 4.28 kN/m
- (d) 2.14 kN/m  ← **correct**

**Why:** Sagging puts the web tip (136.43 mm from the neutral axis) in compression: $M_c=\dfrac{90\,I}{136.43}=17.11$ kN·m. The flange (63.57 mm) in tension allows $M_t=\dfrac{180\,I}{63.57}=73.46$ kN·m. The smaller governs, and $w=\dfrac{8M}{L^2}=2.14$ kN/m. Here $I=25.94\times10^6$ mm⁴.

- *(a) wrong:* That puts the neutral axis at mid-height (100 mm). The real extreme-fibre distance to the compression face is 136.43 mm.
- *(b) wrong:* That is the tension limit alone. The compression fibre is farther from the neutral axis **and** has the lower limit, so it reaches its allowable stress first.
- *(c) wrong:* That is the answer for the **upright** T, where the weak compression side is close to the neutral axis. Here the section is inverted.

*Reference:* $M=\dfrac{\sigma_{lim}I}{y},\ w=\dfrac{8M}{L^2}$

### Q9 (t2-09) · Advanced · concept

If the inverted T-section in the previous question is turned upside down (an upright T, flange on top), the permissible load roughly doubles for the same material because:

- (a) the weaker, compression side is now the face close to the neutral axis, so it carries less stress, while the stronger tension side is the far fibre  ← **correct**
- (b) the section modulus of a T-section is larger when the flange is on top
- (c) the neutral axis moves to mid-height when the section is inverted
- (d) the bending moment is reduced by the extra weight of the flange

**Why:** Upright, compression sits at the flange face (63.57 mm) and tension at the web tip (136.43 mm): $M_c=36.7$ and $M_t=34.2$ kN·m, so $M=34.2$ kN·m against 17.1 kN·m inverted. Always put the weaker side near the neutral axis.

- *(b) wrong:* The second moment $I$ and the centroid location do not change when the section is flipped; only which fibre is in tension changes.
- *(c) wrong:* The neutral axis is at the same distance from the flange face in both orientations.
- *(d) wrong:* The loading and the span are unchanged; self-weight is neglected.

*Reference:* which fibre is critical depends on orientation

### Q10 (t2-10) · Basic · recall

A simply supported beam carries a downward load. Under this loading the bottom fibres of the beam are in:

- (a) tension, because the beam sags and the lower fibres lengthen  ← **correct**
- (b) compression, because the load pushes downward
- (c) zero stress, because they lie below the neutral axis
- (d) tension in the left half and compression in the right half

**Why:** Sagging (concave up) shortens the top fibres (compression) and lengthens the bottom fibres (tension). A quick physical check catches any sign error in a calculation.

- *(b) wrong:* The downward load makes the beam sag (concave upward): the **top** is squeezed and the **bottom** is stretched.
- *(c) wrong:* Stress is zero only **on** the neutral axis; fibres below it are in tension and the outermost ones are the most stressed.
- *(d) wrong:* Along a simply supported beam under a downward load the moment is sagging everywhere, so the bottom is in tension everywhere.

*Reference:* sagging: top compression, bottom tension

### Q11 (t2-11) · Intermediate · concept

With $y$ measured upward from the neutral axis and sagging bending moment taken positive, the correctly signed flexure formula is $\sigma=-My/I$. At the top fibre of a sagging beam the stress is:

- (a) tensile, because both $M$ and $y$ are positive
- (b) zero, because the top fibre is at the surface
- (c) tensile if the section is unsymmetric
- (d) compressive, because $M>0$ and $y>0$ give $\sigma<0$  ← **correct**

**Why:** A sagging beam is concave upward, so fibres above the neutral axis are on the inside of the curve and shorten. A classmate who writes $\sigma=+My/I$ is not wrong if $M$ is defined positive when hogging; what matters is a single consistent convention.

- *(a) wrong:* The minus sign matters: positive $M$ and positive $y$ give a **negative** (compressive) stress.
- *(b) wrong:* Stress is largest at the surface; it is shear stress that vanishes there.
- *(c) wrong:* The sign of the top-fibre stress depends only on the sense of the moment; unsymmetry changes the magnitude, not the sign.

*Reference:* $\sigma=-My/I$

### Q12 (t2-12) · Advanced · concept

A beam is subjected to bending together with a net axial tensile force $N$. Compared with pure bending, the neutral axis (the line of zero stress):

- (a) still passes through the centroid, because $E$ is constant
- (b) moves to the outer fibre on the tension side for any value of $N$
- (c) no longer passes through the centroid; it is displaced by $NI/(AM)$  ← **correct**
- (d) is replaced by the equal-area axis

**Why:** Superposing $\sigma=N/A+My/I$ gives zero stress at $y=-NI/(AM)$, not at $y=0$. The neutral axis also moves away from the centroid in unsymmetric two-material sections, where area-weighting is replaced by modulus-weighting.

- *(a) wrong:* The centroid result relied on $\iint\sigma\,dA=0$. With an axial force the stresses sum to $N$, not zero.
- *(b) wrong:* The shift is finite, $NI/(AM)$. Only if $N$ is large enough does the whole section go into tension.
- *(d) wrong:* The equal-area axis belongs to **fully plastic** bending, not to elastic bending with axial load.

*Reference:* $\sigma=\dfrac NA+\dfrac{My}{I}$

### Q13 (t2-13) · Exam challenge · concept

A notes example shows that an I-section gives about 12 times the section modulus of a $30\times120$ mm rectangle. Is it fair to say it gives 12 times lower bending stress for the same moment?

- (a) Yes, because section modulus is a pure shape property and area does not matter
- (b) For the same moment, yes, but it is not a fair efficiency claim: the I-section has 3.2 times the area, and at equal area the gain is only about 2 times  ← **correct**
- (c) No, because the I-section's section modulus is actually smaller than the rectangle's
- (d) No, because stress does not depend on the section modulus

**Why:** $S_{rect}=72\,000$ mm³, $S_I=869\,167$ mm³ (ratio 12.07), but areas are 3600 and 11 500 mm², so $S/A$ gives a ratio of 3.8, and the dimensionless $S/A^{3/2}$ (0.333 against 0.705) gives about 2.1. Compare at equal weight.

- *(a) wrong:* Section modulus grows with size as $\lambda^3$ while area grows as $\lambda^2$, so a larger section always has a larger $S$. A fair comparison fixes the area.
- *(c) wrong:* The section modulus values are $869\,167$ and $72\,000$ mm³, so the I-section is much larger.
- *(d) wrong:* $\sigma_{max}=M/S$, so stress depends directly on the section modulus.

*Reference:* $S/A^{3/2}$ is a pure shape number

### Q14 (t2-14) · Advanced · numerical

For a rectangular cantilever with a tip load, the depth $D$ is doubled with everything else unchanged. The factors by which the maximum bending stress, maximum shear stress and tip deflection change are, respectively:

- (a) $\tfrac12,\ \tfrac12,\ \tfrac14$
- (b) $\tfrac14,\ \tfrac12,\ \tfrac18$  ← **correct**
- (c) $\tfrac14,\ \tfrac14,\ \tfrac18$
- (d) $\tfrac18,\ \tfrac14,\ \tfrac1{16}$

**Why:** $\sigma_{max}=\dfrac{6Pl}{BD^2},\ \tau_{max}=\dfrac{3P}{2BD},\ \delta=\dfrac{4Pl^3}{EBD^3}$. Doubling $D$ gives $1/4,\,1/2,\,1/8$. Depth is the most effective dimension; shear stress does not depend on span at all.

- *(a) wrong:* That treats every quantity as inversely proportional to $D$ or $D^2$ one power too low. Bending stress goes as $1/D^2$ and deflection as $1/D^3$.
- *(c) wrong:* Shear stress $\tau_{max}=3P/(2BD)$ is inversely proportional to $D$, so it halves.
- *(d) wrong:* Each exponent is one too high. With $\sigma\propto1/D^2$, $\tau\propto1/D$ and $\delta\propto1/D^3$ the factors are 1/4, 1/2 and 1/8.

*Reference:* $\sigma\propto D^{-2},\ \tau\propto D^{-1},\ \delta\propto D^{-3}$

### Q15 (t2-15) · Advanced · numerical

A Π-section has a top plate 80 × 10 mm on two legs each 10 × 40 mm (overall height 50 mm). Its neutral axis is 32.5 mm above the bottom and $I=363\,333$ mm⁴. Under a **sagging** moment of 75 N·m the extreme-fibre stresses are:

- (a) bottom: 3.61 MPa tension; top: 6.71 MPa compression
- (b) bottom: 6.71 MPa compression; top: 3.61 MPa tension
- (c) both fibres: 5.16 MPa
- (d) bottom: 6.71 MPa tension; top: 3.61 MPa compression  ← **correct**

**Why:** $\sigma_{bottom}=\dfrac{75\,000(32.5)}{363\,333}=6.71$ MPa (T); $\sigma_{top}=\dfrac{75\,000(17.5)}{363\,333}=3.61$ MPa (C). The far fibre sees the larger stress.

- *(a) wrong:* The two distances were swapped. The bottom fibre is the **far** fibre, 32.5 mm from the neutral axis, and carries the larger stress.
- *(b) wrong:* The magnitudes are right but the signs are reversed: a sagging moment stretches the bottom.
- *(c) wrong:* That assumes the neutral axis is at mid-height (25 mm). The plate pulls the centroid up to 32.5 mm from the bottom.

*Reference:* $\sigma=\dfrac{My}{I}$

### Q16 (t2-16) · Exam challenge · higher

The Π-section above carries 75 N·m sagging in one region and 100 N·m hogging in another. The allowable stresses are 5 MPa in tension and 10 MPa in compression. Which conclusion is correct?

- (a) Safe: the larger moment (hogging) gives the worst compression, 8.94 MPa, which is below 10 MPa
- (b) Not safe: the hogging region puts 8.94 MPa in the bottom fibre, above the 5 MPa limit
- (c) Not safe: the sagging region puts 6.71 MPa of tension in the bottom fibre, above 5 MPa, even though its moment is the smaller  ← **correct**
- (d) Not safe: hogging tension, 4.82 MPa, exceeds the 10 MPa limit

**Why:** Sagging: bottom +6.71 (T), top −3.61 (C). Hogging: bottom −8.94 (C), top +4.82 (T). Maximum tension is 6.71 MPa (sagging, bottom) against a 5 MPa limit: fails. Maximum compression is 8.94 MPa (hogging, bottom) against 10 MPa: passes. The larger moment does not automatically govern: check each stress type at each fibre in each load case.

- *(a) wrong:* The compression check passes, but the tension limit must also be checked in **both** regions. Sagging tension is 6.71 MPa > 5 MPa.
- *(b) wrong:* That fibre is in **compression** in the hogging region, where the limit is 10 MPa, so it passes.
- *(d) wrong:* Hogging tension is 4.82 MPa, below even the 5 MPa tension limit, and the limit for tension is not 10 MPa.

*Reference:* tension and compression limits are separate checks

### Q17 (t2-17) · Intermediate · concept

Why do I-beams place most of their material in the flanges?

- (a) Material far from the neutral axis contributes most to $I$ (weighted by $y^2$) and carries the largest bending stress, so flanges resist bending efficiently  ← **correct**
- (b) Because the flanges carry almost all of the shear force
- (c) Because the neutral axis must lie in the flange
- (d) Because material near the neutral axis is overstressed

**Why:** $I=\iint y^2\,dA$ rewards area placed far from the neutral axis. The flanges of the standard example carry about 88% of $I$ but only about 10% of the vertical shear.

- *(b) wrong:* The opposite is true: the web carries about 90% of the vertical shear in a typical I-section.
- *(c) wrong:* The neutral axis passes through the centroid of the section, which for a symmetric I-beam is in the web.
- *(d) wrong:* Material near the neutral axis carries **little** bending stress, which is why it can be removed.

*Reference:* $I=\iint y^2\,dA$

### Q18 (t2-18) · Basic · numerical

To get stress in MPa from the flexure formula with $I$ in mm⁴ and $y$ in mm, a bending moment of 17.11 kN·m must be entered as:

- (a) $17.11\times10^3$ N·mm
- (b) $17.11\times10^6$ N·mm  ← **correct**
- (c) $17.11$ N·mm
- (d) $17.11\times10^9$ N·mm

**Why:** $1\ \text{kN·m}=1000\ \text{N}\times1000\ \text{mm}=10^6\ \text{N·mm}$. Working in N and mm makes stress come out in N/mm², which is MPa.

- *(a) wrong:* That is only 17.11 N·m. One kN·m is $10^3$ N × $10^3$ mm = $10^6$ N·mm.
- *(c) wrong:* No conversion was applied; the number is off by a factor of one million.
- *(d) wrong:* That would be a conversion of kN·m to N·**µ**m. One kN·m is $10^6$ N·mm.

*Reference:* 1 kN·m = 10⁶ N·mm

### Q19 (t2-19) · Intermediate · recall

In which part of a loaded beam is the flexure formula $\sigma=My/I$ exact rather than approximate?

- (a) Close to the supports, where the shear force is largest
- (b) Only at the neutral axis
- (c) In a region of pure bending (zero shear force), such as the central segment between the two loads of a four-point bending test  ← **correct**
- (d) Only for beams with circular cross-sections

**Why:** Euler–Bernoulli assumes plane sections stay plane. That implies zero shear strain, which is inconsistent with $\tau=VQ/Ib\ne0$. With $V=0$ the contradiction disappears. For slender beams the shear warping affects the stresses only to relative order $(D/l)^2$.

- *(a) wrong:* Shear warps the sections slightly there, so plane sections no longer remain exactly plane.
- *(b) wrong:* The formula applies across the whole section; at the neutral axis it simply gives zero.
- *(d) wrong:* The flexure formula applies to any section symmetric about the plane of loading.

*Reference:* pure bending: V = 0

### Q20 (t2-20) · Exam challenge · concept

Which of the following is **not** one of the assumptions behind the Euler–Bernoulli flexure formula?

- (a) The shear stress is uniform across the depth of the section  ← **correct**
- (b) Plane sections remain plane and rotate rigidly about the neutral axis
- (c) The material is linear elastic, homogeneous and isotropic
- (d) Bending is pure, so the radius of curvature is constant over the element

**Why:** The flexure formula says nothing about shear stress, which is found separately by equilibrium ($\tau=VQ/Ib$) and is certainly not uniform: it is zero at the outer fibres and largest at the neutral axis.

- *(b) wrong:* This is a core kinematic assumption: it makes the strain vary linearly with $y$.
- *(c) wrong:* These are needed for Hooke's law and for $E$ to come out of the integral.
- *(d) wrong:* Pure bending is assumed so that $R$ and $M$ are constant across the element.

*Reference:* assumptions of E–B bending


---

# Module 3. Shear Stress in Beams

*τ = VQ/(Ib), rectangle, circle, I-section, glued sections and shear flow*

**Aim.** Derive τ = VQ/(Ib), draw shear stress distributions for rectangular, circular and flanged sections (including the jumps at width changes), and relate shear stress to shear flow and complementary shear.

## Where τ = VQ/(Ib) comes from

Take a slice of length $dx$ between sections carrying moments $M$ and $M+dM$, cut it horizontally at height $y$ and look at the part above, of area $A'$.

The bending force on the left face is $\int_{A'}\dfrac{My'}{I}dA=\dfrac MIQ$ with $Q=\int_{A'}y'\,dA=A'\bar y'$. On the right face it is $\dfrac{M+dM}{I}Q$. The difference $\dfrac{dM}{I}Q$ must be carried by the shear on the cut face of area $b\,dx$:

$$\tau\,b\,dx=\frac{dM}{I}Q\ \Rightarrow\ \tau=\frac{VQ}{Ib}$$

- $Q$ is the **first moment** about the neutral axis of the area **beyond** the cut. It is zero at the outer fibre and largest at the neutral axis.
- $I$ is for the whole section; $b$ is the **width at the cut**.
- The formula assumes $\tau$ is uniform across $b$ (an average over the chord).

:::warning Peaks are in different places
$\sigma$ peaks where $\tau=0$ (outer fibre) and $\tau$ peaks where $\sigma=0$ (neutral axis). The two stresses are not largest at the same point.
:::

## Rectangle and circle

**Rectangle $B\times D$:** $Q=\dfrac B2\left(\dfrac{D^2}{4}-y^2\right)$, so

$$\tau=\frac{V}{2I}\left(\frac{D^2}{4}-y^2\right),\qquad \tau_{max}=\frac{3V}{2BD}=1.5\,\frac VA$$

a parabola, zero at the surfaces. Check: $\int\tau B\,dy=V$.

**Circle of radius $R$:** the chord width is $b=2\sqrt{R^2-y^2}$ and the cap above it has $Q=\tfrac23(R^2-y^2)^{3/2}=\dfrac{b^3}{12}$ (using $y\,b\,dy=-\tfrac{b^2}{4}db$). With $I=\pi R^4/4$,

$$\tau=\frac{4V}{3\pi}\frac{R^2-y^2}{R^4},\qquad \tau_{max}=\frac{4V}{3\pi R^2}=\frac43\tau_{avg}$$

For $D=100$ mm and $V=20$ kN: $\tau_{avg}=2.55$ MPa, $\tau_{max}=3.40$ MPa, and $\tau=\tau_{avg}$ at $y=R/2=25$ mm.

## Flanged sections: the jumps

Evaluate $\tau$ at every level where the width changes, on **both sides** of the change. $Q$ is unchanged across a step (no new area is added) but $b$ jumps, so $\tau\propto1/b$ jumps.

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

**Shear flow** $q=VQ/I$ (force per unit length along the cut) is continuous across a junction; the stress is $\tau=q/b$. For an I-section with flanges $150\times25$ and web $20\times200$, $\tau$ jumps from 0.129 MPa (flange side) to 0.971 MPa (web side), a factor $150/20=7.5$. The web carries about 90% of $V$ while the flanges carry about 88% of $I$.

## Glued sections, shear versus bending

**Glued beams.** Three $50\times100$ mm planks glued into $100\times150$ mm: at a glue line (25 mm from the neutral axis) $Q=100(50)(50)=250\,000$ mm³ and $I=28.125\times10^6$ mm⁴, so $\tau_{glue}=0.343$ MPa permits $V=\dfrac{\tau Ib}{Q}=3.86$ kN and, for a central load on a simply supported beam, $P=2V=7.72$ kN. The maximum stress at the neutral axis, 0.386 MPa, does not govern because the glue is not there.

**Unglued stack of $n$ planks** vs glued: bending stress is $n$ times larger and stiffness $1/n^2$ times; the glue carries the shear flow between planks.

**Shear versus bending.** For a rectangular cantilever, $\dfrac{\tau_{max}}{\sigma_{max}}=\dfrac{D}{4l}$ at the wall: only 2.5% for $l/D=10$. Slender beams are designed for bending, and E–B deflection theory can ignore shear.

**Complementary shear** $\tau_{xy}=\tau_{yx}$ (moment equilibrium of an element) explains why $\tau=0$ on a free surface: no horizontal shear on the surface means no vertical shear at that height.

:::warning Limits of the formula
Uniform-across-$b$ is poor in a wide thin flange (the chord is much longer than the thickness) and at the ends of a chord in a circle (the boundary is inclined, so the shear there is tangent to the surface). It is best for deep, narrow sections.
:::

## Formula cards

- **Shear stress:** $\tau=\dfrac{VQ}{Ib}$ — Q = A′ȳ′, b = width at the cut
- **Rectangle:** $\tau_{max}=\dfrac{3V}{2BD}=1.5\dfrac VA$
- **Circle:** $\tau_{max}=\dfrac{4V}{3\pi R^2}=\dfrac43\dfrac VA$
- **Shear flow:** $q=\dfrac{VQ}{I},\quad \tau=\dfrac qb$
- **Slender cantilever:** $\dfrac{\tau_{max}}{\sigma_{max}}=\dfrac{D}{4l}$

## Memorise cold

- τ = VQ/(Ib); Q = area beyond the cut × its centroid distance
- τ = 0 at the free surfaces; maximum at the neutral axis
- Rectangle 1.5 × average; circle 4/3 × average
- Same Q, different b: τ jumps by the width ratio
- Shear flow q is continuous; τ = q/b
- Web carries ≈ 90% of V in an I-section

## Questions (20)

### Q1 (t3-01) · Basic · recall

In the shear stress formula $\tau=VQ/(Ib)$, the quantity $Q$ is:

- (a) the first moment, about the neutral axis, of the area of the section lying beyond the level being examined  ← **correct**
- (b) the second moment of area of the whole cross-section
- (c) the area of the section lying beyond the level being examined
- (d) the shear force per unit width of the section

**Why:** Cut the section at a level and look at everything beyond the cut, of area $A'$. Then $Q=A'\bar y'=\int_{A'}y\,dA$. It is zero at the outer fibre (nothing beyond) and largest at the neutral axis.

- *(b) wrong:* That is $I$, which also appears in the formula. $Q$ is a **first** moment of a **part** of the area.
- *(c) wrong:* $Q$ is that area **multiplied by the distance of its centroid** from the neutral axis, $Q=A'\bar y'$.
- *(d) wrong:* That would be $V/b$. $Q$ is a geometric property of the section and does not depend on the load.

*Reference:* $Q=A'\bar y'$

### Q2 (t3-02) · Intermediate · concept

Why is the shear stress zero at the top and bottom surfaces of a beam?

- (a) Because the bending stress is greatest there, and shear and bending stress are largest at the same place
- (b) Because the width $b$ of the section is greatest at the outer surface
- (c) There is no area beyond the outer surface, so $Q=0$; equivalently, a traction-free surface has no horizontal shear, and complementary shear gives zero on the vertical section  ← **correct**
- (d) Because the shear force $V$ is zero at the outer fibres

**Why:** From $\tau=VQ/(Ib)$ with $Q=0$ at the outer face. Physically, nothing is pushing horizontally on a free surface, and complementary shear $\tau_{xy}=\tau_{yx}$ makes the vertical shear at that height vanish as well.

- *(a) wrong:* They peak at **opposite** places: bending stress is zero on the neutral axis and greatest at the outer fibre; shear is largest at the neutral axis.
- *(b) wrong:* The width is not what makes $\tau$ vanish; for an I-section the top flange is the widest part and $\tau$ is still zero at its outer face.
- *(d) wrong:* $V$ is a property of the whole section, not of a fibre. It is the same at every level of the section.

*Reference:* $\tau_{xy}=\tau_{yx}$

### Q3 (t3-03) · Intermediate · concept

For a rectangular beam section carrying a shear force $V$, the shear stress varies over the depth:

- (a) uniformly, equal to $V/A$ at every level
- (b) parabolically, zero at the top and bottom and greatest at the neutral axis  ← **correct**
- (c) linearly, zero at the neutral axis and greatest at the outer fibres
- (d) parabolically, greatest at the top and bottom surfaces

**Why:** For constant width $b$, $Q(y)=\dfrac b2\left(\dfrac{D^2}{4}-y^2\right)$, so $\tau$ is a parabola in $y$ with $\tau_{max}=1.5\,V/A$ at $y=0$.

- *(a) wrong:* $V/A$ is only the **average**. The actual stress is non-uniform and exceeds the average at the neutral axis.
- *(c) wrong:* That describes the **bending** stress. Shear stress is the opposite way round.
- *(d) wrong:* The parabola opens the other way: $\tau=\dfrac V{2I}\left(\dfrac{D^2}4-y^2\right)$ is zero at $y=\pm D/2$.

*Reference:* $\tau_{max}=1.5\,V/A$

### Q4 (t3-04) · Intermediate · numerical

A rectangular beam section 100 mm wide and 150 mm deep carries a shear force of 20 kN. The maximum shear stress is:

- (a) 1.33 MPa
- (b) 2.67 MPa
- (c) 1.78 MPa
- (d) 2.00 MPa  ← **correct**

**Why:** $\tau_{max}=\dfrac{3V}{2BD}=\dfrac{3(20\,000)}{2(100)(150)}=2.00$ MPa, at the neutral axis.

- *(a) wrong:* That is the **average** shear stress $V/A$. The maximum is 1.5 times larger for a rectangle.
- *(b) wrong:* The factor 2 is not the rectangular result; the correct factor is 3/2.
- *(c) wrong:* The factor 4/3 belongs to a **solid circular** section, not a rectangle.

*Reference:* $\tau_{max}=\dfrac{3V}{2BD}$

### Q5 (t3-05) · Advanced · numerical

A solid circular shaft-like beam of diameter 100 mm carries a shear force of 20 kN. The maximum shear stress is:

- (a) 3.40 MPa  ← **correct**
- (b) 2.55 MPa
- (c) 3.82 MPa
- (d) 5.09 MPa

**Why:** $A=\pi R^2=7,854$ mm², $\tau_{avg}=V/A=2.546$ MPa and $\tau_{max}=\dfrac{4V}{3\pi R^2}=3.40$ MPa. This comes from $Q=b^3/12$, $I=\pi R^4/4$ and $\tau=\dfrac{4V}{3\pi}\dfrac{R^2-y^2}{R^4}$.

- *(b) wrong:* That is the average $V/A$. For a solid circle the maximum is $4/3$ of the average.
- *(c) wrong:* The factor 1.5 is for a rectangle. The circle is less peaked because material thins towards the top and bottom.
- *(d) wrong:* A factor of 2 corresponds to no standard section here; the circular result is $\tau_{max}=\dfrac{4V}{3\pi R^2}=\dfrac43\tau_{avg}$.

*Reference:* $\tau_{max}=\dfrac43\tau_{avg}$

### Q6 (t3-06) · Exam challenge · higher

In the solid circular section of radius $R=50$ mm of the previous question, at what height $y$ above the neutral axis does the shear stress equal the average value $V/A$?

- (a) $y=R/2=25$ mm  ← **correct**
- (b) $y=R/\sqrt2=35.4$ mm
- (c) $y=R/3=16.7$ mm
- (d) $y=0$, at the neutral axis

**Why:** $\tau=\tau_{max}(1-y^2/R^2)=\tfrac43\tau_{avg}(1-y^2/R^2)$. Setting this equal to $\tau_{avg}$ gives $1-y^2/R^2=\tfrac34$, so $y=R/2=25$ mm.

- *(b) wrong:* That is where $y^2=R^2/2$. Setting $\tau=\tau_{avg}$ gives $1-y^2/R^2=3/4$, so $y^2=R^2/4$.
- *(c) wrong:* A third of the radius would need $1-y^2/R^2=8/9$, which corresponds to a stress of $\tfrac{32}{27}\tau_{avg}$, not $\tau_{avg}$.
- *(d) wrong:* At the neutral axis the stress is $\tfrac43\tau_{avg}$, the maximum, not the average.

*Reference:* $\tau=\tau_{max}(1-y^2/R^2)$

### Q7 (t3-07) · Advanced · numerical

A symmetric flanged section has flanges 100 × 30 mm, steps 80 × 10 mm and a web 20 mm wide and 70 mm high (overall depth 150 mm). It carries $V=1000$ N and has $I=25.195\times10^6$ mm⁴. The shear stress at the neutral axis is:

- (a) 0.421 MPa
- (b) 0.445 MPa  ← **correct**
- (c) 0.089 MPa
- (d) 0.111 MPa

**Why:** At the neutral axis $Q=212\,000+20(35)(17.5)=224,250$ mm³ and $b=20$ mm, so $\tau=\dfrac{VQ}{Ib}=\dfrac{1000(224,250)}{25.195\times10^6(20)}=0.445$ MPa.

- *(a) wrong:* That uses $Q=212\,000$ mm³, the value at the step/web level. At the neutral axis the web adds a further $20\times35\times17.5=12\,250$ mm³.
- *(c) wrong:* The width at the neutral axis is the web width, 20 mm, not the flange width 100 mm.
- *(d) wrong:* That is the average $V/A$ with $A=9000$ mm². The peak in a thin-webbed section is about four times the average.

*Reference:* $\tau=\dfrac{VQ}{Ib}$

### Q8 (t3-08) · Advanced · numerical

In the same section, at the level where the 80 mm-wide step meets the 20 mm web, the shear stress just inside the step is 0.1052 MPa. Just inside the web, at the same level, it is:

- (a) 0.1052 MPa
- (b) 0.4207 MPa  ← **correct**
- (c) 0.0263 MPa
- (d) 0.2104 MPa

**Why:** $Q$ is the same on both sides (212 000 mm³), so $\tau\propto1/b$ and $\tau_{web}=\tau_{step}\times\dfrac{80}{20}=4\times0.1052=0.4207$ MPa.

- *(a) wrong:* The stress is **not** continuous: $Q$ is the same on both sides but the width $b$ drops from 80 to 20 mm, so $\tau$ jumps.
- *(c) wrong:* The ratio is inverted. A narrower section means the same shear flow is spread over less width, so $\tau$ **increases**.
- *(d) wrong:* The jump is by the width ratio $80/20=4$, not 2.

*Reference:* $\tau\propto 1/b$ when $Q$ is unchanged

### Q9 (t3-09) · Advanced · concept

At the junction between the web and a flange of an I-beam, the shear stress is found to be 0.129 MPa on the flange side and 0.971 MPa on the web side. Which statement explains this?

- (a) The shear flow is discontinuous because the section changes material at the junction
- (b) The formula is wrong at the junction and the true stress is continuous
- (c) The shear flow $q=VQ/I$ is continuous across the junction; the stress is that flow divided by the local width, so it jumps by the ratio of the widths  ← **correct**
- (d) The flange carries no shear force, so its stress is smaller

**Why:** At the junction $V$, $I$ and $Q=421\,875$ mm³ are the same on both sides: $q=\dfrac{5000(421\,875)}{1.0865\times10^8}=19.4$ N/mm. Spread over 150 mm this is 0.129 MPa; squeezed through 20 mm it is 0.971 MPa, and $150/20=7.5$.

- *(a) wrong:* The section is one material. $Q$ is identical on both sides, so $q$ is continuous.
- *(b) wrong:* The jump is real in the elementary theory: the same shear flow is carried by a different thickness. (Real corners are smoothed by fillets.)
- *(d) wrong:* The flange does carry some shear; the jump is a consequence of $\tau=q/b$, not of the flange being unloaded.

*Reference:* $q=\dfrac{VQ}{I},\ \tau=\dfrac qb$

### Q10 (t3-10) · Advanced · numerical

For an I-section with flanges 150 × 25 mm and a web 20 × 200 mm carrying a vertical shear $V$, roughly what fraction of $V$ is carried by the web?

- (a) about 12%
- (b) about 50%
- (c) 100%, because the flanges carry no shear at all
- (d) about 90%  ← **correct**

**Why:** Integrating $\tau b$ over the web gives $\dfrac VI(97\,708\,333)$ against $I=108\,645\,833$ mm⁴: 89.9%. The two flanges carry the remaining 10.1%. Flanges carry the bending; the web carries the shear.

- *(a) wrong:* That is the fraction of $I$ carried by the **web** (the flanges carry about 88% of $I$). Bending stiffness and shear carrying are different jobs.
- *(b) wrong:* There is no reason for an even split; shear stress in the wide flanges is small because they are thin and wide.
- *(c) wrong:* The flanges carry about 10%: a vertical shear stress exists in the flange but it is small and must vanish at both faces.

*Reference:* $V_{web}=\int\tau b\,dy$

### Q11 (t3-11) · Exam challenge · numerical

Three 50 × 100 mm planks are glued to form a solid 100 × 150 mm section, simply supported over 1.8 m. The glue's allowable shear stress is 0.343 MPa. The safe load $P$ at midspan is:

- (a) 3.86 kN
- (b) 6.86 kN
- (c) 7.72 kN  ← **correct**
- (d) 15.44 kN

**Why:** At a glue line, $Q=100(50)(50)=250\,000$ mm³ and $I=28.125\times10^6$ mm⁴, so $V=\dfrac{\tau Ib}{Q}=\dfrac{0.343(28.125\times10^6)(100)}{250\,000}=3,859$ N. Then $P=2V=7.72$ kN. The maximum stress at the neutral axis is 0.386 MPa, but the glue is not there.

- *(a) wrong:* That is the allowable shear force $V$. For a central load the shear force is $V=P/2$, so $P=2V$.
- *(b) wrong:* That takes $Q$ at the neutral axis ($100\times75\times37.5$). The glue lines are 25 mm above and below the axis, where $Q$ is $100\times50\times50=250\,000$ mm³.
- *(d) wrong:* A factor of 4 would require $V=P/4$. For a simply supported beam with a central load, $V=P/2$.

*Reference:* $V=\dfrac{\tau Ib}{Q}$, $P=2V$

### Q12 (t3-12) · Advanced · numerical

For a rectangular cantilever of depth $D$ and length $l$ carrying a tip load, the ratio of the peak shear stress to the peak bending stress at the wall is $D/(4l)$. For a beam with $l/D=10$ this ratio is:

- (a) 0.25, so shear and bending are comparable
- (b) 0.4, so shear governs
- (c) 1.0, because shear and bending stress are always equal at the wall
- (d) 0.025, so bending governs the strength design  ← **correct**

**Why:** $\sigma_{max}=\dfrac{6Pl}{BD^2}$ and $\tau_{max}=\dfrac{3P}{2BD}$, so $\dfrac{\tau_{max}}{\sigma_{max}}=\dfrac D{4l}=\dfrac1{40}=0.025$. Slender beams are designed for bending and Euler–Bernoulli deflection theory can ignore shear.

- *(a) wrong:* That inverts the ratio ($l/4D$ would be 2.5; $D/4l$ is 0.025). The ratio is small for slender beams.
- *(b) wrong:* $4/10$ is $4D/l$, not $D/(4l)$. The ratio of shear to bending stress scales with $D/l$, so it falls for long beams.
- *(c) wrong:* They differ in kind and size; their ratio depends on the slenderness.

*Reference:* $\dfrac{\tau_{max}}{\sigma_{max}}=\dfrac{D}{4l}$

### Q13 (t3-13) · Advanced · concept

A small element is taken at the outer fibre of a loaded beam, and another at the neutral axis. Which description of their stress states is correct?

- (a) Both elements carry the same bending stress but different shear
- (b) At the outer fibre the element is in uniaxial bending stress with no shear; at the neutral axis it is in pure shear with principal planes at 45°  ← **correct**
- (c) At the outer fibre the element is in pure shear; at the neutral axis it is in uniaxial bending stress
- (d) Both elements are in pure shear because the shear force is the same everywhere

**Why:** Bending stress peaks where shear vanishes and vice versa. At the neutral axis $\sigma=0$ and the element is in pure shear, so the principal stresses are $\pm\tau$ on planes at 45°. Between the two, both stresses act and the principal planes lie at less than 45°.

- *(a) wrong:* The bending stress is zero on the neutral axis and largest at the outer fibre.
- *(c) wrong:* Reversed. Shear vanishes on the free surface, and bending stress vanishes on the neutral axis.
- *(d) wrong:* $V$ is the same at every level, but the **stress** from it, $VQ/Ib$, depends on $Q$ and $b$, and bending stress is also present away from the neutral axis.

*Reference:* σ peaks where τ = 0 and τ peaks where σ = 0

### Q14 (t3-14) · Advanced · numerical

$n=3$ identical planks are stacked and bent together by the same moment. Compared with the same planks glued into one solid beam, the unglued stack (no friction) has:

- (a) 3 times the maximum bending stress and one-ninth of the bending stiffness  ← **correct**
- (b) the same maximum stress and one-third of the stiffness
- (c) one-third of the maximum stress and 9 times the stiffness
- (d) 3 times the maximum stress and one-third of the bending stiffness

**Why:** Glued, $I_g=\dfrac{b(nh)^3}{12}=n^3I_1$ and $\sigma_g=\dfrac{6M}{n^2bh^2}$. Unglued, each plank carries $M/n$: $\sigma_u=\dfrac{6M}{nbh^2}$ and $EI_u=nEI_1$. So $\sigma_u/\sigma_g=n$ and $EI_u/EI_g=1/n^2$. The glue carries the shear flow $VQ/I$ between planks.

- *(b) wrong:* Unglued planks each carry only $M/3$ but have $I$ of a single plank, which is **smaller by $n^2$**, so the stress is larger.
- *(c) wrong:* That is backwards. Gluing is what makes the planks act together and **reduces** the stress and **increases** the stiffness.
- *(d) wrong:* The stiffness falls by $n^2=9$, not by $n$. Glued $I=n^3I_1$, unglued $nI_1$.

*Reference:* $\sigma_u/\sigma_g=n,\ EI_u/EI_g=1/n^2$

### Q15 (t3-15) · Intermediate · concept

The assumption that the shear stress is uniform across the width $b$ at a given level is most reliable for:

- (a) a shallow, wide rectangle (depth much smaller than width)
- (b) a solid circle, because the chord ends are vertical
- (c) any section, because $\tau=VQ/Ib$ is exact
- (d) a deep, narrow rectangle (depth much greater than width)  ← **correct**

**Why:** $\tau=VQ/Ib$ is really the average over the chord. When $b$ is small compared with the depth over which $Q$ changes, the stress hardly varies across $b$, so the formula is faithful.

- *(a) wrong:* A wide plate-like section has shear and normal stresses that vary appreciably across the width, so the average-over-$b$ assumption is poorest here.
- *(b) wrong:* At the ends of a chord in a circle the boundary is inclined, so the shear there must be tangent to the surface and cannot match the centre value.
- *(c) wrong:* The formula is an average over the width, derived by equilibrium of a slice; it is accurate only when the stress does not vary much across $b$.

*Reference:* average over the chord

### Q16 (t3-16) · Exam challenge · numerical

A Π-section (plate 80 × 10 on two legs 10 × 40) has its neutral axis 32.5 mm above the bottom and $I=363\,333$ mm⁴. With $V=70$ N, the shear stress at the neutral axis, where the section is the two legs together, is:

- (a) 0.203 MPa
- (b) 0.0963 MPa
- (c) 0.102 MPa  ← **correct**
- (d) 0.0254 MPa

**Why:** Area below the neutral axis: two legs, $2(10)(32.5)=650$ mm², centroid 16.25 mm from the axis, so $Q=10\,562.5$ mm³ (the part above gives the same). $\tau=\dfrac{70(10\,562.5)}{363\,333(20)}=0.102$ MPa. At the leg–plate junction the stress is 0.0963 MPa on the leg side and 0.0241 MPa on the plate side.

- *(a) wrong:* Only one leg's width (10 mm) was used. At the neutral axis the section is cut by **both** legs, so $b=2\times10=20$ mm.
- *(b) wrong:* That uses the junction value $Q=10\,000$ mm³. At the neutral axis $Q$ is $10\,562.5$ mm³ (two legs from 0 to 32.5 mm).
- *(d) wrong:* The width at the neutral axis is the two legs (20 mm), not the 80 mm plate.

*Reference:* $b=\sum$ widths cut at that level

### Q17 (t3-17) · Exam challenge · concept

Why is applying $\tau=VQ/(Ib)$ with a chord of $b=150$ mm deep inside a thin I-beam flange questionable?

- (a) Because $Q$ cannot be computed for a flange
- (b) Because the flange carries no bending stress
- (c) The chord is much longer than the flange is thick, and the dominant shear in a flange is horizontal, flowing in the plane of the flange, so a uniform vertical $\tau$ across the chord is a poor model  ← **correct**
- (d) Because the formula needs the web width $b=20$ mm everywhere

**Why:** A vertical shear stress in a thin flange must vanish at both faces, so it is small. The formula's 'uniform across $b$' assumption is least valid where the chord is much longer than the thickness. In a flange the significant shear is horizontal (out to the tips).

- *(a) wrong:* $Q$ can be computed for any level. The issue is the assumed stress distribution, not the arithmetic.
- *(b) wrong:* The flanges carry most of the bending stress (about 88% of $I$).
- *(d) wrong:* The formula uses the width at the level considered; in the flange that is the flange width. The concern is whether uniformity across that width is realistic.

*Reference:* limits of the average-over-b assumption

### Q18 (t3-18) · Advanced · concept

In the derivation of $\tau=VQ/(Ib)$ from the equilibrium of a slice of length $dx$, which step introduces the shear force $V$?

- (a) Using $dM/dx=V$ after writing $\tau b\,dx=(dM/I)\,Q$  ← **correct**
- (b) Computing the force on the left face as $MQ/I$
- (c) Setting the area of the cut face equal to $b\,dx$
- (d) Evaluating $Q$ as $A'\bar y'$

**Why:** Force on the left face $=MQ/I$, on the right face $=(M+dM)Q/I$. Their difference $dM\,Q/I$ is carried by the shear on the cut face, $\tau b\,dx$. Dividing by $b\,dx$ and writing $dM/dx=V$ gives $\tau=VQ/(Ib)$.

- *(b) wrong:* That step gives the bending force on the area above the cut; $V$ has not appeared yet.
- *(c) wrong:* That step introduces the width $b$, which is the tangential area resisting the slide.
- *(d) wrong:* $Q$ is a geometric property of the section; it does not involve $V$.

*Reference:* $\tau b\,dx=\dfrac{dM}{I}Q$

### Q19 (t3-19) · Intermediate · numerical

At the junction between an I-beam's flange (150 mm wide) and its web (20 mm wide), $Q$ is the same on both sides. The ratio of the shear stress on the web side to that on the flange side is:

- (a) 1.0
- (b) 0.133
- (c) 3.75
- (d) 7.5  ← **correct**

**Why:** $\tau=\dfrac{VQ}{Ib}$ with the same $V$, $I$ and $Q$ gives $\dfrac{\tau_{web}}{\tau_{flange}}=\dfrac{b_{flange}}{b_{web}}=\dfrac{150}{20}=7.5$.

- *(a) wrong:* The stress is not continuous at the junction; the shear **flow** is. Different widths give different stresses.
- *(b) wrong:* That is $20/150$, the inverse. The narrower web carries the larger stress.
- *(c) wrong:* The ratio is $150/20=7.5$; a factor of 3.75 would result from taking only half the flange width.

*Reference:* $\tau_1b_1=\tau_2b_2$ for equal $Q$

### Q20 (t3-20) · Advanced · concept

Complementary shear, $\tau_{xy}=\tau_{yx}$, follows from:

- (a) force equilibrium in the $x$ direction
- (b) Hooke's law for shear, $\tau=G\gamma$
- (c) moment equilibrium of a small element, since the couple formed by the shear on one pair of faces must be balanced by the couple on the other pair  ← **correct**
- (d) the assumption that the material is isotropic

**Why:** Take moments about the centre of an element $dx\times dy$ of thickness $t$: $\tau_{xy}t\,dy\,dx-\tau_{yx}t\,dx\,dy=0$, so $\tau_{xy}=\tau_{yx}$. This is why a free surface (no horizontal shear) also has no vertical shear.

- *(a) wrong:* Force equilibrium gives the relation between normal stresses and shear on opposite faces of the element, not the equality of the two shears.
- *(b) wrong:* Hooke's law relates stress to strain; the equality is a statement of equilibrium and holds for any material.
- *(d) wrong:* Isotropy is not needed. An element cannot spin, so the two shears must be equal whatever the material.

*Reference:* $\tau_{xy}=\tau_{yx}$


---

# Module 4. Curvature and Deflection of Beams

*EI y″ = M, integration, Macaulay's method, standard results and validity of the small-slope theory*

**Aim.** Obtain slope and deflection by integrating the moment equation, use Macaulay's brackets for several loads, recall the standard results, and judge when small-slope and no-shear theory is justified.

## Curvature and the deflection equation

The **exact curvature** of a curve $y(x)$ follows from the osculating circle $(x-a)^2+(y-b)^2=R^2$ (differentiate twice, eliminate $a$ and $b$) or from $\kappa=d\varphi/ds$ with $\tan\varphi=y'$:

$$\frac1R=\frac{y''}{\left[1+(y')^2\right]^{3/2}}$$

It is pure geometry and involves no $E$. For small slopes $(y')^2\ll1$ the bracket tends to 1 and $1/R\approx y''$. The error from using $y''$ is $(1+y'^2)^{3/2}-1$: 1.5% at slope 0.1, 13.8% at 0.3, 39.8% at 0.5.

Combining with the flexure formula $M/I=E/R$:

$$EI\,y''=M(x)\quad(y\text{ upward, sagging positive})$$

If hogging is taken positive, $EI\,y''=-M_h$: the sign convention of $M$ must match the direction of $y$. Differentiating: $EI\,y'''=V$ and $EI\,y''''=-q$.

## Integration and boundary conditions

Two integrations give two constants per region.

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
:::

## Standard results

| Case | Result |
|---|---|
| UDL, simply supported | $y_{mid}=\dfrac{5wL^4}{384EI}$, $\theta_A=\dfrac{wL^3}{24EI}$ |
| Triangular load (0 at A, $w$ at B) | $\theta_A=\dfrac{7wL^3}{360EI}$, $\theta_B=\dfrac{wL^3}{45EI}$ (maximum), $y_{max}$ at $x=0.519L$ |
| Cantilever, tip load | $y=\dfrac{Pl^3}{3EI}$ |
| Cantilever, tip moment | $\theta=\dfrac{M_0l}{EI}$, $y=\dfrac{M_0l^2}{2EI}$ |

For the triangular load $y(x)=\dfrac{q_0x}{360EIl}(10l^2x^2-3x^4-7l^4)$. The maximum deflection is not at midspan: the load is not symmetric, so $y'=0$ at $x=l\sqrt{1-\sqrt{8/15}}$, toward the heavier end.

**Trapezoidal load** (200 N/m flat over the first 1 m, then rising to 600 N/m at B, span 4 m): treat it as a 200 N/m UDL on the whole span plus a ramp starting at $x=1$ m, $EI\,y''=550x-100x^2-\tfrac{200}{9}\langle x-1\rangle^3$. Then $\theta_B=950.8/EI$ and the ratio of midspan deflection to the deflection at 1 m is 1.448.

:::warning Read the load carefully
Treating the extra load as a triangle over the **whole** span would give a different ratio (1.435). Decompose from the figure.
:::

## Tip moment, rigid arm, validity

A tip moment gives $M=-M_0$ everywhere: constant curvature, a circular arc of radius $EI/M_0$. A **rigid arm** of length $a$ beyond the tip tilts with the tip: far-end deflection $=y_{tip}+\theta_{tip}a=\dfrac{M_0l}{EI}\left(\dfrac l2+a\right)$, which for $a=l$ is $\dfrac{3M_0l^2}{2EI}$ (small-angle $\tan\theta\approx\theta$; 3.1% error even at 0.3 rad). It works equally for a flexible arm carrying **no moment**: $M=0\Rightarrow y''=0$, a straight tangent.

**Superposition** holds when the response is linear: linear elastic material, small deflections, supports unchanged. It fails with a large axial compressive force because $M=M_{transverse}+Py$ depends on the deflection itself.

**Shear deflection.** For a rectangular cantilever, $\dfrac{\delta_s}{\delta_b}=\dfrac{\kappa}{4}\dfrac EG\left(\dfrac Dl\right)^2=0.78\left(\dfrac Dl\right)^2$: 3.1% for $l/D=5$, 0.78% for 10, 0.195% for 20. Ignore shear deflection beyond $l/D\approx10$; for deep short beams use Timoshenko theory.

## Formula cards

- **Deflection equation:** $EI\,y''=M(x)$
- **Exact curvature:** $\dfrac1R=\dfrac{y''}{[1+(y')^2]^{3/2}}$
- **UDL, simply supported:** $y_{mid}=\dfrac{5wL^4}{384EI},\ \theta_A=\dfrac{wL^3}{24EI}$
- **Triangular load:** $\theta_B=\dfrac{wL^3}{45EI}$ — at the heavier end; y_max at 0.519 L
- **Tip moment, rigid arm a:** $\delta=\dfrac{M_0l}{EI}\left(\dfrac l2+a\right)$
- **Shear deflection ratio:** $\dfrac{\delta_s}{\delta_b}\approx0.78\left(\dfrac Dl\right)^2$

## Memorise cold

- EI y″ = M with sagging positive and y up
- Fixed: y = y′ = 0; pin: y = 0; symmetric midspan: y′ = 0
- n regions → 2n constants; Macaulay → 2
- Triangular load: max slope at the heavier end, max deflection at 0.519 L
- Force moved sideways: add a couple F × offset
- Superposition needs linearity (fails with large axial compression)

## Questions (20)

### Q1 (t4-01) · Basic · recall

With $y$ measured upward and sagging bending moment positive, the differential equation of the deflection curve of a beam of flexural rigidity $EI$ is:

- (a) $EI\,\dfrac{dy}{dx}=M(x)$
- (b) $EI\,\dfrac{d^2y}{dx^2}=V(x)$
- (c) $EI\,\dfrac{d^4y}{dx^4}=M(x)$
- (d) $EI\,\dfrac{d^2y}{dx^2}=M(x)$  ← **correct**

**Why:** From the flexure formula $M/I=E/R$ and the small-slope curvature $1/R\approx y''$: $EI\,y''=M$. Differentiating gives $EI\,y'''=V$ and $EI\,y''''=-q$.

- *(a) wrong:* The slope $dy/dx$ is the first integral of the curvature; the moment is proportional to the **curvature** $y''$.
- *(b) wrong:* The shear force is related to the **third** derivative: $EI\,y'''=V$.
- *(c) wrong:* The fourth derivative corresponds to the load: $EI\,y''''=q$.

*Reference:* $EI\,y''=M$

### Q2 (t4-02) · Intermediate · concept

Which pair of boundary conditions applies at a **fixed** (built-in) end of a beam?

- (a) zero deflection and zero bending moment
- (b) zero deflection and zero slope  ← **correct**
- (c) zero slope only
- (d) zero deflection only

**Why:** A fixed end holds the beam against both translation and rotation: $y=0$ and $y'=0$. A pin or roller gives $y=0$ only. At midspan of a symmetric beam under symmetric load $y'=0$ by symmetry.

- *(a) wrong:* That is a **pin or roller**: free to rotate, so there is no moment, but deflection is prevented.
- *(c) wrong:* A fixed end also prevents deflection, so $y=0$ as well.
- *(d) wrong:* That is a pin or roller condition. The built-in end also prevents rotation, so $y'=0$.

*Reference:* fixed: $y=y'=0$

### Q3 (t4-03) · Intermediate · concept

The approximation $1/R\approx y''$ is acceptable when:

- (a) the material is linear elastic
- (b) the beam is statically determinate
- (c) the slope is small, $(y')^2\ll1$, because the exact curvature $y''/[1+(y')^2]^{3/2}$ then reduces to $y''$  ← **correct**
- (d) the deflection is much larger than the depth

**Why:** The exact curvature $\dfrac{y''}{[1+(y')^2]^{3/2}}$ is pure geometry. For slopes below about 0.1 the bracket is within 1.5% of 1.

- *(a) wrong:* Linear elasticity is needed for $M=EI/R$, but the approximation concerns the **geometry** of the curve: the exact curvature formula holds for any material.
- *(b) wrong:* Determinacy has no bearing on the curvature approximation.
- *(d) wrong:* That would make the slopes large and the approximation worse.

*Reference:* $\dfrac1R=\dfrac{y''}{[1+(y')^2]^{3/2}}$

### Q4 (t4-04) · Advanced · numerical

By what percentage does the approximation $1/R\approx y''$ overestimate the exact curvature where the slope is $y'=0.3$?

- (a) 13.8%  ← **correct**
- (b) 9.0%
- (c) 30%
- (d) 1.5%

**Why:** Approximate/exact $=(1+y'^2)^{3/2}=(1.09)^{1.5}=1.138$, so the error is 13.8%. At $y'=0.1$ it is 1.5% and at 0.5 it is 39.8%.

- *(b) wrong:* That is $(y')^2$ as a percentage. The exact bracket is raised to the power $3/2$: $(1+0.09)^{3/2}=1.138$.
- *(c) wrong:* That equates the percentage error with the slope itself. The error is $(1+y'^2)^{3/2}-1$.
- *(d) wrong:* That is the error at $y'=0.1$, not 0.3.

*Reference:* $(1+y'^2)^{3/2}$

### Q5 (t4-05) · Intermediate · numerical

A simply supported beam of span 4 m carries a UDL of 10 kN/m. Its section is 100 × 200 mm (deep side vertical) and $E=200$ GPa. The midspan deflection is:

- (a) 0.50 mm
- (b) 2.50 mm  ← **correct**
- (c) 20.00 mm
- (d) 24.00 mm

**Why:** $I=\dfrac{100(200)^3}{12}=6.667\times10^7$ mm⁴, $EI=1.3333\times10^{13}$ N·mm², and $y_{mid}=\dfrac{5wL^4}{384EI}=\dfrac{5(10)(4000)^4}{384(1.3333\times10^{13})}=2.50$ mm. Span/deflection $=1600$.

- *(a) wrong:* The factor 5 in $5wL^4/384EI$ was dropped.
- *(c) wrong:* The denominator 48 belongs to the central point load result $PL^3/48EI$; for a UDL it is 384.
- *(d) wrong:* $wL^4/8EI$ is the tip deflection of a **cantilever** under a UDL, not a simply supported beam.

*Reference:* $y_{mid}=\dfrac{5wL^4}{384EI}$

### Q6 (t4-06) · Intermediate · numerical

For the beam in the previous question the slope at the support is:

- (a) 0.0080 rad
- (b) 0.0030 rad
- (c) 0.0010 rad
- (d) 0.0020 rad  ← **correct**

**Why:** Integrating $EI\,y''=\tfrac{wl}2x-\tfrac w2x^2$ with $y(0)=y(l)=0$ gives $C_1=-wl^3/24$, so $\theta_A=-\dfrac{wl^3}{24EI}$, magnitude 0.0020 rad. This small slope justifies the small-slope theory.

- *(a) wrong:* $wL^3/6EI$ is the tip slope of a **cantilever** under a UDL, not the support slope of a simply supported beam.
- *(b) wrong:* $PL^2/16EI$ is the support slope for a **central point load** $P$. Substituting $P=wL$ treats the UDL as a point load at midspan.
- *(c) wrong:* The factor 48 belongs to the central point load deflection $PL^3/48EI$; it has no meaning for the slope under a UDL.

*Reference:* $\theta_A=\dfrac{wL^3}{24EI}$

### Q7 (t4-07) · Advanced · concept

A simply supported beam carries a load that rises linearly from zero at A to a maximum at B. The point of maximum deflection is:

- (a) not at midspan, but at about $0.519\,L$ from A, shifted toward the heavier end B  ← **correct**
- (b) exactly at midspan, because the supports are symmetric
- (c) at about $0.481\,L$ from A, shifted toward the lighter end
- (d) at support B, where the load is greatest

**Why:** Setting $y'=0$ in the triangular-load solution gives $15u^2-30u+7=0$ with $u=x^2/L^2$, whose root below 1 is $u=1-\sqrt{8/15}$, so $x=0.519L$. At midspan the slope is still $-0.0012\,q_0L^3/EI$.

- *(b) wrong:* The **supports** are symmetric, the **load** is not. The deflected shape is not symmetric about midspan.
- *(c) wrong:* The maximum shifts toward the **heavier** end, where more load sits.
- *(d) wrong:* Deflection is zero at a support. The maximum is where the slope is zero, inside the span.

*Reference:* $y'=0\Rightarrow x=0.519L$

### Q8 (t4-08) · Exam challenge · numerical

A simply supported beam of span $L$ carries a load rising from zero at A to $w$ per unit length at B. The slope of largest magnitude is:

- (a) $\dfrac{wL^3}{45EI}$ at A
- (b) $\dfrac{7wL^3}{360EI}$ at B
- (c) $\dfrac{wL^3}{45EI}$ at B  ← **correct**
- (d) $\dfrac{wL^3}{24EI}$ at B

**Why:** With $M=\dfrac{wL}6x-\dfrac{w}{6L}x^3$: $EI\,\theta=\dfrac{wL}{12}x^2-\dfrac{w}{24L}x^4+C_1$ and $y(L)=0$ gives $C_1=-\dfrac{7wL^3}{360}$. So $\theta_A=-\dfrac{7wL^3}{360EI}$ and $\theta_B=+\dfrac{wL^3}{45EI}$, larger at the heavier end.

- *(a) wrong:* The value is right but the end is wrong. The heavier end B rotates more: $\theta_B=8wL^3/360EI$ against $\theta_A=7wL^3/360EI$.
- *(b) wrong:* $7wL^3/360EI$ is the slope at **A**. At B the slope is $8wL^3/360EI=wL^3/45EI$.
- *(d) wrong:* $wL^3/24EI$ is the UDL result with total load $wL$. The triangular load is only half as heavy and unsymmetric.

*Reference:* $\theta_B=\dfrac{wL^3}{45EI}$

### Q9 (t4-09) · Advanced · numerical

A cantilever with $EI=1.3333\times10^{13}$ N·mm² and length 1 m carries a hogging couple of 5 kN·m at its free end. The tip slope has magnitude:

- (a) 1.875×10⁻⁴ rad
- (b) 7.50×10⁻⁴ rad
- (c) 3.75×10⁻⁴ rad  ← **correct**
- (d) 1.250×10⁻⁴ rad

**Why:** $M=-M_0$ everywhere, so $EI\,y'=-M_0x$ and the tip slope is $M_0l/EI=\dfrac{5\times10^6(1000)}{1.3333\times10^{13}}=3.750e-04$ rad. The beam bends into a circular arc of radius $EI/M_0$.

- *(a) wrong:* That divides by 2, as for the tip **deflection** $M_0l^2/2EI$. The slope is $M_0l/EI$.
- *(b) wrong:* Doubling the answer corresponds to no standard cantilever result; with constant moment the slope grows linearly to $M_0l/EI$.
- *(d) wrong:* $M_0l/3EI$ is the end slope in a different problem (a simply supported beam with an end couple).

*Reference:* $\theta=\dfrac{M_0l}{EI},\ y=\dfrac{M_0l^2}{2EI}$

### Q10 (t4-10) · Advanced · numerical

For the cantilever of the previous question, a rigid arm of length 1 m continues from the tip. The deflection of the far end of the arm is:

- (a) 0.5625 mm  ← **correct**
- (b) 0.1875 mm
- (c) 0.3750 mm
- (d) 0.2813 mm

**Why:** $y_{tip}=\dfrac{M_0l^2}{2EI}=0.1875$ mm and $\theta_{tip}=\dfrac{M_0l}{EI}=3.750e-04$ rad. The arm adds $\theta_{tip}\,l=0.3750$ mm, so $\delta=\dfrac{3M_0l^2}{2EI}=0.5625$ mm (small-angle assumption $\tan\theta\approx\theta$).

- *(b) wrong:* That is the deflection of the cantilever tip alone. The rigid arm rotates with the tip and adds a further $\theta_{tip}\,l$.
- *(c) wrong:* The arm adds $\theta l=M_0l^2/EI=2y_{tip}$, so the total is $y_{tip}+2y_{tip}=3y_{tip}$, not $2y_{tip}$.
- *(d) wrong:* Taking the arm's contribution as half its length (as if its tilt acted at its midpoint) is wrong: a rigid arm tilts as a whole, so its far end moves $\theta l$.

*Reference:* $\delta=\dfrac{3M_0l^2}{2EI}$

### Q11 (t4-11) · Advanced · concept

The 'rigid arm' result for the deflection of the far end would be unchanged if the extension beyond the tip were flexible instead, provided that:

- (a) the extension has the same $EI$ as the cantilever
- (b) the extension is shorter than the cantilever
- (c) the tip slope is zero
- (d) the extension carries no bending moment, so it stays straight along the tangent at the tip  ← **correct**

**Why:** Beyond the tip, $M=0$ so $y''=M/EI=0$: the extension is a straight line continuing at the tip's slope. Far-end deflection is $y_{tip}+\theta_{tip}\,l$ either way. Rigidity matters only if the arm itself carries load.

- *(a) wrong:* Its stiffness does not matter if the moment in it is zero; with zero moment it is straight whatever its $EI$.
- *(b) wrong:* Length does not matter either; the far end simply lies along the straight tangent.
- *(c) wrong:* The tip slope is not zero: it is the very quantity that tilts the arm.

*Reference:* M = 0 ⇒ straight

### Q12 (t4-12) · Advanced · concept

In Macaulay's method, a UDL $w$ that starts at $x=a$ and runs to the end of the span contributes which term to the bending moment expression $M(x)$ (sagging positive)?

- (a) $-w\langle x-a\rangle$
- (b) $-\dfrac{w}{2}\langle x-a\rangle^{2}$  ← **correct**
- (c) $-\dfrac{w}{6}\langle x-a\rangle^{3}$
- (d) $+\dfrac{w}{2}\langle x-a\rangle^{2}$

**Why:** The load on the left of a section is $w(x-a)$ acting at $(x-a)/2$ from the section, so its moment is $-\dfrac w2(x-a)^2$. The bracket $\langle x-a\rangle$ is zero for $x<a$, which lets one expression cover the whole beam.

- *(a) wrong:* That is the term for a **point load** $w$ at $x=a$. A distributed load gives a squared term because its resultant and lever arm both grow with $x-a$.
- *(c) wrong:* A cubic term arises from a **linearly varying** load, one degree higher.
- *(d) wrong:* The magnitude is right but the sign is not: a downward load reduces the sagging moment of the left-hand forces.

*Reference:* $\langle x-a\rangle^n$

### Q13 (t4-13) · Advanced · concept

A clockwise couple $M_0$ is applied at $x=a$ of a simply supported beam. In the Macaulay expression for $EI\,y''$ (sagging positive) it appears as:

- (a) $+M_0\langle x-a\rangle^{1}$
- (b) $+M_0\langle x-a\rangle^{0}$  ← **correct**
- (c) $-M_0\langle x-a\rangle^{0}$
- (d) $+\dfrac{M_0}{2}\langle x-a\rangle^{2}$

**Why:** A couple makes $M$ jump by $+M_0$ (clockwise) and then stay constant, so its Macaulay term has power zero: $\langle x-a\rangle^0=0$ before $a$ and $1$ after. On integrating it becomes $M_0\langle x-a\rangle$ in the slope and $\tfrac{M_0}{2}\langle x-a\rangle^2$ in the deflection.

- *(a) wrong:* A first-power term would increase linearly with $x$, which is the signature of a force, not a couple.
- *(c) wrong:* The power is right but the sign is reversed: a clockwise couple on the left of a section adds to the sagging moment.
- *(d) wrong:* A squared term belongs to a uniformly distributed load.

*Reference:* $M_0\langle x-a\rangle^0$

### Q14 (t4-14) · Advanced · apply

A 50 kN downward load acts at a point D on a bracket fixed to a beam at C, with D 0.5 m horizontally to the left of C. For the beam analysis this load is equivalent to:

- (a) a 50 kN downward load at C only
- (b) a 50 kN downward load at C together with a 25 kN·m clockwise couple
- (c) a 50 kN downward load at C together with a 25 kN·m counter-clockwise couple  ← **correct**
- (d) a 25 kN downward load at C together with a 50 kN·m couple

**Why:** Replacing a force by a force at another point requires adding the moment of the original force about the new point: $50\times0.5=25$ kN·m, anticlockwise for a load to the left of C. In Macaulay terms: $-50\langle x-2\rangle-25\langle x-2\rangle^0$.

- *(a) wrong:* Moving a force sideways to C adds a moment equal to the force times the offset: $50\times0.5=25$ kN·m.
- *(b) wrong:* A downward force to the **left** of C turns the beam anticlockwise about C, so the added couple is counter-clockwise.
- *(d) wrong:* The force is unchanged by the transfer (50 kN) and the couple is force × offset (25 kN·m); the two numbers were swapped.

*Reference:* force + couple at the new point

### Q15 (t4-15) · Exam challenge · higher

A simply supported beam of span 4 m carries 200 N/m over its whole length plus an additional load rising from zero at $x=1$ m to 400 N/m at $x=4$ m. The ratio of the midspan deflection to the deflection at $x=1$ m is closest to:

- (a) 1.45  ← **correct**
- (b) 0.69, the deflection at 1 m divided by the midspan deflection
- (c) 1.00
- (d) 2.00

**Why:** Reactions: $R_A=550$ N, $R_B=850$ N. $EI\,y''=550x-100x^2-\tfrac{200}{9}\langle x-1\rangle^3$. Integrating with $y(0)=y(4)=0$ gives $EI\,y_{mid}=-1132.8$ and $EI\,y(1)=-782.5$, so the ratio is 1.448. (The slope at B is $950.8/EI$.)

- *(b) wrong:* That is the inverse ratio. The midspan deflection is the larger, so the stated ratio is greater than 1.
- *(c) wrong:* The deflections differ: the beam is stiffest near the support, so the deflection at 1 m is much smaller than at midspan.
- *(d) wrong:* A ratio of 2 would come from a deflection roughly proportional to $x$, which is not the case for a curve built from cubic and quartic terms.

*Reference:* $\langle x-1\rangle^3$ for a ramp starting at C

### Q16 (t4-16) · Advanced · concept

The deflections produced by separate loads on a beam can be added (superposition) only if:

- (a) the loads act at the same point
- (b) the beam is statically determinate
- (c) the material is linear elastic, deflections and slopes are small, and the supports and contact conditions do not change with load  ← **correct**
- (d) the beam carries a large axial compressive force

**Why:** Linearity of the governing equations is what permits adding responses. A beam-column breaks it: $M=M_{transverse}+Py(x)$ and the deflection grows without bound as $P$ approaches the Euler load.

- *(a) wrong:* Superposition works for loads at different points; that is its main use.
- *(b) wrong:* Superposition applies to indeterminate beams as well, as long as the response is linear.
- *(d) wrong:* An axial force adds a moment $Py$ that depends on the deflection itself, so the response becomes **nonlinear**; superposition fails.

*Reference:* superposition ⇔ linearity

### Q17 (t4-17) · Advanced · numerical

For a rectangular cantilever with a tip load, the shear deflection divided by the bending deflection is approximately $0.78\,(D/l)^2$. For a beam with $l/D=10$ the shear deflection is:

- (a) 7.8% of the bending deflection
- (b) 0.078% of the bending deflection
- (c) 3.1% of the bending deflection
- (d) 0.78% of the bending deflection  ← **correct**

**Why:** $\delta_b=\dfrac{4Pl^3}{EAD^2}$ and $\delta_s=\dfrac{\kappa Pl}{GA}$ with $\kappa=\tfrac65$ and $E/G=2.6$ give $\delta_s/\delta_b=0.78(D/l)^2$. For $l/D=5,10,20$ this is 3.1%, 0.78% and 0.195%. Beyond $l/D\approx10$ shear deflection can be ignored; below 5 a Timoshenko theory is needed.

- *(a) wrong:* The ratio varies as $(D/l)^2$, not $D/l$: $0.78\times0.1=7.8\%$ would be the first-power result.
- *(b) wrong:* That divides by a further factor of 10; $0.78\times(0.1)^2=0.0078$, that is 0.78%.
- *(c) wrong:* That is the value for $l/D=5$; the problem has $l/D=10$.

*Reference:* $\dfrac{\delta_s}{\delta_b}=0.78\left(\dfrac Dl\right)^2$

### Q18 (t4-18) · Advanced · numerical

A beam is integrated separately in three regions (for example a simply supported beam with two interior point loads). How many integration constants arise, and how many conditions are needed?

- (a) 6 constants; 2 support conditions plus continuity of $y$ and $y'$ at each of the 2 interfaces make 6  ← **correct**
- (b) 3 constants; one per region
- (c) 4 constants; 2 supports plus 2 interfaces
- (d) 2 constants, because only the supports matter

**Why:** $n$ regions give $2n=6$ constants. Conditions: $y=0$ at the two supports (2) plus continuity of $y$ and $y'$ at each of 2 interfaces (4): 6. Macaulay's method writes one expression with singularity terms and leaves only two constants.

- *(b) wrong:* Each region needs **two** integrations of $EI\,y''=M$, giving two constants per region.
- *(c) wrong:* Each interface needs **two** continuity conditions (deflection and slope), not one.
- *(d) wrong:* That is the count for a single expression, as with Macaulay's method. Region-by-region integration produces $2n$ constants.

*Reference:* constants = 2n

### Q19 (t4-19) · Exam challenge · higher

A load that increases linearly from zero at $x=a$ with slope $k$ (per unit length) contributes $-\dfrac{k}{6}\langle x-a\rangle^3$ to $M$. Integrating twice more, what is its contribution to $EI\,y$?

- (a) $-\dfrac{k}{24}\langle x-a\rangle^{4}$
- (b) $-\dfrac{k}{6}\langle x-a\rangle^{3}$
- (c) $-\dfrac{k}{720}\langle x-a\rangle^{6}$
- (d) $-\dfrac{k}{120}\langle x-a\rangle^{5}$  ← **correct**

**Why:** $\int-\dfrac k6 u^3\,du=-\dfrac k{24}u^4$ and $\int-\dfrac k{24}u^4\,du=-\dfrac k{120}u^5$ with $u=x-a$. Every singularity term integrates like an ordinary power; the constant of integration is the same on both sides of $a$.

- *(a) wrong:* That is the contribution to the **slope** $EI\,y'$, after only one integration.
- *(b) wrong:* That is the moment itself; no integration has been done.
- *(c) wrong:* That integrates **three** times. Two integrations of a cubic give a fifth-power term.

*Reference:* $\int u^n=\dfrac{u^{n+1}}{n+1}$

### Q20 (t4-20) · Intermediate · concept

If hogging bending moment $M_h$ is taken as positive instead of sagging, with $y$ still measured upward, the deflection equation becomes:

- (a) $EI\,y''=+M_h$
- (b) $EI\,y''=-M_h$  ← **correct**
- (c) $EI\,y'=-M_h$
- (d) $EI\,y''=-M_h/I$

**Why:** A sagging beam is concave up ($y''>0$) with $M>0$. With $M_h=-M$ the same physics reads $EI\,y''=-M_h$. Whichever convention is used, a quick check is the shape: positive curvature = sagging.

- *(a) wrong:* That would make a hogging (convex-up, $y''<0$) beam have $y''>0$. The sign convention of $M$ must match the direction of $y$.
- *(c) wrong:* The moment is related to the **curvature** $y''$, not the slope.
- *(d) wrong:* $EI$ already contains $I$; dividing by it again makes the units wrong.

*Reference:* sign convention must match y


---

# Module 5. Torsion of Circular Shafts

*Torsion formula, shear distribution, stepped and hollow shafts, power transmission*

**Aim.** Derive and apply T/J = τ/r = Gθ/l, analyse stepped and hollow shafts, and size shafts for a given power and speed.

## Assumptions and kinematics

A shaft of length $l$ fixed at $x=0$ is twisted by a torque $T$ (a twisting moment) at the free end.

**Assumptions:** (1) the angle of twist varies linearly along the length, $\theta(0)=0$, $\theta(l)=\theta_0$; (2) the **rate of twist** $k=d\theta/dx$ is constant; (3) plane sections remain plane; (4) there is **no warping** (out-of-plane deformation); (5) Hooke's law holds (elastic region); (6) the material is homogeneous.

Warping is always zero for a **circular** section (axial symmetry) and present for non-circular sections, which is why the elementary formulas are for circular shafts only.

**Kinematics.** $\theta=a_0+a_1x$ with $a_0=0$ and $a_1=\theta_0/l$. Two sections $dx$ apart rotate relative to each other by $d\theta$; a point at radius $r$ moves $r\,d\theta$, so

$$\gamma=r\frac{d\theta}{dx},\qquad \tau=G\gamma=Gr\frac{d\theta}{dx}$$

Shear strain and stress grow linearly with radius: zero on the axis, maximum at the surface.

## The torsion formula

Equilibrium requires the moment of the shear stresses to equal $T$. With $dA=r\,d\beta\,dr$:

$$T=\iint\tau\,r\,dA=G\frac{d\theta}{dx}\int_0^{2\pi}\!\!\int_0^Rr^3\,dr\,d\beta=G\frac{d\theta}{dx}\cdot\frac{\pi R^4}{2}$$

so with the **polar moment of area** $J=\dfrac{\pi R^4}{2}=\dfrac{\pi D^4}{32}$:

$$\boxed{\frac TJ=\frac\tau r=\frac{G\theta}{l}=G\frac{d\theta}{dx}}$$

- $\tau_{max}=\dfrac{TR}{J}=\dfrac{16T}{\pi D^3}$ at the surface.
- $\theta=\dfrac{TL}{GJ}$; **torsional stiffness** $K_T=\dfrac{T}{\theta}=\dfrac{GJ}{L}$ (compare axial stiffness $P/\delta$).
- Doubling $D$: torque capacity $\times8$ ($\propto D^3$), stiffness $\times16$ ($\propto D^4$), twist angle $\times\tfrac1{16}$ at the same torque.

:::example Solid shaft
$D=100$ mm, $L=300$ mm, $T=2$ kN·m, $G=72$ GPa: $J=9.817\times10^6$ mm⁴, $\tau_{max}=10.19$ MPa, $\tau(25\text{ mm})=5.09$ MPa, $\theta=\dfrac{2\times10^6(300)}{72\,000(J)}=8.49\times10^{-4}$ rad.
:::

## Stepped shafts and hollow shafts

**Stepped shaft.** Each uniform segment has its own $J$ and internal torque; the twists of segments in series **add**: $\theta=\sum\dfrac{T_il_i}{GJ_i}$.

:::example Two segments
Segment 1: $d=100$ mm, $l=250$ mm, $T=50$ N·m; segment 2: $d=50$ mm, $l=300$ mm, $T=100$ N·m; $G=72$ GPa. $\theta_1=1.77\times10^{-5}$ rad and $\theta_2=6.79\times10^{-4}$ rad, so $\theta=6.97\times10^{-4}$ rad. The thin segment has the larger stress (4.07 against 0.255 MPa) since $\tau\propto T/d^3$.
:::

**Hollow shaft** of diameters $D$ and $d=kD$ against a solid shaft of diameter $D$:

$$\frac{W_h}{W_s}=1-k^2,\qquad \frac{T_h}{T_s}=\frac{K_h}{K_s}=1-k^4\ \ (\text{same }\tau_{max})$$

For $k=0.6$: weight $0.64$, torque and stiffness $0.87$, so torque per unit weight is $1.36$ times larger. Material near the axis carries little stress ($\tau\propto r$) and contributes little to $J\propto D^4$.

## Power transmission and design

$P=T\omega$ with $\omega=\dfrac{2\pi N}{60}$ ($N$ in rpm), so

$$T=\frac{60\,P}{2\pi N}$$

**Design example (end-semester).** 50 kW at 120 rpm: $T_{mean}=3979$ N·m; the maximum torque is 20% larger, $T_{max}=4775$ N·m; with $\tau_{allow}=65$ MPa,

$$d^3=\frac{16T_{max}}{\pi\tau}=3.74\times10^5\ \text{mm}^3\ \Rightarrow\ d=72.1\ \text{mm}$$

and for $L=2.5$ m, $G=80$ GPa: $\theta=0.0564$ rad $=3.23^\circ$.

**Hollow tube versus solid shaft.** For a tube of $D=100$, $d=80$ mm at $\tau_{max}=50$ MPa: $J=5.796\times10^6$ mm⁴, $T=5.80$ kN·m, twist over 2.5 m ($G=28$ GPa) $5.12^\circ$; the equivalent solid shaft has $d=83.9$ mm and the tube weighs $0.511$ of it.

:::warning Units
Torque in N·mm (1 kN·m = $10^6$ N·mm), $J$ in mm⁴, $G$ in N/mm² (GPa × 1000), twist in **radians**.
:::

## Formula cards

- **Torsion formula:** $\dfrac TJ=\dfrac\tau r=\dfrac{G\theta}{l}$
- **Polar moment (solid):** $J=\dfrac{\pi D^4}{32}$
- **Maximum shear stress:** $\tau_{max}=\dfrac{16T}{\pi D^3}$
- **Hollow vs solid:** $\dfrac{W_h}{W_s}=1-k^2,\ \dfrac{T_h}{T_s}=1-k^4$
- **Power:** $T=\dfrac{60P}{2\pi N}$

## Memorise cold

- τ grows linearly with r: zero at the axis, max at the surface
- θ = TL/GJ; stiffness GJ/L
- J = πD⁴/32; T ∝ D³, stiffness ∝ D⁴
- Stepped shafts: add twists of segments in series
- Hollow k = d/D: weight 1 − k², torque 1 − k⁴
- No warping ⇒ circular sections only

## Questions (18)

### Q1 (t5-01) · Basic · recall

For a circular shaft of polar moment of area $J$, shear modulus $G$ and length $l$, twisted by a torque $T$, the torsion formula is:

- (a) $\dfrac{T}{J}=\dfrac{\tau}{r}=\dfrac{G\theta}{l}$  ← **correct**
- (b) $\dfrac{T}{I}=\dfrac{\tau}{r}=\dfrac{E\theta}{l}$
- (c) $\dfrac{T}{J}=\dfrac{r}{\tau}=\dfrac{l}{G\theta}$
- (d) $T\,J=\tau\,r=G\,\theta\,l$

**Why:** Geometry gives $\gamma=r\,d\theta/dx$; Hooke's law gives $\tau=Gr\,d\theta/dx$; equilibrium $T=\iint\tau\,r\,dA$ gives $T=G\dfrac{d\theta}{dx}J$. Combining: $T/J=\tau/r=G\theta/l$.

- *(b) wrong:* That uses the **bending** quantities $I$ and $E$. Torsion involves the polar moment $J$ and the shear modulus $G$.
- *(c) wrong:* Inverted. The shear stress grows with $r$, so the ratio is $\tau/r$.
- *(d) wrong:* A product form has the wrong units: $T/J$ is N/mm³, as are $\tau/r$ and $G\theta/l$.

*Reference:* $\dfrac TJ=\dfrac\tau r=\dfrac{G\theta}{l}$

### Q2 (t5-02) · Intermediate · concept

The torsion formula $T/J=\tau/r$ is derived for circular shafts only because:

- (a) only circular sections have a polar moment of area
- (b) only circular shafts obey Hooke's law
- (c) a circular section does not warp: by axial symmetry plane sections remain plane when twisted  ← **correct**
- (d) only circular shafts can carry a torque

**Why:** The assumptions are: linear twist along the length, constant rate of twist, plane sections remain plane, no warping (out-of-plane deformation), Hooke's law, homogeneous material. Warping is always zero for a circular section; for a square or other section it is not.

- *(a) wrong:* Every section has a polar moment of area. What fails for non-circular sections is the assumption of no warping.
- *(b) wrong:* Hooke's law is a material property and has nothing to do with the section shape.
- *(d) wrong:* Non-circular shafts carry torque too, but with a different stress distribution (and warping).

*Reference:* no warping ⇔ circular

### Q3 (t5-03) · Intermediate · concept

In a solid circular shaft under pure torque, the shear stress over the cross-section is:

- (a) zero at the centre and increasing linearly with radius to a maximum at the surface  ← **correct**
- (b) uniform over the cross-section
- (c) greatest at the centre and zero at the surface
- (d) parabolic, greatest at the centre

**Why:** From the kinematics $\gamma=r\,d\theta/dx$, the strain is proportional to $r$. Hooke's law makes the stress proportional to $r$ as well.

- *(b) wrong:* The strain, and hence the stress, increases with distance from the axis: $\tau=Gr\,d\theta/dx$.
- *(c) wrong:* Reversed. The fibres at the centre barely move; those at the surface suffer the largest shear strain.
- *(d) wrong:* A parabolic distribution describes **beam shear** in a rectangle, not torsion.

*Reference:* $\tau=\dfrac{Tr}{J}$

### Q4 (t5-04) · Intermediate · numerical

A solid steel shaft of diameter 100 mm carries a torque of 2 kN·m. The maximum shear stress is:

- (a) 20.37 MPa
- (b) 5.09 MPa
- (c) 0.0102 MPa
- (d) 10.19 MPa  ← **correct**

**Why:** $J=\dfrac{\pi d^4}{32}=9,817,477$ mm⁴, so $\tau_{max}=\dfrac{Tr}{J}=\dfrac{16T}{\pi d^3}=10.19$ MPa. At $r=25$ mm it is 5.09 MPa.

- *(a) wrong:* The second moment $\pi d^4/64$ (used for bending) was used in place of the polar moment $J=\pi d^4/32$.
- *(b) wrong:* That is the shear stress at **half** the radius ($r=25$ mm). The maximum is at the surface, $r=50$ mm.
- *(c) wrong:* The torque was entered as $2\times10^3$ N·mm. One kN·m is $10^6$ N·mm.

*Reference:* $\tau_{max}=\dfrac{16T}{\pi d^3}$

### Q5 (t5-05) · Advanced · numerical

The shaft of the previous question is 300 mm long, fixed at one end, with $G=72$ GPa. The angle of twist of the free end is:

- (a) 1.70×10⁻³ rad
- (b) 0.0486 rad
- (c) 8.49×10⁻⁴ rad  ← **correct**
- (d) 4.24×10⁻⁴ rad

**Why:** $\theta=\dfrac{TL}{GJ}=\dfrac{2\times10^6(300)}{72\,000(9,817,477)}=8.488e-04$ rad $=0.049^\circ$.

- *(a) wrong:* That uses $\pi d^4/64$ instead of the polar moment, doubling the twist.
- *(b) wrong:* That number is the angle in **degrees**; the twist in radians is $8.49\times10^{-4}$.
- *(d) wrong:* That halves the answer, as if the torque were spread over twice the length.

*Reference:* $\theta=\dfrac{TL}{GJ}$

### Q6 (t5-06) · Exam challenge · numerical

A shaft fixed at one end has a 250 mm length of diameter 100 mm carrying an internal torque of 50 N·m, then a 300 mm length of diameter 50 mm carrying 100 N·m in the same sense ($G=72$ GPa). The total twist at the free end is:

- (a) 6.79×10⁻⁴ rad
- (b) 6.97×10⁻⁴ rad  ← **correct**
- (c) 1.77×10⁻⁵ rad
- (d) 3.48×10⁻⁴ rad

**Why:** $\theta_1=\dfrac{T_1l_1}{GJ_1}=1.768e-05$ rad and $\theta_2=\dfrac{T_2l_2}{GJ_2}=6.791e-04$ rad, so $\theta=6.967e-04$ rad. The thin segment dominates because its $J$ is 16 times smaller. Its maximum shear stress is $16T/\pi d^3=4.07$ MPa against 0.255 MPa in the thick segment.

- *(a) wrong:* That is the thin segment alone. The thick segment also twists, although much less ($1.77\times10^{-5}$ rad).
- *(c) wrong:* That is the thick segment alone; the thin segment twists 38 times as much.
- *(d) wrong:* Twist angles of segments in series **add**; they are not averaged.

*Reference:* $\theta=\sum\dfrac{T_il_i}{GJ_i}$

### Q7 (t5-07) · Advanced · concept

In the stepped shaft of the previous question (thick segment carrying 50 N·m, thin segment carrying 100 N·m), the larger maximum shear stress occurs in:

- (a) the thin segment, which carries the larger torque on a much smaller section  ← **correct**
- (b) the thick segment, because it has the larger diameter
- (c) both segments equally, because the same shaft carries the torque
- (d) at the step, where the two diameters meet, by exactly the average of the two

**Why:** $\tau_1=\dfrac{16(50\,000)}{\pi(100)^3}=0.255$ MPa and $\tau_2=\dfrac{16(100\,000)}{\pi(50)^3}=4.07$ MPa. Since $\tau\propto T/d^3$, halving the diameter raises the stress eight-fold at the same torque.

- *(b) wrong:* A larger diameter gives a lower stress for the same torque: $\tau=16T/\pi d^3$.
- *(c) wrong:* The torque and the section differ in the two segments, so the stresses differ: 0.255 MPa and 4.07 MPa.
- *(d) wrong:* Elementary torsion theory gives each segment its own stress; stress concentration at a step is beyond this model and not an average.

*Reference:* $\tau\propto T/d^3$

### Q8 (t5-08) · Intermediate · numerical

A hollow shaft of outer diameter $D$ and inner diameter $d=0.6D$ is compared with a solid shaft of diameter $D$ (same length and material). The weight ratio hollow : solid is:

- (a) 0.36
- (b) 0.64  ← **correct**
- (c) 0.87
- (d) 0.40

**Why:** Weight is proportional to cross-sectional area: $\dfrac{W_h}{W_s}=\dfrac{\pi(D^2-d^2)/4}{\pi D^2/4}=1-k^2=1-0.36=0.64$.

- *(a) wrong:* $k^2=0.36$ is the weight of the **removed** core. The hollow shaft keeps $1-k^2=0.64$.
- *(c) wrong:* $1-k^4=0.87$ is the torque (and stiffness) ratio, not the weight ratio.
- *(d) wrong:* $1-k=0.40$ treats the weight as proportional to the diameter ratio, but weight is proportional to **area**, which varies as the square of the diameter.

*Reference:* $\dfrac{W_h}{W_s}=1-k^2$

### Q9 (t5-09) · Intermediate · numerical

For the hollow shaft with $d=0.6D$ of the previous question, the torque it can carry at the same maximum shear stress, as a fraction of the solid shaft of diameter $D$, is:

- (a) 0.64
- (b) 0.36
- (c) 0.13
- (d) 0.87  ← **correct**

**Why:** $T=\dfrac{\tau J}{D/2}$ with $J_h=\dfrac{\pi(D^4-d^4)}{32}$: $\dfrac{T_h}{T_s}=1-k^4=1-0.1296=0.8704$. Torsional stiffness $GJ/l$ has the same ratio.

- *(a) wrong:* That is the weight ratio $1-k^2$. The torque capacity depends on $J$, which scales with the fourth power of the diameter.
- *(b) wrong:* $k^2$ is the fraction of area removed, not the fraction of torque retained.
- *(c) wrong:* $k^4=0.13$ is the fraction of torque capacity **lost**; the hollow shaft keeps $1-k^4$.

*Reference:* $\dfrac{T_h}{T_s}=1-k^4$

### Q10 (t5-10) · Advanced · numerical

For the hollow shaft with $d=0.6D$, the torque carried per unit weight, compared with the solid shaft, is greater by a factor of:

- (a) 0.73
- (b) 1.36  ← **correct**
- (c) 0.87
- (d) 2.00

**Why:** Torque per weight $\propto\dfrac{1-k^4}{1-k^2}=1+k^2=1.36$. Material near the axis carries little stress, so removing it costs little capacity but saves much weight.

- *(a) wrong:* That inverts the ratio ($0.64/0.87$). The hollow shaft carries **more** torque per unit weight.
- *(c) wrong:* $0.87$ is the torque ratio alone; the comparison per unit weight must divide by the weight ratio.
- *(d) wrong:* A factor of 2 would need the shaft to be half the weight while keeping its capacity; the numbers are $0.87/0.64$.

*Reference:* $\dfrac{1-k^4}{1-k^2}=1+k^2$

### Q11 (t5-11) · Intermediate · numerical

A shaft transmits 50 kW at 120 rpm. The mean torque is:

- (a) 66.3 N·m
- (b) 3,979 N·m  ← **correct**
- (c) 417 N·m
- (d) 628 kN·m

**Why:** $P=T\omega$ with $\omega=\dfrac{2\pi N}{60}=12.57$ rad/s, so $T=\dfrac{P}{\omega}=\dfrac{50\,000}{12.57}=3,979$ N·m.

- *(a) wrong:* The speed was used in rpm directly. Convert to rad/s, $\omega=2\pi N/60$, or equivalently multiply by 60.
- *(c) wrong:* Dividing power by rpm is not a torque: the factor $2\pi/60$ converting rpm to rad/s is missing.
- *(d) wrong:* That multiplies power by $\omega$ instead of dividing. Torque is $P/\omega$.

*Reference:* $P=T\,\dfrac{2\pi N}{60}$

### Q12 (t5-12) · Exam challenge · numerical

A shaft transmits 50 kW at 120 rpm. The maximum torque may exceed the mean by 20% and the permissible shear stress is 65 MPa. The required solid diameter is:

- (a) 67.8 mm
- (b) 90.8 mm
- (c) 72.1 mm  ← **correct**
- (d) 36.0 mm

**Why:** $T_{max}=1.2(3979)=4775$ N·m. $d^3=\dfrac{16T_{max}}{\pi\tau}=\dfrac{16(4.775\times10^6)}{\pi(65)}=3.74\times10^5$ mm³, so $d=72.1$ mm. The twist over 2.5 m with $G=80$ GPa is 0.0564 rad ($3.23^\circ$).

- *(a) wrong:* That designs for the **mean** torque. The question requires the maximum torque, $1.2\times$ the mean.
- *(b) wrong:* That uses $32T/\pi d^3$, which is the formula with the wrong constant. For a solid shaft $\tau_{max}=16T/\pi d^3$.
- *(d) wrong:* That is the **radius**. The formula $d^3=16T/\pi\tau$ gives the diameter.

*Reference:* $d^3=\dfrac{16T_{max}}{\pi\tau}$

### Q13 (t5-13) · Advanced · numerical

The diameter of a solid shaft is doubled, with the same material and length. The torque it can carry at the same maximum shear stress, and its torsional stiffness, change by factors of:

- (a) 4 and 8
- (b) 16 and 8
- (c) 2 and 4
- (d) 8 and 16  ← **correct**

**Why:** $T=\dfrac{\pi d^3}{16}\tau\propto d^3$ and $K=\dfrac{GJ}{l}=\dfrac{G\pi d^4}{32l}\propto d^4$. Doubling $d$ gives $2^3=8$ and $2^4=16$.

- *(a) wrong:* That treats torque as $\propto d^2$ and stiffness as $\propto d^3$, one power too low. $T\propto d^3$ and $GJ/l\propto d^4$.
- *(b) wrong:* The two are swapped: torque capacity scales as $d^3$ (8) and stiffness as $d^4$ (16).
- *(c) wrong:* Those would be the factors if capacity were proportional to $d$ and stiffness to $d^2$; both depend on the section's second moment.

*Reference:* $T\propto d^3,\ K\propto d^4$

### Q14 (t5-14) · Advanced · concept

The assumption that the angle of twist varies linearly with distance along a shaft, $\theta=a_0+a_1x$, holds for a shaft with:

- (a) a uniform cross-section carrying a constant torque along the segment  ← **correct**
- (b) any variation of torque along its length
- (c) a step change in diameter at its midpoint
- (d) a non-circular section, as long as the torque is constant

**Why:** A constant rate of twist $d\theta/dx=T/GJ$ needs constant $T$ and constant $J$. For stepped shafts or torques applied along the length, treat each uniform segment separately and add the twists.

- *(b) wrong:* If the torque changes along the shaft (for example with intermediate pulleys), the rate of twist changes and $\theta(x)$ is only piecewise linear.
- *(c) wrong:* A step changes $J$, so the rate of twist differs on either side; each segment is linear but with a different slope.
- *(d) wrong:* Non-circular sections warp, which violates the plane-sections assumption behind the elementary theory.

*Reference:* $\dfrac{d\theta}{dx}=\dfrac{T}{GJ}$

### Q15 (t5-15) · Exam challenge · numerical

Two shafts of the same material, length and torque have diameters $d$ and $2d$. The angle of twist of the larger shaft compared with the smaller is:

- (a) $\dfrac{1}{8}$
- (b) $\dfrac{1}{16}$  ← **correct**
- (c) $\dfrac{1}{4}$
- (d) $\dfrac{1}{2}$

**Why:** $\theta=\dfrac{TL}{GJ}\propto\dfrac1{d^4}$, so doubling $d$ gives $\theta\to\theta/16$ while $\tau\to\tau/8$.

- *(a) wrong:* That would be the ratio of the maximum **stresses**, $\tau\propto1/d^3$. The twist angle depends on $J\propto d^4$.
- *(c) wrong:* That is the ratio of the areas and of the weights; the twist depends on the fourth power of the diameter.
- *(d) wrong:* Linear scaling with diameter would be a coincidence of units; the angle is $\propto1/d^4$.

*Reference:* $\theta\propto d^{-4}$

### Q16 (t5-16) · Advanced · concept

Why is a hollow shaft a more efficient use of material than a solid shaft for carrying torque?

- (a) Because the shear stress is uniform, so only the thickness matters
- (b) Because a hollow shaft has a larger shear modulus
- (c) Because warping is reduced in hollow shafts
- (d) Shear stress rises linearly with radius, so material near the axis is lightly stressed and contributes little to $J$; removing it saves weight with little loss of torque capacity  ← **correct**

**Why:** $J=\int r^2\,dA$ weights material by the square of its radius, so the outer material provides most of $J$. At $k=d/D=0.6$ the shaft is 36% lighter but loses only 13% of its capacity.

- *(a) wrong:* The shear stress is not uniform in a solid shaft; it is zero on the axis and largest at the surface.
- *(b) wrong:* $G$ is a property of the material and is the same for solid and hollow shafts of the same material.
- *(c) wrong:* Circular sections of either type do not warp.

*Reference:* $J=\dfrac{\pi}{32}(D^4-d^4)$

### Q17 (t5-17) · Intermediate · concept

Warping of a cross-section under torsion means:

- (a) a change in the diameter of the shaft under torque
- (b) a bending deflection of the shaft axis
- (c) out-of-plane deformation: the section no longer remains a plane after twisting  ← **correct**
- (d) the rotation of the section as a whole

**Why:** For a circular section, axial symmetry means all points at a given radius displace identically, so the section stays flat. A square or rectangular section has non-uniform shear and warps.

- *(a) wrong:* Warping concerns displacement **along the axis** of points in a section, not a change of diameter.
- *(b) wrong:* The axis does not deflect in pure torsion; warping is a distortion of the section itself.
- *(d) wrong:* Rotation of the whole section is the angle of twist $\theta$, which the theory allows. Warping is the **extra** out-of-plane deformation.

*Reference:* no warping for circles

### Q18 (t5-18) · Advanced · numerical

In a solid circular shaft the maximum shear stress at the surface is 10.19 MPa. At a radius equal to one quarter of the shaft diameter (half the outer radius) the shear stress is:

- (a) 10.19 MPa
- (b) 2.55 MPa
- (c) 5.09 MPa  ← **correct**
- (d) 20.37 MPa

**Why:** $\tau=\dfrac{Tr}{J}\propto r$, so at $r=R/2$ the stress is $\tau_{max}/2=5.09$ MPa.

- *(a) wrong:* The stress is only at its maximum at the surface; at half the radius it is half the maximum.
- *(b) wrong:* That would be the stress at one quarter of the radius; the point in question is at **half** the radius.
- *(d) wrong:* The stress at an interior point cannot exceed the surface value; the distribution is linear from zero.

*Reference:* $\tau\propto r$


---

# Module 6. Stress Transformation and Principal Stresses

*Complementary shear, oblique planes, principal stresses, maximum shear and Mohr's circle*

**Aim.** Transform stresses to any plane, find principal stresses and maximum shear, and use Mohr's circle and the invariants to check results.

## Stress at a point; complementary shear

A **stress element** carries normal stresses $\sigma_{xx}$, $\sigma_{yy}$ and tangential (shear) stresses $\sigma_{xy}$, $\sigma_{yx}$. The **first subscript** names the face (by the axis it is perpendicular to) and the **second** the direction in which the stress acts.

Moments about the centre of an element with sides $l_1,l_2$ (unit thickness) give $\sigma_{xy}l_2l_1-\sigma_{yx}l_1l_2=0$, so

$$\sigma_{xy}=\sigma_{yx}$$

(**complementary shear**: the applied shear is always accompanied by an equal complementary shear on the perpendicular faces).

A shear stress is positive when it acts in $+y$ on the face with normal $+x$. In a twisted shaft, the surface element is in **pure shear** (applied shear $\tau_0$, no normal stress).

## Stresses on an oblique plane

Cut a wedge by a plane whose normal makes angle $\theta$ with the $x$-axis. If the oblique face has area $dA$, the vertical face has area $dA\cos\theta$ and the horizontal face $dA\sin\theta$. Equilibrium along the normal and along the tangent gives

$$\sigma_{nn}=\sigma_{xx}\cos^2\theta+\sigma_{yy}\sin^2\theta+\sigma_{xy}\sin2\theta=\frac{\sigma_{xx}+\sigma_{yy}}{2}+\frac{\sigma_{xx}-\sigma_{yy}}{2}\cos2\theta+\sigma_{xy}\sin2\theta$$

$$\sigma_{nt}=\frac{\sigma_{yy}-\sigma_{xx}}{2}\sin2\theta+\sigma_{xy}\cos2\theta$$

Adding $\sigma_{nn}$ for $\theta$ and $\theta+90^\circ$ gives $\sigma_{xx}+\sigma_{yy}$: the sum of normal stresses is **invariant**.

:::example $\sigma_{xx}=80$, $\sigma_{yy}=20$, $\sigma_{xy}=30$ MPa, plane at $\theta=60^\circ$
$\sigma_{nn}=50+30\cos120^\circ+30\sin120^\circ=60.98$ MPa and $\sigma_{nt}=-30\sin120^\circ+30\cos120^\circ=-40.98$ MPa. On the perpendicular plane $\sigma_{nn}=39.02$ MPa (and $60.98+39.02=100$).
:::

## Principal stresses and maximum shear

**Principal planes** have no shear stress. Setting $\sigma_{nt}=0$:

$$\tan2\theta_p=\frac{\sigma_{xy}}{(\sigma_{xx}-\sigma_{yy})/2}$$

Two solutions $90^\circ$ apart. With $R=\sqrt{\left(\dfrac{\sigma_{xx}-\sigma_{yy}}{2}\right)^2+\sigma_{xy}^2}$,

$$\sigma_{1,2}=\frac{\sigma_{xx}+\sigma_{yy}}{2}\pm R,\qquad \sigma_1+\sigma_2=\sigma_{xx}+\sigma_{yy},\quad \sigma_1\sigma_2=\sigma_{xx}\sigma_{yy}-\sigma_{xy}^2$$

**Maximum shear:** $d\sigma_{nt}/d\theta=0$ gives $\tan2\theta_s=-\dfrac{\sigma_{xx}-\sigma_{yy}}{2\sigma_{xy}}$, which is $45^\circ$ from the principal planes, with

$$\tau_{max}=R=\frac{\sigma_1-\sigma_2}{2},\qquad \sigma=\frac{\sigma_{xx}+\sigma_{yy}}{2}\ \text{on those planes}$$

:::example Numbers
$\sigma_{xx}=80$, $\sigma_{yy}=20$, $\sigma_{xy}=30$: $R=\sqrt{30^2+30^2}=42.43$, $\sigma_1=92.43$, $\sigma_2=7.57$ MPa, $\theta_p=22.5^\circ$, $\tau_{max}=42.43$ MPa with a normal stress of 50 MPa.
:::

:::warning Watch the sign of the shear
For $\sigma_x=100$, $\sigma_y=0$ with the shear on the right face pointing **down**, $\sigma_{xy}=-25$: $\tan2\theta_p=-0.5$ so $\theta_p=-13.28^\circ$ (clockwise). The principal stresses (105.9 and −5.9 MPa) do not depend on the sign, but the planes and the stresses on an oblique plane do.
:::

## Mohr's circle, pure shear and shaft surfaces

**Mohr's circle:** centre at $\dfrac{\sigma_{xx}+\sigma_{yy}}{2}$ on the $\sigma$-axis, radius $R$. The points $(\sigma_{xx},\tau_{xy})$ and $(\sigma_{yy},-\tau_{xy})$ are the ends of a diameter. A rotation of $\theta$ in the element is a rotation of $2\theta$ on the circle. It meets the $\sigma$-axis at the principal stresses; the top and bottom give $\pm\tau_{max}$.

**Pure shear** ($\sigma_{xx}=\sigma_{yy}=0$): $R=\tau_0$, $\sigma_{1,2}=\pm\tau_0$ on planes at $45^\circ$. This is the state of a shaft surface (with $\tau_0=16T/\pi d^3$) and of the neutral axis of a beam. A brittle shaft (chalk, cast iron) cracks along the tensile principal plane: a $45^\circ$ helix. A ductile shaft shears across a plane square to the axis.

For a beam: at the outer fibre the element is uniaxial ($\sigma$ only); at the neutral axis it is pure shear; between them both act and the principal angle is less than $45^\circ$.

:::takeaway Checks
$\sigma_1+\sigma_2=\sigma_{xx}+\sigma_{yy}$; $\tau_{max}=(\sigma_1-\sigma_2)/2$; the planes of $\tau_{max}$ are $45^\circ$ from the principal planes; with no shear, $\sigma_{xx}$ and $\sigma_{yy}$ **are** the principal stresses.
:::

## Formula cards

- **Complementary shear:** $\sigma_{xy}=\sigma_{yx}$
- **Normal stress, plane θ:** $\sigma_{nn}=\dfrac{\sigma_{xx}+\sigma_{yy}}{2}+\dfrac{\sigma_{xx}-\sigma_{yy}}{2}\cos2\theta+\sigma_{xy}\sin2\theta$
- **Shear stress, plane θ:** $\sigma_{nt}=\dfrac{\sigma_{yy}-\sigma_{xx}}{2}\sin2\theta+\sigma_{xy}\cos2\theta$
- **Principal stresses:** $\sigma_{1,2}=\dfrac{\sigma_{xx}+\sigma_{yy}}{2}\pm R$ — tan 2θp = σxy / ((σxx−σyy)/2)
- **Maximum shear:** $\tau_{max}=R=\dfrac{\sigma_1-\sigma_2}{2}$ — on planes 45° from the principal planes

## Memorise cold

- σxy = σyx
- Sum of normal stresses on perpendicular planes is invariant
- Principal planes: zero shear; max shear 45° away
- Pure shear: principal stresses ±τ at 45°
- Mohr's circle: element θ = circle 2θ
- Sign of the shear fixes the rotation direction of the planes

## Questions (18)

### Q1 (t6-01) · Basic · recall

In the notation $\sigma_{xy}$, the **first** subscript indicates:

- (a) the direction of the stress, and the second the face
- (b) the plane in which the principal stress lies
- (c) whether the stress is tensile or compressive
- (d) the axis to which the face is perpendicular, and the second gives the direction of the stress  ← **correct**

**Why:** $\sigma_{xx}$ and $\sigma_{yy}$ are normal stresses; $\sigma_{xy}$ and $\sigma_{yx}$ are tangential (shear) stresses. $\sigma_{xy}$ acts on the face perpendicular to $x$, in the $y$ direction.

- *(a) wrong:* Reversed. The first subscript names the face (by its normal) and the second the direction in which the stress acts.
- *(b) wrong:* Subscripts here only identify the face and the direction; principal stresses use the numbers 1 and 2.
- *(c) wrong:* The sign of the stress carries tension or compression; the subscripts do not.

*Reference:* first subscript = face, second = direction

### Q2 (t6-02) · Intermediate · concept

Complementary shear states that $\sigma_{xy}=\sigma_{yx}$. This follows from:

- (a) moment equilibrium of a small element: the couple from shear on one pair of faces must be balanced by the couple from the other pair  ← **correct**
- (b) force equilibrium in the $x$ direction only
- (c) the symmetry of the material
- (d) Hooke's law relating $\tau$ and $\gamma$

**Why:** Taking moments about the centre of the element: $\sigma_{xy}\,l_2\,l_1-\sigma_{yx}\,l_1\,l_2=0$. The element does not spin, so $\sigma_{xy}=\sigma_{yx}$.

- *(b) wrong:* Force equilibrium does not involve the couples of the shear stresses; it is moment equilibrium that links the two.
- *(c) wrong:* No material symmetry is required; the equality is purely a statement of rotational equilibrium.
- *(d) wrong:* Hooke's law is not used; the result holds for any material.

*Reference:* $\sigma_{xy}=\sigma_{yx}$

### Q3 (t6-03) · Intermediate · numerical

An element carries $\sigma_{xx}=80$ MPa, $\sigma_{yy}=20$ MPa and shear $\sigma_{xy}=30$ MPa. The principal stresses are:

- (a) 80 MPa and 20 MPa
- (b) 92.43 MPa and 7.57 MPa  ← **correct**
- (c) 110 MPa and −10 MPa
- (d) 95 MPa and 5 MPa

**Why:** $\sigma_{1,2}=\dfrac{\sigma_{xx}+\sigma_{yy}}{2}\pm\sqrt{\left(\dfrac{\sigma_{xx}-\sigma_{yy}}{2}\right)^2+\sigma_{xy}^2}=50\pm42.43$, i.e. 92.43 and 7.57 MPa. Check: their sum is 100 MPa $=\sigma_{xx}+\sigma_{yy}$.

- *(a) wrong:* The given normal stresses are only principal when the shear stress is zero. With shear present, $\sigma_1$ is larger and $\sigma_2$ smaller than the normal stresses.
- *(c) wrong:* That adds the full 60 MPa to and from the mean. The radius is $\sqrt{30^2+30^2}=42.43$ MPa, not $30+30$.
- *(d) wrong:* That takes the radius as 45 MPa (adding $30+15$). The radius is the root of the sum of squares, 42.43 MPa.

*Reference:* $\sigma_{1,2}=\dfrac{\sigma_{xx}+\sigma_{yy}}{2}\pm R$

### Q4 (t6-04) · Intermediate · numerical

For the same element ($\sigma_{xx}=80$, $\sigma_{yy}=20$, $\sigma_{xy}=30$ MPa), the angle $\theta_p$ of the first principal plane, from $\tan2\theta_p=\dfrac{\sigma_{xy}}{(\sigma_{xx}-\sigma_{yy})/2}$, is:

- (a) 45°
- (b) 11.25°
- (c) 22.5°  ← **correct**
- (d) 67.5°

**Why:** $\tan2\theta_p=\dfrac{30}{30}=1\Rightarrow2\theta_p=45^\circ\Rightarrow\theta_p=22.5^\circ$ (this plane carries $\sigma_1$; the other principal plane is at 112.5°).

- *(a) wrong:* That would need $\sigma_{xx}=\sigma_{yy}$ (pure shear). Here $\tan2\theta_p=1$ gives $2\theta_p=45^\circ$, so $\theta_p=22.5^\circ$.
- *(b) wrong:* That halves the angle twice. $\tan2\theta_p=1$ gives $2\theta_p=45^\circ$ and **one** halving yields 22.5°.
- *(d) wrong:* That is the plane of **maximum shear** ($22.5^\circ+45^\circ$), not the principal plane.

*Reference:* $\tan2\theta_p=\dfrac{\sigma_{xy}}{(\sigma_{xx}-\sigma_{yy})/2}$

### Q5 (t6-05) · Intermediate · numerical

For the same element, the maximum shear stress and the normal stress acting on the same plane are:

- (a) 42.43 MPa and 0 MPa
- (b) 30 MPa and 50 MPa
- (c) 60 MPa and 50 MPa
- (d) 42.43 MPa and 50 MPa  ← **correct**

**Why:** $\tau_{max}=R=\dfrac{\sigma_1-\sigma_2}{2}=42.43$ MPa on planes 45° from the principal planes, where the normal stress is $\dfrac{\sigma_{xx}+\sigma_{yy}}{2}=50$ MPa.

- *(a) wrong:* On planes of maximum shear the normal stress is not zero: it equals the average $(\sigma_{xx}+\sigma_{yy})/2=50$ MPa.
- *(b) wrong:* 30 MPa is the applied shear on the original faces. The maximum is the radius $R=42.43$ MPa.
- *(c) wrong:* 60 MPa is $\sigma_{xx}-\sigma_{yy}$, the full difference; the maximum shear uses **half** the difference combined with $\sigma_{xy}$.

*Reference:* $\tau_{max}=R$

### Q6 (t6-06) · Advanced · numerical

For the same element, the normal stress on a plane whose normal makes $\theta=60^\circ$ with the $x$-axis is:

- (a) 90.98 MPa
- (b) 60.98 MPa  ← **correct**
- (c) 39.02 MPa
- (d) 80 MPa

**Why:** $\sigma_{nn}=50+30\cos120^\circ+30\sin120^\circ=50-15+25.98=60.98$ MPa. The shear on this plane is $\sigma_{nt}=-30\sin120^\circ+30\cos120^\circ=-40.98$ MPa.

- *(a) wrong:* The angle $\theta$ was used where $2\theta$ belongs. In the half-angle form the arguments are $2\theta=120^\circ$.
- *(c) wrong:* That is the normal stress on the **perpendicular** plane (normal at 150°). The sum on perpendicular planes is 100 MPa.
- *(d) wrong:* That is the stress on the original $x$-face ($\theta=0$).

*Reference:* $\sigma_{nn}=\dfrac{\sigma_{xx}+\sigma_{yy}}{2}+\dfrac{\sigma_{xx}-\sigma_{yy}}{2}\cos2\theta+\sigma_{xy}\sin2\theta$

### Q7 (t6-07) · Exam challenge · higher

An element carries 100 MPa tension on its left and right faces and zero on its top and bottom faces. The shear stress of 25 MPa on the right face points **downward** (so $\sigma_{xy}=-25$ MPa). The first principal plane has its normal at:

- (a) -7.02°, that is 7.02° clockwise from the $x$-axis  ← **correct**
- (b) +7.02°, anticlockwise from the $x$-axis
- (c) −26.57°
- (d) +26.57°

**Why:** A shear stress is positive when it acts in $+y$ on the face whose normal is $+x$. Here it acts in $-y$ on the $+x$ face, so $\sigma_{xy}=-25$. Then $\tan2\theta_p=\dfrac{-25}{50}=-0.5$ and $\theta_p=-13.28^\circ$. The principal stresses are $105.9$ and $-5.9$ MPa regardless of the sign of the shear.

- *(b) wrong:* That corresponds to a shear of the opposite sense ($\sigma_{xy}=+25$ MPa). A downward arrow on the right face is negative.
- *(c) wrong:* That is $2\theta_p$. The principal plane angle is half of it.
- *(d) wrong:* That is both the wrong sign and the double angle; $\tan2\theta_p=-0.5$ gives $2\theta_p=-26.57^\circ$ and $\theta_p=-13.28^\circ$.

*Reference:* sign of τ fixes the rotation direction

### Q8 (t6-08) · Advanced · numerical

For the element in the previous question ($\sigma_x=100$, $\sigma_y=0$, $|\tau_{xy}|=25$ MPa) Mohr's circle has:

- (a) centre at 100 MPa and radius 25 MPa
- (b) centre at 50 MPa and radius 25 MPa
- (c) centre at 50 MPa on the $\sigma$-axis and radius 55.9 MPa  ← **correct**
- (d) centre at 0 and radius 55.9 MPa

**Why:** The circle passes through $(\sigma_x,\tau)=(100,25)$ and $(\sigma_y,-\tau)=(0,-25)$ as the ends of a diameter. The centre is $(100+0)/2=50$ and the radius is $\sqrt{50^2+25^2}=55.9$. It meets the $\sigma$-axis at $105.9$ and $-5.9$ MPa.

- *(a) wrong:* The centre is the **average** of the two normal stresses, 50 MPa, and the radius is $\sqrt{50^2+25^2}$, not the applied shear.
- *(b) wrong:* The centre is right but the radius uses only the shear. It must also include half the difference of the normal stresses.
- *(d) wrong:* A circle centred at the origin represents pure shear. Here the average normal stress is 50 MPa.

*Reference:* centre $=\dfrac{\sigma_x+\sigma_y}{2}$, radius $=R$

### Q9 (t6-09) · Advanced · numerical

A solid shaft of diameter 60 mm carries a pure torque of 1.2 kN·m. The principal stresses at a point on its surface are:

- (a) +28.3 MPa and 0, along the axis
- (b) +56.6 MPa and −56.6 MPa, at 45° to the axis
- (c) +14.1 MPa and −14.1 MPa, at 45° to the axis
- (d) +28.3 MPa and −28.3 MPa, at 45° to the axis  ← **correct**

**Why:** $\tau_0=\dfrac{16T}{\pi d^3}=\dfrac{16(1.2\times10^6)}{\pi(60)^3}=28.3$ MPa. In pure shear $\sigma_x=\sigma_y=0$, so $R=\tau_0$, $\sigma_{1,2}=\pm\tau_0$ and $\tan2\theta_p=\infty$, so $\theta_p=45^\circ$.

- *(a) wrong:* The surface element is in pure shear; there is no axial or hoop normal stress, and the principal stresses are equal and opposite.
- *(b) wrong:* The principal stresses equal the surface shear stress $\tau_0=16T/\pi d^3$, not twice it.
- *(c) wrong:* The surface shear is $16T/\pi d^3=28.3$ MPa, and the principal stresses equal it in magnitude.

*Reference:* pure shear: $\sigma_{1,2}=\pm\tau_0$

### Q10 (t6-10) · Advanced · concept

A stick of chalk, which is weak in tension, is twisted until it breaks. The fracture surface is:

- (a) a helical surface at 45° to the axis, normal to the tensile principal stress  ← **correct**
- (b) a flat cut square to the axis, along the plane of maximum shear
- (c) a split along the axis of the stick
- (d) a surface at 30° to the axis, the plane of maximum normal stress

**Why:** The surface of a twisted shaft is in pure shear: the principal stresses are $+\tau_0$ on one 45° plane and $-\tau_0$ on the other. A brittle material cracks across the tensile plane, giving a 45° helix.

- *(b) wrong:* That is the typical failure of a **ductile** bar, which fails in shear. Chalk fails by tension on the 45° plane.
- *(c) wrong:* An axial split occurs when the longitudinal shear on planes parallel to the axis controls, as in timber with a grain; for chalk the tensile principal plane governs.
- *(d) wrong:* In pure shear the tensile principal stress acts on planes at exactly 45°, not 30°.

*Reference:* brittle: tension plane at 45°

### Q11 (t6-11) · Intermediate · numerical

Normal stresses on two perpendicular planes through a point are 70 MPa on one plane; the normal stresses on the original faces are $\sigma_{xx}=60$ and $\sigma_{yy}=40$ MPa. The normal stress on the other plane is:

- (a) 70 MPa
- (b) 30 MPa  ← **correct**
- (c) −70 MPa
- (d) 100 MPa

**Why:** $\sigma_{nn}(\theta)+\sigma_{nn}(\theta+90^\circ)=\sigma_{xx}+\sigma_{yy}=100$ MPa, so the other plane has $100-70=30$ MPa. This also gives $\sigma_1+\sigma_2=\sigma_{xx}+\sigma_{yy}$.

- *(a) wrong:* The two perpendicular planes cannot carry the same normal stress in general; their sum is the invariant $\sigma_{xx}+\sigma_{yy}$.
- *(c) wrong:* A sign reversal is not implied; the sum, not the difference, is invariant.
- *(d) wrong:* That is the **sum** of the two, which is the invariant $\sigma_{xx}+\sigma_{yy}$; the second plane carries $100-70=30$ MPa.

*Reference:* $\sigma_{nn}(\theta)+\sigma_{nn}(\theta+90^\circ)=\sigma_{xx}+\sigma_{yy}$

### Q12 (t6-12) · Advanced · concept

On Mohr's circle, a rotation of the plane by $\theta$ in the physical element corresponds to a rotation of the diameter by:

- (a) $2\theta$, in the same sense  ← **correct**
- (b) $\theta$, in the same sense
- (c) $2\theta$, in the opposite sense
- (d) $\theta/2$, in the same sense

**Why:** Because $\sigma_{nn}$ and $\sigma_{nt}$ depend on $2\theta$, the principal planes are $90^\circ$ apart in the element but $180^\circ$ apart (the ends of a diameter) on Mohr's circle.

- *(b) wrong:* A rotation of $\theta$ in the element appears as $2\theta$ on the circle because the stress equations contain $\cos2\theta$ and $\sin2\theta$.
- *(c) wrong:* The sense is the same when the circle is drawn with the convention that shear plotted corresponds to the rotation of the element; a sign flip would give the wrong plane.
- *(d) wrong:* That halves instead of doubling.

*Reference:* element θ ↔ circle 2θ

### Q13 (t6-13) · Intermediate · numerical

A point is in biaxial stress with $\sigma_{xx}=60$ MPa, $\sigma_{yy}=-20$ MPa and no shear stress. The maximum shear stress is:

- (a) 40 MPa  ← **correct**
- (b) 80 MPa
- (c) 20 MPa
- (d) 60 MPa

**Why:** With no shear, $\sigma_{xx}$ and $\sigma_{yy}$ are the principal stresses. $\tau_{max}=\dfrac{\sigma_1-\sigma_2}{2}=\dfrac{60-(-20)}{2}=40$ MPa, on planes at 45° to the axes.

- *(b) wrong:* That is $\sigma_{xx}-\sigma_{yy}$. The maximum shear is **half** the difference of the principal stresses.
- *(c) wrong:* That is the magnitude of $\sigma_{yy}$; the maximum shear depends on both principal stresses.
- *(d) wrong:* That is the larger principal stress alone.

*Reference:* $\tau_{max}=\dfrac{\sigma_1-\sigma_2}{2}$

### Q14 (t6-14) · Advanced · concept

The planes of maximum shear stress are located:

- (a) on the principal planes themselves
- (b) $90^\circ$ from the principal planes
- (c) $45^\circ$ from the principal planes  ← **correct**
- (d) $30^\circ$ from the principal planes

**Why:** $\tan2\theta_s=-\dfrac{\sigma_{xx}-\sigma_{yy}}{2\sigma_{xy}}$ is the negative reciprocal of $\tan2\theta_p$, so $\theta_s=\theta_p\pm45^\circ$.

- *(a) wrong:* Principal planes have **zero** shear stress by definition.
- *(b) wrong:* A plane $90^\circ$ from a principal plane is the other principal plane, again with zero shear.
- *(d) wrong:* Setting $d\sigma_{nt}/d\theta=0$ gives $\tan2\theta_s=-1/\tan2\theta_p$, which places the planes at 45°.

*Reference:* $\theta_s=\theta_p\pm45^\circ$

### Q15 (t6-15) · Advanced · concept

In the wedge derivation of the stress on an oblique plane of area $dA$, the vertical and horizontal faces of the wedge have areas:

- (a) $dA\sin\theta$ and $dA\cos\theta$ respectively
- (b) both equal to $dA$
- (c) $dA\cos\theta$ and $dA\sin\theta$ respectively  ← **correct**
- (d) $dA\cos2\theta$ and $dA\sin2\theta$

**Why:** Force equilibrium along the normal gives $\sigma_{nn}\,dA=\sigma_{xx}\cos\theta\,(dA\cos\theta)+\sigma_{yy}\sin\theta\,(dA\sin\theta)+2\sigma_{xy}\sin\theta\cos\theta\,dA$, hence $\sigma_{nn}=\sigma_{xx}\cos^2\theta+\sigma_{yy}\sin^2\theta+\sigma_{xy}\sin2\theta$.

- *(a) wrong:* The vertical face is the projection of the oblique face onto the $y$ axis. With the normal at $\theta$ from $x$ its area is $dA\cos\theta$.
- *(b) wrong:* The faces are projections of the oblique face; their areas are smaller than $dA$.
- *(d) wrong:* Double angles appear only **after** combining terms; the face areas use $\theta$.

*Reference:* $dA_x=dA\cos\theta,\ dA_y=dA\sin\theta$

### Q16 (t6-16) · Advanced · concept

For a stress state $\sigma_{xx},\sigma_{yy},\sigma_{xy}$, the product of the two principal stresses is:

- (a) $\sigma_1\sigma_2=\sigma_{xx}\sigma_{yy}+\sigma_{xy}^2$
- (b) $\sigma_1\sigma_2=\sigma_{xx}\sigma_{yy}$
- (c) $\sigma_1\sigma_2=\sigma_{xx}+\sigma_{yy}$
- (d) $\sigma_1\sigma_2=\sigma_{xx}\sigma_{yy}-\sigma_{xy}^2$  ← **correct**

**Why:** $\sigma_{1,2}=c\pm R$ with $c=\frac{\sigma_{xx}+\sigma_{yy}}{2}$ and $R^2=\left(\frac{\sigma_{xx}-\sigma_{yy}}{2}\right)^2+\sigma_{xy}^2$. So $\sigma_1\sigma_2=c^2-R^2=\sigma_{xx}\sigma_{yy}-\sigma_{xy}^2$. Check: $92.43\times7.57=700=80(20)-30^2$.

- *(a) wrong:* The shear term is subtracted: $\sigma_1\sigma_2=\left(\frac{\sigma_{xx}+\sigma_{yy}}2\right)^2-R^2$ and $R^2$ contains $+\sigma_{xy}^2$.
- *(b) wrong:* That is true only when the shear stress is zero, when the principal stresses are the normal stresses themselves.
- *(c) wrong:* That is the **sum**, which is also invariant ($\sigma_1+\sigma_2$), but not the product.

*Reference:* invariants

### Q17 (t6-17) · Advanced · numerical

For $\sigma_1=105.9$ MPa and $\sigma_2=-5.9$ MPa, the maximum in-plane shear stress is:

- (a) 111.8 MPa
- (b) 55.9 MPa  ← **correct**
- (c) 50.0 MPa
- (d) 105.9 MPa

**Why:** $\tau_{max}=\dfrac{\sigma_1-\sigma_2}{2}=\dfrac{105.9-(-5.9)}{2}=55.9$ MPa, the radius of Mohr's circle.

- *(a) wrong:* That is $\sigma_1-\sigma_2$, the full difference. The maximum shear is half of it.
- *(c) wrong:* That is the average normal stress, the centre of Mohr's circle, not its radius.
- *(d) wrong:* That is the larger principal stress; the maximum shear is the radius of the circle.

*Reference:* $R=\dfrac{\sigma_1-\sigma_2}{2}$

### Q18 (t6-18) · Exam challenge · higher

At a point on the neutral axis of a loaded beam (no axial load), the stress element is in pure shear $\tau$. Which pair of statements is correct?

- (a) The principal stresses are $\tau$ and zero, acting along the beam axis
- (b) The principal stresses are $+\tau$ and $-\tau$, acting on planes at 45° to the beam axis  ← **correct**
- (c) The principal stresses are $+\tau$ and $-\tau$, acting along and across the beam axis
- (d) The principal stresses are both zero because the bending stress is zero there

**Why:** At the neutral axis $\sigma=0$ and $\tau=\tau_{max}=VQ/Ib$. With $\sigma_x=\sigma_y=0$: $R=\tau$, $\sigma_{1,2}=\pm\tau$ and $\theta_p=45^\circ$. Away from the neutral axis both stresses act and the principal angle is smaller than 45°.

- *(a) wrong:* In pure shear $\sigma_x=\sigma_y=0$, so the principal stresses are equal and opposite, not $\tau$ and zero.
- *(c) wrong:* That would be the case for no shear and bending stress $\pm\tau$. In pure shear the principal planes are rotated by 45°.
- *(d) wrong:* The bending stress is zero on the neutral axis, but the shear stress is at its maximum, so the principal stresses are $\pm\tau$.

*Reference:* pure shear at the neutral axis


---

# Module 7. Constant-Strength Beams

*Sections shaped so the maximum bending stress is the same everywhere*

**Aim.** Design the depth (or width) profile of a beam so that its maximum bending stress equals the allowable value at every section, and account for the shear limit near the supports.

## The idea of uniform strength

In a **prismatic** beam under a **constant** bending moment (pure bending) the maximum stress $\sigma=M/S$ is the same at every section: it is already of *constant strength*. When the moment varies along the length, the section must vary too if every section is to be stressed to the same level and no material wasted. Leaf springs and aircraft members are shaped this way.

The requirement is

$$\sigma_{max}=\frac{M(x)}{S(x)}=\text{constant}$$

where $S=I/y_{max}$ is the section modulus (for a rectangle $S=BD^2/6$).

## Central point load

A simply supported beam of span $2l$ carries a central point load $P$. For $0\le x\le l$, $M=Px/2$. With constant width $B$:

$$\sigma=\frac{M}{BD^2/6}=\frac{3Px}{BD^2}=\sigma_{allow}\ \Rightarrow\ D(x)=\sqrt{\frac{3Px}{B\sigma_{allow}}}$$

so $x=CD^2$ with $C=B\sigma/3P$: the depth profile is a **parabola**, $D\propto\sqrt x$, mirrored about midspan. The midspan depth is $D_0=\sqrt{3Pl/B\sigma}$.

If the depth is fixed instead and the width varies, $S\propto b$ so $b\propto x$: a triangular plan, the shape of a leaf-spring blade.

:::example Numbers
$P=20$ kN, span 1.2 m ($l=600$ mm), $B=40$ mm, $\sigma_{allow}=120$ MPa: $D_0=\sqrt{7500}=86.6$ mm and $D=43.3,\,61.2,\,75.0$ mm at $x=150,\,300,\,450$ mm. At every section $\sigma=6M/BD^2=120$ MPa.
:::

## Shear limit and material saving

As $x\to0$ the bending-stress formula gives $D\to0$ but the shear force $P/2$ is still present. With $\tau_{max}=1.5V/(BD)$ and $V=P/2$ the depth near the supports must be at least

$$D_{min}=\frac{3P}{4B\tau_{allow}}=\frac{3(20\,000)}{4(40)(60)}=6.25\ \text{mm}$$

The parabola reaches this value at $x=l(D_{min}/D_0)^2\approx3.1$ mm, so only the last few millimetres at each support are governed by shear.

**Material saving.** One half has volume $B\int_0^lD_0\sqrt{x/l}\,dx=\tfrac23BD_0l$ against $BD_0l$ for a prismatic beam: a saving of **one third**, slightly less once the shear minimum is included.

:::warning Strength is not stiffness
Uniform strength does not give uniform deflection. The outer-fibre strain is constant but the curvature $1/R=2\sigma/(ED)$ is larger where the beam is shallower; deflection must still be found by integrating $EI\,y''=M$ with the varying $I(x)$.
:::

## Formula cards

- **Uniform strength:** $\sigma_{max}=\dfrac{M(x)}{S(x)}=\text{const}$
- **Depth, constant width:** $D(x)=\sqrt{\dfrac{3Px}{B\sigma}}$ — central point load, 0 ≤ x ≤ l
- **Shear minimum:** $D_{min}=\dfrac{3P}{4B\tau_{allow}}$
- **Saving:** $\text{one third of the volume}$ — against a prismatic beam of depth D₀

## Memorise cold

- Constant strength: σ_max the same at every section
- Prismatic beam under constant M is already constant strength
- Central load, constant B: D ∝ √x (parabola)
- Constant D: B ∝ x
- Depth near the supports is fixed by shear
- Saving is one third; strength ≠ stiffness

## Questions (12)

### Q1 (t7-01) · Basic · recall

A constant-strength (uniform-strength) beam is one in which:

- (a) the bending moment is the same at every section only
- (b) the deflection is the same at every section
- (c) the maximum bending stress is the same at every cross-section along the length  ← **correct**
- (d) the shear stress is zero everywhere

**Why:** The aim is to save material: shape the section so $\sigma_{max}=M(x)/S(x)$ equals the allowable stress everywhere, making all the material equally stressed. Leaf springs and aircraft members are examples.

- *(a) wrong:* Constant moment gives constant strength in a **prismatic** beam; the general idea is a stress that is constant even when the moment varies, by shaping the section.
- *(b) wrong:* Uniform strength concerns stress, not deflection. A constant-strength beam does not deflect uniformly.
- *(d) wrong:* Shear stress cannot vanish where a shear force is present.

*Reference:* $\sigma_{max}=\dfrac{M(x)}{S(x)}=\text{const}$

### Q2 (t7-02) · Intermediate · concept

In a prismatic beam subjected to a constant bending moment (pure bending), the maximum bending stress is:

- (a) largest at the middle and zero at the ends
- (b) zero everywhere along the length
- (c) greater near the supports than at midspan
- (d) the same at every section, so the beam is already of constant strength  ← **correct**

**Why:** $\sigma_{max}=M/S$ with both $M$ and $S$ constant. Variable sections are only needed when $M$ varies along the beam.

- *(a) wrong:* With a constant moment and a constant section, $\sigma=My/I$ does not vary along the length.
- *(b) wrong:* A constant moment produces a non-zero stress $My/I$ at every section.
- *(c) wrong:* No position along the length is special when $M$ and $I$ are constant.

*Reference:* constant M, constant S

### Q3 (t7-03) · Advanced · numerical

A simply supported beam of span 1.2 m carries a central load of 20 kN. Its width is constant at 40 mm and the allowable bending stress is 120 MPa. The depth required at midspan is:

- (a) 122.5 mm
- (b) 61.2 mm
- (c) 86.6 mm  ← **correct**
- (d) 43.3 mm

**Why:** The moment at $x$ from the left support is $M=Px/2$. With $\sigma=\dfrac{6M}{BD^2}=\dfrac{3Px}{BD^2}$, $D(x)=\sqrt{\dfrac{3Px}{B\sigma}}$. At midspan $x=600$ mm: $D_0=\sqrt{\dfrac{3(20\,000)(600)}{40(120)}}=86.6$ mm.

- *(a) wrong:* The full span (1200 mm) was used as the half-span $l$. The formula $D=\sqrt{3Px/B\sigma}$ uses $x=l=600$ mm at midspan.
- *(b) wrong:* That is the depth at $x=300$ mm, a quarter of the span, not at midspan.
- *(d) wrong:* That is the depth at $x=150$ mm.

*Reference:* $D(x)=\sqrt{\dfrac{3Px}{B\sigma}}$

### Q4 (t7-04) · Advanced · numerical

For the beam of the previous question, the depth required at $x=150$ mm from a support is:

- (a) 43.3 mm  ← **correct**
- (b) 21.7 mm
- (c) 5.4 mm
- (d) 61.2 mm

**Why:** $D(150)=D_0\sqrt{150/600}=86.6\times0.5=43.3$ mm. The depth profile is a parabola, $D\propto\sqrt x$: it falls off quickly near the supports.

- *(b) wrong:* That assumes the depth varies **linearly** with $x$. Because $\sigma\propto x/D^2$, the depth varies as $\sqrt x$.
- *(c) wrong:* That assumes $D\propto x^2$, the opposite of the square root relationship.
- *(d) wrong:* That is the depth at $x=300$ mm.

*Reference:* $D\propto\sqrt x$

### Q5 (t7-05) · Advanced · concept

For a simply supported beam of constant width $B$ with a central point load, the variation of depth $D$ with distance $x$ from a support that gives uniform bending stress is:

- (a) $D\propto x$, a straight taper
- (b) $D\propto x^2$
- (c) $D\propto\sqrt{x}$, a parabolic profile  ← **correct**
- (d) $D$ constant, equal to the midspan depth

**Why:** $\sigma=\dfrac{M}{BD^2/6}=\dfrac{3Px}{BD^2}$. Setting this equal to a constant gives $x=CD^2$ with $C=B\sigma/3P$, so $D=\sqrt{x/C}$.

- *(a) wrong:* A linear taper would give $\sigma\propto x/D^2\propto1/x$, not constant.
- *(b) wrong:* That would make $x/D^2\propto x^{-3}$, far from constant.
- *(d) wrong:* That is the prismatic beam, which is understressed away from midspan.

*Reference:* $x=CD^2$

### Q6 (t7-06) · Advanced · concept

If the depth is held constant instead and the width $b(x)$ is varied to give uniform strength under a central point load, the width varies as:

- (a) $b\propto x$, a triangular plan  ← **correct**
- (b) $b\propto\sqrt x$
- (c) $b\propto x^2$
- (d) $b$ constant

**Why:** $\sigma=\dfrac{M}{S}=\dfrac{Px/2}{bD^2/6}=\dfrac{3Px}{bD^2}$, so for constant $D$ the width must be proportional to $x$. This is the shape of a leaf-spring blade.

- *(b) wrong:* That is the depth law for constant width. With depth fixed, $S=bD^2/6$ is proportional to $b$, so $b$ must follow $M\propto x$.
- *(c) wrong:* $S$ is linear in $b$, so $b$ follows $M(x)=Px/2$, which is linear in $x$.
- *(d) wrong:* That gives the prismatic beam again, not uniform strength.

*Reference:* $b\propto x$ for constant $D$

### Q7 (t7-07) · Advanced · numerical

For the same beam (central load 20 kN, width 40 mm, allowable shear stress 60 MPa), the depth near the supports must not be less than the value needed to carry the shear force. That minimum depth is:

- (a) 8.33 mm
- (b) 6.25 mm  ← **correct**
- (c) 12.50 mm
- (d) 2.08 mm

**Why:** At a support $V=P/2$, and for a rectangle $\tau_{max}=\dfrac{1.5V}{BD}\le\tau_{allow}$, so $D_{min}=\dfrac{3P}{4B\tau_{allow}}=\dfrac{3(20\,000)}{4(40)(60)}=6.25$ mm.

- *(a) wrong:* That uses $\tau=V/A$ with $V=P$ (the load) and the **average** stress. The support shear is $P/2$ and the peak stress is $1.5V/A$.
- *(c) wrong:* That uses $1.5\,P/(B\tau)$ but with the full load $P$; the shear force at the support is $V=P/2$.
- *(d) wrong:* The factor $3/4$ is missing: $\tau_{max}=1.5V/(BD)$ with $V=P/2$ gives $D=3P/(4B\tau)$.

*Reference:* $D_{min}=\dfrac{3P}{4B\tau_{allow}}$

### Q8 (t7-08) · Advanced · concept

Why can the bending-stress formula $D=\sqrt{3Px/B\sigma}$ not be used all the way to the support?

- (a) Because the bending moment is largest at the support
- (b) Because the formula is only valid for the cantilever
- (c) Because the width must also go to zero
- (d) Because it gives $D\to0$ as $x\to0$, while the shear force $P/2$ is still there and needs enough section area; near the support the depth is fixed by the shear limit  ← **correct**

**Why:** Bending alone would allow a depth of zero where $M=0$, but $\tau_{max}=1.5V/(BD)$ becomes unbounded as $D\to0$. Fix $D=D_{min}=3P/4B\tau$ near the supports; here the parabola meets this value at $x=l(D_{min}/D_0)^2\approx3.1$ mm.

- *(a) wrong:* In a simply supported beam the moment is **zero** at the support and largest at midspan.
- *(b) wrong:* The formula is derived for a simply supported beam with a central load; it breaks near the support for the reason of shear.
- *(c) wrong:* The width is held constant in this design.

*Reference:* bending governs inside, shear at the ends

### Q9 (t7-09) · Advanced · numerical

At a section 300 mm from the support of the constant-strength beam above (load 20 kN, width 40 mm, midspan depth 86.6 mm), the maximum bending stress is:

- (a) 60 MPa, half of the midspan stress
- (b) 120 MPa, the same as at every other section  ← **correct**
- (c) 240 MPa, double the allowable stress
- (d) 30 MPa, a quarter of the midspan stress

**Why:** $M=Px/2=20\,000(300)/2=3\times10^6$ N·mm and $D=\sqrt{3(20\,000)(300)/(40\cdot120)}=61.2$ mm. Then $\sigma=\dfrac{6M}{BD^2}=\dfrac{6(3\times10^6)}{40(61.2)^2}=120$ MPa ✓.

- *(a) wrong:* The depth is reduced to 61.2 mm at that section, exactly enough to bring the stress back to 120 MPa. Uniform strength is the whole point.
- *(c) wrong:* Nothing in a correctly designed beam exceeds the allowable stress; the depth at $x=300$ mm is sized to give exactly 120 MPa.
- *(d) wrong:* That would hold for a **prismatic** beam of depth 86.6 mm at $x=150$ mm. In a constant-strength beam the depth shrinks with the moment.

*Reference:* $\sigma=\dfrac{6M}{BD^2}$

### Q10 (t7-10) · Advanced · numerical

Compared with a prismatic beam of constant depth $D_0$ (the midspan depth), a constant-strength beam of the parabolic profile $D=D_0\sqrt{x/l}$ over each half-span saves, in material volume, about:

- (a) one half
- (b) two thirds
- (c) one quarter
- (d) one third  ← **correct**

**Why:** Volume of one half $=B\int_0^lD_0\sqrt{x/l}\,dx=\tfrac23BD_0l$, against $BD_0l$ for the prismatic beam: a saving of $1/3$, slightly less once the shear minimum is added.

- *(a) wrong:* The mean depth over a half-span is $\tfrac23D_0$, not $\tfrac12D_0$.
- *(b) wrong:* Two thirds is the **fraction of material kept**; the saving is the remaining third.
- *(c) wrong:* $\int_0^l\sqrt{x/l}\,dx=\tfrac23l$, so the saving is $1-\tfrac23=\tfrac13$.

*Reference:* $\int_0^l\sqrt{x/l}\,dx=\tfrac23l$

### Q11 (t7-11) · Exam challenge · higher

Is a beam of constant bending strength also a beam of constant deflection (the same deflection at every section)?

- (a) No: uniform strength fixes the stress, not the curvature; the curvature $y''=M/EI$ varies along the beam and so does the deflection  ← **correct**
- (b) Yes, because equal stress means equal strain and hence equal deflection
- (c) Yes, because the supports force every section to the same deflection
- (d) No, because a constant-strength beam has no deflection

**Why:** Outer-fibre strain is $\varepsilon=\sigma/E$, constant here, and the curvature is $1/R=\varepsilon/(D/2)=2\sigma/(ED)$, which increases where the beam is shallower. The deflection must be found by integrating the curvature as usual.

- *(b) wrong:* Equal **peak** stress gives equal peak strain at the outer fibre, which is $y/R$, i.e. equal curvature only if the depth is equal. The depth varies, so the curvature does not remain constant.
- *(c) wrong:* The supports force zero deflection **at the supports** only.
- *(d) wrong:* It deflects like any other loaded beam.

*Reference:* $\dfrac1R=\dfrac{2\sigma}{ED}$

### Q12 (t7-12) · Exam challenge · numerical

In the design above, the parabola $D=D_0\sqrt{x/l}$ reaches the shear-limited minimum depth of 6.25 mm at a distance from the support of:

- (a) 43.3 mm
- (b) 3.1 mm  ← **correct**
- (c) 6.25 mm
- (d) 86.6 mm

**Why:** $x=l\left(\dfrac{D_{min}}{D_0}\right)^2=600\left(\dfrac{6.25}{86.6}\right)^2=3.1$ mm. Only the last few millimetres at each support are governed by shear; elsewhere bending controls.

- *(a) wrong:* That assumes a linear relation between depth and distance. The relation is $D\propto\sqrt x$, so $x\propto D^2$.
- *(c) wrong:* That is the depth itself, not the distance at which this depth is reached.
- *(d) wrong:* No such formula: the correct relation is $x=l\,(D_{min}/D_0)^2$.

*Reference:* $x=l\,(D_{min}/D_0)^2$
