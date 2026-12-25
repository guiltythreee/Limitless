from lib import fig, lesson

S = [
("Torsion", r"""
Twist a rod. Each cross-section turns a little relative to the next. A **circular** section stays flat and undistorted, which is why torsion specimens are round.
""" + fig("m4-torsion", "Shear stress across a shaft, and brittle and ductile torsion fractures") + r"""
In the elastic range

$$\tau=\frac{Tr}{J},\qquad J=\frac{\pi d^4}{32}\ \left[\text{hollow: }\frac{\pi(D^4-d_i^4)}{32}\right],\qquad\theta=\frac{TL}{GJ}$$

Stress is zero on the axis and largest at the **surface**. A hollow shaft is therefore efficient: the removed core carried little. Boring 20 mm out of 30 mm removes only $(20/30)^4=20\%$ of the stiffness.

**Pure shear** $\tau$ equals principal stresses $+\tau$ and $-\tau$ at 45°. So a **ductile** rod shears off on a flat plane normal to the axis, and a **brittle** one breaks on a 45° helix, where tension is greatest.

Nothing necks or barrels in torsion, so very large plastic strains can be studied.

With von Mises, $\tau_y=\sigma_y/\sqrt3$. For an elastic–perfectly plastic solid shaft, fully plastic torque is $4/3$ of first-yield torque.

In a single crystal under tension the resolved shear stress is $\sigma\cos\phi\cos\lambda$ (**Schmid's law**), and that product is at most $1/2$.
"""),
("Impact testing", r"""
A heavy pendulum breaks a **notched** bar. The height it fails to regain is the energy absorbed.

| | Charpy | Izod |
|---|---|---|
| Support | both ends, horizontal | one end clamped, vertical |
| Struck | opposite the notch | notched face, above the clamp |

With angles measured from the downward vertical, release $\alpha$, rise $\beta$:

$$E=mgR(\cos\beta-\cos\alpha),\qquad v=\sqrt{2gR(1-\cos\alpha)}$$

Read a **free swing** with no specimen and subtract it (friction and windage). Keep the absorbed energy below about **80% of capacity** so the hammer keeps its speed. Energy per unit area = energy / ligament area.

A Charpy value is **not** fracture toughness: it is the total energy from a blunt notch at a high rate. It compares materials and finds the transition temperature.
"""),
("Ductile to brittle transition", fig("m4-dbtt", "Charpy energy against temperature for BCC and FCC metals") + r"""
In **BCC** ferritic steels, dislocations need heat to cross a high lattice resistance. On cooling the yield stress climbs steeply until **cleavage** happens first. FCC metals such as austenitic steel show no sharp transition.

Cleavage is favoured by **low temperature, high loading rate and a sharp notch**. **Grain refinement** lowers the transition temperature; more carbon or phosphorus raises it.

The transition temperature depends on the rule chosen:

- **energy criterion**: temperature where energy reaches 27 J;
- **mid-shelf**: temperature where energy is halfway between the lower and upper shelves.

Interpolate between data points. A steel may be tough at room temperature yet unsafe in the Arctic if its transition lies above the service temperature.
"""),
("Fatigue: loading and life", r"""
Bend a paper clip to and fro and it breaks, though one bend did nothing. **Fatigue** is cracking under repeated loads, often well below yield.
""" + fig("m4-fatigue", "A stress cycle and the Goodman, Soderberg and Gerber lines") + r"""
$$\sigma_a=\frac{\sigma_{max}-\sigma_{min}}2,\quad\sigma_m=\frac{\sigma_{max}+\sigma_{min}}2,\quad R=\frac{\sigma_{min}}{\sigma_{max}}$$

The **S–N curve** plots amplitude against cycles to failure. Many steels have an **endurance limit**: an amplitude below which life is practically unlimited. Most non-ferrous alloys do not.

**High-cycle** fatigue is essentially elastic; **low-cycle** fatigue has significant plastic strain in each cycle. On log–log axes **Basquin** gives $\sigma_a\propto N^b$, so $b=\log(\sigma_2/\sigma_1)/\log(N_2/N_1)$.

A **tensile mean stress** holds the crack open for more of each cycle and shortens life. Design lines:

$$\text{Goodman: }\frac{\sigma_a}{\sigma_e}+\frac{\sigma_m}{\sigma_{UTS}}=\frac1{n_f}$$

**Soderberg** replaces UTS by yield strength and is the most conservative; **Gerber** uses a parabola.

**Miner's rule** adds damage: failure when $\sum n_i/N_i=1$. It ignores the order of loading, so treat it as an estimate.

Cracks start at **surface stress raisers**. **Shot peening** puts the surface into compression and helps. A fracture face with curved **beach marks** from one point plus a rough area means slow fatigue growth followed by sudden overload.
"""),
("Creep", r"""
Hang a load on a hot wire and it keeps stretching. **Creep** is time-dependent permanent strain under sustained load, significant above about $0.4\,T_m$ (kelvin).
""" + fig("m4-creep", "Creep curve with primary, secondary and tertiary stages") + r"""
- **Primary**: rate falls as hardening builds up.
- **Secondary**: nearly constant minimum rate; hardening balances recovery.
- **Tertiary**: rate rises to rupture. At constant load, necking and voids shrink the section and raise the true stress.

The steady rate follows an **Arrhenius** law $\dot\varepsilon=Ae^{-Q/RT}$ at fixed stress, so two temperatures give

$$Q=\frac{R\ln(\dot\varepsilon_2/\dot\varepsilon_1)}{1/T_1-1/T_2}$$

The **Larson–Miller** parameter $P=T(C+\log t_r)$, $C\approx20$, trades temperature for time: short hot tests predict long rupture lives. It assumes the same mechanism in both.

| Conditions | Mechanism | Grain size |
|---|---|---|
| high stress, intermediate temperature | dislocation climb and glide | weak effect |
| low stress, very high temperature | diffusion: Nabarro–Herring (lattice, $\propto d^{-2}$), Coble (boundaries, $\propto d^{-3}$) | finer grains creep **faster** |

Turbine blades are grown as **single crystals** to remove grain boundaries. Note the contrast: fine grains help at room temperature and hurt in creep.
"""),
]

