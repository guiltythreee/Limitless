# MT200 Testing of Materials — MCQ bank

Math is written in LaTeX between $ signs. Levels L1 (fundamental) to L5 (challenging).


---

# Module 1. Introduction to Materials

## Questions (30)

### Q1 (mt200-m1-01) · L1 · concept

Which bonding type explains why metals conduct electricity and can deform plastically?

- (a) Metallic bonding with delocalised electrons  ← **correct**
- (b) Van der Waals attraction between molecules
- (c) Covalent bonding with shared electron pairs
- (d) Ionic bonding between oppositely charged ions

**Why:** Free electrons carry current, and the non-directional bond lets atom planes slide without breaking cohesion.

- *(b) wrong:* This weak secondary bond acts between polymer chains or molecules, not in metals.
- *(c) wrong:* Covalent bonds are directional and localised, giving hard, brittle, poorly conducting solids.
- *(d) wrong:* Ionic solids are insulators when solid and crack when like charges are pushed together.

*Source:* Module 1 · Bonding and material classes · Paper II B2

### Q2 (mt200-m1-02) · L2 · concept

Why are most ceramics brittle in tension?

- (a) Their modulus is low, so they stretch too far and tear
- (b) Free electrons move away from the crack and weaken it
- (c) Dislocations barely move, so flaws grow before any yielding  ← **correct**
- (d) Their atomic bonds are weak, so planes of atoms separate at low stress

**Why:** Strong directional or charged bonds resist slip. With no plastic flow to blunt a flaw tip, stress concentrates there and the crack runs.

- *(a) wrong:* Ceramics usually have high modulus and very small fracture strain.
- *(b) wrong:* Ceramics have essentially no free electrons, which is why they insulate.
- *(d) wrong:* Ceramic bonds are strong, which is why modulus and melting point are high.

*Source:* Module 1 · Bonding and material classes · Paper II B2

### Q3 (mt200-m1-03) · L2 · concept

Why does the elastic modulus of a polymer depend strongly on time and temperature?

- (a) Its covalent backbone bonds break and reform on loading
- (b) Its dislocation density rises steeply with each load cycle
- (c) Chain segments can rearrange against weak secondary bonds  ← **correct**
- (d) Its crystal lattice changes from FCC to BCC on heating

**Why:** Deformation partly involves chains uncoiling and sliding past one another, a thermally activated process that needs time.

- *(a) wrong:* The strong backbone bonds do not break at ordinary service loads.
- *(b) wrong:* Viscoelasticity in polymers is not governed by dislocations.
- *(d) wrong:* Polymers do not show these metallic crystal transformations.

*Source:* Module 1 · Bonding and material classes · Paper II B2

### Q4 (mt200-m1-04) · L3 · apply

Materials A, B and C melt at 660 °C, 1538 °C and 2620 °C. If they are aluminium, iron and molybdenum, what trend do you expect?

- (a) Modulus and thermal expansion both rise from A to C
- (b) Modulus rises and thermal expansion falls from A to C  ← **correct**
- (c) Modulus falls and thermal expansion rises from A to C
- (d) Modulus stays equal because all three are metals

**Why:** A deeper, stiffer potential well raises both the melting point and the modulus, and its smaller asymmetry gives less expansion.

- *(a) wrong:* Expansion falls as bonds get stronger; only the modulus rises.
- *(c) wrong:* This is the trend for weakening bonds, opposite to rising melting point.
- *(d) wrong:* Metals differ widely: about 70, 200 and 300 GPa here.

*Source:* Module 1 · Bonding and material classes · Paper III B2

### Q5 (mt200-m1-05) · L3 · apply

A composite of glass fibres in polyester is used for a boat hull. What does it achieve that neither constituent does alone?

- (a) A new chemical compound having the bonds of both
- (b) Fibre strength in a tough, shapeable body  ← **correct**
- (c) A modulus higher than that of the glass fibres
- (d) A higher service temperature than the glass itself

**Why:** Fine fibres are strong but fragile and cannot hold a shape; the matrix binds them, transfers load and deflects cracks.

