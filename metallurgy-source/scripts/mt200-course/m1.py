from lib import fig, lesson

S = [
("Why materials behave differently", r"""
Think of a material as a crowd of atoms holding hands. How hard they hold decides how stiff it is. How easily they can swap partners decides whether it bends or snaps.

| Class | Bonding | What follows |
|---|---|---|
| Metals | metallic: positive ions in a sea of delocalised electrons | conduct; bonds are non-directional, so planes can slide and the metal deforms plastically |
| Ceramics | ionic / covalent | stiff and hard; dislocations barely move, so a flaw grows before any yielding (brittle in tension) |
| Polymers | covalent chains held by weak secondary bonds | stiffness depends strongly on time and temperature, because chain segments can rearrange |
| Composites | two or more of the above | one constituent gives what the other lacks, e.g. glass fibre strength in a tough, shapeable polyester |

:::takeaway
Stronger bonds (higher melting point) usually mean a **higher modulus** and a **lower thermal expansion**: aluminium (660 °C) → iron (1538 °C) → molybdenum (2620 °C).
:::
"""),
("Levels of structure", r"""
The same material can be looked at from the atom up to the whole bridge. Each level explains different properties.
""" + fig("m1-structure-levels", "Atomic, crystal, micro, macro and mega levels of structure with typical sizes") + r"""
An **optical microscope** on a polished and etched steel shows the **microstructure**: grains and phases.

:::definition
A **structure-insensitive** property (Young's modulus, density, melting point) hardly changes with grain size or cold work, because it comes from bonding. A **structure-sensitive** property (yield strength, hardness, ductility, toughness, creep resistance) depends strongly on the microstructure.
:::

So two bars of the same steel, one quenched and one slowly cooled, have nearly the same $E$ but very different hardness. A turbine blade and a wire of the same nickel can creep very differently.
"""),
("Crystal structures", r"""
A crystal repeats a small box, the **unit cell**. Atoms on a corner are shared by 8 cells, on a face by 2.

| | BCC | FCC | HCP |
|---|---|---|---|
| Atoms per cell $n$ | 2 | 4 | 6 |
| Atoms touch along | body diagonal: $4R=\sqrt3\,a$ | face diagonal: $4R=\sqrt2\,a$ | basal edge: $2R=a$ |
| Packing factor | 0.68 | 0.74 | 0.74 |
| Examples | α-Fe, Mo, W | Cu, Al, γ-Fe, Ni | Mg, Zn, α-Ti |

**Slip** is one plane of atoms gliding over another. FCC has many independent slip systems, HCP has few easy ones at room temperature. That is why FCC aluminium is more ductile than HCP magnesium.
"""),
("The words for mechanical behaviour", r"""
| Word | Plain meaning |
|---|---|
| Stiffness | resistance to **elastic** deformation (slope $E$) |
| Strength | stress it can carry before yielding or breaking |
| Ductility | plastic strain before fracture (drawn into wire) |
| Malleability | can be hammered or rolled into sheet without cracking |
| Hardness | resistance of the surface to local permanent deformation |
| Toughness | total energy absorbed per unit volume up to fracture: area under the whole curve |
| Resilience | elastic energy that can be stored and given back: area up to yield |

Toughness and resilience are both energy per volume ($\text{J/m}^3$).

A curve with high strength that breaks at 2% strain usually encloses **less** area than a moderate-strength curve that reaches 30%, so the second is tougher.

For equal $E$, two materials show equal **elastic** strain at equal stress. That says nothing about their strength or ductility.

A spring must store much energy and return fully: you want **high yield strength with low modulus**, because $U_r=\sigma_y^2/2E$.
"""),
("Changing strength: grains and cold work", r"""
A grain boundary is a roadblock for dislocations. Smaller grains mean more roadblocks. This is the **Hall–Petch** relation

$$\sigma_y=\sigma_0+\frac{k}{\sqrt d}$$

Grain refinement raises strength and can **keep or improve** toughness. Heavy cold work also raises strength but uses up ductility, so toughness falls.

:::warning
Hall–Petch is a fit over ordinary grain sizes. It does not continue down to grains of a few nanometres.
:::
"""),
("Composites: along and across the fibres", r"""
Picture springs. **Along** the fibres they sit side by side and are forced to stretch equally (isostrain), so stiffnesses add by volume:

$$E_{\parallel}=V_fE_f+V_mE_m$$

**Across** the fibres they sit end to end and carry equal stress (isostress), so compliances add:

$$\frac1{E_\perp}=\frac{V_f}{E_f}+\frac{V_m}{E_m}$$

In the isostress case the soft matrix supplies most of the strain, so $E_\perp$ stays close to the matrix value even with very stiff fibres. Along the fibres, the fibres carry the share $V_fE_f/E_\parallel$ of the load.

These are ideal bounds: perfect bonding, straight continuous fibres, elastic behaviour.
"""),
("Choosing a light, stiff material", r"""
| Part | Maximise |
|---|---|
| Tie (stretched rod) of given stiffness and length | $E/\rho$ |
| Beam of square section, given bending stiffness | $\sqrt E/\rho$ |

Steel, aluminium and titanium all have $E/\rho\approx 26$, so swapping a steel tie for an aluminium one saves almost no mass. CFRP is far better on both indices. A beam rewards low density more than a tie does.
"""),
]

