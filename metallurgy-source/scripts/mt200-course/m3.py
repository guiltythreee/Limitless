from lib import fig, lesson

S = [
("What hardness means", r"""
Press a sharp object into a surface and see how much it gives. **Hardness is resistance of a surface to local permanent deformation.** It is **not** a basic property like density: the number depends on the method, load and indenter, so always quote the scale.

| Kind | Example | What is read |
|---|---|---|
| Scratch | Mohs | which mineral scratches which |
| Indentation | Brinell, Vickers, Knoop, Rockwell | size or depth of the dent |
| Rebound | Shore scleroscope | height a dropped hammer bounces |

**Mohs** is a coarse ordinal scale (1 to 10), so it cannot separate engineering metals.

In a **Shore** test a harder surface spends less energy on plastic deformation, so the hammer rebounds higher. With no other losses, fraction dissipated $=1-h_{rebound}/h_{drop}$. Rebound also depends on elasticity, so rubber and steel numbers cannot be compared.
""" + fig("m3-indenters", "Brinell, Vickers, Knoop and Rockwell C indenters and the dimension read for each")),
("Brinell", r"""
A hard ball, commonly **10 mm**, is pressed in and the impression diameter $d$ measured. Load is divided by the **curved** surface area:

$$\mathrm{BHN}=\frac{2P}{\pi D\left(D-\sqrt{D^2-d^2}\right)}$$

($P$ in kgf, $D$ and $d$ in mm.) Keep $d/D$ about **0.25 to 0.5**. To get the same number with another ball keep $P/D^2$ constant: 3000 kgf on 10 mm matches 750 kgf on 5 mm.

The large dent averages over coarse phases, which suits **grey cast iron**. It is unsuitable for very hard steels: the ball deforms and the dent is too shallow.

**Meyer hardness** divides by the **projected** area, $H_M=4P/\pi d^2$, and

$$\frac{\mathrm{BHN}}{H_M}=\tfrac12\left(1+\sqrt{1-(d/D)^2}\right)$$

**Meyer's law** $P=kd^m$ with $m\approx 2+n$ links the dent to strain hardening: $m=2$ means essentially no hardening ($n=0$). From two loads, $m=\ln(P_2/P_1)/\ln(d_2/d_1)$.
"""),
("Why hardness tracks strength", r"""
The metal under the indenter cannot flow freely: the elastic material around it holds it in. This **constraint** makes the dent resist at about three times the uniaxial flow stress:

$$H\approx3\,\sigma_{flow}$$

(with $H$ in stress units). The material under the dent has already strained by roughly **8%**, so for a hardening metal $\sigma_{flow}$ is the flow stress near that strain, not the first yield stress. This leads to the empirical rules $\mathrm{UTS\ (MPa)}\approx 3.45\times\mathrm{BHN}$ for many steels and about $3.6\times\mathrm{HV}$ for some aluminium alloys.

An **annealed** metal tends to **sink in** around the dent; a heavily **cold-worked** one tends to **pile up**.

:::warning
These ratios are fits for particular alloy families. For a strongly pre-worked alloy the indentation samples flow stress beyond the strain already built in, so a ratio taken from the annealed state fails.
:::
"""),
("Rockwell", r"""
Rockwell reads the **permanent depth** directly, so it is fast and needs little operator judgement. That makes it popular in production.

1. Apply the **minor load** (10 kgf) to seat the indenter and set a zero.
2. Add the major load and allow the **dwell** time.
3. Remove the major load, keep the minor load, read the depth $e$.

| Scale | Indenter | Total load | Number | Use |
|---|---|---|---|---|
| A | 120° diamond cone | 60 kgf | $100-e/0.002$ | very hard, thin cases |
| B | 1/16 in ball | 100 kgf | $130-e/0.002$ | soft steel, brass, aluminium |
| C | 120° diamond cone | 150 kgf | $100-e/0.002$ | hardened steel |

($e$ in mm.) The depth is subtracted from a constant, so **harder gives a higher number**.

A dwell that is too short leaves plastic flow incomplete: the dent is shallow and the reading **too high**. A bright spot under a thin sheet shows the **anvil** affected the reading: use a lighter **superficial** scale.
"""),
("Vickers, Knoop and microhardness", r"""
**Vickers** uses a square diamond pyramid with **136°** between faces:

$$\mathrm{HV}=1.8544\,\frac{P}{d^2}$$

($P$ in kgf, $d$ = mean diagonal in mm.) All its impressions have the same shape at any load, so HV is nearly independent of load on a uniform material. Because $d$ is squared, a 1% error in $d$ gives about 2% in HV.

**Knoop** has a long, shallow rhombic impression. It disturbs little depth and cracks brittle materials less, so it suits thin layers, coatings and ceramics.

Good practice:

- surface **flat and polished** for microhardness;
- thickness at least $1.5d$ (for Vickers $d\approx7h$, where $h$ is depth);
- indents several diagonals apart, since each leaves a work-hardened zone;
- a thin carburised layer is profiled with Vickers or Knoop on a **cross-section**.

At very low loads the hardness often **rises** as the dent gets shallower: the **indentation size effect**, caused largely by extra geometrically necessary dislocations.

**Nanoindentation** records load against depth throughout; the **unloading slope** also gives the elastic modulus.
"""),
]