- *(a) wrong:* The constituents remain distinct phases with an interface between them.
- *(c) wrong:* The mixture cannot be stiffer than its stiffest constituent.
- *(d) wrong:* The polymer matrix limits the usable temperature.

*Source:* Module 1 · Bonding and material classes · Paper II B2

### Q6 (mt200-m1-06) · L3 · numerical

A composite has 30 vol% glass fibre (E = 70 GPa) in epoxy (E = 3 GPa). What is the modulus **along** the continuous fibres?

- (a) 23.1 GPa  ← **correct**
- (b) 4.2 GPa
- (c) 36.5 GPa
- (d) 49.9 GPa

**Why:** Fibre and matrix share the same strain, so the rule of mixtures for equal strain gives $E = V_fE_f+V_mE_m=23.1$ GPa.

- *(b) wrong:* This is the isostress result for loading across the fibres.
- *(c) wrong:* This averages the two moduli and ignores the volume fractions.
- *(d) wrong:* This swaps the volume fractions of fibre and matrix.

*Source:* Module 1 · Composites and selection · Paper II D1

### Q7 (mt200-m1-07) · L4 · numerical

For the same composite (30 vol% fibre, E_f = 70 GPa, E_m = 3 GPa) loaded along the fibres, what fraction of the load do the fibres carry?

- (a) 30%
- (b) 96%
- (c) 9%
- (d) 91%  ← **correct**

**Why:** Under equal strain each phase carries load in proportion to $EV$: $V_fE_f/E_c = 21/23.1$.

- *(a) wrong:* This assumes load divides by volume alone, which needs equal stress in both.
- *(b) wrong:* This divides by moduli only and leaves out the volume fractions.
- *(c) wrong:* This is the share carried by the epoxy matrix.

*Source:* Module 1 · Composites and selection · Paper II D1

### Q8 (mt200-m1-08) · L4 · data

Data (E in GPa, density in g/cm³): steel 210, 7.85; Al 69, 2.70; Ti alloy 114, 4.43; CFRP 135, 1.6. Which gives the lightest **stiff beam** of square section?

- (a) Steel
- (b) Aluminium
- (c) CFRP  ← **correct**
- (d) Titanium alloy

**Why:** For a stiff square beam, maximise $E^{1/2}/\rho$: CFRP about 7.3, Al 3.1, Ti 2.4, steel 1.8.

- *(a) wrong:* Steel has the highest E, but its density makes the index the lowest.
- *(b) wrong:* Aluminium is second on this index but well below CFRP.
- *(d) wrong:* Its index is about 2.4, below both CFRP and aluminium.

*Source:* Module 1 · Composites and selection · Paper III D2

### Q9 (mt200-m1-09) · L5 · apply

Why is the isostress (across-fibre) modulus of a composite close to that of the matrix even when the fibres are very stiff?

- (a) The fibres carry no stress at all when the load is applied across their axis
- (b) Both carry the same stress, so the soft matrix supplies most strain  ← **correct**
- (c) The stiff fibres force the matrix to stay rigid in the loading direction
- (d) Both phases undergo the same strain, so the matrix limits how much stress builds

**Why:** Strains add in series: $1/E=V_f/E_f+V_m/E_m$. The large $V_m/E_m$ term dominates the sum.

- *(a) wrong:* The fibres carry the full applied stress; they just strain very little.
- *(c) wrong:* A rigid matrix would give a high modulus, contrary to the observation.
- *(d) wrong:* Equal strain is the along-fibre case and gives a fibre-dominated modulus.

*Source:* Module 1 · Composites and selection · Paper II A9

### Q10 (mt200-m1-10) · L5 · data

For a light stiff **tie**, E/ρ is (GPa per g/cm³): steel 26.8, Al 25.6, Ti 25.7, CFRP 84. What follows for replacing a steel tie by aluminium at the same stiffness and length?

