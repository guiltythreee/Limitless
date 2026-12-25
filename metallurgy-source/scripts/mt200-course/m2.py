from lib import fig, lesson

S = [
("The tensile test", r"""
Pull a bar slowly and record load against extension. Dividing by the starting size removes the effect of specimen size:

$$\sigma_e=\frac{P}{A_0},\qquad e=\frac{L-L_0}{L_0}$$

The specimen has a **reduced gauge section with fillets** so that failure happens where the stress is known and uniform. A standard such as **ASTM E8** fixes specimen geometry and procedure so that results from different laboratories compare.

An **extensometer** measures the change of the gauge length itself. **Crosshead movement** also includes the stretch of grips and machine, so strain is over-estimated and the apparent modulus comes out **too low**:

$$\frac1{K_{apparent}}=\frac1{K_{specimen}}+\frac1{K_{machine}},\qquad K_{specimen}=\frac{EA_0}{L_0}$$

**Strain rate** must be controlled, because the flow stress of many metals changes with it.
"""),
("Reading the curve", fig("m2-stress-strain", "Engineering and true stress-strain curves of a ductile metal") + r"""
In order of rising stress:

1. **Proportional limit**: end of the straight line. The slope is Young's modulus $E=\sigma/e$.
2. **Elastic limit**: highest stress with full recovery on unloading.
3. **Yield strength**: onset of permanent strain.
4. **Ultimate tensile strength (UTS)**: the maximum engineering stress.
5. **Fracture**.

Without a sharp yield point we use the **0.2% offset**.
""" + fig("m2-offset-yield", "0.2 percent offset construction on a stress-strain curve") + r"""
The total strain at that point is $\sigma_y/E+0.002$. **Unloading** follows a line of slope $E$, so the strain left behind is $e_{total}-\sigma/E$.

Low-carbon steel shows a **sharp yield point and Lüders bands**: solute atoms pin dislocations until a higher stress frees them, and the yielded region then spreads as a band.
"""),
("Elastic constants and simple strains", r"""
Stretch a rubber band and it gets thinner. **Poisson's ratio** is $\nu=-e_{lateral}/e_{axial}$. For an isotropic elastic solid

$$G=\frac{E}{2(1+\nu)},\qquad K=\frac{E}{3(1-2\nu)}$$

$\nu=0.5$ means no volume change under stress ($K\to\infty$).

Strain can also come from geometry alone:

| Situation | Strain |
|---|---|
| Ring of bore $D_0$ forced onto a shaft of diameter $D$ | hoop $e=(D-D_0)/D_0$ |
| Wire of diameter $t$ bent on a mandrel of diameter $D$ | outer fibre $e=t/(D+t)$ |
| Bolt of pitch $p$, grip $L$, turned a fraction $f$ past snug, rigid plates | $e=fp/L$ |
"""),
("True stress and true strain", r"""
The bar gets thinner as you pull, so dividing by the old area understates the stress. **True** quantities use the current size:

$$\sigma=\frac{P}{A},\qquad \varepsilon=\ln\frac{L}{L_0}=\ln\frac{A_0}{A}$$

Volume is nearly constant in plastic flow ($AL=A_0L_0$), so **before necking**

$$\sigma=\sigma_e(1+e),\qquad \varepsilon=\ln(1+e)$$

After necking the strain is not uniform along the gauge length, so these two conversions **fail**; use the neck area instead: $\varepsilon_f=\ln(A_0/A_f)=2\ln(d_0/d_f)$ and $\sigma_f=P_f/A_f$.

True strains **add** from stage to stage; engineering strains do not. In compression both are negative, and for the same true strain the true stress is smaller in magnitude than the engineering stress, because the area grows. Halving a height gives $\varepsilon=-0.693$; doubling a length gives $+0.693$.
"""),
("Necking and strain hardening", r"""
Two things compete as you pull. Hardening makes the metal stronger; thinning makes the section weaker. While hardening wins, the bar stretches evenly. At **maximum load** thinning catches up and deformation piles into one place: a **neck**. Setting $dP=0$ with constant volume gives the **Considère condition**

$$\frac{d\sigma}{d\varepsilon}=\sigma$$

With the **Hollomon** law $\sigma=K\varepsilon^n$ this gives $\varepsilon_u=n$, and

$$\mathrm{UTS}=K\left(\frac{n}{e}\right)^{n}\qquad(e=2.718)$$

Find $n$ from two flow points: $n=\ln(\sigma_2/\sigma_1)/\ln(\varepsilon_2/\varepsilon_1)$. A large $n$ means a long uniform stretch (good for forming sheet). Cold work already given uses up part of it: remaining uniform strain $=n-\varepsilon_{prior}$.

Hardening happens because dislocations multiply and get in each other's way: more strength, less ductility left.

With the **Voce** law $\sigma=\sigma_s-(\sigma_s-\sigma_0)e^{-\varepsilon/\varepsilon_c}$ there is no shortcut: apply $d\sigma/d\varepsilon=\sigma$ directly.

Inside a neck the stress is **triaxial**, which raises the axial stress needed to flow. The **Bridgman correction** removes this extra part.
"""),
("Ductility, fracture and toughness", r"""
$$\%\,\text{El}=\frac{L_f-L_0}{L_0}\times100,\qquad \%\,\text{RA}=\frac{A_0-A_f}{A_0}\times100$$

Elongation depends on gauge length, because the neck adds a fixed extra stretch that counts for more over a short length (**Barba's law** $e=e_u+\beta\sqrt{A_0}/L_0$). Reduction of area does not depend on the chosen gauge length, so it measures local ductility better. Always report the gauge length with %El.

**Cup-and-cone** (ductile): voids form at the centre of the neck, join into a crack, and the rim shears at about 45°. A **flat break normal to the axis with no neck** is brittle and controlled by the largest tensile stress. A ductile part gives visible warning before it fails, which matters for a crane hook.

Toughness is the area under the curve. Estimates: nearly perfectly plastic metal $\approx\sigma_u\varepsilon_f$; linear to fracture (brittle) $\approx\sigma_f^2/2E$.
"""),
("The compression test", r"""
Squash a short cylinder. There is no necking, so large strains can be reached, but two problems appear.
""" + fig("m2-barrelling", "A cylinder before compression and barrelled after compression") + r"""
- **Barrelling**: friction at the platens stops the end faces spreading, so the middle bulges. The bulged surface is in **hoop tension**, and cracks in ductile specimens start there. **Molybdenum disulphide** (or PTFE film) reduces friction.
- **Buckling**: a long slender specimen bends sideways before the material is tested.

Friction also raises the pressure needed (the **friction hill**):

$$p_{avg}\approx\sigma_0\left(1+\frac{2\mu a}{3h}\right)$$

so a small radius-to-height ratio and good lubrication keep it low. An uneven bulge or bent shape points to off-centre loading or end faces that are not parallel.

**Brittle materials** such as cast iron are far stronger in compression: compression closes flaws, tension opens them.
"""),
]

