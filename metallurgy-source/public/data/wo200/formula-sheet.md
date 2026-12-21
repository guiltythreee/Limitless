# WO200 Mechanics of Materials — formula sheet (Parts 0–6)

Units: work in N and mm, so stress comes out in MPa. 1 kN·m = 10⁶ N·mm and 1 N/mm = 1 kN/m.

## 1. Section properties

| Idea | Formula |
| Composite centroid | $\bar y = \dfrac{\sum A_iy_i}{\sum A_i}$ (symmetric section: mid-height) |
| Rectangle, own centroid | $I = \dfrac{bh^3}{12}$ |
| Rectangle about its base | $I = \dfrac{bh^3}{3}$ |
| Circle | $I = \dfrac{\pi D^4}{64}$, $J = \dfrac{\pi D^4}{32}$ |
| Parallel axis | $I = I_c + Ad^2$ |
| Back to the N.A. | $I_{NA} = I_{axis} - A\bar y^2$ (only from an axis to the centroidal axis) |
| Notches | $I = I_{full} - \sum I_{notch}$ |
| Section modulus | $S = I/c$ |

## 2. Beam statics

| Idea | Formula |
| Load–shear–moment | $\dfrac{dV}{dx} = -q$, $\dfrac{dM}{dx} = V$ |
| Point load | V jumps down by P, M has a kink |
| Applied couple (clockwise) | V continuous, M jumps up by $M_0$ |
| Simply supported, UDL | $R = \dfrac{wL}{2}$, $M_{max} = \dfrac{wL^2}{8}$ |
| Simply supported, central load | $M_{max} = \dfrac{PL}{4}$ |
| Cantilever, tip load | $V = P$, $M_{max} = Pl$ at the wall |
| Triangular load (0 at A, $q_0$ at B) | $V_A = \dfrac{q_0l}{6}$, $V_B = \dfrac{q_0l}{3}$, $M_{max} = \dfrac{q_0l^2}{9\sqrt3}$ at $x = \dfrac{l}{\sqrt3}$ |
| Determinacy | 3 equations in 2-D; pin 2, roller 1, fixed 3 unknowns; check stability too |

## 3. Bending stress

$$\frac MI = \frac\sigma y = \frac ER$$

Stress is largest at the outermost fibre, $\sigma_{max} = Mc/I$. For an unsymmetric section check both fibres against their own limits, $M_{allow} = \sigma_{limit}I/y$, and take the smaller moment. A sagging beam has tension at the bottom; a hogging beam has tension at the top.

## 4. Shear stress in bending

$$\tau = \frac{VQ}{Ib},\qquad Q = A'\bar y'$$

Q is the first moment about the N.A. of the area beyond the cut and b is the width at the cut. Evaluate τ on both sides of every width change.

| Section | Result |
| Rectangle | $\tau_{max} = 1.5\,V/A$ at the N.A.; parabola, zero at the surfaces |
| Circle | $\tau_{max} = \dfrac43\dfrac VA$ at the N.A.; $Q = \dfrac{b^3}{12}$ |
| I-section | Web carries about 90% of V; τ jumps by the width ratio at the junction |
| Shear flow | $q = \dfrac{VQ}{I}$ is continuous; $\tau = q/b$ |
| Slender cantilever | $\tau_{max}/\sigma_{max} = D/(4l)$ at the wall |

## 5. Deflection

$$EI\,\frac{d^2y}{dx^2} = M(x)\quad(\text{y up, sagging positive})$$

Two integrations give two constants: fixed end $y = y' = 0$; pin or roller $y = 0$; symmetric midspan $y' = 0$. Macaulay's brackets $\langle x-a\rangle^n$ write one expression for the whole beam.