- (a) Mass stays nearly the same, because the specific moduli are nearly equal  ← **correct**
- (b) Mass falls to about the level of CFRP, because both are light materials
- (c) Mass falls to about one third, because aluminium's density is one third
- (d) Mass rises about threefold, because aluminium's modulus is one third

**Why:** Tie mass for a given stiffness scales as ρ/E. With E/ρ almost equal, the aluminium tie needs a larger area that cancels its low density.

- *(b) wrong:* CFRP's specific modulus is over three times that of aluminium.
- *(c) wrong:* This keeps the area unchanged, so the tie would be only one third as stiff.
- *(d) wrong:* The area rises threefold, but the lower density cancels it.

*Source:* Module 1 · Composites and selection · Paper III D2

### Q11 (mt200-m1-11) · L1 · concept

How many atoms belong to one FCC unit cell?

- (a) 2
- (b) 14
- (c) 4  ← **correct**
- (d) 6

**Why:** Eight corner atoms give 8 × 1/8 = 1 atom and six face atoms give 6 × 1/2 = 3, so the cell holds a total of 4.

- *(a) wrong:* Two atoms per cell is the BCC count, not the FCC count.
- *(b) wrong:* This counts every corner and face site without sharing them between cells.
- *(d) wrong:* Six is the HCP count for the conventional hexagonal cell.

*Source:* Module 1 · Crystal structure · Paper III B1

### Q12 (mt200-m1-12) · L2 · concept

Why is FCC aluminium generally more ductile than HCP magnesium at room temperature?

- (a) It has more independent slip systems available  ← **correct**
- (b) Its atoms are packed much less densely than in HCP
- (c) Its melting point is much higher than magnesium's
- (d) It has a BCC region that carries the plastic strain

**Why:** FCC has 12 close-packed slip systems, enough to satisfy the five independent ones a grain needs to change shape; HCP magnesium has few easy ones.

- *(b) wrong:* FCC and ideal HCP have the same packing factor of 0.74.
- *(c) wrong:* The two melt within about 10 °C of each other.
- *(d) wrong:* Aluminium is FCC throughout; no BCC region is involved.

*Source:* Module 1 · Crystal structure · Paper III B1

### Q13 (mt200-m1-13) · L2 · numerical

What are the atomic packing factors of FCC and BCC, in that order?

- (a) 0.68 and 0.74
- (b) 0.74 and 0.68  ← **correct**
- (c) 0.74 and 0.52
- (d) 0.52 and 0.68

**Why:** FCC packs 4 spheres with $r=\sqrt2a/4$ (0.74); BCC packs 2 with $r=\sqrt3a/4$ (0.68).

- *(a) wrong:* These are the correct numbers assigned to the wrong structures.
- *(c) wrong:* The second value is for simple cubic, not BCC.
- *(d) wrong:* The first value is for simple cubic, not FCC.

*Source:* Module 1 · Crystal structure · Paper III C1

### Q14 (mt200-m1-14) · L3 · numerical

Copper is FCC with lattice parameter 0.3615 nm. What is its atomic radius?

- (a) 0.181 nm
- (b) 0.157 nm
- (c) 0.256 nm
- (d) 0.128 nm  ← **correct**

**Why:** In FCC the atoms touch along the face diagonal, so $4r=\sqrt2 a$ and therefore $r=\sqrt2 a/4$.

- *(a) wrong:* This assumes atoms touch along the cube edge, as in simple cubic.
- *(b) wrong:* This uses the body diagonal, which is the BCC contact direction.
- *(c) wrong:* This is the nearest-neighbour distance, which is two radii.

*Source:* Module 1 · Crystal structure · Paper III C1

### Q15 (mt200-m1-15) · L4 · numerical

Copper is FCC with a = 0.3615 nm and atomic mass 63.55 g/mol. What is its theoretical density?

- (a) 2.23 g/cm³
- (b) 4.47 g/cm³
- (c) 8.94 g/cm³  ← **correct**
- (d) 17.87 g/cm³

**Why:** $\rho = nM/(N_A a^3)$ with n = 4 and a = 3.615×10⁻⁸ cm gives 8.94 g/cm³.