F = [
("Engineering stress and strain", r"\sigma_e=P/A_0,\quad e=\Delta L/L_0", ["P — load", "A₀, L₀ — initial area and gauge length"]),
("True from engineering", r"\sigma=\sigma_e(1+e),\quad\varepsilon=\ln(1+e)", ["valid only before necking"]),
("Neck quantities", r"\varepsilon_f=2\ln(d_0/d_f),\quad\sigma_f=P_f/A_f", ["d_f — neck diameter"]),
("Elastic constants", r"G=\frac{E}{2(1+\nu)},\quad K=\frac{E}{3(1-2\nu)}", ["ν — Poisson's ratio"]),
("Necking", r"\frac{d\sigma}{d\varepsilon}=\sigma;\quad \sigma=K\varepsilon^n\Rightarrow\varepsilon_u=n", ["n — strain-hardening exponent"]),
("Machine compliance", r"\frac1{K_{app}}=\frac{L_0}{EA_0}+\frac1{K_m}", ["K_m — machine stiffness", "E_app = K_app L₀/A₀"]),
("Barba's law", r"e=e_u+\beta\sqrt{A_0}/L_0", ["e_u — uniform elongation", "β — material constant"]),
("Friction hill", r"p_{avg}\approx\sigma_0\left(1+\frac{2\mu a}{3h}\right)", ["a — radius", "h — height", "μ — friction coefficient; small-friction estimate"]),
]

E = [
("From test readings to strength and ductility", "A 10 mm diameter, 50 mm gauge bar yields at 22 kN, peaks at 35 kN, ends 63 mm long with a 6.5 mm neck.", [
    r"$A_0=\pi(10)^2/4=78.54$ mm².",
    r"$\sigma_y=22000/78.54=280$ MPa; UTS $=35000/78.54=446$ MPa.",
    r"%El $=(63-50)/50=26\%$ (on 50 mm).",
    r"%RA $=1-(6.5/10)^2=57.8\%$."]),
("True stress before necking", "At e = 0.10 the engineering stress is 380 MPa.", [
    r"$\sigma=380(1.10)=418$ MPa.",
    r"$\varepsilon=\ln1.10=0.0953$."]),
("Necking strain and UTS", "A metal follows σ = 500 ε^0.20 MPa (true).", [
    r"Necking at $\varepsilon_u=n=0.20$.",
    r"True stress there: $500(0.20)^{0.20}=362$ MPa.",
    r"Engineering stress: $362/e^{0.20}=297$ MPa. This is the UTS."]),
("Voce necking", "σ = 500 − 300 exp(−ε/0.25) MPa.", [
    r"$d\sigma/d\varepsilon=(300/0.25)e^{-\varepsilon/0.25}=1200x$, with $x=e^{-\varepsilon/0.25}$.",
    r"Considère: $1200x=500-300x$, so $x=1/3$.",
    r"$\sigma=500-100=400$ MPa at $\varepsilon=0.25\ln3=0.275$."]),
("Permanent strain after unloading", "Strained to 0.008 at 600 MPa, E = 200 GPa.", [
    r"Elastic part $=600/200000=0.003$.",
    r"Permanent $=0.008-0.003=0.005$."]),
]

M = ["Extensometer for strain; crosshead movement makes E look too low.",
     "σ = σe(1+e) and ε = ln(1+e) only before necking.",
     "Necking: dσ/dε = σ; for Kεⁿ, ε = n.",
     "Quote the gauge length with every elongation.",
     "Compression: watch barrelling (friction) and buckling (slenderness)."]

lesson("m2", "Tension and Compression Testing", "Run and interpret tension and compression tests, and convert between engineering and true quantities.", S, F, E, M)
