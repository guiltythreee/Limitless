# Metallurgy Semester 4 — authored lesson samples

**Status:** Teaching-content draft for academic review.  
**Companion blueprint:** `docs/METALLURGY_SEMESTER_4_CURRICULUM_DRAFT.md`.  
**Scope of this tranche:** the first complete lesson for each of MT251–MT256. The six companion tranches together contain all six lessons per course; this file is not the complete course by itself.

## Authoring conventions

- SI units are used throughout. State the basis, sign convention and assumptions before calculating.
- Equations are introduced from physical meaning, not presented as a formula list.
- Worked examples show intermediate steps and a reasonableness check.
- Practice solutions explain the method. A numerical result without a derivation is not a complete key.
- All numerical datasets below are illustrative teaching data, not measurements from NITK laboratories or industrial plants.
- These are original explanations and questions. Textbook and NPTEL resources are cited as further reading, not reproduced.

---

# MT251 — Transport Phenomena
## Lesson 1: Transport properties, fluxes and conservation balances

**Purpose.** Build the vocabulary used in momentum, heat and mass transport. By the end, a learner should distinguish a property from a flux, choose a control volume, write a conservation balance and check the units of each term.

### 1.1 A transport process is a transfer across a boundary

Transport phenomena studies how an extensive quantity moves through matter or across a surface. The three principal quantities in this course are momentum, energy and chemical species. In a steelmaking vessel, for example, liquid motion transports momentum, temperature gradients drive heat transfer, and concentration gradients drive carbon or alloying-element diffusion.

A transport description needs both a *driving force* and a *transport law*. A temperature gradient alone does not tell us the heat-transfer rate: the thermal conductivity and geometry also matter. Likewise, a concentration gradient does not determine a diffusion flux without a diffusivity. Keep the distinction clear: the gradient describes the local state; the constitutive law relates that state to a flux.

A **flux** is the amount of a transported quantity crossing unit area per unit time. Its direction matters. Heat flux has units W m⁻²; mass flux has units kg m⁻² s⁻¹ (or mol m⁻² s⁻¹); momentum flux has units that reduce to pressure. A flow rate, by contrast, is the amount crossing the whole section per unit time. For a uniform normal flux, flow rate equals flux multiplied by area.

### 1.2 Properties, fields and constitutive laws

A continuum model treats material properties such as pressure, temperature, density and concentration as fields that vary with position and time. This approximation is appropriate when the length scale of interest is much larger than molecular spacing and the averaging volume contains enough atoms or molecules to define stable local properties.

Some properties are scalars (temperature, density); velocity and heat flux are vectors; stress is a second-order tensor. The distinction is not decorative: a vector has direction, and a tensor describes how a force component acts on a surface with a particular orientation. In one-dimensional introductory problems, the geometry often lets us work with signed scalar components, but the underlying quantities retain their vector/tensor character.

A constitutive law closes a conservation equation. Newton's law of viscosity relates shear stress to the velocity gradient for a Newtonian fluid; Fourier's law relates heat flux to temperature gradient; Fick's law relates diffusive species flux to concentration gradient. These laws are empirical or molecularly motivated material relations with a range of validity. They are not conservation laws and should not be applied outside their assumptions without justification.

### 1.3 Control-volume balance

Choose a fixed or moving region in space and call it the **control volume**. Its boundary is the **control surface**. For any conserved extensive quantity, the general accounting statement is:

`Accumulation = Inflow − Outflow + Generation`

For mass, generation is zero in the absence of nuclear or chemical mass-source modelling; chemical reactions redistribute species but do not create total mass. For a species, reaction can appear as a source or sink. For energy, heat and work cross the control surface and energy can be generated internally by reaction or dissipation, depending on the chosen balance.

For a steady, one-inlet/one-outlet flow with no leakage, mass conservation becomes `ρ₁u₁A₁ = ρ₂u₂A₂`. If density is constant, this reduces to `u₁A₁ = u₂A₂`. Do not assume constant density for compressible gases or large temperature/pressure changes. A balance is only as good as its boundary, sign convention and assumptions.

### 1.4 Differential form and dimensional audit

The integral balance is useful for whole equipment; a differential balance describes local variation. In a simple one-dimensional steady diffusion problem with no generation, the flux is constant through the layer. In transient problems, local accumulation is non-zero and the field changes with time.

Before solving, write units beside each term. For mass conservation, `ρuA` has units `(kg m⁻³)(m s⁻¹)(m²) = kg s⁻¹`. For heat conduction, `kA ΔT/L` has units `(W m⁻¹ K⁻¹)(m²)(K)/m = W`. A dimensional mismatch is usually evidence of a missing area, length, density or time factor.

### Formula sheet

| Quantity | Relation | SI unit |
|---|---|---|
| Mass flow rate | `ṁ = ρuA` | kg s⁻¹ |
| Volumetric flow rate | `Q = uA` | m³ s⁻¹ |
| Newtonian shear | `τ = μ (du/dy)` | Pa |
| Fourier heat flux | `q″ = −k(dT/dx)` | W m⁻² |
| Fickian species flux | `J_A = −D_AB(dC_A/dx)` | mol m⁻² s⁻¹ |

### Worked example 1 — Continuity through a contraction

**Problem.** A liquid metal surrogate of density `7000 kg m⁻³` flows steadily through a circular pipe. The inlet diameter is `0.080 m` and the mean inlet velocity is `0.50 m s⁻¹`. The outlet diameter is `0.040 m`. Assume constant density and no leakage. Find the mass flow rate and outlet mean velocity.

**Solution.**