F = [
("Brinell", r"\mathrm{BHN}=\frac{2P}{\pi D(D-\sqrt{D^2-d^2})}", ["P — kgf", "D — ball diameter, mm", "d — impression diameter, mm"]),
("Brinell to Meyer", r"\mathrm{BHN}/H_M=\tfrac12\left(1+\sqrt{1-(d/D)^2}\right)", ["H_M — load over projected area"]),
("Meyer's law", r"P=kd^m,\quad m\approx 2+n", ["n — strain-hardening exponent"]),
("Vickers", r"\mathrm{HV}=1.8544\,P/d^2", ["P — kgf", "d — mean diagonal, mm"]),
("Rockwell", r"\mathrm{HRC}=100-e/0.002,\quad\mathrm{HRB}=130-e/0.002", ["e — permanent depth, mm"]),
("Strength estimate (steel)", r"\mathrm{UTS\ (MPa)}\approx3.45\times\mathrm{BHN}", ["empirical; alloy dependent"]),
]

E = [
("A Brinell reading", "10 mm ball, 3000 kgf, impression diameter 4.0 mm.", [
    r"$\sqrt{10^2-4^2}=9.165$, so $D-\sqrt{\ }=0.835$ mm.",
    r"BHN $=6000/(\pi\times10\times0.835)=229$.",
    r"Check $d/D=0.4$: within range. Estimated UTS $\approx3.45\times229=790$ MPa."]),
("A Vickers reading", "Load 30 kgf, diagonals 0.530 and 0.540 mm.", [
    r"Mean $d=0.535$ mm.",
    r"HV $=1.8544\times30/0.535^2=194$."]),
("Rockwell depth", "A steel reads HRC 40. How deep is the permanent impression?", [
    r"$40=100-e/0.002$.",
    r"$e=60\times0.002=0.120$ mm."]),
("Meyer index", "d = 3.00 mm at 750 kgf and 4.20 mm at 1500 kgf.", [
    r"$m=\ln2/\ln(4.20/3.00)=0.693/0.336=2.06$.",
    r"$n\approx0.06$: little strain hardening left, as in a cold-worked metal."]),
]

M = ["Always quote the scale: hardness depends on the method.",
     "Brinell: curved area; d/D 0.25–0.5; constant P/D².",
     "Rockwell: depth; minor load first; harder reads higher.",
     "HV = 1.8544 P/d²; 1% in d gives 2% in HV.",
     "H ≈ 3 × flow stress because of constraint."]

lesson("m3", "Hardness Testing", "Choose, perform and interpret scratch, rebound and indentation hardness tests.", S, F, E, M)