- *(a) wrong:* This counts only one atom in the whole unit cell.
- *(b) wrong:* This uses two atoms per cell, the BCC count.
- *(d) wrong:* This uses eight atoms, counting corners without sharing them fully.

*Source:* Module 1 · Crystal structure · Paper III C1

### Q16 (mt200-m1-16) · L1 · concept

What does the **stiffness** of a material describe?

- (a) Its stress at the start of yielding
- (b) Its resistance to elastic deformation  ← **correct**
- (c) Its energy absorbed before fracture
- (d) Its resistance to permanent indentation

**Why:** Stiffness is measured by the elastic modulus, the slope of the initial straight line of the stress–strain curve.

- *(a) wrong:* That is yield strength, a limit of stress and not a slope.
- *(c) wrong:* That is toughness, the whole area under the curve.
- *(d) wrong:* That is hardness, which involves plastic deformation.

*Source:* Module 1 · Properties · Paper IV B2

### Q17 (mt200-m1-17) · L1 · concept

Which property allows a metal to be hammered into thin sheets without cracking?

- (a) Resilience
- (b) Hardness
- (c) Ductility
- (d) Malleability  ← **correct**

**Why:** Malleability is the capacity for large plastic deformation in compression without cracking, as in rolling or forging.

- *(a) wrong:* Resilience is elastic energy stored up to yield and recovered on unloading.
- *(b) wrong:* A very hard metal usually resists shaping and is more likely to crack.
- *(c) wrong:* Ductility is defined by plastic deformation in tension, as in wire drawing.

*Source:* Module 1 · Properties · Paper IV B2

### Q18 (mt200-m1-18) · L2 · concept

Which pair of quantities share the units of energy per unit volume?

- (a) Toughness and modulus of resilience  ← **correct**
- (b) Young's modulus and fracture strain
- (c) Compliance and reduction of area
- (d) Yield strength and percentage elongation

**Why:** Both are areas under a stress–strain curve: stress times strain gives J/m³.

- *(b) wrong:* Modulus has units of stress but strain is dimensionless; the pair differs.
- *(c) wrong:* Compliance is inverse stress and reduction of area is dimensionless.
- *(d) wrong:* One is a stress and the other a pure percentage.

*Source:* Module 1 · Properties · Paper IV A3

### Q19 (mt200-m1-19) · L2 · numerical

A steel has yield strength 400 MPa and E = 200 GPa. What is its modulus of resilience?

- (a) 800 kJ/m³
- (b) 2 kJ/m³
- (c) 200 kJ/m³
- (d) 400 kJ/m³  ← **correct**

**Why:** The elastic part of the curve is a triangle under the yield point, so $U_r=\sigma_y^2/2E = (400\times10^6)^2/(2\times200\times10^9)=400$ kJ/m³.

- *(a) wrong:* This drops the half, giving the rectangle instead of the triangle.
- *(b) wrong:* This divides σ by E, a strain, and reads it as energy.
- *(c) wrong:* This applies the factor of one half twice.

*Source:* Module 1 · Properties · Paper I A5

### Q20 (mt200-m1-20) · L3 · apply

A ceramic and a metal have the same Young's modulus. Which conclusion is justified?

- (a) They have equal ductility because their bonds are equally stiff
- (b) They have equal tensile strength because stiffness sets strength
- (c) They have equal toughness because both curves share one slope
- (d) At equal elastic stress they show equal strain  ← **correct**

**Why:** Hooke's law gives elastic strain = σ/E, so equal E means equal strain. It says nothing about where either material yields or breaks.

- *(a) wrong:* Ductility depends on whether slip can occur, not on bond stiffness.
- *(b) wrong:* Strength depends on flaws and dislocation motion, not on modulus alone.
- *(c) wrong:* Toughness includes the plastic region, which the two materials do not share.

*Source:* Module 1 · Properties · Paper I B1

### Q21 (mt200-m1-21) · L3 · data

Curve X has high strength but breaks at 2% strain. Curve Y has moderate strength and breaks at 30% strain. Which is the likely statement?