1. Inlet area: `A₁ = πD₁²/4 = π(0.080 m)²/4 = 5.027 × 10⁻³ m²`.
2. Volumetric flow: `Q = u₁A₁ = (0.50 m s⁻¹)(5.027 × 10⁻³ m²) = 2.513 × 10⁻³ m³ s⁻¹`.
3. Mass flow: `ṁ = ρQ = (7000 kg m⁻³)(2.513 × 10⁻³ m³ s⁻¹) = 17.6 kg s⁻¹`.
4. Outlet area is one quarter of inlet area because the diameter is halved. Continuity therefore requires `u₂ = 4u₁ = 2.00 m s⁻¹`.

**Check.** The same `Q` passes both sections. The velocity increases when the area decreases; the mass flow remains unchanged.

### Worked example 2 — Heat conduction through a refractory slab

**Problem.** A plane refractory wall is `0.20 m` thick. Its thermal conductivity is `1.5 W m⁻¹ K⁻¹`. The hot-face and cold-face temperatures are `1000 °C` and `200 °C`. Estimate the steady heat flux, assuming one-dimensional conduction and constant conductivity.

**Solution.**

Fourier's law gives the magnitude `q″ = k(T_h − T_c)/L`.

`q″ = (1.5 W m⁻¹ K⁻¹)(800 K)/(0.20 m) = 6000 W m⁻²`.

Heat flows from the hot face to the cold face. The negative sign in Fourier's law indicates that direction when the positive coordinate points toward increasing temperature.

**Check.** Doubling wall thickness would halve the heat flux under the same idealised conditions. Surface convection and temperature-dependent conductivity are not included.

### Solved practice

1. **A pipe carries `Q = 0.012 m³ s⁻¹` through an area of `0.006 m²`. Find the mean velocity.**  
   `u = Q/A = 0.012/0.006 = 2.0 m s⁻¹`.

2. **A fluid has density `850 kg m⁻³` and flows at `1.2 m s⁻¹` through area `0.015 m²`. Find `ṁ`.**  
   `ṁ = ρuA = 850 × 1.2 × 0.015 = 15.3 kg s⁻¹`.

3. **Classify temperature, total internal energy and density as intensive or extensive.**  
   Temperature and density are intensive; total internal energy is extensive. Dividing internal energy by mass gives specific internal energy, an intensive property.

4. **A control volume has mass inflow `8 kg s⁻¹` and outflow `7.5 kg s⁻¹`. Find the accumulation rate.**  
   Accumulation = inflow − outflow = `0.5 kg s⁻¹`. The system is not at steady state despite constant operating intention.

5. **A `0.10 m` slab with `k = 2.0 W m⁻¹ K⁻¹` has a temperature drop of `50 K`. Find the one-dimensional steady heat flux.**  
   `q″ = kΔT/L = 2.0 × 50/0.10 = 1000 W m⁻²`.

6. **A species flux is `2.0 × 10⁻⁵ mol m⁻² s⁻¹` through an area of `0.25 m²`. Find the molar transfer rate.**  
   `Ṅ = JA = 2.0 × 10⁻⁵ × 0.25 = 5.0 × 10⁻⁶ mol s⁻¹`.

### Checkpoint

Explain why conservation of mass and Fick's law are not interchangeable. In your answer, identify which one is a balance and which one is a constitutive relation.

---

# MT252 — Phase Diagrams
## Lesson 1: Components, phases, Gibbs phase rule and equilibrium

**Purpose.** Establish the language and thermodynamic logic needed to read binary and ternary phase diagrams.

### 1.1 Components are not the same as phases

A **component** is an independent chemical constituent needed to describe the composition of every phase in the system. A **phase** is a physically and chemically homogeneous region with a distinct structure or composition, separated from another phase by an interface. A binary alloy has two components even when it contains one phase; a pure metal can have two phases if two crystal structures coexist.

For a binary A–B alloy, composition is commonly specified by mass fraction or mole fraction. The basis must be stated. Weight percent and atomic percent are not interchangeable: a composition of 10 wt% B does not generally equal 10 at.% B unless the atomic masses happen to match. Phase-diagram axes must therefore be read with their stated composition convention.

A solid solution is a single crystalline phase containing more than one component. Substitutional solutes occupy host lattice sites; interstitial solutes occupy spaces between host atoms. Intermediate compounds may have a narrow or nearly fixed composition range. These are structural/chemical distinctions, not merely different labels on a diagram.

The empirical Hume–Rothery rules help screen whether extensive substitutional solid solubility is plausible: (1) atomic-size difference is usually small (often quoted as roughly 15% or less), (2) the elements preferably have the same crystal structure, (3) electronegativity should be similar to limit compound formation, and (4) valence influences solubility, with a higher-valence solute generally more soluble in a lower-valence solvent than the reverse. These are guidelines, not thermodynamic laws or guarantees; temperature, ordering, defects and competing compounds can change the observed solubility.

Intermediate phases are distinct from terminal solid solutions. Intermetallic compounds have ordered or otherwise distinct crystal structures and may have narrow homogeneity ranges; interstitial compounds form when small atoms occupy interstitial sites; electron compounds are associated with characteristic valence-electron concentration ranges. A line compound is represented by an almost vertical composition line, whereas a phase with a finite homogeneity range occupies a narrow but non-zero composition interval. The phase diagram and diffraction/structural evidence are needed to identify which type is present.

### 1.2 Equilibrium is a minimum in Gibbs energy

At fixed temperature and pressure, the stable equilibrium state is the state that minimises total Gibbs free energy subject to the overall composition constraint. If a homogeneous liquid has higher Gibbs energy than a mixture of solid and liquid at the same overall composition, the mixture is thermodynamically favoured.

