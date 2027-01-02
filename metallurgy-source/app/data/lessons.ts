// Condensed lesson theory for MT202, one entry per chapter. Kept in the
// bundle (small); the 522 quiz questions live in public/data and load on
// demand. Content is derived from the MT202 modules / condensed notes.

export type Section = { h: string; p: string };
export type Formula = { name: string; expr: string; note?: string; vars?: string[] };

export type Lesson = {
  id: string;
  title: string;
  subtitle: string;
  aim: string;
  sections: Section[];
  formulas: Formula[];
  memorise: string[];
};

export const LESSONS: Record<string, Lesson> = {
  ch01: {
    id: "ch01",
    title: "Atomic Structure and Interatomic Bonding",
    subtitle: "Chapter 1 · 30 questions",
    aim: "Know why atoms bond the way they do — every macroscopic property in this course traces back to the shape of the interatomic energy curve.",
    sections: [
      {
        h: "Branches of metallurgy",
        p: "**Physical metallurgy** — how the physical/mechanical properties of metals and alloys are controlled by composition, mechanical treatment and heat treatment; the *microstructure–property correlation*.\n**Extractive (process) metallurgy** — obtaining metals from ores.\n**Mechanical metallurgy** — behaviour under applied loads.\n\n:::warning Exam trap (P1)\nOre extraction is **never** physical metallurgy — that is extractive metallurgy.\n:::",
      },
      {
        h: "Atomic number, mass and shells",
        p: "*Z* = number of protons (defines the element). *A* = protons + neutrons (mass number).\n\nMaximum electrons in shell *n*:\n\n$$ N_{\\max} = 2n^2 $$\n\n→ 2, 8, 18, 32 for $n=1\\dots4$.\n\n**Four quantum numbers:**\n- **n** — shell energy level\n- **l** — subshell shape ($l=0$, 1, 2, 3 → s, p, d, f)\n- **mₗ** — orbital orientation\n- **mₛ** — spin (±½)\n\n**Pauli exclusion:** a quantum state holds at most two electrons, of opposite spin.\nThe famous exception: **4s fills before 3d** — this single fact is why the transition metals (Fe, Ti, Cr, Mn) exist as a distinct family with variable valence.",
      },
      {
        h: "The four bond types",
        p: "| Bond | Mechanism | Energy (kJ/mol) | Character |\n|---|---|---|---|\n| Ionic | electron transfer, Coulomb attraction | 600–1500 | hard, brittle, insulator |\n| Covalent | shared localised electron pairs | 200–1000 | strongly directional (diamond) |\n| Metallic | shared *delocalised* electron gas | 70–850 | conducting, ductile, lustrous |\n| Van der Waals | induced-dipole attraction | 1–10 | weak, secondary, low-T only |\n\nMetallic bonding is **non-directional** — ion cores can slide past one another without breaking a specific bond. That is the origin of ductility, not any 'heat treatment' argument.\n\n:::warning Exam trap (P3)\nBonding energy is **potential energy**, never thermal.\n:::",
      },
      {
        h: "The interatomic energy curve E(r)",
        p: "The interatomic energy balances a long-range attraction against a steep short-range repulsion:\n\n$$ E(r) = -\\frac{A}{r^{m}} + \\frac{B}{r^{n}}, \\qquad n > m $$\n\n(the repulsive wall rises more steeply as r → 0 precisely because **n > m**).\n\nAt **r₀** (equilibrium spacing): net force zero, i.e. **$\\frac{d E}{d r}=0$** — but the attractive and repulsive forces are each *finite*, only their *sum* vanishes.\n\nThree links to engineering properties:\n- **Curvature at r₀ → elastic modulus** (stiff well = stiff material)\n- **Asymmetry of the well → thermal expansion** (added energy makes the atom oscillate about a *larger* average spacing)\n- **Depth E₀ → bond energy → melting point**\n\n:::takeaway Key takeaway\nr₀ fixes the *atomic diameter* — it does **not** fix coordination number.\n:::\n\n:::warning Exam trap (P1/P3)\nThe three links above are the course's favourite P1/P3 source: depth of the well gives the melting point; nothing here fixes the coordination number.\n:::",
      },
    ],
    formulas: [
      { name: "Shell capacity", expr: "N_{\\max} = 2n^2", vars: ["n — principal quantum number (shell number)"], note: "n = 3 → 18 electrons" },
      { name: "Interatomic energy", expr: "E(r) = -\\frac{A}{r^{m}} + \\frac{B}{r^{n}}", vars: ["r — interatomic separation", "A, m — attraction constants", "B, n — repulsion constants (n > m)"], note: "equilibrium at r₀, where dE/dr = 0" },
      { name: "Force", expr: "F = -\\frac{dE}{dr}", vars: ["E — interaction energy", "r — interatomic separation"], note: "zero at r₀; each component force is finite there" },
    ],
    memorise: [
      "Bond energies: vdW 1–10 < metallic 70–850 < covalent 200–1000 < ionic 600–1500 kJ/mol.",
      "$l=0$, 1, 2, 3 → s, p, d, f (memorise cold — recurs all course).",
      "4s before 3d → transition metals, variable valence.",
      "Curvature → modulus · Asymmetry → thermal expansion · Depth → melting point.",
    ],
  },

  ch02: {
    id: "ch02",
    title: "Structure of Metals",
    subtitle: "Chapter 2 · 48 questions",
    aim: "Crystal structures, close-packing, Miller indices and diffraction — the geometric skeleton every later chapter hangs on.",
    sections: [
      {
        h: "Crystalline vs amorphous",
        p: "A **crystal** has long-range periodic order; an **amorphous** solid has only short-range order. Metals crystallise because the metallic bond is non-directional — nothing resists the atoms packing into the most efficient arrangement. The repeating unit is the **unit cell**; the array of cell corners is the **lattice**.",
      },
      {
        h: "Crystal systems and Bravais lattices",
        p: "Start with one unit cell. Six numbers describe its shape: three edge lengths (a, b, c) and the three angles between them (α, β, γ). Sorting cells by which of these are equal gives **7 crystal systems**. Adding extra lattice points (at the body centre, face centres or base centres) gives **14 Bravais lattices**.\n\n| System | Edges | Angles | Lattices |\n|---|---|---|---|\n| Cubic | a = $b=c$ | $\\alpha=\\beta=\\gamma=90^{\\circ}$ | 3 (P, I, F) |\n| Tetragonal | a = $b\\ne c$ | all 90° | 2 (P, I) |\n| Orthorhombic | a ≠ $b\\ne c$ | all 90° | 4 (P, I, F, C) |\n| Rhombohedral | a = $b=c$ | $\\alpha=\\beta=\\gamma\\ne90^{\\circ}$ | 1 |\n| Hexagonal | a = $b\\ne c$ | $\\alpha=\\beta=90^{\\circ}$, $\\gamma=120^{\\circ}$ | 1 |\n| Monoclinic | a ≠ $b\\ne c$ | $\\alpha=\\gamma=90^{\\circ}\\ne\\beta$ | 2 (P, C) |\n| Triclinic | a ≠ $b\\ne c$ | $\\alpha\\ne\\beta\\ne\\gamma$ | 1 |\n\n:::note\nHCP is a crystal structure, not a Bravais lattice: it is the hexagonal lattice with two atoms attached to each lattice point.\n:::",
      },
      {
        h: "BCC, FCC, HCP — the master table",
        p: "| Property | BCC | FCC | HCP |\n|---|---|---|---|\n| Atoms per cell | 2 | 4 | 6 |\n| Coordination number | 8 | 12 | 12 |\n| Atomic packing factor | 0.68 | 0.74 | 0.74 |\n| Close-packed planes | none true | {111} | (0001) |\n| c/a ideal | — | — | 1.633 |\n| Examples | α-Fe, Cr, W, Mo | γ-Fe, Cu, Al, Au | Ti, Zn, Mg, Co |\n\nAtomic-radius relations: $r_{\\mathrm{BCC}} = \\frac{\\sqrt{3}}{4}a$, $r_{\\mathrm{FCC}} = \\frac{\\sqrt{2}}{4}a$, HCP $a = 2r$.\nFCC and HCP share APF 0.74 — the two densest packings, differing only in stacking sequence (ABCABC vs ABAB).",
      },
      {
        h: "Polymorphism (allotropy)",
        p: "The same element changes structure with temperature. For iron: **α-Fe (BCC) → γ-Fe (FCC, above 912 °C) → δ-Fe (BCC, above 1394 °C)**. Carbon's far higher solubility in FCC γ-iron (2.11 wt%) than in BCC α-iron (0.02 wt%) is the entire basis of steel heat treatment.",
      },
      {
        h: "Miller indices",
        p: "**Directions [uvw]** — intercept-free vector components in units of the edge; negative components get a bar.\n**Planes (hkl)** — take intercepts, reciprocate, clear fractions. Key planes: (100) face, (110) diagonal, (111) octahedral close-packed plane in FCC. (001)-type planes of HCP need the four-index (hkil) system with i = −(h+k).\n\n**Interplanar spacing** (cubic):\n\n$$ d_{hkl} = \\frac{a}{\\sqrt{h^2 + k^2 + l^2}} $$\n\n:::takeaway\nFor cubic systems, larger $(h^2+k^2+l^2)$ means smaller $d_{hkl}$; higher-order reflections correspond to the same family.\n:::",
      },
      {
        h: "Linear and planar density",
        p: "These count how tightly atoms are packed along a line or on a plane. Slip happens on the most densely packed planes and directions, which is why this matters.\n\n$$ \\text{LD} = \\frac{\\text{atoms centred on the line}}{\\text{length of the line}}, \\qquad \\text{PD} = \\frac{\\text{atoms centred on the plane}}{\\text{area of the plane}} $$\n\n**Example: FCC [110], the face diagonal.** Its length is $a\\sqrt{2}$. It holds half an atom at each end and one in the middle, so 2 atoms. LD $= 2/(a\\sqrt{2})$.\n\n**Example: FCC (111).** The plane inside the cell is an equilateral triangle of side $a\\sqrt{2}$, with area $\\sqrt{3}a^2/2$. Three corners give $3 \\times 1/6$ and three edge midpoints give $3 \\times 1/2$, so 2 atoms. PD $= 4/(\\sqrt{3}a^2)$.\n\n| Structure | Densest direction | LD | Densest plane | PD |\n|---|---|---|---|---|\n| FCC | ⟨110⟩ | $\\sqrt{2}/a$ | {111} | $4/(\\sqrt{3}a^2)$ |\n| BCC | ⟨111⟩ | $2/(\\sqrt{3}a)$ | {110} | $\\sqrt{2}/a^2$ |",
      },
      {
        h: "X-ray diffraction — Bragg's law",
        p: "$$ n\\lambda = 2d\\sin\\theta $$\n\nParallel rays reflected from successive planes interfere constructively only at specific angles θ — measuring θ (for known λ) gives d, hence the lattice parameter. This is how the structures above were proven, and how phases are identified experimentally.",
      },
      {
        h: "Void sites",
        p: "FCC has 4 octahedral voids per cell ($\\frac{r_{\\mathrm{void}}}{r_{\\mathrm{atom}}}=0.414$) and 8 tetrahedral voids (0.225). BCC has only *distorted octahedral* sites (0.155) — small enough that carbon's presence there strains the lattice hard, which is why BCC α-iron dissolves almost no carbon (0.02 wt%) while FCC γ-iron dissolves 2.11 wt%.",
      },
    ],
    formulas: [
      { name: "BCC radius", expr: "r = \\frac{\\sqrt{3}}{4}a", vars: ["r — atomic radius", "a — lattice parameter"], note: "atoms touch along body diagonal" },
      { name: "FCC radius", expr: "r = \\frac{\\sqrt{2}}{4}a", vars: ["r — atomic radius", "a — lattice parameter"], note: "atoms touch along face diagonal: $\\sqrt{2}\\,a = 4r$" },
      { name: "Packing factor", expr: "APF = \\frac{(\\text{atoms/cell})\\,\\times\\,V_{\\text{atom}}}{V_{\\text{cell}}}", note: "0.68 BCC, 0.74 FCC/HCP" },
      { name: "Plane spacing", expr: "d_{hkl} = \\frac{a}{\\sqrt{h^2+k^2+l^2}}", vars: ["a — cubic lattice parameter", "h,k,l — Miller indices"], note: "cubic only" },
      { name: "Bragg's law", expr: "n\\lambda = 2d\\sin\\theta", vars: ["n — order (integer)", "\\lambda — wavelength", "d — interplanar spacing", "\\theta — Bragg angle"], note: "constructive diffraction condition" },
    ],
    memorise: [
      "BCC/FCC/HCP: 2·4·6 atoms, CN 8·12·12, APF 0.68·0.74·0.74.",
      "FCC close-packed planes {111}; HCP (0001); BCC has NO true close-packed plane.",
      "α-Fe BCC → 912 °C → γ-Fe FCC → 1394 °C → δ-Fe BCC.",
      "Carbon solubility in $\\gamma-\\mathrm{Fe}\\approx2.11$ wt% vs $\\alpha-\\mathrm{Fe}\\approx0.02$ wt% — the key to all steel heat treatment.",
      "$n\\lambda=2d\\sin\\theta$; $d_{hkl}=\\frac{a}{\\sqrt{h^{2}+k^{2}+l^{2}}}$.",
    ],
  },

  ch03: {
    id: "ch03",
    title: "Solidification of Metals",
    subtitle: "Chapter 3 · 53 questions",
    aim: "Nucleation → growth → casting structure. This chapter is dense with P3 (latent heat = bonding energy) traps — read the energy sections twice.",
    sections: [
      {
        h: "Cooling curves and latent heat",
        p: "Pure metal: temperature falls, then **arrests** at Tm while liquid → solid, then falls again. The plateau exists because solidification *releases* latent heat of fusion, which balances heat loss.\n\n:::warning Exam trap (P3)\nThat latent heat is the extra **bonding (potential) energy** released when atoms fall into the deeper energy wells of the solid. It is NOT 'kinetic energy gained', and the plateau is NOT 'atoms moving slower'. The thermal energy of the atoms is unchanged during the arrest.\n:::",
      },
      {
        h: "Methods of producing solid metal",
        p: "A metal can be built up from a liquid, from solid powder, from ions or from vapour.\n\n| Route | How the solid forms | Typical use |\n|---|---|---|\n| Casting | liquid freezes in a mould | most metals start this way |\n| Powder metallurgy | powder is pressed, then sintered below the melting point | W, cemented carbides, porous bearings |\n| Electrodeposition | metal ions are reduced on a cathode | refining copper, plating |\n| Vapour deposition | vapour condenses on a surface | thin films, coatings |\n\n**Common moulding methods:** sand casting (cheap, slow cooling, coarse grains), permanent-mould and die casting (fast cooling, fine grains), investment casting (intricate shapes), centrifugal casting (pipes) and continuous casting (most steel today).",
      },
      {
        h: "Nucleation",
        p: "A growing embryo balances two terms:\n$$ \\Delta G = \\frac{4}{3}\\pi r^3 \\Delta G_v + 4\\pi r^2 \\gamma $$\n\n$$ r^* = -\\frac{2\\gamma}{\\Delta G_v}, \\qquad \\Delta G^* = \\frac{16\\pi\\gamma^3}{3(\\Delta G_v)^2} $$\n\n:::note Sign convention\n$\\Delta G_v$ is the *signed* volume free-energy change, negative below $T_m$: the volume term drives the transformation and the surface term opposes it. With that sign, $r^* = -2\\gamma/\\Delta G_v > 0$; written with the magnitude it is $r^* = 2\\gamma/|\\Delta G_v|$. Larger supercooling makes $\\Delta G_v$ more negative, so $r^*$ falls.\n:::\n\n- **Homogeneous** nucleation needs huge supercooling (~0.2 Tm) — rare in practice.\n- **Heterogeneous** nucleation on mould walls, oxides, inoculants: same physics but the substrate replaces part of the new surface, collapsing $\\Delta G^*$. Practically all solidification is heterogeneous — that is why castings have coarse grains unless inoculated.",
      },
      {
        h: "Growth",
        p: "Below Tm the driving force pushes the solid/liquid interface forward.\n- **Planar growth** — pure metals, high gradient: smooth front.\n- **Cellular / dendritic growth** — alloys: solute is rejected at the interface, creating **constitutional supercooling** ahead of the front; the planar front breaks into cells, then dendrites with primary arms, secondary arms and arm spacing set by cooling rate (faster cooling → finer arms → finer segregation).",
      },
      {
        h: "Undercooling and the shape of the growing front",
        p: "A liquid does not start freezing exactly at $T_m$, because a tiny nucleus costs surface energy. It must first cool below $T_m$. This gap, $\\Delta T = T_m - T$, is the **undercooling**. When nuclei appear, the released latent heat warms the metal back towards $T_m$; this temperature rise is called **recalescence**.\n\nThe temperature gradient ahead of the solid then decides the shape of the front in a pure metal:\n- **Liquid hotter than the interface.** Heat leaves through the solid. A bump that pokes forward meets hotter liquid and is held back, so the front stays **planar**.\n- **Liquid colder than the interface (undercooled).** A bump that pokes forward meets colder liquid and grows even faster, so it shoots out as a **dendrite**, then grows side arms.",
      },
      {
        h: "Cast structure of an ingot",
        p: "Three zones, outside inward:\n1. **Chill zone** — fine equiaxed grains at the cold mould wall (rapid nucleation).\n2. **Columnar zone** — elongated grains growing along the thermal gradient, competitive growth.\n3. **Equiaxed centre** — grains nucleated in the undercooled bulk liquid.\nFaster cooling, inoculation and mechanical agitation shrink the columnar zone and enlarge the equiaxed zone.",
      },
      {
        h: "Surface defects, eutectic freezing and single crystals",
        p: "**Surface defects in castings**\n- **Cold shut:** two streams of metal meet but are too cold to fuse.\n- **Misrun:** metal freezes before the mould is full.\n- **Hot tear:** a crack made while the casting is nearly solid, because the mould resists shrinkage.\n- **Scab:** a rough patch where mould sand has broken away.\n\n**Eutectic freezing.** A eutectic liquid freezes at one temperature into two solids at once. They grow side by side, usually as alternate plates (**lamellae**) or rods, so atoms only need to diffuse a short distance sideways.\n\n**Single crystals.** If only one nucleus is allowed to grow, the whole body is one crystal. **Bridgman:** pull the mould slowly through a temperature gradient. **Czochralski:** dip a seed into the melt and slowly withdraw it (silicon). Single-crystal turbine blades resist creep because they have no grain boundaries.",
      },
      {
        h: "Killed, semi-killed and rimming steel",
        p: "The root cause is dissolved oxygen. During freezing, oxygen and carbon are pushed into the remaining liquid and react:\n\n$$ \\text{C} + \\text{O} \\rightarrow \\text{CO (gas)} $$\n\nHow much oxygen is removed before casting (with Mn, Si and Al) decides how much CO forms.\n\n| Property | Killed | Semi-killed | Rimming |\n|---|---|---|---|\n| Deoxidation | complete (Si, Al) | partial | very little |\n| Gas evolved | none, melt lies quiet | some | vigorous boiling |\n| Pipe | deep | small | little or none |\n| Blowholes | none | a few | many, below the surface |\n| Segregation | least | moderate | strong: pure rim, impure core |\n| Ingot yield | lower (top is cut off) | intermediate | high |\n| Typical use | alloy and high-carbon steels, forgings | structural steel | low-carbon sheet and wire |\n\nIn rimming steel the blowholes take up the space that shrinkage would have left, so there is almost no pipe. Blowholes with clean, unoxidised walls weld shut during hot rolling.",
      },
      {
        h: "Porosity: sponginess and blowholes",
        p: "There are two different causes of holes.\n- **Shrinkage porosity (sponginess):** dendrite arms interlock and cut off small pockets of liquid. When a pocket freezes and shrinks, nothing can refill it. Alloys with a wide freezing range suffer most.\n- **Gas porosity (blowholes):** gas dissolves much more in the liquid than in the solid (for example H in Al). On freezing, the rejected gas forms rounded bubbles that stay trapped.\n\n**Tell them apart:** shrinkage holes are ragged and irregular; gas holes are smooth and round.\n\n**Remedies:** degas the melt (inert-gas flushing or vacuum), deoxidise, pour dry metal into a dry mould, and feed the casting properly.",
      },
      {
        h: "Shrinkage and piping",
        p: "Most metals are denser as solids than as liquids, so they **shrink** while freezing (roughly 3 to 7%). Bi, Ga and Si are exceptions: they expand.\n\nAn ingot freezes from the walls and bottom inwards. Each frozen layer draws liquid from the centre, so the liquid level keeps falling. The result is a funnel-shaped cavity at the top, the **pipe**. A cavity trapped lower down is a **secondary pipe**.\n\n**Remedies:** a **hot top** or **riser** keeps a reservoir of liquid that freezes last and feeds the casting; chills and mould design make freezing move towards the riser. The piped top of an ingot is cut off and scrapped.",
      },
      {
        h: "Segregation and homogenisation",
        p: "Dendritic growth rejects solute → **coring** (microsegregation: dendrite arms solute-rich, centres solute-poor). Coring is removed by **diffusion annealing (homogenisation)** at high temperature — which itself calls on Chapter 8's diffusion equations.",
      },
    ],
    formulas: [
      { name: "Nucleation balance", expr: "\\Delta G = \\frac{4}{3}\\pi r^3 \\Delta G_v + 4\\pi r^2 \\gamma", vars: ["\\Delta G — total free-energy change of the embryo", "r — radius of the embryo", "\\Delta G_v — volume free-energy change per unit volume (negative below $T_m$)", "\\gamma — surface energy per unit area"], note: "volume term drives the transformation; surface term opposes it" },
      { name: "Critical radius", expr: "r^* = -\\frac{2\\gamma}{\\Delta G_v}", vars: ["r^* — critical (nucleus) radius", "\\gamma — solid/liquid surface energy", "\\Delta G_v — volume free-energy change per unit volume (negative below $T_m$)"], note: "larger supercooling makes $\\Delta G_v$ more negative → smaller $r^*$; with the magnitude, $r^* = 2\\gamma/|\\Delta G_v|$" },
      { name: "Barrier height", expr: "\\Delta G^* = \\frac{16\\pi\\gamma^3}{3(\\Delta G_v)^2}", note: "homogeneous ≫ heterogeneous" },
      { name: "Bulk driving force", expr: "\\Delta G_v \\approx \\frac{\\Delta H_f \\cdot \\Delta T}{T_m}", vars: ["\\Delta H_f — latent heat of fusion", "\\Delta T — supercooling", "T_m — melting temperature (absolute)"], note: "ΔT = supercooling" },
    ],
    memorise: [
      "Latent heat of fusion = bonding (potential) energy released. [P3, appears every quiz]",
      "Cooling-curve plateau = heat release balancing heat loss; temperature stays at Tm.",
      "$r^{\\ast}=\\frac{2\\gamma}{\\vert \\Delta G_{v}\\vert }$ (signed: $-\\frac{2\\gamma}{\\Delta G_{v}}$, $\\Delta G_{v}<0$ below Tm); more supercooling → smaller critical nucleus → more nuclei → finer grains.",
      "Zones: chill → columnar → equiaxed; columnar grows along the temperature gradient.",
      "Dendrite arm spacing decreases with cooling rate: faster cooling → finer arms → shorter homogenisation time.",
    ],
  },

  ch04: {
    id: "ch04",
    title: "Constitution of Alloys and Alloy Solidification",
    subtitle: "Chapter 4 · 42 questions",
    aim: "Read any phase diagram cold: phases, tie lines, lever rule, invariant reactions — plus what actually happens as an alloy of each class solidifies.",
    sections: [
      {
        h: "Phases, microconstituents, solubility",
        p: "A **phase** is a homogeneous portion of the system with one composition and one structure. A **microconstituent** is any structurally distinct feature seen in a micrograph (e.g. pearlite, proeutectoid α). Complete solubility needs the **Hume–Rothery** conditions: same crystal structure, similar electronegativity, similar size (within ~15%), and (for FCC) similar valence.\n**Substitutional** solute atoms sit on lattice sites; **interstitial** ones (C, N, H) sit in voids.",
      },
      {
        h: "The Gibbs phase rule (condensed)",
        p: "$$ P + F = C + 1 $$\n\n(constant pressure; $C$ = components, $P$ = phases, $F$ = degrees of freedom).\n\n- **$P = 1$ → $F = 1$** (temperature free to vary)\n- **$P = 2$ → $F = 1$** (pick T, compositions fixed by the tie line)\n- **$P = 3$ → $F = 0$** (invariant point — fixed composition *and* fixed temperature)\n\n:::definition Gibbs phase rule (condensed)\nAt constant pressure, the number of independent intensive variables is $F = C - P + 1$.\n:::",
      },
      {
        h: "Isomorphous diagrams (Cu–Ni)",
        p: "Complete liquid + complete solid solubility. Above the **liquidus** all liquid; below the **solidus** all solid; between them, two phases whose compositions read off the tie line at that temperature.\n\n**Lever rule:** for overall $C_0$ in the $\\alpha+L$ region:\n\n$$ W_\\alpha = \\frac{C_L - C_0}{C_L - C_\\alpha}, \\qquad W_L = \\frac{C_0 - C_\\alpha}{C_L - C_\\alpha} $$\n\nThe lever is always *opposite-side arm / total tie line*.\n\n:::warning Non-equilibrium\nReal castings solidify with **coring** (non-equilibrium); the effective solidus is lowered and a eutectic can appear even in an alloy that equilibrium says is single-phase.\n:::",
      },
      {
        h: "Invariant reactions",
        p: "| Reaction | Type | Diagram feature | Example |\n|---|---|---|---|\n| L → α + β | Eutectic | V (down) | Pb–Sn at 61.9 wt% Sn, 183 °C |\n| γ → α + β | Eutectoid | V from solid | Fe–C at 0.76 wt% C, 727 °C |\n| L + α → β | Peritectic | Λ (up) | Cu–Zn |\n| α + β → γ | Peritectoid | Λ from solids | — |\n| L → solid (same comp) | Congruent | liquidus = solidus minimum/maximum | — |\n\n*Mnemonic:* eutectic/eutectoid — **one thing splits into two** (L→ or γ→ both solids); peritectic/peritectoid — **two things combine into one** (L + α → β).",
      },
      {
        h: "Solidification of eutectic alloys",
        p: "Off-eutectic alloys first precipitate **proeutectoid** α (or β) while the liquid enriches toward the eutectic composition; the remaining liquid then transforms isothermally to the **eutectic microconstituent** (lamellar α + β). Exactly eutectic composition: L → α + β directly at $T_{E}$, entirely isothermal, giving the characteristic plate/lamellar structure. Pb–Sn phase diagram values to know: eutectic 61.9 wt% Sn, 183 °C; α max solubility 19.2 wt% Sn; β side 97.5 wt% Sn.",
      },
      {
        h: "Intermediate phases",
        p: "Between the end solid solutions of a phase diagram there can be phases with their own crystal structure. They form when the Hume-Rothery rules for complete solubility fail. Three causes give three families.\n\n**1. Electrochemical compounds** (large electronegativity difference). They follow normal valence rules, e.g. $\\text{Mg}_2\\text{Si}$, $\\text{Mg}_2\\text{Sn}$.\n\n**2. Electron compounds** (the structure depends on valence-electron concentration, e/a). Each ratio gives a typical structure:\n\n| e/a | Structure | Example |\n|---|---|---|\n| 3/2 | BCC (β) | CuZn |\n| 21/13 | complex cubic (γ) | $\\text{Cu}_5\\text{Zn}_8$ |\n| 7/4 | HCP (ε) | $\\text{CuZn}_3$ |\n\n**3. Size-factor compounds** (atom sizes decide)\n- **Laves phases** $\\text{AB}_2$ (e.g. $\\text{MgCu}_2$): packed best when $r_A/r_B \\approx 1.2$.\n- **Interstitial compounds:** a small non-metal (H, C, N, B) sits in the holes of a metal lattice. If $r_X/r_M < 0.59$ the structure is simple and the compound is hard, e.g. TiC, WC, and $\\text{Fe}_3\\text{C}$ (a more complex structure, since its ratio is above 0.59).\n\nOn a diagram, an intermediate phase is **line compound** if its composition is fixed (a vertical line) and an **intermediate solid solution** if it spans a range.",
      },
      {
        h: "Non-equilibrium solidification: coring and constitutional supercooling",
        p: "Equilibrium solidification needs diffusion in the solid, and this is far slower than cooling in practice. So the solid forms in layers and each layer keeps its own composition.\n\n**Coring.** In Cu–Ni the first solid is rich in Ni (high-melting). Later layers are richer in Cu. Each dendrite ends up with a Ni-rich core and a Cu-rich outer part. Properties vary across the grain, and the last liquid freezes at lower temperature than equilibrium predicts. A homogenising anneal (diffusion at high temperature) removes it.\n\n**Scheil equation** (no diffusion in solid, perfect mixing in liquid), where $f_s$ is the solid fraction and $k$ the partition coefficient:\n\n$$ C_s = k\\,C_0\\,(1 - f_s)^{k-1} $$\n\n**Constitutional supercooling.** Even with a positive temperature gradient, an alloy can grow dendrites. The reason: solute is rejected at the interface, so the liquid right ahead of it is solute-rich and has a *lower* liquidus temperature. If the actual temperature there falls below this local liquidus, that thin layer is supercooled because of its composition. A planar front stays stable only if\n\n$$ \\frac{G}{R} \\ge \\frac{m\\,C_0\\,(1-k)}{k\\,D} $$\n\nwhere $G$ is the temperature gradient in the liquid, $R$ the growth rate, $m$ the liquidus slope, $C_0$ the alloy composition and $D$ the diffusivity in the liquid. **Fix it by:** raising $G$, slowing $R$, lowering $C_0$.",
      },
      {
        h: "Burning and overheating",
        p: "Both come from heating too close to the melting range, but they differ in what can be fixed.\n\n| | Overheating | Burning |\n|---|---|---|\n| Temperature | high, but below the solidus | at or above the solidus |\n| What happens | grains grow very coarse, brittle | grain boundaries start to melt, oxides form, voids appear |\n| Can it be repaired? | **Yes**, by hot working or normalising (grain refinement) | **No**, the metal must be remelted |",
      },
    ],
    formulas: [
      { name: "Phase rule (condensed)", expr: "P + F = C + 1", vars: ["P — number of phases", "F — degrees of freedom", "C — number of components"], note: "constant pressure" },
      { name: "Lever rule", expr: "W_\\alpha = \\frac{C_L - C_0}{C_L - C_\\alpha}", vars: ["C_0 — overall composition", "C_L — composition of liquid phase", "C_\\alpha — composition of $\\alpha$ phase"], note: "take the arm opposite the phase you want; divide by total tie line" },
      { name: "Tie line", expr: "W_\\text{phase1} + W_\\text{phase2} = 1", note: "endpoints give phase compositions at that T, not C₀" },
    ],
    memorise: [
      "Lever rule: take the arm on the OPPOSITE side of the phase you want; divide by total tie-line length.",
      "Eutectic L→α+β (Pb–Sn 61.9 wt% Sn, 183 °C); eutectoid γ→α+β (Fe–C 0.76 wt% C, 727 °C).",
      "$P+F=C+1$: invariant point → $F=0$ (fixed T and composition).",
      "Proeutectoid phase forms BETWEEN liquidus/solidus and the invariant line; eutectic forms isothermally at $T_{E}$.",
    ],
  },

  ch05: {
    id: "ch05",
    title: "Crystal Defects",
    subtitle: "Chapter 5 · 50 questions",
    aim: "Point defects, dislocations, interfaces. Defects are not accidents — they are the mechanism behind diffusion, strengthening and almost every property you will study.",
    sections: [
      {
        h: "Vacancies",
        p: "Vacancies make diffusion and creep possible. Their equilibrium concentration rises exponentially with temperature:\n\n$$ C_v = N \\exp\\left(-\\frac{Q_v}{RT}\\right) $$\n\nwhere $N$ is the total number of lattice sites, $Q_v$ the vacancy formation energy, $R$ the gas constant and $T$ absolute temperature.\n\n:::takeaway\nVacancies exist at **all** temperatures above 0 K; the number increases sharply with T.\n:::",
      },
      {
        h: "Why dislocations exist: theoretical shear strength",
        p: "Imagine shearing one whole plane of atoms over the next. All the bonds across the plane must stretch and break together. The stress needed is roughly\n\n$$ \\tau_{th} \\approx \\frac{G}{2\\pi} \\quad(\\text{refined estimates: } G/30) $$\n\nFor iron this is of order several GPa. Measured yield strength of a pure single crystal is only about $10^{-4}$ to $10^{-5}\\,G$, thousands of times lower.\n\n**Conclusion (Taylor, Orowan and Polanyi, 1934):** slip does not move a whole plane at once. A line defect, the **dislocation**, moves a little at a time, like moving a carpet by pushing a ripple along it instead of dragging the whole carpet.",
      },
      {
        h: "Edge and screw dislocations",
        p: "**Edge dislocation.** An extra half-plane of atoms is inserted. The dislocation line is the bottom edge of this half-plane. Above the line the lattice is compressed, below it is stretched.\n\n**Screw dislocation.** Cut the crystal part way and shear one side by one atomic spacing along the cut. The planes now spiral like a helical ramp around the line.\n\n| | Edge | Screw |\n|---|---|---|\n| Burgers vector vs line | **perpendicular** ($\\mathbf{b} \\perp \\mathbf{t}$) | **parallel** ($\\mathbf{b} \\parallel \\mathbf{t}$) |\n| Glide direction | along $\\mathbf{b}$, the same way as the applied shear | perpendicular to $\\mathbf{b}$ |\n| Slip plane | one fixed plane | any plane containing the line, so it can cross-slip |\n| Can climb? | yes | no |\n\nA real dislocation is usually **mixed**: edge at one end, screw at the other, curved in between. Whatever its type, the crystal above the slip plane always moves by exactly $\\mathbf{b}$ relative to the crystal below.",
      },
      {
        h: "The Burgers vector and dislocation energy",
        p: "**How to find it (Burgers circuit).** Walk a closed loop of equal steps around a good region of the crystal. Draw the same loop around the dislocation: it fails to close. The missing vector, from finish to start, is $\\mathbf{b}$. It is the same everywhere along a dislocation line.\n\n**Size:** $\\mathbf{b}$ is one lattice repeat along the closest-packed direction.\n- FCC: $\\frac{a}{2}\\langle 110\\rangle$, $|\\mathbf{b}| = a/\\sqrt{2}$\n- BCC: $\\frac{a}{2}\\langle 111\\rangle$, $|\\mathbf{b}| = a\\sqrt{3}/2$\n- HCP: $\\frac{a}{3}\\langle 11\\bar{2}0\\rangle$, $|\\mathbf{b}| = a$\n\n**Energy per unit length** is stored as lattice strain around the core:\n\n$$ E \\approx \\alpha\\,G\\,b^2, \\qquad \\alpha \\approx 0.5\\text{–}1 $$\n\nEnergy goes as $b^2$. So a dislocation prefers the smallest possible Burgers vector, and splits whenever it can lower $\\sum b^2$ (**Frank's rule**: split if $b_1^2 > b_2^2 + b_3^2$).",
      },
      {
        h: "Stacking faults and partial dislocations",
        p: "In FCC, planes stack ABCABC. Remove or add a layer and the sequence breaks, e.g. ABCAB|ABC. This region of wrong stacking is a **stacking fault**, with energy per unit area, the **stacking-fault energy** (SFE).\n\nA full dislocation in FCC splits into two **Shockley partials**:\n\n$$ \\tfrac{a}{2}[\\bar{1}10] \\;\\rightarrow\\; \\tfrac{a}{6}[\\bar{1}2\\bar{1}] + \\tfrac{a}{6}[\\bar{2}11] $$\n\nCheck: the sum of the right side is $\\frac{a}{6}[\\bar{3}30] = \\frac{a}{2}[\\bar{1}10]$ ✓. And $b^2$ falls from $a^2/2$ to $a^2/3$, so the split saves energy.\n\nThe two partials repel each other, but the stacking fault between them pulls them together. The separation is where these balance, so **low SFE → wide fault → difficult cross-slip and climb → more work hardening** (e.g. brass, stainless steel). High SFE (Al) gives narrow faults and easy recovery.",
      },
      {
        h: "Dislocation interactions, climb and cross-slip",
        p: "**Interactions.** Dislocations of the same sign on the same plane **repel**. Opposite signs **attract** and, meeting on one plane, **annihilate**. Their strain fields overlap, and this is the reason for work hardening: more dislocations means more obstacles.\n\n**Glide** (slip) keeps the dislocation on its slip plane. It is **conservative**: no atoms are added or removed.\n\n**Climb** moves an edge dislocation *out* of its slip plane, by absorbing or emitting vacancies at the extra half-plane edge. It is **non-conservative**, needs diffusion, and so only matters at high temperature (basis of creep and recovery).\n\n**Cross-slip** moves a **screw** dislocation onto another slip plane that shares its line. Only screws can do this, since an edge has only one plane. It lets a dislocation go round an obstacle.",
      },
      {
        h: "Dislocation sources and pile-ups",
        p: "**Frank–Read source.** A dislocation segment of length $L$ is pinned at both ends. Stress makes it bow out. Its bowing needs\n\n$$ \\tau \\approx \\frac{G\\,b}{L} $$\n\nAt this stress the loop bows out until its two arms meet behind the source. They annihilate, leaving a complete loop that expands, and the original segment is back to begin again. One source makes many loops.\n\n**Pile-up.** Loops stopped by a grain boundary stack up. The leading dislocation feels the sum of the stresses of those behind it, roughly $n\\tau$ for $n$ loops. This is why a boundary can start slip in the next grain, and it is the basis of the Hall–Petch effect in Chapter 7.",
      },
      {
        h: "Classifying defects and the point-defect family",
        p: "A perfect crystal has atoms on every site. Real crystals do not. Classify imperfections by their dimension:\n\n| Dimension | Defect |\n|---|---|\n| 0-D (point) | vacancy, interstitial, substitutional atom |\n| 1-D (line) | dislocation |\n| 2-D (surface) | grain boundary, twin boundary, stacking fault, free surface |\n| 3-D (volume) | pores, cracks, precipitates, inclusions |\n\n**Point defects**\n- **Vacancy:** an empty lattice site.\n- **Self-interstitial:** an atom of the host metal squeezed between sites. It distorts the lattice strongly, so it is rare in metals.\n- **Substitutional impurity:** a foreign atom on a normal site.\n- **Interstitial impurity:** a small foreign atom (C, N, H, O) in a hole.\n\n**In ionic crystals** charge must balance:\n- **Schottky defect:** one cation vacancy plus one anion vacancy (a pair). Density falls.\n- **Frenkel defect:** an ion leaves its site and sits in an interstitial position (vacancy plus interstitial). Density is unchanged. It is more common for the small cation.",
      },
      {
        h: "Dislocation density",
        p: "A practical measure of cold work:\n\n$$ \\rho = \\frac{\\text{total line length}}{\\text{volume}} \\quad (\\text{cm/cm}^3) $$\n\nTypical values: annealed $10^6$–$10^8\\,\\text{cm/cm}^3$; heavily cold-worked up to $10^{12}\\,\\text{cm/cm}^3$.\n\n:::definition Dislocation\nA line defect separating slipped from unslipped crystal regions.\n:::",
      },
      {
        h: "Interfaces",
        p: "Ranked by energy and misorientation:\n- **Surface (external)** — highest energy per area; drives sintering and grain growth.\n- **Grain boundary** — high-angle (>~15°) boundaries: large misorientation, high energy, fast-diffusion paths and obstacles to slip; low-angle boundaries ≈ an array of dislocations (tilt = edge array, twist = screw array).\n- **Twin boundary** — coherent, low energy; mirror-image lattice across the plane. Annealing twins are common in FCC metals (Cu, austenite).\n- **Stacking fault** — a local break in the ABC stacking sequence; wide in low stacking-fault-energy metals (brass, austenitic steels).",
      },
    ],
    formulas: [
      { name: "Equilibrium vacancies", expr: "C_v = N \\exp\\left(-\\frac{Q_v}{RT}\\right)", vars: ["N — total lattice sites per unit volume", "Q_v — vacancy formation energy", "R — universal gas constant", "T — absolute temperature"], note: "rises exponentially with T" },
      { name: "Dislocation density", expr: "\\rho = \\frac{L}{V}", vars: ["L — total dislocation line length", "V — volume"], note: "$10^6$ annealed → $10^{12}$ heavily cold-worked ($\\text{cm/cm}^3$)" },
      { name: "Low-angle boundary", expr: "\\theta \\approx \\frac{b}{D}", vars: ["\\theta — misorientation angle (radians)", "b — Burgers vector magnitude", "D — spacing between dislocations"], note: "tilt and twist walls" },
    ],
    memorise: [
      "Edge: b ⊥ line, extra half-plane. Screw: b ∥ line, spiral ramp.",
      "$C_{v}=N\\exp\\left(-\\frac{Q_{v}}{R T}\\right)$ — vacancies exist at ALL temperatures above 0 K, more at high T.",
      "Schottky = vacancy pair (charge balance in ionic solids); Frenkel = interstitial + vacancy.",
      "Strain field of a dislocation = why it interacts with solutes/other dislocations = why metals can be strengthened.",
      "High-angle grain boundaries: high energy, fast diffusion, block slip.",
    ],
  },

  ch06: {
    id: "ch06",
    title: "Plastic Deformation",
    subtitle: "Chapter 6 · 38 questions",
    aim: "Slip systems, the Schmid factor, single vs polycrystal behaviour, twinning and cold work — deformation is dislocations moving on specific planes in specific directions.",
    sections: [
      {
        h: "Slip systems",
        p: "Plastic deformation = dislocation glide along **slip planes** (densest planes) in **slip directions** (densest directions).\n- **FCC** — {111}⟨110⟩: 4 planes × 3 directions = **12 systems**; ductile (Cu, Al, austenite).\n- **BCC** — {110}⟨111⟩: **12 primary systems**, rising to ~**48** as {112} and {123} planes activate at high temperature; slip is thermally sensitive → brittle at low temperature (α-Fe below DBTT).\n- **HCP** — (0001)⟨11-20⟩: only **3 basal systems** (one basal plane × three ⟨11-20⟩ directions), fewest independent systems → poor ductility (Zn, Mg, Ti).\nThe more independent slip systems, the more ways a constrained grain can accommodate its neighbours → more ductile.",
      },
      {
        h: "Elastic versus plastic deformation",
        p: "Pull a metal bar and watch what the atoms do.\n\n**Elastic.** Atoms move slightly from their equilibrium spacing (the bonds stretch like springs). Remove the load and they return: the strain disappears. Stress and strain are proportional (Hooke's law):\n\n$$ \\sigma = E\\,\\varepsilon, \\qquad \\tau = G\\,\\gamma $$\n\nElastic strains are small, below about 0.5% in metals. $E$ measures the *slope of the bond-energy curve at the equilibrium spacing*, so it is a property of the bonding and barely changes with heat treatment.\n\n**Plastic.** Beyond the yield point, planes of atoms **slip** over each other by whole lattice vectors (via dislocations). Atoms settle into new neighbours, so the shape change is **permanent**. Volume stays almost constant, which is why Poisson's ratio is taken as 0.5 for plastic flow.\n\n**Locating yield.** Many metals have no sharp yield point, so yield is defined by the **0.2% offset**: draw a line parallel to the elastic slope, starting at strain 0.002. Where it cuts the curve gives the **proof stress**.",
      },
      {
        h: "Resolved shear stress — Schmid's law",
        p: "Apply tensile stress $\\sigma$ along the bar; only a component resolves onto the slip system:\n\n$$ \\tau_R = \\sigma \\cos\\phi \\cos\\lambda $$\n\n($\\phi$ = angle between applied stress and slip-plane normal; $\\lambda$ = angle between applied stress and slip direction)\n\n$$ m = \\cos\\phi \\cos\\lambda \\quad (m \\le 0.5) $$\n\nSlip starts when $\\tau_R$ reaches the **critical resolved shear stress $\\tau_{\\text{crss}}$** — a material constant, independent of crystal orientation.\n\n:::takeaway\nHarder orientations have smaller $m$; orientation alone does not change $\\tau_{\\text{crss}}$.\n:::",
      },
      {
        h: "Single crystals vs polycrystals",
        p: "Single crystal: deformation on the easiest system first; three **stages** of work hardening (I easy glide, II linear hardening with many active systems, III dynamic recovery).\nPolycrystal: grains constrain each other; a grain cannot change shape without its neighbours agreeing → **von Mises criterion**: at least **5 independent slip systems** must operate for homogeneous deformation. Grain boundaries block slip (pile-ups) — the seed of Hall–Petch in Ch 7.",
      },
      {
        h: "Twinning",
        p: "Twinning = uniform shear creating a **mirror-image** lattice region. Contrast with slip:\n| | Slip | Twinning |\n|---|---|---|\n| Magnitude | many interatomic spacings | fraction of one spacing |\n| Plane selection | only certain planes | any plane |\n| Result | no reorientation of lattice | lattice reoriented (mirror) |\n| Dominant in | FCC at all T | HCP (Mg, Zn), BCC at low T, and during high-rate/low-T deformation |\nTwinning often *activates* additional slip systems — it is a ductility rescue mechanism in HCP metals.",
      },
      {
        h: "Cold work",
        p: "%CW = $\\frac{A_{0}-A_{d}}{A_{0}}\\times100$ (tensile) or $\\frac{t_{0}-t_{d}}{t_{0}}\\times100$ (sheet).\nConsequences of cold work: ↑ dislocation density → ↑ strength & hardness, ↓ ductility, unchanged density, anisotropy from **texture** (preferred grain orientation), residual stresses.\nRecovery → **recrystallisation** (new strain-free grains at a characteristic T, finer with more prior cold work) → grain growth. Cold-worked metals below recrystallisation temperature retain the hardened structure indefinitely.",
      },
      {
        h: "Yield point phenomenon and strain ageing",
        p: "**What you see.** Low-carbon steel (and Mo, Ti, some Al-Mg alloys) shows a drop in stress at yield. There is an **upper yield point**, a fall to a **lower yield point**, then a plateau (the **yield-point elongation**) at nearly constant stress. During the plateau a **Lüders band** sweeps along the specimen, leaving a visibly rough surface.\n\n**Root cause (Cottrell).** Small C and N atoms diffuse to the stretched region below every dislocation line and sit there, forming a **Cottrell atmosphere**. This lowers the strain energy, so the dislocation is held in place. Pulling it free needs a high stress (upper yield). Once free, it moves at a lower stress (lower yield).\n\n**Strain ageing.** Strain past the yield point, unload, and reload at once: no yield point (dislocations are already free). But **wait** (days at room temperature, minutes at about 150 °C) and the atmospheres re-form. On reloading, the yield point **returns, at a higher stress**.\n\n**Why engineers care.** Sheet steel that shows Lüders bands gives ugly stretcher-strain marks when pressed.\n- **Cure:** a light **temper roll (skin pass)** of 1–2% just before pressing, which removes the yield point. Use it before the steel ages.\n- **Alternative:** add Al or Ti, which tie up the free N.\n\n**Dynamic strain ageing** happens when atoms can keep up with moving dislocations, in steel around 200–350 °C. It makes the curve serrated (**Portevin–Le Chatelier effect**) and lowers ductility. This is *blue brittleness*.",
      },
    ],
    formulas: [
      { name: "Schmid's law", expr: "\\tau_R = \\sigma\\cos\\phi\\cos\\lambda", vars: ["\\tau_R — resolved shear stress", "\\sigma — applied tensile stress", "\\phi — angle: stress–slip plane normal", "\\lambda — angle: stress–slip direction"], note: "$m = \\cos\\phi\\cos\\lambda \\le 0.5$ (max at $\\phi=\\lambda=45°$)" },
      { name: "Slip criterion", expr: "\\tau_R = \\tau_{\\text{crss}}", vars: ["\\tau_{\\text{crss}} — critical resolved shear stress (material constant)"], note: "$\\tau_{\\text{crss}}$ is orientation-independent" },
      { name: "Percent cold work", expr: "\\%CW = \\left(\\frac{A_0 - A_d}{A_0}\\right)\\times 100", vars: ["A_0 — original cross-sectional area", "A_d — area after deformation"], note: "also $\\%CW = (t_0-t_d)/t_0\\times 100$ for sheets" },
      { name: "von Mises", expr: "\\ge 5\\,\\text{independent slip systems}", note: "required for homogeneous deformation of a polycrystal" },
    ],
    memorise: [
      "FCC 12 systems {111}⟨110⟩ · BCC 12 primary {110}⟨111⟩ (up to ~48) · HCP 3 basal (0001)⟨11-20⟩.",
      "$\\tau_{R}=\\sigma\\cos\\varphi\\cos\\lambda$; max Schmid factor 0.5 at $\\varphi=\\lambda=45^{\\circ}$.",
      "$\\tau_{\\mathrm{crss}}$ is a material constant — orientation only changes the σ needed to reach it.",
      "Twinning: mirror image, fraction-of-spacing shear, dominates in HCP and at low T/high rate.",
      "More prior cold work → lower recrystallisation temperature → finer new grains.",
    ],
  },

  ch07: {
    id: "ch07",
    title: "Strengthening Mechanisms",
    subtitle: "Chapter 7 · 40 questions",
    aim: "Four ways to stop dislocations: grain boundaries, solutes, old dislocations, precipitates. Every commercial alloy is one of these, or a combination.",
    sections: [
      {
        h: "The common principle",
        p: "Strength = resistance to dislocation motion. Anything that **impedes glide** — a boundary, a solute atom's strain field, a tangle of other dislocations, a hard particle — raises the stress needed to deform. Each mechanism trades some ductility for strength.",
      },
      {
        h: "Grain-boundary strengthening — Hall–Petch",
        p: "A slip **pile-up** at a grain boundary concentrates stress on the next grain; shorter piles (smaller grains) transmit less stress, so more applied stress is needed to continue deformation:\n**$\\sigma_{y}=\\sigma_{0}+k_{y}\\cdot d^{-1/2}$** (d = grain diameter).\nFiner grains → stronger AND (uniquely among strengthening methods) still reasonably tough. This is the only mechanism that improves strength without sacrificing ductility badly.",
      },
      {
        h: "Solid-solution strengthening",
        p: "Solute atoms create local strain fields (size mismatch) and modulus mismatch that interact with dislocation strain fields, pinning them.\n**Substitutional** — bigger/smaller atom strains the lattice; effectiveness grows with size difference and concentration.\n**Interstitial** — C, N in α-Fe: very strong per atom because the distortion is large (yield-point phenomena in mild steel come from C/N locking dislocations — strain ageing).\nGeneral rule: the greater the size/electronegativity/valence difference, the greater the strengthening (but beyond Hume–Rothery limits you get brittle intermetallics instead of a solution).",
      },
      {
        h: "Strain (work) hardening",
        p: "Cold work multiplies dislocations; they tangle, form walls and pile-ups, and each new dislocation needs ever more stress to move through the forest:\n**$\\tau\\propto G b\\sqrt{\\rho}$** — flow stress rises with the square root of dislocation density ρ.\nThe stored strain energy is exactly the driving force for the recovery/recrystallisation of Ch 6.",
      },
      {
        h: "Precipitation & dispersion hardening",
        p: "Heat-treatable alloys (Al–Cu) are solution treated, quenched and **aged**: a fine, dense dispersion of particles forces dislocations either to cut through (coherent, ordered **GP zones → θ″ → θ′**) or to **bow between** particles (**Orowan looping**, incoherent θ and dispersion-hardened systems).\n**Overageing**: prolonged/hot ageing coarsens particles (Ostwald ripening) → spacing increases → strength falls. Peak hardness sits between underaged and overaged.\nDispersion hardening (e.g. thoria in TD-nickel, oxide in ODS alloys) works the same way but the particles are insoluble — the dispersion survives high temperatures where precipitates would dissolve.",
      },
      {
        h: "Recovery, recrystallisation and grain growth",
        p: "Cold work stores energy, as a high dislocation density (about 10% of the work done stays in the metal). Heating lets the metal give that energy back in three stages.\n\n| Stage | What happens | Strength | Ductility |\n|---|---|---|---|\n| **Recovery** (lowest T) | point defects annihilate; dislocations rearrange into low-energy cells (polygonisation); no new grains, no visible change in microstructure | slightly lower | slightly higher |\n| **Recrystallisation** | **new, strain-free grains** nucleate and grow, consuming the deformed ones | falls sharply | rises sharply |\n| **Grain growth** (higher T or longer) | the grain boundaries shrink the total area to cut energy; large grains grow at the expense of small ones | falls further | little change |\n\n**Recrystallisation temperature** is the temperature at which a heavily cold-worked metal recrystallises completely in about 1 hour.\n\n$$ T_{rx} \\approx 0.3\\text{–}0.5\\,T_m \\quad(\\text{in K}) $$\n\nIt is **lower** when:\n- there is **more prior cold work** (more stored energy to drive it),\n- the metal is **purer** (solute atoms and particles pin boundaries; alloying raises it),\n- the starting grain size is fine.\n\n**Hot working** is deformation above $T_{rx}$; **cold working** is below it. The two words have nothing to do with the room temperature. Lead and tin recrystallise at room temperature, so working them there is *hot* working. Tungsten must be worked well above 1000 °C to be hot-worked.\n\n**Grain size after recrystallisation**\n- More cold work gives more nuclei, so **finer** grains.\n- Below a **critical deformation** (about 2–8%) there are very few nuclei, giving a few huge grains. Avoid it in forming.\n- Higher annealing temperature gives coarser grains.\n\n**Grain growth law** (for normal growth):\n\n$$ d^2 - d_0^2 = K\\,t, \\qquad K = K_0\\,e^{-Q/RT} $$\n\nParticles pin boundaries (**Zener pinning**), which is why fine dispersed particles keep grains small at high temperature.",
      },
      {
        h: "Summary table",
        p: "| Mechanism | Obstacle | Key equation | Special feature |\n|---|---|---|---|\n| Grain refinement | boundaries | $\\sigma_{y}=\\sigma_{0}+kd^{-1/2}$ | keeps toughness |\n| Solid solution | solute strain fields | — | C/N in Fe = yield point |\n| Strain hardening | dislocation forest | $\\tau\\propto G b\\sqrt{\\rho}$ | undone by anneal |\n| Precipitation | particles | Orowan / cutting | overageing coarsens |",
      },
    ],
    formulas: [
      { name: "Hall–Petch", expr: "\\sigma_y = \\sigma_0 + k_y\\, d^{-1/2}", vars: ["\\sigma_y — yield strength", "\\sigma_0 — friction stress", "k_y — strengthening coefficient", "d — grain diameter"], note: "finer grains → higher yield strength" },
      { name: "Taylor relation", expr: "\\tau \\propto G b \\sqrt{\\rho}", vars: ["\\tau — flow stress", "G — shear modulus", "b — Burgers vector magnitude", "\\rho — dislocation density"], note: "ρ is the dislocation density." },
      { name: "Orowan", expr: "\\tau \\approx \\frac{G b}{\\lambda}", vars: ["\\tau — shear stress", "G — shear modulus", "b — Burgers vector", "\\lambda — spacing between particles"], note: "dislocation loops around hard, incoherent particles" },
    ],
    memorise: [
      "$\\sigma_{y}=\\sigma_{0}+k_{y}d^{-1/2}$ — smaller grain = stronger, the only 'free lunch' mechanism.",
      "$\\tau\\propto G b\\sqrt{\\rho}$ — cold work works by multiplying dislocations.",
      "Underage → peak → overage: coarsening of precipitates explains the fall after peak hardness.",
      "Cutting for coherent particles; Orowan looping for hard incoherent particles.",
      "C/N interstitials in α-Fe → strain ageing / yield point.",
    ],
  },

  ch08: {
    id: "ch08",
    title: "Diffusion",
    subtitle: "Chapter 8 · 36 questions",
    aim: "Fick's laws, the two classic solutions, and the Arrhenius dependence of D on temperature — the engine behind heat treatment, carburising, creep and sintering.",
    sections: [
      {
        h: "Mechanisms",
        p: "**Vacancy diffusion** — atoms swap with adjacent vacancies; the dominant mechanism for self-diffusion and substitutional solutes (Cu in Cu–Ni). Rate set by vacancy concentration × jump frequency — both rise with temperature.\n**Interstitial diffusion** — small atoms (C, N, H, O) hop void-to-void without needing vacancies; much faster (e.g. C in γ-Fe). Grain boundaries and dislocations are **short-circuit paths** — faster than lattice diffusion.",
      },
      {
        h: "Fick's first law (steady state)",
        p: "**$J=-D\\cdot\\frac{d C}{d x}$**  [mol·m⁻²·s⁻¹ or atoms·cm⁻²·s⁻¹]\nFlux ∝ concentration gradient; the minus sign means diffusion down the gradient. Used for steady permeation through a membrane: $J=\\frac{D(C_{2}-C_{1})}{x}$.",
      },
      {
        h: "Fick's second law (transient)",
        p: "$$ \\frac{\\partial C}{\\partial t} = D\\, \\frac{\\partial^2 C}{\\partial x^2} $$\n\nTwo solutions to know cold:\n\n**Carburising** (fixed initial $C_0$, surface held at $C_s$, $x>0$):\n$$ C(x,t) = C_s - (C_s - C_0)\\,\\operatorname{erf}\\left(\\frac{x}{2\\sqrt{Dt}}\\right) $$\n\n**Constant source / decarburising form** appears as the complement; the **penetration depth** scales as $\\sqrt{Dt}$ — quadruple the time to go twice as deep. The master variable is always $x/(2\\sqrt{Dt})$.",
      },
      {
        h: "The diffusion coefficient",
        p: "$$ D = D_0 \\exp\\left(-\\frac{Q_d}{RT}\\right) $$\n\n$D_0$ = pre-exponential; $Q_d$ = activation energy. Plotting $\\ln D$ vs $1/T$ gives a straight line of slope $-Q_d/R$.\n\n:::note\nInterstitial diffusion (e.g. C in $\\gamma$-Fe) has a lower $Q_d$ and runs far faster than substitutional (vacancy) diffusion.\n:::",
      },
      {
        h: "Driving forces & effects",
        p: "Concentration gradients are the common driving force, but diffusion also runs down **activity** gradients and under **stress** and **electric** gradients.\n**Kirkendall effect** — when $D_{A}\\ne D_{B}$, the lattice planes themselves drift (marker movement); proves the vacancy mechanism rather than direct exchange.\nPractical consequences: carburising/decarburising of steels, homogenisation of cored castings, sintering of powders, creep by vacancy migration.",
      },
    ],
    formulas: [
      { name: "Fick's first law", expr: "J = -D\\,\\frac{dC}{dx}", vars: ["J — flux (atoms/area/time)", "D — diffusion coefficient", "dC/dx — concentration gradient"], note: "steady state; flux down the gradient" },
      { name: "Fick's second law", expr: "\\frac{\\partial C}{\\partial t} = D\\,\\frac{\\partial^2 C}{\\partial x^2}", vars: ["C — concentration (function of x,t)", "D — diffusion coefficient", "t — time"], note: "time-dependent profiles" },
      { name: "Carburising solution", expr: "C(x,t) = C_s - (C_s - C_0)\\,\\operatorname{erf}\\left(\\frac{x}{2\\sqrt{Dt}}\\right)", vars: ["C_s — surface concentration", "C_0 — initial bulk concentration", "x — distance from surface", "t — time", "D — diffusion coefficient"], note: "master variable $\\eta = x/(2\\sqrt{Dt})$" },
      { name: "Arrhenius", expr: "D = D_0\\exp\\left(-\\frac{Q_d}{RT}\\right)", vars: ["D_0 — pre-exponential factor", "Q_d — activation energy", "R — gas constant", "T — absolute temperature"], note: "$\\ln D \\propto -Q_d/R$ at constant $D_0$" },
    ],
    memorise: [
      "Penetration depth ∝ √Dt: 4× time → 2× depth.",
      "Carburising: $C=C_{s}-(C_{s}-C_{0})\\cdot\\operatorname{erf}\\left(\\frac{x}{2\\sqrt{D t}}\\right)$; decarburising flips the sign.",
      "$D=D_{0}\\exp\\left(-\\frac{Q_{d}}{R T}\\right)$: doubling T far more effective than extending time.",
      "Interstitial diffusion (C in Fe) is much faster than vacancy/substitutional diffusion.",
      "Grain boundaries = fast paths; Kirkendall effect proves the vacancy mechanism.",
    ],
  },
};

// Ch09 has no theory lesson — it is the revision mix, run as an exam.
export const EXAM_CHAPTER_ID = "ch09";