- (a) X is tougher because it reaches the higher peak stress
- (b) Y is tougher because its curve encloses the larger area  ← **correct**
- (c) They are equally tough if their moduli are the same
- (d) X is tougher because it absorbs more elastic energy

**Why:** Toughness is the total area under the curve; a long plastic range usually more than offsets a lower stress.

- *(a) wrong:* Peak stress is strength; energy also needs strain.
- *(c) wrong:* Equal slopes fix the elastic line, not the area up to fracture.
- *(d) wrong:* Resilience is only a small part of total absorbed energy.

*Source:* Module 1 · Properties · Paper I A5

### Q22 (mt200-m1-22) · L3 · apply

A metal is strengthened by grain refinement. What happens to its toughness, compared with strengthening by heavy cold work?

- (a) Both lower toughness equally since any strengthening costs toughness
- (b) Neither changes toughness because the composition is fixed
- (c) Cold work improves toughness while refinement lowers it
- (d) Refinement can keep or improve toughness while cold work lowers it  ← **correct**

**Why:** Fine grains block slip and also shorten crack paths. Cold work raises strength by using up the capacity to harden and deform.

- *(a) wrong:* Grain refinement is the recognised exception to that trade-off.
- *(b) wrong:* Toughness depends strongly on structure at fixed composition.
- *(c) wrong:* The effects are the other way round.

*Source:* Module 1 · Properties · Paper III B3

### Q23 (mt200-m1-23) · L3 · numerical

A steel follows the Hall–Petch relation σ_y = σ_0 + k/√d with σ_0 = 70 MPa and k = 0.74 MPa·m^½. What is σ_y for a grain size of 10 µm?

- (a) 144 MPa
- (b) 164 MPa
- (c) 304 MPa  ← **correct**
- (d) 234 MPa

**Why:** $\sqrt d=\sqrt{10^{-5}}=3.16\times10^{-3}$ m^½, so $k/\sqrt d=234$ MPa; add σ_0 = 70 MPa.

- *(a) wrong:* This uses 100 µm instead of 10 µm in the root.
- *(b) wrong:* This subtracts σ_0 instead of adding it.
- *(d) wrong:* This omits the friction stress σ_0.

*Source:* Module 1 · Properties · Paper III B3

### Q24 (mt200-m1-24) · L4 · numerical

Alloy P has σ_y = 250 MPa and E = 70 GPa. Alloy R has σ_y = 350 MPa and E = 210 GPa. Which stores more elastic energy per unit volume, and by what ratio?

- (a) P, by about 1.53 times  ← **correct**
- (b) P, by about 3.00 times
- (c) R, by about 1.40 times
- (d) R, by about 1.96 times

**Why:** $U_r=\sigma_y^2/2E$: P gives 446 kJ/m³ and R gives 292 kJ/m³. The lower modulus of P outweighs R's higher yield strength.

- *(b) wrong:* This compares only the moduli and ignores the yield strengths.
- *(c) wrong:* This compares yield strengths linearly, ignoring both the square and E.
- *(d) wrong:* This compares only the squares of yield strength and ignores modulus.

*Source:* Module 1 · Properties · Paper IV A3

### Q25 (mt200-m1-25) · L4 · apply

A designer needs a coil spring that must store much elastic energy and return fully. Which property combination should be maximised?

- (a) High yield strength together with a low modulus  ← **correct**
- (b) High modulus together with a low yield strength
- (c) High toughness with no regard to yield strength
- (d) High ductility together with a low hardness

**Why:** Recoverable energy per volume is $\sigma_y^2/2E$, so raise the elastic limit and, where stiffness allows, lower E.

- *(b) wrong:* This gives a small elastic range and little stored energy.
- *(c) wrong:* Energy absorbed plastically is not returned when the load is removed.
- *(d) wrong:* Easy plastic flow causes permanent set, which a spring must avoid.

*Source:* Module 1 · Properties · Paper IV D5

### Q26 (mt200-m1-26) · L5 · numerical