F = [
("Atomic packing factor", r"\mathrm{APF}=\frac{n\,\tfrac43\pi R^3}{V_{cell}}", ["n — atoms per cell", "R — atomic radius"], "0.68 BCC, 0.74 FCC and HCP"),
("Theoretical density", r"\rho=\frac{nA}{V_{cell}N_A}", ["A — molar mass", "N_A — 6.022×10²³ per mol"], "Keep a in cm to get g/cm³."),
("Modulus of resilience", r"U_r=\frac{\sigma_y^2}{2E}", ["σ_y — yield stress", "E — Young's modulus"], "Linear elastic up to yield."),
("Hall–Petch", r"\sigma_y=\sigma_0+k\,d^{-1/2}", ["d — grain size in metres if k is in MPa·m^½"], None),
("Rule of mixtures (along fibres)", r"E_\parallel=V_fE_f+V_mE_m", ["V — volume fraction, V_f + V_m = 1"], "Isostrain."),
("Across fibres", r"E_\perp=\left(\frac{V_f}{E_f}+\frac{V_m}{E_m}\right)^{-1}", ["f — fibre, m — matrix"], "Isostress."),
]
F = [f if f[3] else f[:3] for f in F]

E = [
("Radius and density of an FCC metal", "Aluminium is FCC with a = 0.405 nm and A = 26.98 g/mol. Find R and the density.", [
    r"FCC atoms touch along the face diagonal: $R=\sqrt2a/4=0.3536\times0.405=0.143$ nm.",
    r"Four atoms per cell: $\rho=\dfrac{4\times26.98}{(4.05\times10^{-8})^3\times6.022\times10^{23}}$.",
    r"$\rho = 2.70\ \text{g/cm}^3$, which matches the measured value, a useful check."]),
("Composite in both directions", "40 vol% carbon fibre (E = 230 GPa) in epoxy (E = 3 GPa). Find the two moduli and the fibre load share along the fibres.", [
    r"Along: $E_\parallel=0.4(230)+0.6(3)=93.8$ GPa.",
    r"Across: $1/E_\perp=0.4/230+0.6/3=0.2017$, so $E_\perp=4.96$ GPa.",
    r"Fibre share $=0.4\times230/93.8=98\%$."]),
("Two-point Hall–Petch", "σ_y is 180 MPa at d = 64 µm and 260 MPa at d = 16 µm. Predict σ_y at d = 4 µm.", [
    r"Work with $x=d^{-1/2}$ in µm$^{-1/2}$: $x=0.125,\ 0.25,\ 0.5$.",
    r"Slope $k=(260-180)/(0.25-0.125)=640$; intercept $\sigma_0=180-640(0.125)=100$ MPa.",
    r"$\sigma_y=100+640(0.5)=420$ MPa."]),
("Which spring steel stores more?", "A: σ_y = 800 MPa, E = 200 GPa. B (a titanium alloy): σ_y = 800 MPa, E = 110 GPa.", [
    r"$U_r(A)=800^2/(2\times200000)=1.60$ MJ/m³.",
    r"$U_r(B)=800^2/(2\times110000)=2.91$ MJ/m³.",
    r"B stores $200/110=1.82$ times more: at equal yield, the lower modulus wins."]),
]

M = ["Atoms per cell: BCC 2, FCC 4, HCP 6. APF: 0.68, 0.74, 0.74.",
     "E is set by bonding; strength, hardness and ductility by microstructure.",
     "Toughness = whole area; resilience = elastic area.",
     "Grain refinement is the strengthening route that need not cost toughness.",
     "Tie: E/ρ. Beam: √E/ρ."]

lesson("m1", "Introduction to Materials", "Link bonding and structure to mechanical properties, and use the basic property calculations.", S, F, E, M)