For two phases to coexist in equilibrium, the chemical potential of each component must be equal between the phases. For component A, for example, $\mu _A^\alpha = \mu _A^\beta$. This equality is the thermodynamic meaning behind a tie line and the common-tangent construction on Gibbs-energy curves. The phase diagram is a map of stable phase assemblages as temperature and composition vary; it is not a map of transformation rates.

### 1.3 Gibbs phase rule

For a non-reacting system, the Gibbs phase rule is $F = C - P + 2$, where $F$ is degrees of freedom, $C$ is number of components and $P$ is number of phases. If pressure is fixed, the condensed phase rule is often written $F = C - P + 1$. This reduction is appropriate for most condensed alloy diagrams because pressure effects are negligible and pressure is effectively fixed.

For a binary system at fixed pressure, one phase gives $F = 2$: temperature and composition can vary independently. Two phases give $F = 1$: once temperature is chosen within the two-phase field, the compositions of the coexisting phases are fixed by the tie-line endpoints, while the overall phase amounts can vary. At an invariant three-phase equilibrium, $F = 0$: the temperature and phase compositions are fixed at the invariant point.

### 1.4 What a phase diagram can and cannot tell you

A phase diagram predicts equilibrium phase identities and compositions for the stated system and conditions. The lever rule estimates equilibrium phase fractions from a tie line and overall composition. Neither tool tells you automatically how quickly equilibrium will be reached, the grain size, dendrite spacing or exact morphology. Those depend on kinetics, nucleation, diffusion and processing history.

A cast alloy may show coring because solid-state diffusion is too slow to homogenise the composition during cooling. A phase diagram can show the equilibrium compositions at a given temperature, but a kinetic model or measured microstructure is needed to quantify the actual segregation. Keep equilibrium prediction and real processing path separate.

### Formula sheet

- General phase rule: $F = C - P + 2$.
- Fixed-pressure condensed phase rule: $F = C - P + 1$.
- Atomic-size mismatch screening: $\delta _r=\frac{|r_A-r_B|}{r_A}\times 100\%$ (state the chosen solvent radius $r_A$).
- Hume–Rothery rules are empirical solid-solubility guidelines, not sufficient conditions.
- Binary lever rule in $\alpha + L$: $f_\alpha = \frac{C_L - C_0}{C_L - C_\alpha }$; $f_L = \frac{C_0 - C_\alpha }{C_L - C_\alpha }$.

### Worked example 1 — Degrees of freedom

**Problem.** Find the degrees of freedom for (a) one phase in a binary alloy at fixed pressure, (b) two phases in a binary alloy at fixed pressure, and (c) three phases in a binary alloy at fixed pressure.

**Solution.** Use $F = C - P + 1$, with $C = 2$.

- (a) $F = 2 - 1 + 1 = 2$.
- (b) $F = 2 - 2 + 1 = 1$.
- (c) $F = 2 - 3 + 1 = 0$.

The three-phase equilibrium is invariant at fixed pressure: no intensive variable can be changed independently while maintaining all three phases in equilibrium.

### Worked example 2 — Lever rule in a binary two-phase field

**Problem.** At a selected temperature, an alloy of overall composition $C_0 = 40\,\mathrm{wt\%}\,\mathrm{B}$ lies in an $\alpha + L$ field. The tie-line endpoints are $C_\alpha = 20\,\mathrm{wt\%}\,\mathrm{B}$ and $C_L = 60\,\mathrm{wt\%}\,\mathrm{B}$. Find the mass fractions of α and liquid.

**Solution.**

$f_\alpha = \frac{C_L - C_0}{C_L - C_\alpha } = \frac{60 - 40}{60 - 20} = 0.50$.

$f_L = \frac{C_0 - C_\alpha }{C_L - C_\alpha } = \frac{40 - 20}{60 - 20} = 0.50$.

The fractions sum to unity. On a 100 kg basis, the equilibrium mixture contains 50 kg α and 50 kg liquid.

### Solved practice

1. **A pure metal has one phase. Find F at fixed pressure.**  
   $C = 1, P = 1$; therefore $F = 1 - 1 + 1 = 1$.

2. **A binary alloy has two phases at fixed pressure. Find F.**  
   $F = 2 - 2 + 1 = 1$.

3. **A binary alloy has three phases at fixed pressure. Find F.**  
   $F = 2 - 3 + 1 = 0$; it is invariant.

4. **Explain why 15 wt% B is not necessarily 15 at.% B.**  
   Weight fraction depends on component masses; atomic fraction depends on number of atoms. Convert using atomic masses before changing basis.

5. **For $C_0=30$, $C_\alpha =10$, and $C_L=50\,\mathrm{wt\%}\,\mathrm{B}$, find $f_\alpha$.**  
   $f_\alpha =\frac{50-30}{50-10}=0.50$.

6. **State one prediction a phase diagram cannot make by itself.**  
   It cannot determine transformation time or final grain morphology; those require kinetic and microstructural information.

### Checkpoint

A binary alloy at fixed pressure has three equilibrium phases. Explain what the phase rule says about its degrees of freedom and why this does not imply that a real casting will reach that equilibrium instantaneously.

---

# MT253 — Principles of Extractive Metallurgy
## Lesson 1: Ore characterisation, extraction routes and material balances

**Purpose.** Establish the mass-balance language and process logic used from ore preparation through metal recovery.

### 1.1 Mineral, ore, gangue and grade

A **mineral** is a naturally occurring material with a characteristic chemical composition and structure. An **ore** is a mineral-bearing resource that can be processed economically under specified technical, environmental and market conditions. The distinction is contextual: a material is not an ore merely because it contains a valuable element.