F = [
("Torsion", r"\tau=Tr/J,\quad J=\pi d^4/32,\quad\theta=TL/GJ", ["T — torque", "θ — radians"]),
("Charpy energy", r"E=mgR(\cos\beta-\cos\alpha)", ["α — release angle, β — rise angle, from the downward vertical"]),
("Stress cycle", r"\sigma_a=\tfrac{\sigma_{max}-\sigma_{min}}2,\ \sigma_m=\tfrac{\sigma_{max}+\sigma_{min}}2,\ R=\tfrac{\sigma_{min}}{\sigma_{max}}", []),
("Goodman", r"\sigma_a/\sigma_e+\sigma_m/\sigma_{UTS}=1/n_f", ["σ_e — endurance limit", "n_f — safety factor"]),
("Miner's rule", r"\sum n_i/N_i=1", ["n — cycles used", "N — cycles to failure"]),
("Creep activation energy", r"Q=\frac{R\ln(\dot\varepsilon_2/\dot\varepsilon_1)}{1/T_1-1/T_2}", ["R — 8.314 J/(mol·K)", "T in kelvin, same stress"]),
("Larson–Miller", r"P=T(C+\log_{10}t_r)", ["t_r — hours", "C ≈ 20"]),
]

E = [
("Shaft in torsion", "A 40 mm solid shaft, 1.5 m long, G = 80 GPa, carries 1.0 kN·m.", [
    r"$J=\pi(40)^4/32=2.513\times10^5$ mm⁴.",
    r"$\tau_{max}=10^6\times20/J=79.6$ MPa.",
    r"$\theta=10^6\times1500/(80000\times J)=0.0746$ rad."]),
("Pendulum energy", "m = 25 kg, R = 0.75 m, released at 130°, rises to 90°.", [
    r"$\cos90^\circ-\cos130^\circ=0+0.643=0.643$.",
    r"$E=25\times9.81\times0.75\times0.643=118$ J."]),
("Goodman check", "σ_UTS = 700, σ_e = 300 MPa; σ_max = 300, σ_min = 60 MPa.", [
    r"$\sigma_a=120$, $\sigma_m=180$ MPa.",
    r"$1/n_f=120/300+180/700=0.657$, so $n_f=1.52$."]),
("Miner's rule", "3×10⁴ cycles used where N = 1.5×10⁵. How many remain where N = 4×10⁵?", [
    r"Damage used $=0.20$.",
    r"Remaining $=0.80\times4\times10^5=3.2\times10^5$ cycles."]),
("Larson–Miller extrapolation", "Rupture in 100 h at 1000 K, C = 20. Life at 950 K, same stress?", [
    r"$P=1000(20+2)=22000$.",
    r"$\log t=22000/950-20=3.16$.",
    r"$t\approx1440$ h."]),
]

M = ["Torsion: ductile breaks flat, brittle breaks on a 45° helix.",
     "Charpy energy is not K_IC.",
     "BCC steels have a transition temperature; FCC metals do not.",
     "Goodman uses UTS, Soderberg yield.",
     "Creep matters above about 0.4 T_m; fine grains creep faster by diffusion."]

lesson("m4", "Miscellaneous Testing Methods", "Analyse torsion, impact, fatigue and creep tests.", S, F, E, M)