| Case | Result |
| UDL, simply supported | $y_{mid} = \dfrac{5wL^4}{384EI}$, $\theta_A = \dfrac{wL^3}{24EI}$ |
| Triangular load, peak at B | $\theta_A = \dfrac{7wL^3}{360EI}$, $\theta_B = \dfrac{wL^3}{45EI}$ (max), $y_{max}$ at $0.519L$ |
| Cantilever, tip moment | $\theta = \dfrac{M_0l}{EI}$, $y = \dfrac{M_0l^2}{2EI}$ |
| Cantilever, tip load | $y = \dfrac{Pl^3}{3EI}$ |
| Exact curvature | $\dfrac1R = \dfrac{y''}{[1+(y')^2]^{3/2}}$ |

## 6. Torsion of circular shafts (Part 6)

$$\frac TJ = \frac\tau r = \frac{G\theta}{l} = G\frac{d\theta}{dx}$$

| Idea | Formula |
| Maximum shear stress | $\tau_{max} = \dfrac{16T}{\pi d^3}$ (solid) at the surface |
| Angle of twist | $\theta = \dfrac{TL}{GJ}$; stepped shaft: add the segment twists |
| Torsional stiffness | $K_T = \dfrac{T}{\theta} = \dfrac{GJ}{l}$ |
| Power | $P = T\omega = T\,\dfrac{2\pi N}{60}$ (N in rpm) |
| Hollow shaft, k = d/D | $\dfrac{W_h}{W_s} = 1-k^2$; $\dfrac{T_h}{T_s} = \dfrac{K_h}{K_s} = 1-k^4$ |

Assumptions: linear twist, constant rate of twist, plane sections stay plane, no warping (true for circular sections only), Hooke's law, homogeneous material.

## 7. Stress transformation (Part 6)

Complementary shear: $\sigma_{xy} = \sigma_{yx}$.

$$\sigma_{nn} = \frac{\sigma_{xx}+\sigma_{yy}}{2} + \frac{\sigma_{xx}-\sigma_{yy}}{2}\cos2\theta + \sigma_{xy}\sin2\theta$$

$$\sigma_{nt} = \frac{\sigma_{yy}-\sigma_{xx}}{2}\sin2\theta + \sigma_{xy}\cos2\theta$$

| Idea | Formula |
| Principal plane | $\tan2\theta_p = \dfrac{\sigma_{xy}}{(\sigma_{xx}-\sigma_{yy})/2}$ (no shear on it) |
| Radius | $R = \sqrt{\left(\dfrac{\sigma_{xx}-\sigma_{yy}}{2}\right)^2 + \sigma_{xy}^2}$ |
| Principal stresses | $\sigma_{1,2} = \dfrac{\sigma_{xx}+\sigma_{yy}}{2} \pm R$ |
| Maximum shear | $\tau_{max} = R$, on planes 45° from the principal planes, with normal stress $\dfrac{\sigma_{xx}+\sigma_{yy}}{2}$ |
| Invariant | $\sigma_{xx}+\sigma_{yy} = \sigma_1+\sigma_2$ |
| Pure shear (shaft surface) | $\sigma_{1,2} = \pm\tau_0$ at 45° |

Mohr's circle: centre at the average normal stress, radius R, a rotation of θ in the element is 2θ on the circle.

## 8. Constant-strength beam (Part 6)

Bending stress is the same at every section: $\sigma = \dfrac{M(x)}{S(x)} = \text{constant}$.

| Idea | Formula |
| Central point load, constant width B | $D(x) = \sqrt{\dfrac{3Px}{B\sigma}}$ for $0\le x\le l$; $D\propto\sqrt x$ |
| Minimum depth near the supports (shear) | $D_{min} = \dfrac{3P}{4B\tau_{allow}}$ |
| Material saving against a prismatic beam | one third |

## 9. Columns, cylinders (end-semester topics)

| Idea | Formula |
| Euler, fixed–free | $P_{cr} = \dfrac{\pi^2EI}{4L^2}$ |
| Rankine | $P = \dfrac{\sigma_cA}{1+a\,(L_e/k)^2}$, $k^2 = I/A$; both ends fixed $L_e = L/2$ |
| Thin cylinder | $\sigma_h = \dfrac{pd}{2t}$, $\sigma_l = \dfrac{pd}{4t}$ |
| Lamé (thick cylinder) | $\sigma_r = a - \dfrac{b}{r^2}$, $\sigma_\theta = a + \dfrac{b}{r^2}$ |