**Gangue** refers to unwanted minerals associated with the valuable mineral. **Grade** is the concentration of the valuable component in a feed or product, reported on a stated basis (mass percent is common for solid feeds). A grade value is meaningless without identifying the material stream and basis. Moisture, impurities and sampling heterogeneity can substantially alter an apparent grade.

Beneficiation increases the concentration of valuable mineral before extraction. It does not normally produce pure metal. The concentrate still requires chemical separation and refining. Keep the process chain clear: liberation and concentration prepare the feed; extraction converts the valuable compound to a recoverable metal or intermediate; refining removes remaining impurities.

### 1.2 Three broad extraction routes

Pyrometallurgy uses high-temperature reactions and phase separation. Typical operations include drying, calcination, roasting, smelting and converting. The driving forces include chemical reaction equilibria, heat transfer and separation between metal, matte, slag and gas phases.

Hydrometallurgy uses aqueous or other liquid solutions to dissolve and separate metals. Leaching transfers a target species from a solid into solution; purification separates it from dissolved impurities; precipitation, solvent extraction, ion exchange or electrowinning recovers the metal or a concentrated intermediate. Solution chemistry, pH, redox potential and mass transfer strongly influence performance.

Electrometallurgy uses electrical energy to drive or refine electrochemical reactions. Electrowinning recovers metal from solution; electrorefining dissolves an impure anode and deposits purer metal at the cathode. These routes are not mutually exclusive: modern flowsheets often combine thermal, aqueous and electrochemical stages.

### 1.3 Grade, recovery and mass balance

A process mass balance tracks each material stream. For a steady process with no accumulation, total mass entering equals total mass leaving. A component balance applies the same accounting to the valuable metal or mineral. The total mass balance alone is not enough to determine recovery because gangue and valuable material distribute differently among streams.

The **recovery** of a valuable component is the mass of that component in the desired product divided by the mass of that component in the feed. Product grade describes concentration; recovery describes how much valuable material was captured. A high-grade concentrate can have poor recovery if much of the valuable mineral is lost to tailings. A lower-grade product can have higher recovery. Evaluate both.

### 1.4 Choosing a route is a constrained engineering decision

Route selection depends on mineralogy, grade, liberation size, impurity chemistry, thermodynamic stability, kinetics, energy and reagent costs, water availability, emissions, tailings and metal-market requirements. A route that is chemically possible may be economically or environmentally unsuitable.

A sound preliminary comparison identifies the valuable species, likely separations, major consumables, energy inputs and waste streams. It then tests whether each stage has a plausible driving force and a measurable performance metric. Do not choose a route solely because a reaction equation balances; process feasibility also depends on rates, separations and material handling.

### Formula sheet

- Total mass balance at steady state: `Σṁ_in = Σṁ_out`.
- Component balance: `m_{valuable,feed} = Σm_{valuable,products}` (for a closed steady balance).
- Grade: `g = m_{valuable}/m_{stream}`.
- Recovery: `R = (m_{valuable,desired product}/m_{valuable,feed}) × 100%`.

### Worked example 1 — Ore grade and valuable-metal inventory

**Problem.** A plant receives `500 t` of dry ore grading `2.0 wt% Cu`. Find the mass of copper contained in the feed.

**Solution.** Convert the grade to a mass fraction: `0.020`. Copper inventory is `500 t × 0.020 = 10.0 t Cu`.

**Check.** The copper mass is 2% of the feed mass and is therefore much smaller than the total ore mass.

### Worked example 2 — Recovery and concentrate grade

**Problem.** A beneficiation plant treats `500 t` of ore at `2.0 wt% Cu`. It produces `20 t` of concentrate at `45 wt% Cu`. Calculate copper recovery and tailings copper grade, assuming the only output streams are concentrate and tailings and the feed is dry.

**Solution.**

1. Copper in feed: `500 × 0.020 = 10.0 t Cu`.
2. Copper in concentrate: `20 × 0.45 = 9.0 t Cu`.
3. Recovery: `(9.0/10.0) × 100 = 90.0%`.
4. Tailings mass: `500 − 20 = 480 t`.
5. Copper in tailings: `10.0 − 9.0 = 1.0 t`.
6. Tailings grade: `(1.0/480) × 100 = 0.208 wt% Cu`.

**Check.** Copper balance closes: `9.0 + 1.0 = 10.0 t`. The concentrate grade is not the recovery.

### Solved practice

1. **A 250 t feed contains 1.2 wt% Zn. Find Zn inventory.**  
   `250 × 0.012 = 3.0 t Zn`.

2. **A product contains 18 t valuable metal from a feed containing 24 t. Find recovery.**  
   `R = 18/24 × 100 = 75%`.

3. **A 100 t feed produces 12 t concentrate. Find the mass of tailings if there are no other streams.**  
   `100 − 12 = 88 t`.

4. **A concentrate contains 6 t Cu in 15 t of dry concentrate. Find its Cu grade.**  
   `6/15 × 100 = 40 wt% Cu`.

5. **A process has 85% recovery from a feed containing 4.0 t valuable metal. Find recovered metal.**  
   `0.85 × 4.0 = 3.4 t`.

6. **Explain why a high concentrate grade does not prove high recovery.**  
   Grade is the fraction of valuable material in the product; recovery is the fraction of feed valuable material captured. A small, very rich concentrate can still discard substantial valuable metal to tailings.

### Checkpoint

A flowsheet reports concentrate grade but not recovery. Explain why this is insufficient to judge beneficiation performance and name the additional stream data required.

---

# MT254 — X-ray Diffraction & Electron Microscopy
## Lesson 1: Crystal geometry, lattice planes and reciprocal-space foundations

**Purpose.** Connect crystal geometry to the diffraction and imaging methods used later in the course.