Using σ_y = σ_0 + k/√d, a metal has σ_y = 200 MPa at d = 100 µm and 300 MPa at d = 25 µm. What is σ_y at d = 4 µm?

- (a) 400 MPa
- (b) 500 MPa
- (c) 600 MPa  ← **correct**
- (d) 1350 MPa

**Why:** $d^{-1/2}$ in mm⁻¹ᐟ² is 3.16, 6.32 and 15.81. The first two give k = 31.6 and σ_0 = 100 MPa, so σ_y = 100 + 31.6×15.81 = 600 MPa.

- *(a) wrong:* This steps up 100 MPa again, ignoring the grain-size law.
- *(b) wrong:* This is k/√d for the fine grain without adding σ_0.
- *(d) wrong:* This treats strength as linear in 1/d instead of 1/√d.

*Source:* Module 1 · Properties · Paper III B3

### Q27 (mt200-m1-27) · L1 · concept

Which level of structure is chiefly revealed by an optical microscope on a polished and etched steel?

- (a) Macrostructure
- (b) Crystal lattice structure
- (c) Atomic structure
- (d) Microstructure  ← **correct**

**Why:** Grains and phases are micrometre-sized, which is the range an optical microscope resolves after etching reveals boundaries.

- *(a) wrong:* Macrostructure is what the unaided eye or a low-power lens shows.
- *(b) wrong:* Unit cells are sub-nanometre and need diffraction, not light optics.
- *(c) wrong:* Electron arrangement and bonding cannot be imaged with visible light.

*Source:* Module 1 · Structure levels · course plan: atomic to mega structures

### Q28 (mt200-m1-28) · L2 · concept

Which of these properties is **structure-insensitive**, changing very little with grain size or cold work?

- (a) Hardness
- (b) Young's modulus  ← **correct**
- (c) Yield strength
- (d) Ductility

**Why:** Modulus comes from the stiffness of the interatomic bonds, which grain size and dislocations barely alter.

- *(a) wrong:* Indentation hardness measures plastic flow resistance, so processing changes it strongly.
- *(c) wrong:* Yield strength rises with cold work and grain refinement because dislocations are obstructed.
- *(d) wrong:* Cold work uses up strain-hardening capacity and lowers ductility considerably.

*Source:* Module 1 · Structure levels · Paper II B1

### Q29 (mt200-m1-29) · L2 · apply

A nickel turbine blade and a nickel wire have nearly the same Young's modulus along the same crystal direction, but creep very differently at 900 °C. Why is this consistent?

- (a) Modulus reflects bonding, while creep resistance depends on microstructure  ← **correct**
- (b) The two must differ in modulus, since a different creep rate proves it
- (c) Modulus reflects grain size, while creep resistance depends on bonding only
- (d) Creep is elastic, so it should follow the modulus and the data must be wrong

**Why:** Elastic stiffness is structure-insensitive; creep depends on grain size, precipitates and dislocation obstacles.

- *(b) wrong:* Creep rate differences do not imply a different modulus.
- *(c) wrong:* This reverses which property is structure-sensitive.
- *(d) wrong:* Creep is time-dependent permanent strain, not elastic.

*Source:* Module 1 · Structure levels · Paper III B1

### Q30 (mt200-m1-30) · L3 · apply

Two bars have the same steel composition; one was quenched and one slowly cooled. Their hardness differs greatly. What mainly explains this?

- (a) Different overall carbon content
- (b) Different microstructures formed on cooling  ← **correct**
- (c) Different atomic bonding between iron atoms
- (d) Different Young's moduli after cooling

**Why:** Cooling rate decides which phases form (martensite versus ferrite and pearlite). The composition is the same, so the structure carries the difference.

- *(a) wrong:* The question states the composition is identical for both bars.
- *(c) wrong:* Both are metallic iron-based bonding; heat treatment does not change the bond type.
- *(d) wrong:* Modulus is nearly unchanged by heat treatment and does not set hardness.

*Source:* Module 1 · Structure levels · Paper II B1