### 1.1 Crystal lattice and basis

A crystal is a periodic arrangement of atoms. A **lattice** is the repeating geometric set of points; a **basis** is the atom or group of atoms attached to each lattice point. The crystal structure is the lattice plus the basis. Confusing these terms causes errors when counting atoms per unit cell or interpreting diffraction intensities.

A unit cell is a repeating volume described by three edge lengths `a, b, c` and three interaxial angles `α, β, γ`. The seven crystal systems classify the allowed metric symmetries; the fourteen Bravais lattices classify distinct three-dimensional lattice-centering types. A familiar structure such as FCC is a face-centred cubic Bravais lattice with a one-atom primitive basis in the conventional description.

Crystal symmetry constrains equivalent directions and planes. Directions are written `[uvw]`; a family of symmetry-equivalent directions uses angle brackets `⟨uvw⟩`. Planes are written `(hkl)`; a family of equivalent planes uses braces `{hkl}`. A negative index is represented with a bar over the index.

### 1.2 Miller indices and interplanar spacing

To find Miller indices of a plane, determine its intercepts in units of the lattice parameters, take reciprocals and clear fractions to the smallest integers. A plane parallel to an axis has an infinite intercept and therefore a zero index for that axis. The method describes orientation, not a unique physical plane location: parallel lattice planes share the same `(hkl)` orientation.

For a cubic lattice, the perpendicular spacing between adjacent `(hkl)` planes is `d_hkl = a/√(h²+k²+l²)`. This simple expression relies on cubic geometry. Do not apply it to tetragonal, hexagonal or lower-symmetry crystals without using the appropriate metric relation.

### 1.3 Reciprocal lattice: why diffraction uses it

Diffraction is naturally described in reciprocal space because a set of equally spaced lattice planes corresponds to a reciprocal-lattice vector normal to those planes. The magnitude of that vector is inversely proportional to the plane spacing. A diffraction condition selects reciprocal-lattice points that satisfy the scattering geometry.

This is not an abstract mathematical detour: it explains why diffraction spots and rings encode crystal orientation and lattice spacings. In a powder, many crystallite orientations are sampled, producing rings or peaks; in an oriented single crystal, the pattern depends strongly on orientation.

### 1.4 From geometry to evidence

XRD peak positions primarily constrain interplanar spacings and lattice parameters. Relative intensities depend on structure factors, multiplicity, absorption, preferred orientation and instrument geometry. Electron diffraction can probe much smaller regions and is often paired with TEM imaging to relate local structure to defects or phases.

No single pattern should be interpreted in isolation. Specimen preparation, texture, overlapping peaks, fluorescence, finite crystallite size, strain and calibration can all alter observed data. A defensible analysis states what the data establish, what is inferred and what remains ambiguous.

### Formula sheet

- Cubic interplanar spacing: `d_hkl = a/√(h²+k²+l²)`.
- Bragg condition: `nλ = 2d sin θ`.
- Reciprocal-vector magnitude under the crystallographic convention: `|g_hkl| = 1/d_hkl` (some texts include `2π`; state convention).

### Worked example 1 — Interplanar spacing in a cubic metal

**Problem.** A cubic crystal has lattice parameter `a = 0.3615 nm`. Calculate `d₁₁₁`.

**Solution.**

`d₁₁₁ = a/√(1²+1²+1²) = 0.3615/√3 = 0.2087 nm`.

**Check.** The (111) plane spacing is smaller than `a`, as expected for a diagonal plane family.

### Worked example 2 — Bragg angle

**Problem.** X-rays of wavelength `λ = 0.15406 nm` diffract in first order from planes spaced `d = 0.2087 nm`. Calculate the Bragg angle `θ`.

**Solution.**

`sin θ = nλ/(2d) = 0.15406/(2 × 0.2087) = 0.3691`.

`θ = sin⁻¹(0.3691) ≈ 21.7°`. A conventional powder diffractometer reports the detector position as `2θ ≈ 43.4°`.

**Check.** The instrument's plotted axis is commonly `2θ`, not `θ`; confusing the two produces a factor-of-two error in angle.

### Solved practice

1. **Find `d₂₀₀` for a cubic lattice with `a = 0.400 nm`.**  
   `d₂₀₀ = 0.400/√4 = 0.200 nm`.

2. **Find `d₁₁₀` for the same lattice.**  
   `d₁₁₀ = 0.400/√2 = 0.283 nm` (3 significant figures).

3. **A plane has intercepts `a, b, ∞`. Find its Miller indices.**  
   Intercepts are `(1,1,∞)`; reciprocals are `(1,1,0)`; indices are `(110)`.

4. **For first-order diffraction, `λ=0.100 nm` and `θ=30°`. Find d.**  
   `d = λ/(2 sinθ) = 0.100/(2 × 0.5) = 0.100 nm`.

5. **A powder peak is plotted at `2θ=60°`. What is θ?**  
   `θ=30°`.

6. **Explain why XRD peak position alone is not enough for unambiguous phase identification.**  
   Different phases can have overlapping spacings; identification also needs a set of peaks and intensity/context checks, plus consideration of texture, calibration and specimen effects.

### Checkpoint

Explain the difference between a lattice, a basis and a crystal structure. Then connect the interplanar spacing of a plane family to the position of a diffraction peak.

---

# MT255 — Instrumental Methods of Analysis
## Lesson 1: Analytical questions, calibration and measurement quality

**Purpose.** Learn to turn a material question into a measurement plan and distinguish a measured signal from a reported concentration.

### 1.1 Define the analytical question before choosing an instrument

Analytical chemistry begins with a question: identify a substance, quantify an element, detect a surface chemical state or measure a thermal event. The **analyte** is the species or property of interest; the **matrix** is everything else in the sample. A method that works for a clean standard may fail in a complex alloy, slag, oxide or polymer because matrix components alter the signal.

Sampling is part of measurement. A highly precise instrument cannot repair a non-representative sample. Heterogeneity, contamination, oxidation, moisture, particle size and sample preparation can dominate the uncertainty before the instrument is switched on. Record sample identity, preparation, storage and measurement conditions.

Method selection should consider selectivity, sensitivity, working range, sample destruction, detection limit, analysis time and available standards. A thermal method answers a different question from an elemental method; a surface-sensitive method does not automatically represent bulk composition. Match the method to the claim you intend to make.

### 1.2 Signal, calibration and response model

An instrument produces a signal, not a concentration by magic. Calibration establishes the relationship between known analyte amounts and measured response under specified conditions. A simple linear calibration is `S = mC + b`, where `S` is signal, `C` is concentration, `m` is sensitivity (slope) and `b` is the blank/background intercept.

Standards should bracket the expected sample concentration. A blank helps estimate background; replicate standards help reveal scatter; independent quality-control samples test whether the calibration remains valid. A high coefficient of determination does not by itself prove that the model is appropriate: inspect residuals, range, matrix match and outliers.

### 1.3 Accuracy, precision, sensitivity and detection limits

**Precision** describes the spread of repeated measurements; **accuracy** describes closeness to the accepted reference value. A method can be precise but biased. Sensitivity is the change in signal per unit change in analyte concentration, represented by the calibration slope in a linear method.

The detection limit is the lowest level distinguishable from background under a stated decision rule; the quantification limit is the level at which quantitative results meet a specified performance criterion. A common teaching approximation is `LOD ≈ 3σ_blank/m` and `LOQ ≈ 10σ_blank/m`, where `σ_blank` is the standard deviation of blank response and `m` is calibration slope. The exact protocol depends on the method and applicable standard.

### 1.4 Beer–Lambert law as a model example

For a dilute absorbing solution under suitable conditions, absorbance is proportional to concentration and optical path length: `A = εℓc`. Here `ε` is molar absorptivity, `ℓ` is path length and `c` is molar concentration. This is a model with assumptions: monochromatic radiation, suitable chemical form, limited scattering and no strong concentration-dependent interactions.

An absorbance measurement should be blank-corrected and performed within the validated linear range. If the sample is too concentrated, dilute it using a recorded dilution factor. If the matrix changes the analyte's chemical form or optical response, an external calibration may be biased; matrix matching or standard addition may be needed.

### Formula sheet

- Linear calibration: `S = mC + b`.
- Beer–Lambert law: `A = εℓc`.
- Approximate detection/quantification limits: `LOD ≈ 3σ_blank/m`; `LOQ ≈ 10σ_blank/m`.

### Worked example 1 — Concentration from a calibration line

**Problem.** An instrument has calibration `S = 0.250 C + 0.010`, where C is in mg L⁻¹. A sample gives signal `S = 0.135`. Find its concentration, assuming the sample is within the validated range.

**Solution.**

`C = (S − b)/m = (0.135 − 0.010)/0.250 = 0.500 mg L⁻¹`.

**Check.** Substituting back gives `S = 0.250(0.500)+0.010 = 0.135`.

### Worked example 2 — Beer–Lambert concentration

**Problem.** A solution has absorbance `A=0.300` in a cell of path length `ℓ=1.00 cm`. Its molar absorptivity is `ε=1.50 × 10⁴ L mol⁻¹ cm⁻¹`. Find concentration in mol L⁻¹.

**Solution.**

`c = A/(εℓ) = 0.300/[(1.50 × 10⁴)(1.00)] = 2.00 × 10⁻⁵ mol L⁻¹`.

**Check.** Units reduce to mol L⁻¹. The calculation assumes the stated molar absorptivity applies to this analyte form and measurement wavelength.

### Solved practice

1. **A calibration slope is `2.0 signal units per mg L⁻¹`. Interpret it.**  
   For each 1 mg L⁻¹ increase in concentration, predicted signal increases by 2.0 units within the linear range.

2. **A sample signal is 0.410; calibration is `S=0.200C+0.010`. Find C.**  
   `C=(0.410−0.010)/0.200=2.00 mg L⁻¹`.

3. **A blank standard deviation is 0.006 signal units and slope is 0.30 signal units per mg L⁻¹. Estimate LOD using 3σ/m.**  
   `LOD=3(0.006)/0.30=0.060 mg L⁻¹`.

4. **Two methods have the same mean but one has a much larger standard deviation. Which is more precise?**  
   The method with the smaller standard deviation is more precise; precision alone does not establish accuracy.

5. **Why should calibration standards bracket the expected sample concentration?**  
   Interpolation within the calibrated range is generally more defensible than extrapolation, where response may become nonlinear or unvalidated.

6. **A sample is diluted by taking 2.00 mL to a final volume of 50.0 mL. Find the dilution factor.**  
   `DF=50.0/2.00=25.0`. Multiply the measured diluted-sample concentration by 25.0 to recover the original concentration, provided no analyte is lost.

### Checkpoint

A calibration has an excellent linear fit but the sample matrix differs substantially from the standards. Explain why the reported concentration may still be biased and propose one way to test or reduce the bias.

---

# MT256 — Measurements and Control
## Lesson 1: Measurement chains, calibration and uncertainty

**Purpose.** Treat a measurement as a complete system rather than a sensor reading. By the end, a learner should identify the elements of a measurement chain, interpret calibration data and report a result with uncertainty.

### 1.1 Measurand and measurement chain

A **measurand** is the quantity intended to be measured, defined with enough detail to make the result meaningful. “Temperature” is incomplete if it does not specify location, time, contact condition or whether the desired quantity is surface or internal temperature. A poorly defined measurand cannot be rescued by a high-accuracy sensor.

A measurement chain commonly contains a sensing element, transducer, signal conditioning, transmission, conversion and display/recording. A thermocouple converts a temperature difference into an electromotive force; an amplifier and cold-junction compensation support conversion to a temperature estimate. Each stage can introduce offset, noise, drift, loading or nonlinearity.

Standards and traceability connect a measurement to recognised references through a documented calibration chain. Calibration compares an instrument's indication with a reference under stated conditions. Calibration does not automatically adjust the instrument; adjustment is a separate operation. A calibration certificate should identify range, conditions, reference standards, uncertainty and results.

### 1.2 Static and dynamic characteristics

Static characteristics describe behaviour when the input is constant or changes slowly: range, span, sensitivity, linearity, hysteresis, repeatability, resolution and drift. Sensitivity is the change in output per change in input. Resolution is the smallest input change that can be distinguished; it is not the same as accuracy.

Dynamic characteristics describe response to changing inputs. A zero-order instrument is modelled by `y=Kx` and responds without a dynamic lag in the ideal model. A first-order instrument is often modelled by `τ dy/dt + y = Kx`; its step response reaches 63.2% of the final change after one time constant. A second-order instrument is modelled by `d²y/dt²+2ζω_n(dy/dt)+ω_n²y=Kω_n²x`, where `ω_n` is natural frequency and `ζ` is damping ratio. For `0<ζ<1` the response is underdamped and oscillatory; `ζ=1` is critically damped; `ζ>1` is overdamped. A sensor can be accurate at steady state yet too slow or too oscillatory to capture a rapid process transient.

Standard test inputs reveal different dynamic properties. A step input tests rise time, overshoot and settling; a ramp input tests tracking lag and steady tracking error; an impulse probes transient response; and a sinusoidal input reveals frequency response, phase lag and bandwidth. In practice, test amplitude and duration must remain within the sensor's safe and calibrated range.

### 1.3 Error, uncertainty and repeated measurements

An error is the difference between a measured value and a reference value. In routine work, the true value is not known exactly, so measurement results are reported with an uncertainty that characterises the dispersion of values reasonably attributable to the measurand. Systematic effects include calibration bias and thermal drift; random effects cause scatter between repeated observations. Tolerance is different: it is the permitted range for a product or process characteristic. Measurement uncertainty describes the confidence/dispersion of the reported measurement, while tolerance defines the acceptance limits. A conformity decision should state its decision rule and whether a guard band is used when the uncertainty interval approaches a tolerance limit. For specification limits `L` and `H` and expanded uncertainty `U`, a simple guarded acceptance rule accepts only when `L+U≤y≤H−U`. If the measured value lies inside the nominal tolerance but its uncertainty interval crosses a limit, do not claim demonstrated conformity under that rule; report the decision as indeterminate and apply the agreed risk-based decision procedure.

For independent standard uncertainties, a simple propagation rule for a result `y=f(x₁,…,xₙ)` is `u_y² ≈ Σ[(∂f/∂xᵢ)uᵢ]²`. This first-order expression assumes small uncertainties and negligible correlations. If inputs are correlated, covariance terms are required. State whether a reported uncertainty is standard uncertainty or an expanded interval with a coverage factor.

### 1.4 Calibration line and least squares

For a linear instrument, calibration data may be modelled as `y = mx + b`. The slope gives sensitivity and the intercept represents offset. Least-squares fitting selects the line that minimises the sum of squared residuals in the dependent variable under the ordinary least-squares assumptions. Inspect residuals rather than relying only on the fitted line or correlation coefficient.

A useful calibration report includes the reference values, instrument indications, fitted model, residuals, range, environmental conditions and uncertainty. For ordinary least squares with one independent variable, `m=Σ[(x_i−x̄)(y_i−ȳ)]/Σ[(x_i−x̄)²]` and `b=ȳ−mx̄`; residuals are `e_i=y_i−(mx_i+b)`. Plot residuals against the reference value and inspect curvature, changing variance and outliers before accepting a straight-line model. Ordinary least squares assumes the reference `x` values are effectively exact relative to the response uncertainty; if both axes have material uncertainty, use an appropriate errors-in-variables method. Do not extrapolate beyond the calibrated range without additional evidence. Recalibration intervals should consider drift, usage, environment and consequences of an incorrect measurement.

### Formula sheet

- Linear calibration: `y = mx + b`.
- Least-squares slope: `m=Σ[(x_i−x̄)(y_i−ȳ)]/Σ[(x_i−x̄)²]`.
- Least-squares intercept: `b=ȳ−mx̄`; residual: `e_i=y_i−(mx_i+b)`. 
- Sensitivity: `m = Δy/Δx`.
- First-order step response: `y(t)=Kx₀[1−exp(−t/τ)]` for zero initial output.
- Second-order transfer function: `G(s)=Kω_n²/(s²+2ζω_ns+ω_n²)`.
- Underdamped percent overshoot: `M_p=100 exp[−πζ/√(1−ζ²)]` for `0<ζ<1`.
- Approximate 2% settling time: `t_s≈4/(ζω_n)` for an underdamped second-order response.
- Independent uncertainty propagation: `u_y² ≈ Σ[(∂f/∂xᵢ)uᵢ]²`.
- Guard-banded acceptance interval: `L+U≤y≤H−U`.

### Worked example 1 — Calibrating a temperature sensor

**Problem.** A sensor gives output voltage `0.50 V` at `0 °C` and `2.50 V` at `100 °C`. Assume a linear response. Find the calibration equation and the temperature corresponding to `1.70 V`.

**Solution.**

1. Slope: `m=(2.50−0.50)/(100−0)=0.0200 V °C⁻¹`.
2. Intercept: `b=0.50 V` at `0 °C`.
3. Calibration: `V=0.0200T+0.50`.
4. Rearranging: `T=(V−0.50)/0.0200`.
5. For `V=1.70 V`: `T=(1.70−0.50)/0.0200=60.0 °C`.

**Check.** The voltage is 60% of the way between the calibration endpoints, and the inferred temperature is 60% of the 0–100 °C span.

### Worked example 2 — Uncertainty in a pressure difference

**Problem.** Two independent pressure readings are `P₁=250.0 kPa` and `P₂=180.0 kPa`. Each has standard uncertainty `u=1.0 kPa`. Find the pressure difference and its combined standard uncertainty.

**Solution.**

`ΔP=P₁−P₂=70.0 kPa`.

For independent readings, `u_{ΔP}=√(u₁²+u₂²)=√(1.0²+1.0²)=1.41 kPa`.

Report `ΔP = 70.0 kPa` with standard uncertainty `1.4 kPa` (subject to the stated independence and calibration assumptions).

### Solved practice

1. **An instrument reads from 20 to 120 °C. Find its span.**  
   Span = `120−20=100 °C`.

2. **Output changes by 0.40 V when input changes by 20 °C. Find sensitivity.**  
   `m=0.40/20=0.020 V °C⁻¹`.

3. **A first-order sensor has `τ=5 s`. What fraction of a step change has occurred after 5 s?**  
   `1−e⁻¹=0.632`, or approximately 63.2%.

4. **A shaft has a diameter tolerance of 10.00±0.05 mm. A calibrated measurement is 10.03 mm with expanded uncertainty U=0.03 mm (k=2). Does it pass simple acceptance, and is conformity demonstrated using a guard band of U?**  
   The nominal tolerance is 9.95–10.05 mm, so 10.03 mm passes simple acceptance. Its uncertainty interval is 10.00–10.06 mm, which crosses the upper limit. The guarded acceptance interval for the measured value is 9.98–10.02 mm; 10.03 mm is outside it. Conformity is therefore **not demonstrated** under this guard-band rule; this is not automatically a declaration that the part is non-conforming.

5. **Three calibration pairs are `(0,0.10)`, `(10,1.08)` and `(20,2.12)`. Find the ordinary least-squares slope and intercept.**  
   `x̄=10`, `ȳ=1.10`, `m=[(−10)(−1.00)+(10)(1.02)]/[100+100]=0.101`, and `b=1.10−0.101×10=0.090`. The fitted line is `y=0.101x+0.090`; residuals are `+0.010, −0.020, +0.010`.

6. **A second-order instrument has `ζ=0.50` and `ω_n=10 rad s⁻¹`. Estimate percent overshoot and 2% settling time.**  
   `M_p=100exp[−π(0.50)/√(1−0.50²)]≈16.3%`; `t_s≈4/(0.50×10)=0.80 s`. These are underdamped approximations.

### Checkpoint

A temperature sensor has excellent steady-state accuracy but a large time constant. Explain why it may still be unsuitable for controlling a rapidly changing furnace process.

---

## Source and verification notes for these six lesson samples

Use the official NITK pages as the primary scope check:
- MT251: https://mme.l3.nitk.ac.in/course/transport-phenomena
- MT252: https://mme.l3.nitk.ac.in/course/phase-diagrams
- MT253: https://mme.l3.nitk.ac.in/course/principles-extractive-metallurgy
- MT254: https://mme.l3.nitk.ac.in/course/x-ray-diffraction-electron-microscopy
- MT255: https://mme.l3.nitk.ac.in/course/instrumental-methods-analysis
- MT256: https://mme.l3.nitk.ac.in/course/measurements-and-control

Recommended supporting references include Bird, Stewart & Lightfoot for transport; Rhines and ASM Handbook Vol. 3 for phase equilibria; Rosenqvist/Habashi and Wills & Finch for extraction; Cullity & Stock and Williams & Carter for diffraction/electron microscopy; Skoog et al. for instrumental analysis; and Doebelin/Bentley for measurement systems. These works should be consulted through legitimate library access. Do not copy their problem statements or figures into course content.

## Numerical audit record

The following arithmetic checks are embedded in the examples and exercise keys:
- MT251: continuity gives `Q=2.513×10⁻³ m³ s⁻¹`, `ṁ≈17.6 kg s⁻¹`, outlet velocity `2.00 m s⁻¹`; slab heat flux `6000 W m⁻²`.
- MT252: binary fixed-pressure phase-rule values are 2, 1 and 0 for one, two and three phases; lever-rule example gives 0.50 α and 0.50 liquid.
- MT253: 500 t at 2 wt% contains 10 t Cu; concentrate contains 9 t; recovery 90%; tailings grade approximately 0.208 wt% Cu.
- MT254: `d111≈0.2087 nm`; first-order Bragg angle `θ≈21.7°` and detector angle `2θ≈43.4°`.
- MT255: calibration result `0.500 mg L⁻¹`; Beer–Lambert concentration `2.00×10⁻⁵ mol L⁻¹`.
- MT256: linear calibration gives 60.0 °C; independent pressure-difference uncertainty is 1.41 kPa; first-order response after one time constant is 63.2%.

These checks are arithmetic/dimensional checks, not independent subject-matter certification. Before publication, review sign conventions, instrument-specific standards, assumptions, terminology and alignment with the user's admission-batch syllabus.
