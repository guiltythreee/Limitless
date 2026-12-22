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

**Why:** Under equal strain each phase carries load in proportion to $EV$: $V_fE_f/E_c = 21/23.1$. The fibres are far stiffer, so they take most of it.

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

**Why:** Strains add in series: $1/E=V_f/E_f+V_m/E_m$. The large $V_m/E_m$ term dominates the sum. The soft matrix therefore controls the composite stiffness however stiff the fibres are.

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

**Why:** FCC packs 4 spheres with $r=\sqrt2a/4$ (0.74); BCC packs 2 with $r=\sqrt3a/4$ (0.68). The factor is the sphere volume in the cell divided by the cell volume.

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

**Why:** Both are areas under a stress–strain curve: stress times strain gives J/m³. Toughness uses the area to fracture and resilience only the area up to yield.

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

**Why:** $\sqrt d=\sqrt{10^{-5}}=3.16\times10^{-3}$ m^½, so $k/\sqrt d=234$ MPa; add σ_0 = 70 MPa. Finer grains give more boundary area to block dislocations, so the second term grows.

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

**Why:** Elastic stiffness is structure-insensitive; creep depends on grain size, precipitates and dislocation obstacles. So two nickel parts can share a modulus and still creep very differently.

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


---

# Module 2. Tension and Compression Testing

## Questions (60)

### Q1 (mt200-m2-01) · L1 · concept

What causes barrelling in a compression test?

- (a) Elastic buckling of the specimen under axial load
- (b) A lower yield strength at the middle of the specimen
- (c) Friction between the platens and the specimen ends  ← **correct**
- (d) Heating of the middle of the specimen by the load

**Why:** Friction holds the end faces back from spreading outward while the mid-height is free to bulge.

- *(a) wrong:* Buckling is a sideways bend of a slender piece.
- *(b) wrong:* Even a perfectly uniform specimen barrels if friction acts.
- *(d) wrong:* Barrelling occurs even in slow, cool tests.

*Source:* Module 2 · Compression testing · Paper I B3

### Q2 (mt200-m2-02) · L2 · apply

Why is a very long, slender specimen unsuitable for a compression test?

- (a) It needs a much larger load than a short one of equal area
- (b) It tends to buckle before the material property is measured  ← **correct**
- (c) It barrels far more than a short specimen at equal strain
- (d) It cannot be loaded without a neck forming at mid-height

**Why:** A slender column bends sideways by buckling, which is set by geometry and stiffness rather than by compressive strength.

- *(a) wrong:* Load depends on stress and area, not height.
- *(c) wrong:* Friction effects are relatively smaller in long specimens.
- *(d) wrong:* Necking is a tensile instability and does not occur here.

*Source:* Module 2 · Compression testing · Paper I B3

### Q3 (mt200-m2-03) · L2 · concept

Which lubricant is commonly used to reduce barrelling in compression specimens?

- (a) Molybdenum disulphide  ← **correct**
- (b) Ordinary thin machine oil
- (c) Distilled water
- (d) Fine silicon carbide

**Why:** Molybdenum disulphide is a solid layered lubricant that stays at the interface under high platen pressure.

- *(b) wrong:* Liquids get squeezed out or trapped, and behaviour becomes erratic.
- *(c) wrong:* Water gives no useful film under platen pressure.
- *(d) wrong:* This is an abrasive and raises friction.

*Source:* Module 2 · Compression testing · Paper I B3

### Q4 (mt200-m2-04) · L3 · concept

For the same true strain, how does true stress compare with engineering stress in compression?

- (a) The two are exactly equal in magnitude
- (b) True stress is larger in magnitude
- (c) True stress changes sign relative to it
- (d) True stress is smaller in magnitude  ← **correct**

**Why:** The area grows during compression, so dividing by the current area gives a smaller number.

- *(a) wrong:* They are equal only if area is unchanged.
- *(b) wrong:* That is the tension case, where area shrinks.
- *(c) wrong:* Both are compressive and have the same sign.

*Source:* Module 2 · Compression testing · Paper I A3

### Q5 (mt200-m2-05) · L3 · apply

In a barrelled ductile cylinder, where do cracks usually start?

- (a) On the bulged side surface  ← **correct**
- (b) At the centre of the end faces
- (c) On the platen surfaces away from the specimen
- (d) At the geometric centre of the cylinder

**Why:** Bulging stretches the outer surface in the hoop direction, a tensile stress that opens cracks.

- *(b) wrong:* The ends are held by friction in a near-static zone under compression.
- *(c) wrong:* Cracks form in the specimen, not the platens.
- *(d) wrong:* The centre is largely under compressive stress.

*Source:* Module 2 · Compression testing · Paper I B3

### Q6 (mt200-m2-06) · L4 · numerical

A cylinder of area 314 mm² and height 30 mm is compressed to 15 mm by 120 kN. Assuming constant volume and no barrelling, what is the true stress?

- (a) 382 MPa
- (b) 191 MPa  ← **correct**
- (c) 96 MPa
- (d) 764 MPa

**Why:** Constant volume gives a current area $A_0h_0/h=628$ mm², so the true stress is 120000/628 = 191 MPa.

- *(a) wrong:* This divides by the original area, giving engineering stress.
- *(c) wrong:* This squares the height ratio for the area.
- *(d) wrong:* This halves the area as if it shrank like a tension bar.

*Source:* Module 2 · Compression testing · Paper I A3

### Q7 (mt200-m2-07) · L4 · apply

Which specimen and lubrication change lowers the friction-hill rise in mean pressure?

- (a) A smaller diameter to height ratio with rough platens
- (b) A smaller diameter to height ratio with better lubrication  ← **correct**
- (c) A larger diameter to height ratio with rough platens
- (d) A larger diameter to height ratio with better lubrication

**Why:** Mean pressure is about $\sigma_0(1+2\mu a/3h)$, so lower μ and lower a/h both help. A short, wide disc with rough platens gives the highest friction hill.

- *(a) wrong:* Higher friction raises the mean pressure rather than lowering it.
- *(c) wrong:* Both changes raise the friction hill.
- *(d) wrong:* A larger a/h raises the friction term.

*Source:* Module 2 · Compression testing · Paper III A4

### Q8 (mt200-m2-08) · L5 · numerical

A disc of radius 10 mm and height 15 mm with flow stress 300 MPa is compressed with μ = 0.15. Using p_avg ≈ σ₀(1 + 2μa/3h), find the mean pressure.

- (a) 340 MPa
- (b) 360 MPa
- (c) 320 MPa  ← **correct**
- (d) 300 MPa

**Why:** The friction term is $2\mu a/3h=3/45=0.0667$, so the mean pressure is p = 300×1.0667 = 320 MPa.

- *(a) wrong:* This uses the diameter in place of the radius.
- *(b) wrong:* This omits the factor 3 in the denominator.
- *(d) wrong:* This ignores friction at the platens altogether.

*Source:* Module 2 · Compression testing · Paper III A4

### Q9 (mt200-m2-09) · L1 · concept

What does the slope of the initial linear part of a stress–strain curve give?

- (a) Yield strength
- (b) Young's modulus  ← **correct**
- (c) Strain-hardening exponent
- (d) Toughness

**Why:** In the linear elastic range Hooke's law gives σ = Eε, so the slope of the line is E.

- *(a) wrong:* Yield strength is a stress value at which plasticity starts.
- *(c) wrong:* The exponent describes the plastic part of the curve.
- *(d) wrong:* Toughness is an area under the curve.

*Source:* Module 2 · Curve and properties · Paper III B4

### Q10 (mt200-m2-10) · L1 · concept

What is the ultimate tensile strength?

- (a) The stress at which the specimen breaks
- (b) The stress where permanent strain starts
- (c) The maximum engineering stress on the curve  ← **correct**
- (d) The maximum true stress on the curve

**Why:** It is the highest load the specimen carries, divided by the original cross-sectional area. It marks the onset of necking in a ductile metal, not the point of fracture.

- *(a) wrong:* The breaking stress is usually below the peak on an engineering curve.
- *(b) wrong:* That is the elastic limit or yield strength.
- *(d) wrong:* True stress keeps rising to fracture and is not called UTS.

*Source:* Module 2 · Curve and properties · Paper III B4

### Q11 (mt200-m2-11) · L1 · concept

What is meant by **elastic** deformation?

- (a) Deformation that grows with time under constant load
- (b) Deformation that remains after the load is removed
- (c) Deformation that occurs only after necking begins
- (d) Deformation that is fully recovered on unloading  ← **correct**

**Why:** Atoms are displaced only slightly from their sites and return to them when the load is removed.

- *(a) wrong:* Time-dependent strain under constant load is creep.
- *(b) wrong:* Permanent deformation is the definition of plastic strain.
- *(c) wrong:* Necking is well inside the plastic range.

*Source:* Module 2 · Curve and properties · Paper III B4

### Q12 (mt200-m2-12) · L2 · concept

How is yield strength defined for a metal without a sharp yield point?

- (a) Stress at a 0.2% permanent strain offset  ← **correct**
- (b) Stress at half the ultimate strength
- (c) Stress at a total strain of 0.2%
- (d) Stress at the peak of the curve

**Why:** Draw a line parallel to the elastic slope from a strain of 0.002; where it cuts the curve is the offset yield stress.

- *(b) wrong:* No standard defines yield as a fixed fraction of UTS.
- *(c) wrong:* The offset is permanent strain; total strain also includes the elastic part.
- *(d) wrong:* That is the ultimate tensile strength.

*Source:* Module 2 · Curve and properties · Paper II B4

### Q13 (mt200-m2-13) · L2 · concept

Which lists the usual order, from lowest stress upwards?

- (a) Offset yield strength, elastic limit, proportional limit
- (b) Proportional limit, offset yield strength, elastic limit
- (c) Proportional limit, elastic limit, offset yield strength  ← **correct**
- (d) Elastic limit, proportional limit, offset yield strength

**Why:** Linearity ends first, then full recovery ends, and the 0.2% offset needs a measurable permanent strain beyond both.

- *(a) wrong:* The offset value needs the most permanent strain and is highest.
- *(b) wrong:* Permanent set of 0.2% lies well beyond the elastic limit.
- *(d) wrong:* Some non-linear elastic strain usually follows the end of linearity.

*Source:* Module 2 · Curve and properties · Paper II B4

### Q14 (mt200-m2-14) · L2 · numerical

A steel carries 240 MPa within its elastic range and E = 200 GPa. What is the strain?

- (a) 0.0012  ← **correct**
- (b) 0.12
- (c) 833
- (d) 1.2

**Why:** Within the elastic range Hooke's law applies: ε = σ/E = 240/200000. The modulus must first be written in MPa so that the units cancel correctly.

- *(b) wrong:* This is the strain in per cent quoted as a fraction.
- *(c) wrong:* This inverts Hooke's law and gives a ratio, not a strain.
- *(d) wrong:* This leaves E in GPa while the stress is in MPa.

*Source:* Module 2 · Curve and properties · Paper I C3

### Q15 (mt200-m2-15) · L3 · concept

What causes the sharp yield point and Lüders bands in low-carbon steel?

- (a) The steel changes from BCC to FCC when the load peaks
- (b) Large grains break up suddenly into much finer grains
- (c) The machine grips slip and then re-engage on the specimen
- (d) Solute atoms pin dislocations until a higher stress frees them  ← **correct**

**Why:** Carbon and nitrogen atmospheres lock dislocations. Once freed or multiplied they move at a lower stress, spreading as bands.

- *(a) wrong:* No phase change occurs at yielding in this test.
- *(b) wrong:* Grain size does not change suddenly at yield.
- *(c) wrong:* The effect is a material property seen with good gripping too.

*Source:* Module 2 · Curve and properties · Paper II B4

### Q16 (mt200-m2-16) · L3 · data

A 0.2% offset construction uses E = 200 GPa and the curve is met at σ = 300 MPa. What is the total strain there?

- (a) 0.0015
- (b) 0.0005
- (c) 0.0020
- (d) 0.0035  ← **correct**

**Why:** At the offset point the total strain is the elastic part plus the permanent part = 300/200000 + 0.002 = 0.0035.

- *(a) wrong:* This is only the elastic part, σ/E.
- *(b) wrong:* This subtracts the elastic strain from the offset.
- *(c) wrong:* This is only the permanent part of the strain.

*Source:* Module 2 · Curve and properties · Paper I C3

### Q17 (mt200-m2-17) · L3 · numerical

A specimen at 300 MPa is well inside the elastic range with E = 75 GPa and ν = 0.33. What is the lateral strain?

- (a) -0.00400
- (b) -0.00132  ← **correct**
- (c) -0.01212
- (d) 0.00132

**Why:** Within the elastic range the axial strain is 300/75000 = 0.004, and Poisson contraction gives a lateral strain of $-\nu\varepsilon=-0.00132$.

- *(a) wrong:* This takes the lateral strain equal to the axial strain.
- *(c) wrong:* This divides by ν instead of multiplying.
- *(d) wrong:* The sign is wrong; the bar contracts sideways in tension.

*Source:* Module 2 · Curve and properties · Paper III B4

### Q18 (mt200-m2-18) · L3 · data

A steel wire is strained to 0.010 where the stress is 1400 MPa, then unloaded (E = 200 GPa). What permanent strain remains?

- (a) 0.0030  ← **correct**
- (b) 0.0070
- (c) 0.0170
- (d) 0.0100

**Why:** Unloading is elastic, parallel to the initial line, recovering σ/E = 0.0070 of the 0.010 total.

- *(b) wrong:* This is the recovered elastic strain, not what remains.
- *(c) wrong:* This adds the elastic strain instead of subtracting it.
- *(d) wrong:* This assumes nothing is recovered on unloading.

*Source:* Module 2 · Curve and properties · Paper IV D2

### Q19 (mt200-m2-19) · L4 · numerical

A metal has E = 200 GPa and ν = 0.30. What are its shear and bulk moduli?

- (a) G = 76.9 GPa, K = 95.2 GPa
- (b) G = 167 GPa, K = 76.9 GPa
- (c) G = 142.9 GPa, K = 167 GPa
- (d) G = 76.9 GPa, K = 167 GPa  ← **correct**

**Why:** For an isotropic solid the shear modulus is $G=E/2(1+\nu)$ and the bulk modulus is $K=E/3(1-2\nu)$; substitute E = 200 GPa and ν = 0.30.

- *(a) wrong:* K uses 3(1 − ν) in place of 3(1 − 2ν).
- *(b) wrong:* The two values are assigned to the wrong moduli.
- *(c) wrong:* G here uses 2(1 − ν) in place of 2(1 + ν).

*Source:* Module 2 · Curve and properties · Paper II A8

### Q20 (mt200-m2-20) · L4 · apply

What would a Poisson's ratio of exactly 0.5 imply for an isotropic elastic solid?

- (a) Its sideways strain equals its axial strain
- (b) Its volume does not change under stress  ← **correct**
- (c) Its Young's modulus falls to zero under load
- (d) Its shear modulus becomes infinitely large

**Why:** At ν = 0.5 the bulk modulus $K=E/3(1-2\nu)$ becomes infinite, so no hydrostatic stress can change the volume.

- *(a) wrong:* Lateral strain is half the axial strain, with opposite sign.
- *(c) wrong:* E is independent here and stays finite.
- *(d) wrong:* $G=E/3$ at ν = 0.5, which is finite.

*Source:* Module 2 · Curve and properties · Paper II A8

### Q21 (mt200-m2-21) · L1 · concept

Which two quantities are the usual measures of ductility from a tensile test?

- (a) Young's modulus and Poisson's ratio
- (b) Yield strength and ultimate strength
- (c) Percentage elongation and reduction of area  ← **correct**
- (d) Resilience and hardness

**Why:** Both describe how much permanent deformation the specimen has undergone by the time it fractures.

- *(a) wrong:* These are elastic constants and describe no permanent deformation.
- *(b) wrong:* These are strengths, measures of stress.
- *(d) wrong:* Neither measures how far a metal stretches before breaking.

*Source:* Module 2 · Ductility and fracture · Paper II A7

### Q22 (mt200-m2-22) · L2 · numerical

A 50 mm gauge length measures 62.5 mm after fracture. What is the percentage elongation?

- (a) 25%  ← **correct**
- (b) 20%
- (c) 125%
- (d) 12.5%

**Why:** Elongation is extension over original gauge length: (62.5 − 50)/50 × 100 = 25%. The broken halves are fitted together before the final gauge length is measured.

- *(b) wrong:* This divides the extension by the final length.
- *(c) wrong:* This reports the final length as a percentage of the original.
- *(d) wrong:* This takes the extension in millimetres as the percentage.

*Source:* Module 2 · Ductility and fracture · Paper II D2

### Q23 (mt200-m2-23) · L2 · numerical

A 12.5 mm diameter bar has a neck diameter of 8.0 mm after fracture. What is the reduction of area?

- (a) 144%
- (b) 41%
- (c) 36%
- (d) 59%  ← **correct**

**Why:** Reduction of area compares areas, which go as diameter squared: RA = 1 − (8.0/12.5)² = 59%.

- *(a) wrong:* This divides the change by the final area.
- *(b) wrong:* This is the remaining area, not the reduction.
- *(c) wrong:* This uses diameters instead of areas.

*Source:* Module 2 · Ductility and fracture · Paper II D2

### Q24 (mt200-m2-24) · L2 · data

Alloy A: fracture strain 0.02 at 900 MPa. Alloy B: fracture strain 0.25 at 500 MPa. Which would give the better warning before failing as a crane hook?

- (a) Alloy A, because its higher strength means it cannot fail
- (b) Alloy A, because it stretches less under the same load
- (c) Alloy B, because it deforms visibly before fracture  ← **correct**
- (d) Either, because warning depends only on the applied load

**Why:** A large plastic strain lets the hook open noticeably before it breaks. Ductility, not strength, is what turns overload into a visible change of shape.

- *(a) wrong:* Any material fails when its strength is exceeded.
- *(b) wrong:* A part that stretches little gives hardly any visible warning.
- *(d) wrong:* Warning depends on the ductility of the material.

*Source:* Module 2 · Ductility and fracture · Paper IV D5

### Q25 (mt200-m2-25) · L3 · concept

Why is reduction of area often preferred to elongation as a measure of local ductility?

- (a) It is measured before the specimen begins to neck
- (b) It does not depend on the gauge length chosen  ← **correct**
- (c) It is unaffected by inclusions and other defects
- (d) It can be found without breaking the specimen

**Why:** It is measured at the neck itself, while elongation averages neck and uniform strain over the gauge.

- *(a) wrong:* It is measured after fracture at the neck.
- *(c) wrong:* Reduction of area is quite sensitive to inclusions.
- *(d) wrong:* The neck must be measured on the fractured specimen.

*Source:* Module 2 · Ductility and fracture · Paper II A7

### Q26 (mt200-m2-26) · L3 · concept

In a cup-and-cone fracture, where does failure begin?

- (a) By slip bands at the grip shoulders
- (b) By cleavage across the whole section at once
- (c) By voids at the centre of the neck  ← **correct**
- (d) By a shear crack at the outer surface

**Why:** Triaxial tension is highest on the axis, so voids nucleate there, grow and join; the outer rim finally shears at 45°.

- *(a) wrong:* Failure is in the neck of the gauge section.
- *(b) wrong:* Cleavage is a brittle mode without a cup shape.
- *(d) wrong:* The slanted shear lip is the last part to form.

*Source:* Module 2 · Ductility and fracture · Paper III B5

### Q27 (mt200-m2-27) · L3 · data

A round bar breaks with a flat surface normal to the axis and no visible neck. What does this indicate?

- (a) Brittle fracture governed by the maximum tensile stress  ← **correct**
- (b) Ductile fracture governed by the maximum shear stress
- (c) Creep rupture from slow flow at high temperature
- (d) Buckling of a slender member under axial load

**Why:** Little plastic flow occurred and the crack ran on the plane of greatest normal stress.

- *(b) wrong:* Ductile failure shows necking and 45° shear lips.
- *(c) wrong:* Nothing in the observation suggests time or temperature effects.
- *(d) wrong:* Buckling needs a compressive load and gives no fracture surface.

*Source:* Module 2 · Ductility and fracture · Paper III B6

### Q28 (mt200-m2-28) · L4 · apply

For which material is toughness ≈ σ_u × ε_f the best estimate?

- (a) A nearly perfectly plastic metal  ← **correct**
- (b) A polymer that yields then draws down
- (c) A linear elastic brittle solid
- (d) A strongly hardening metal

**Why:** Its stress–strain curve is close to a rectangle of height σ_u and width ε_f, so the product is the area.

- *(b) wrong:* A large load drop after yield leaves the rectangle poorly filled.
- *(c) wrong:* Its curve is a triangle, so the product is about twice the area.
- *(d) wrong:* Much of its curve lies well below σ_u, so the product overestimates.

*Source:* Module 2 · Ductility and fracture · Paper I A5

### Q29 (mt200-m2-29) · L4 · numerical

A brittle solid is linear to fracture at 300 MPa with E = 100 GPa. What is its toughness?

- (a) 225 kJ/m³
- (b) 900 kJ/m³
- (c) 3 kJ/m³
- (d) 450 kJ/m³  ← **correct**

**Why:** A linear curve to fracture encloses a triangle, so the energy per volume is $\sigma_f^2/2E=(300)^2/(2\times10^5)$ MJ/m³ = 0.45 MJ/m³.

- *(a) wrong:* This applies the triangle factor of one half twice.
- *(b) wrong:* This uses the rectangle and misses the factor of one half.
- *(c) wrong:* This quotes the fracture strain figure as an energy.

*Source:* Module 2 · Ductility and fracture · Paper I A5

### Q30 (mt200-m2-30) · L5 · apply

Why does a brittle material such as cast iron resist compression far better than tension?

- (a) Its modulus in compression is many times the tensile value
- (b) Its dislocations move only when the stress is tensile
- (c) Compression closes its flaws, while tension opens them  ← **correct**
- (d) Its density rises in compression and seals in new bonds

**Why:** Graphite flakes and cracks concentrate tensile stress; under compression their faces bear on each other and need far higher load to grow.

- *(a) wrong:* Elastic modulus is similar in both senses.
- *(b) wrong:* Slip responds to shear, which acts in both cases.
- *(d) wrong:* Density changes are negligible at these stress levels.

*Source:* Module 2 · Ductility and fracture · Paper III B6

### Q31 (mt200-m2-31) · L1 · concept

What happens at the maximum load in a tensile test on a ductile metal?

- (a) The metal stops work hardening altogether
- (b) The specimen fractures into two pieces
- (c) Plastic deformation begins for the first time
- (d) Deformation concentrates into a neck  ← **correct**

**Why:** Beyond the maximum load, work hardening can no longer make up for the local loss of area.

- *(a) wrong:* It still hardens; hardening just no longer compensates.
- *(b) wrong:* A ductile metal stretches further after the peak before breaking.
- *(c) wrong:* Plasticity started at yield, well before.

*Source:* Module 2 · Necking and hardening · Paper I A4

### Q32 (mt200-m2-32) · L2 · concept

What is the Considère condition for necking, in true quantities?

- (a) dσ/dε = 0
- (b) dσ/dε = σ/2
- (c) dσ/dε = σ  ← **correct**
- (d) dσ/dε = E

**Why:** At maximum load dP = 0, and with constant volume this gives a hardening rate dσ/dε equal to the flow stress.

- *(a) wrong:* True stress is still rising when necking starts.
- *(b) wrong:* The factor of one half does not arise for uniaxial tension.
- *(d) wrong:* The elastic modulus plays no part in plastic instability.

*Source:* Module 2 · Necking and hardening · Paper I A4

### Q33 (mt200-m2-33) · L2 · numerical

A metal obeys σ = Kεⁿ with n = 0.22. At what true strain does it neck?

- (a) 4.55
- (b) 0.22  ← **correct**
- (c) 0.11
- (d) 0.246

**Why:** Applying the Considère condition dσ/dε = σ to the Hollomon law gives a necking true strain ε = n.

- *(a) wrong:* This takes the reciprocal of the strain-hardening exponent.
- *(c) wrong:* This halves n, which no instability condition requires.
- *(d) wrong:* This is the engineering strain at necking.

*Source:* Module 2 · Necking and hardening · Paper I A4

### Q34 (mt200-m2-34) · L3 · concept

Why does strain hardening raise strength but reduce remaining ductility?

- (a) Grains grow larger and weaken the boundaries
- (b) Dislocations multiply and obstruct one another  ← **correct**
- (c) Vacancies vanish, so atoms can no longer move
- (d) Atomic bonds become stiffer, raising the modulus

**Why:** A denser tangle needs more stress to move and leaves less capacity to harden before instability.

- *(a) wrong:* Cold deformation elongates grains but does not grow them.
- *(c) wrong:* Deformation creates vacancies; slip is by dislocations.
- *(d) wrong:* Modulus barely changes with cold work.

*Source:* Module 2 · Necking and hardening · Paper I B2

### Q35 (mt200-m2-35) · L3 · apply

Two sheets have n = 0.10 and n = 0.45 and are otherwise alike. Which stretches more uniformly before necking?

- (a) Both, since yield strength sets necking
- (b) Neither, since uniform strain is fixed by E
- (c) The sheet with n = 0.10
- (d) The sheet with n = 0.45  ← **correct**

**Why:** The uniform true strain equals n, so a higher strain-hardening exponent delays localisation of strain.

- *(a) wrong:* Necking depends on the hardening rate relative to stress.
- *(b) wrong:* Elastic modulus does not control plastic instability.
- *(c) wrong:* A lower hardening rate lets necking start earlier.

*Source:* Module 2 · Necking and hardening · Paper I A4

### Q36 (mt200-m2-36) · L4 · numerical

For σ = 600ε^0.25 MPa (true values), what is the engineering UTS?

- (a) 330 MPa  ← **correct**
- (b) 339 MPa
- (c) 424 MPa
- (d) 150 MPa

**Why:** Combining necking at ε = n with constant volume gives $\sigma_{UTS}=K(n/e)^n$; equivalently true stress 424 MPa divided by $e^n$.

- *(b) wrong:* This divides by (1 + n), treating true strain as engineering strain.
- *(c) wrong:* This is the true stress at necking, not the engineering value.
- *(d) wrong:* This multiplies K by the exponent.

*Source:* Module 2 · Necking and hardening · Paper I A4

### Q37 (mt200-m2-37) · L4 · numerical

Flow data give true stress 437 MPa at true strain 0.049 and 522 MPa at 0.140. Estimate n in σ = Kεⁿ.

- (a) 5.91
- (b) 0.10
- (c) 0.17  ← **correct**
- (d) 0.19

**Why:** Taking logs of σ = Kεⁿ at both points and subtracting gives $n=\ln(522/437)/\ln(0.140/0.049)=0.17$. The exponent measures how quickly the metal hardens as it is strained.

- *(a) wrong:* This divides the two logarithms the wrong way round.
- *(b) wrong:* This uses ratios of differences instead of logarithms.
- *(d) wrong:* This uses the fractional stress rise alone.

*Source:* Module 2 · Necking and hardening · Paper III C2

### Q38 (mt200-m2-38) · L4 · apply

A metal obeying σ = Kεⁿ with n = 0.30 has already been cold worked to a true strain of 0.20. What further true uniform strain can it take in tension?

- (a) 0.30
- (b) 0.10  ← **correct**
- (c) zero
- (d) 0.50

**Why:** The necking condition applies to total strain: $\varepsilon_{total}=n$, so 0.30 − 0.20 = 0.10. Strain already used in cold work is no longer available as uniform elongation.

- *(a) wrong:* This ignores the hardening already used up.
- *(c) wrong:* Necking is immediate only if the prior strain reaches n.
- *(d) wrong:* This adds the prior strain instead of subtracting.

*Source:* Module 2 · Necking and hardening · Paper I A4

### Q39 (mt200-m2-39) · L5 · apply

A metal follows the Voce law σ = σs − (σs − σ0)exp(−ε/εc) with σ0 = 200, σs = 600 MPa and εc = 0.5. What is the true stress at necking?

- (a) 400 MPa  ← **correct**
- (b) 600 MPa
- (c) 300 MPa
- (d) 200 MPa

**Why:** Differentiate the Voce law and set it equal to the stress (Considère): $(\sigma_s-\sigma)/\varepsilon_c=\sigma$, so $\sigma=\sigma_s/(1+\varepsilon_c)=400$ MPa.

- *(b) wrong:* This is the saturation stress, approached only at large strain.
- *(c) wrong:* This divides σs by 1/εc = 2, omitting the added one.
- *(d) wrong:* This is the initial flow stress at zero plastic strain.

*Source:* Module 2 · Necking and hardening · Paper III A6

### Q40 (mt200-m2-40) · L5 · apply

Why is a Bridgman correction applied to true stress in a neck?

- (a) The extensometer is removed before the neck has formed
- (b) The neck develops a triaxial stress state that raises the axial stress  ← **correct**
- (c) The neck cools down and becomes stronger than the rest
- (d) Volume increases sharply once voids begin to form in it

**Why:** Curvature produces radial and hoop tension, so the mean axial stress exceeds the true flow stress.

- *(a) wrong:* The correction concerns stress state, not strain gauging.
- *(c) wrong:* Deformation heats the neck slightly if anything.
- *(d) wrong:* The correction is geometric and stress-state based.

*Source:* Module 2 · Necking and hardening · Paper III B5

### Q41 (mt200-m2-41) · L1 · concept

Why does a standard tensile specimen have a reduced gauge section with fillets?

- (a) To let the specimen barrel evenly while it is being pulled
- (b) To increase the stress at the grips so that they hold firmly
- (c) To make failure occur in a region of known, uniform stress  ← **correct**
- (d) To lower the load needed so that any small machine can test it

**Why:** The smaller section carries the highest stress, and smooth fillets keep grip effects and stress concentration away from it.

- *(a) wrong:* Barrelling is a compression effect caused by platen friction.
- *(b) wrong:* The design does the opposite and lowers stress at the gripped ends.
- *(d) wrong:* Load reduction is not the reason; the aim is control of where and how it fails.

*Source:* Module 2 · Specimens and procedure · Paper II B3

### Q42 (mt200-m2-42) · L1 · concept

In a tensile test, what does an extensometer measure?

- (a) The travel of the machine crosshead
- (b) The load carried by the specimen
- (c) The temperature of the gauge section
- (d) The change in gauge length of the specimen  ← **correct**

**Why:** It clips onto the gauge section, so grip slip and machine deflection are excluded from the reading.

- *(a) wrong:* Crosshead travel includes machine and grip deflection, which an extensometer avoids.
- *(b) wrong:* The load cell measures force, not the extensometer.
- *(c) wrong:* Temperature is measured by a thermocouple, not an extensometer.

*Source:* Module 2 · Specimens and procedure · Paper II B3

### Q43 (mt200-m2-43) · L2 · apply

Strain is computed from crosshead movement instead of an extensometer. How is the apparent Young's modulus affected?

- (a) It comes out higher than the true value
- (b) It is unaffected until the specimen starts to yield
- (c) It comes out lower than the true value  ← **correct**
- (d) It is unaffected, since load is measured correctly

**Why:** Machine and grip deflection add to the measured displacement, so strain is overstated and σ/ε is understated.

- *(a) wrong:* Extra displacement raises the strain, which lowers the slope.
- *(b) wrong:* Compliance acts from the first load, in the elastic range itself.
- *(d) wrong:* The load is right but the strain is wrong, so the ratio is wrong.

*Source:* Module 2 · Specimens and procedure · Paper III A7

### Q44 (mt200-m2-44) · L2 · concept

What does a standard such as ASTM E8 chiefly fix for tension testing?

- (a) The make of testing machine that every laboratory must buy
- (b) The alloy composition that may be tested in the machine
- (c) The minimum strength each alloy must reach before sale
- (d) Specimen geometry and test procedure, so that results can be compared  ← **correct**

**Why:** Elongation and yield depend on shape and rate, so both are standardised. Fixing them lets results from different laboratories be compared on equal terms.

- *(a) wrong:* Machines must meet accuracy classes; no make is prescribed.
- *(b) wrong:* The method applies to metals of many compositions.
- *(c) wrong:* Material acceptance values are set by material specifications, not the test method.

*Source:* Module 2 · Specimens and procedure · Paper II B3

### Q45 (mt200-m2-45) · L3 · apply

Two specimens of one ductile steel with equal diameter but gauge lengths 25 mm and 100 mm are broken. How do the elongations compare?

- (a) Both give the same extension in millimetres at fracture
- (b) The 100 mm gauge length gives the larger percentage elongation
- (c) Both give the same percentage since the material is the same
- (d) The 25 mm gauge length gives the larger percentage elongation  ← **correct**

**Why:** Necking adds a fixed local extension. Spread over a shorter gauge length, it is a larger percentage.

- *(a) wrong:* The longer length has much more uniform extension, so totals differ.
- *(b) wrong:* The longer length dilutes the local neck extension, lowering the percentage.
- *(c) wrong:* Only uniform strain is independent of length; neck strain is not.

*Source:* Module 2 · Specimens and procedure · Paper II B3

### Q46 (mt200-m2-46) · L3 · apply

Why must strain rate be controlled when tensile results are compared?

- (a) Flow stress of many metals changes with strain rate  ← **correct**
- (b) Young's modulus of steel doubles at normal test rates
- (c) The load cell reads zero at slow loading rates
- (d) The original area of the specimen depends on the rate

**Why:** Faster loading gives less time for thermally activated slip, so measured strength can change. Test standards therefore limit the loading or straining rate.

- *(b) wrong:* Modulus is practically rate-independent in metals.
- *(c) wrong:* Load cells read static loads perfectly well.
- *(d) wrong:* The starting dimensions are fixed before loading.

*Source:* Module 2 · Specimens and procedure · Paper II B3

### Q47 (mt200-m2-47) · L4 · numerical

A specimen follows Barba's law e = e_u + β√A₀/L₀ with e_u = 0.18, β = 1.2 and A₀ = 100 mm². What is the elongation for L₀ = 50 mm?

- (a) 24%
- (b) 18%
- (c) 30%
- (d) 42%  ← **correct**

**Why:** Substitute into Barba's law: $\sqrt{A_0}=10$ mm, so the elongation is the uniform part plus the neck part, $e=0.18+1.2\times10/50=0.42$.

- *(a) wrong:* This is the necking term alone, without the uniform strain.
- *(b) wrong:* This keeps only the uniform part and ignores the necking term.
- *(c) wrong:* This uses a gauge length of 100 mm instead of 50 mm.

*Source:* Module 2 · Specimens and procedure · Paper II A7

### Q48 (mt200-m2-48) · L5 · numerical

A steel specimen (10 mm diameter, 50 mm long, E = 200 GPa) is tested in a machine of stiffness 100 kN/mm, using crosshead displacement. What apparent modulus is obtained?

- (a) 64 GPa
- (b) 48 GPa  ← **correct**
- (c) 152 GPa
- (d) 200 GPa

**Why:** The crosshead sees specimen and machine stretch together. Specimen stiffness $AE/L=314$ kN/mm. Springs in series add compliance: $E_{app}=E/(1+k_s/k_m)$.

- *(a) wrong:* This scales E by the stiffness ratio alone and drops the specimen's own compliance.
- *(c) wrong:* This inverts the stiffness ratio in the series formula.
- *(d) wrong:* This assumes the machine does not deflect at all.

*Source:* Module 2 · Specimens and procedure · Paper III A7

### Q49 (mt200-m2-49) · L1 · concept

How is engineering stress defined?

- (a) Load divided by the original cross-sectional area  ← **correct**
- (b) Load multiplied by the original gauge length
- (c) Load divided by the current cross-sectional area
- (d) Load divided by the area of the neck after fracture

**Why:** Engineering stress refers every load to the undeformed area A₀, however much the section later changes.

- *(b) wrong:* This has units of energy, not stress.
- *(c) wrong:* That is true stress, which follows the changing area.
- *(d) wrong:* That is used for true fracture stress only.

*Source:* Module 2 · Stress and strain measures · Paper I A1

### Q50 (mt200-m2-50) · L2 · numerical

A rod of 10 mm diameter carries 23.56 kN in tension. What is the engineering stress?

- (a) 300 MPa  ← **correct**
- (b) 750 MPa
- (c) 75 MPa
- (d) 236 MPa

**Why:** The original area is $A_0=\pi d^2/4=78.5$ mm², so the engineering stress is σ = 23560/78.5 = 300 MPa.

- *(b) wrong:* This divides by the circumference instead of the area.
- *(c) wrong:* This uses the diameter as the radius, making the area four times too big.
- *(d) wrong:* This takes the area as d², a square section.

*Source:* Module 2 · Stress and strain measures · Paper I C3

### Q51 (mt200-m2-51) · L2 · numerical

A gauge length stretches from 100 mm to 125 mm. What is the true strain?

- (a) 0.200
- (b) 0.097
- (c) 0.223  ← **correct**
- (d) 0.250

**Why:** True strain uses the natural log of the length ratio: $\varepsilon=\ln(L/L_0)=\ln 1.25=0.223$, slightly below the engineering strain.

- *(a) wrong:* This divides the extension by the final length.
- *(b) wrong:* This uses log base 10 in place of the natural log.
- *(d) wrong:* This is the engineering strain ΔL/L₀.

*Source:* Module 2 · Stress and strain measures · Paper I A1

### Q52 (mt200-m2-52) · L2 · numerical

A ring with a bore of 50.00 mm is pushed onto a 50.20 mm rigid shaft. What hoop strain does the ring take?

- (a) 1.0040
- (b) 0.0126
- (c) 0.0020
- (d) 0.0040  ← **correct**

**Why:** The bore must stretch from 50.00 to 50.20 mm, and circumference scales with diameter, so strain = 0.20/50.00.

- *(a) wrong:* This is the diameter ratio, not the strain.
- *(b) wrong:* This multiplies by π, which cancels in a circumference ratio.
- *(c) wrong:* This halves the value as if both parts shared the interference.

*Source:* Module 2 · Stress and strain measures · Paper IV D1

### Q53 (mt200-m2-53) · L3 · numerical

A bar is stretched from 100 to 110 mm and then to 121 mm. What is the sum of the two true strains and how does it compare with the direct value?

- (a) 0.191, equal to the direct value  ← **correct**
- (b) 0.200, less than the direct value of 0.210
- (c) 0.210, equal to the direct value
- (d) 0.191, less than the direct value

**Why:** Each step is measured against the current length, so the strains add: $\ln1.1+\ln1.1=\ln1.21=0.191$. This is exactly ln(121/100), the value for a single direct stretch.

- *(b) wrong:* These are engineering strains, which do not add.
- *(c) wrong:* 0.21 is the engineering strain of the whole stretch.
- *(d) wrong:* The sum of logarithms equals the logarithm of the product exactly.

*Source:* Module 2 · Stress and strain measures · Paper I A1

### Q54 (mt200-m2-54) · L3 · numerical

At an engineering strain of 0.20 before necking, the engineering stress is 400 MPa. What is the true stress?

- (a) 400 MPa
- (b) 480 MPa  ← **correct**
- (c) 576 MPa
- (d) 333 MPa

**Why:** Volume is constant during uniform plastic flow, so the area is $A_0/(1+e)$ and $\sigma_T=\sigma_e(1+e)=400\times1.2=480$ MPa.

- *(a) wrong:* This ignores the reduction of area during stretching.
- *(c) wrong:* This applies the factor (1 + e) twice.
- *(d) wrong:* This divides by (1 + e), which would mean the area grows.

*Source:* Module 2 · Stress and strain measures · Paper I A2

### Q55 (mt200-m2-55) · L3 · concept

Why does the relation σ_T = σ_e(1 + e) fail after necking begins?

- (a) The material stops strain hardening once the load peaks
- (b) The load cell can no longer read a falling load accurately
- (c) Strain is no longer uniform along the gauge length  ← **correct**
- (d) Volume is no longer conserved once a neck has formed

**Why:** The relation uses $A=A_0/(1+e)$, an average. In a neck the local area is much smaller, so it must be measured.

- *(a) wrong:* True stress keeps rising in the neck.
- *(b) wrong:* Falling loads are measured without difficulty.
- *(d) wrong:* Plastic flow still conserves volume; the average strain stops describing the neck.

*Source:* Module 2 · Stress and strain measures · Paper I A2

### Q56 (mt200-m2-56) · L3 · numerical

A 12.5 mm diameter bar necks to 8.0 mm at fracture. What is the true fracture strain?

- (a) 0.45
- (b) 0.89  ← **correct**
- (c) 0.59
- (d) 0.56

**Why:** True fracture strain comes from the ratio of original to neck area, and area goes as diameter squared: $\varepsilon_f=\ln(A_0/A_f)=2\ln(12.5/8)=0.89$.

- *(a) wrong:* This takes the log of the diameter ratio without the factor of two.
- *(c) wrong:* This is the reduction of area, not the true strain.
- *(d) wrong:* This is an engineering-style diameter change.

*Source:* Module 2 · Stress and strain measures · Paper II D2

### Q57 (mt200-m2-57) · L3 · numerical

A 2.0 mm wire is wound on a 40 mm diameter mandrel. What is the maximum tensile strain in the outer fibre (neutral axis at the wire centre)?

- (a) 0.0500
- (b) 0.0952
- (c) 0.0238
- (d) 0.0476  ← **correct**

**Why:** The neutral axis has radius 20 + 1 = 21 mm and the outer fibre is 1 mm beyond it: 1/21.

- *(a) wrong:* This uses the mandrel radius as the neutral-axis radius.
- *(b) wrong:* This uses the full wire diameter as the distance from the neutral axis.
- *(c) wrong:* This divides by the neutral-axis diameter.

*Source:* Module 2 · Stress and strain measures · Paper IV D2

### Q58 (mt200-m2-58) · L4 · numerical

A 12.5 mm bar breaks at 41 kN with a neck diameter of 8.0 mm. What is the true fracture stress (ignore the Bridgman correction)?

- (a) 641 MPa
- (b) 816 MPa  ← **correct**
- (c) 204 MPa
- (d) 334 MPa

**Why:** True stress is load over the actual area, so use the neck area $\pi(8)^2/4=50.3$ mm²: 41000/50.3 = 816 MPa.

- *(a) wrong:* This divides by d² as if the section were square.
- *(c) wrong:* This takes the neck diameter as the radius.
- *(d) wrong:* This uses the original area and gives the engineering fracture stress.

*Source:* Module 2 · Stress and strain measures · Paper II D2

### Q59 (mt200-m2-59) · L4 · numerical

An M12 bolt with 1.75 mm pitch has a 50 mm grip and rigid plates. What is the bolt strain for a quarter turn beyond snug?

- (a) 0.03500
- (b) 0.00438
- (c) 0.00875  ← **correct**
- (d) 0.03646

**Why:** A quarter turn advances the nut 1.75/4 mm, all taken up by the 50 mm grip length.

- *(a) wrong:* This uses a full turn of the nut.
- *(b) wrong:* This doubles the length, as if both ends of the grip stretched separately.
- *(d) wrong:* This divides by the bolt diameter instead of the grip length.

*Source:* Module 2 · Stress and strain measures · Paper IV D4

### Q60 (mt200-m2-60) · L5 · apply

A cylinder is compressed to half its height, and a rod is stretched to double its length. How do the true strains compare?

- (a) The stretched rod has twice the size of strain
- (b) Equal in size and opposite in sign  ← **correct**
- (c) Equal in size and both positive in sign
- (d) The compressed cylinder has the larger size of strain

**Why:** $\ln(1/2)=-0.693$ and $\ln 2=+0.693$; engineering strains are −0.5 and +1.0 and hide this symmetry. True strain treats tension and compression of the same length ratio symmetrically.

- *(a) wrong:* That compares engineering strains, −0.5 and +1.0.
- *(c) wrong:* A shorter final length gives a negative logarithm.
- *(d) wrong:* The logarithms are equal in magnitude.

*Source:* Module 2 · Stress and strain measures · Paper I A3


---

# Module 3. Hardness Testing

## Questions (45)

### Q1 (mt200-m3-01) · L1 · concept

In the Brinell test, the load is divided by which area?

- (a) The curved surface area of the impression  ← **correct**
- (b) The projected circular area of the impression
- (c) The cross-sectional area of the specimen
- (d) The whole surface area of the indenter ball

**Why:** Brinell hardness is the applied load divided by the curved surface area of the spherical-cap impression left by the ball.

- *(b) wrong:* That ratio is the Meyer hardness.
- *(c) wrong:* The cross-section of the specimen plays no part in any hardness formula.
- *(d) wrong:* Only the cap of the ball that touched the metal is used.

*Source:* Module 3 · Brinell and Meyer · Paper I A6

### Q2 (mt200-m3-02) · L1 · concept

What is the usual Brinell indenter?

- (a) A hard ball, commonly 10 mm in diameter  ← **correct**
- (b) A rhombic diamond pyramid
- (c) A 136° square diamond pyramid
- (d) A 120° diamond cone

**Why:** Brinell presses a hardened steel or tungsten carbide ball, commonly 10 mm across, into the surface and measures the impression diameter.

- *(b) wrong:* The rhombic diamond pyramid is the indenter used in the Knoop test.
- *(c) wrong:* The square diamond pyramid is the indenter used in the Vickers test.
- *(d) wrong:* This is the Rockwell C indenter.

*Source:* Module 3 · Brinell and Meyer · Paper I B7

### Q3 (mt200-m3-03) · L2 · numerical

A 10 mm ball under 3000 kgf leaves an impression of diameter 4.3 mm. What is the BHN?

- (a) 197  ← **correct**
- (b) 207
- (c) 1928
- (d) 98

**Why:** $\mathrm{BHN}=2P/\pi D(D-\sqrt{D^2-d^2})=197$ kgf/mm². The denominator is the curved area of the spherical cap, not the flat circle.

- *(b) wrong:* This divides by the projected area and gives Meyer hardness.
- *(c) wrong:* This converts the load to newtons while keeping the kgf/mm² convention.
- *(d) wrong:* This drops the factor two in the formula.

*Source:* Module 3 · Brinell and Meyer · Paper I D1

### Q4 (mt200-m3-04) · L2 · apply

For a valid Brinell test, in what range should d/D lie?

- (a) About 0.6 to 0.9
- (b) About 0.25 to 0.5  ← **correct**
- (c) About 0.05 to 0.1
- (d) Any value up to 1

**Why:** Within this range the impression is deep enough to measure but not so deep that geometry distorts the result.

- *(a) wrong:* Very deep impressions depart from similar geometry.
- *(c) wrong:* Such shallow marks are hard to measure accurately.
- *(d) wrong:* At d = D the ball is buried to its equator.

*Source:* Module 3 · Brinell and Meyer · Paper I A7

### Q5 (mt200-m3-05) · L3 · apply

Two Brinell tests use balls of 10 mm and 5 mm. What load on the 5 mm ball matches 3000 kgf on the 10 mm ball?

- (a) 375 kgf
- (b) 1500 kgf
- (c) 750 kgf  ← **correct**
- (d) 3000 kgf

**Why:** Geometric similarity needs equal P/D², so P = 3000×(5/10)² = 750 kgf. The two impressions then have the same d/D and give the same hardness.

- *(a) wrong:* This scales load with D cubed.
- *(b) wrong:* This scales load with D instead of D².
- *(d) wrong:* The same load on a smaller ball gives a different strain.

*Source:* Module 3 · Brinell and Meyer · Paper I A7

### Q6 (mt200-m3-06) · L3 · apply

Why is Brinell unsuitable for very hard steels?

- (a) The ball itself deforms, and the impression is too shallow  ← **correct**
- (b) The impression becomes too large to fit on the specimen
- (c) The load is too small to measure for hard materials
- (d) The optical microscope cannot see a mark in steel

**Why:** A ball not much harder than the sample flattens, and hard surfaces give tiny marks.

- *(b) wrong:* Hard steels give small, shallow impressions rather than oversized ones.
- *(c) wrong:* Brinell uses large loads, so measuring the load is not the difficulty.
- *(d) wrong:* Steel surfaces can be prepared to show marks well.

*Source:* Module 3 · Brinell and Meyer · Paper I B7

### Q7 (mt200-m3-07) · L3 · apply

Why is the Brinell test well suited to grey cast iron?

- (a) Its tiny impression lands within a single phase
- (b) Its ball cuts through graphite without any deformation
- (c) Its depth reading ignores surface condition entirely
- (d) Its large impression averages over the coarse phases present  ← **correct**

**Why:** A 10 mm ball samples many graphite flakes and grains, giving a representative value. A very small indent would read only whichever phase it happened to hit.

- *(a) wrong:* A tiny mark would read one phase only.
- *(b) wrong:* The ball deforms the surface; it does not cut.
- *(c) wrong:* Brinell is read from the impression diameter, and surface condition matters.

*Source:* Module 3 · Brinell and Meyer · Paper I A6

### Q8 (mt200-m3-08) · L4 · numerical

For d/D = 0.4, what is the ratio BHN to Meyer hardness?

- (a) 0.917
- (b) 0.958  ← **correct**
- (c) 0.887
- (d) 1.044

**Why:** Dividing the two definitions leaves only geometry, the projected area over the cap area: BHN/Meyer = ½[1 + √(1 − (d/D)²)].

- *(a) wrong:* This omits the averaging with one and the half.
- *(c) wrong:* This uses d/D without squaring it.
- *(d) wrong:* This inverts the ratio and gives Meyer over BHN.

*Source:* Module 3 · Brinell and Meyer · Paper III A2

### Q9 (mt200-m3-09) · L4 · numerical

Brinell indents on one metal with a 10 mm ball give d = 3.50 mm at 1000 kgf and 4.80 mm at 2000 kgf. What is Meyer's index m in P = kd^m?

- (a) 2.69
- (b) 0.46
- (c) 0.19
- (d) 2.19  ← **correct**

**Why:** Take logs of P = kd^m at both points and subtract, so that k cancels: $m=\ln(2000/1000)/\ln(4.80/3.50)=2.19$.

- *(a) wrong:* This takes ratios of fractional changes without logarithms.
- *(b) wrong:* This divides the two logarithms the wrong way round.
- *(c) wrong:* This is the strain-hardening exponent n = m − 2, not m.

*Source:* Module 3 · Brinell and Meyer · Paper III C3

### Q10 (mt200-m3-10) · L5 · apply

A metal gives Meyer index m = 2. Using m = 2 + n, what does this indicate?

- (a) A metal whose hardness doubles with the load
- (b) A perfectly elastic metal with no plasticity
- (c) A metal with essentially no capacity to strain harden  ← **correct**
- (d) A metal with very strong capacity to strain harden

**Why:** m = 2 gives n = 0, which means the mean pressure does not rise as the impression grows, as for a metal that cannot harden.

- *(a) wrong:* With m = 2 mean pressure is independent of load.
- *(b) wrong:* Meyer's law describes plastic indentation, which a purely elastic metal would not leave.
- *(d) wrong:* Strong hardening gives m near 2.5.

*Source:* Module 3 · Brinell and Meyer · Paper III A8

### Q11 (mt200-m3-11) · L1 · concept

Which best describes hardness as measured in engineering tests?

- (a) Resistance of a body to elastic bending
- (b) Energy a body absorbs before it fractures
- (c) Resistance of a surface to local permanent deformation  ← **correct**
- (d) Ability of a metal to be drawn into wire

**Why:** Indentation, scratch and rebound methods all probe how the surface resists being permanently deformed. What differs between them is how the deformation is produced and measured.

- *(a) wrong:* Bending stiffness depends on modulus and section shape.
- *(b) wrong:* That is toughness, the area under the stress–strain curve.
- *(d) wrong:* Drawing into wire describes ductility, a tensile property.

*Source:* Module 3 · Concept and scales · Paper II B4; Paper III B7

### Q12 (mt200-m3-12) · L1 · concept

Is hardness a fundamental material property like density?

- (a) No, because it changes with specimen colour
- (b) Yes, every test returns the same number
- (c) Yes, it can be derived from density
- (d) No, its value depends on the test method used  ← **correct**

**Why:** Indenter shape, load and procedure all affect the number obtained, so the test method must always be stated with the value.

- *(a) wrong:* Surface colour has no role in the measurement.
- *(b) wrong:* Brinell, Rockwell and Vickers numbers differ for one sample.
- *(c) wrong:* Hardness is not set by density.

*Source:* Module 3 · Concept and scales · Paper IV A5

### Q13 (mt200-m3-13) · L1 · concept

What does a Shore scleroscope measure?

- (a) Rebound height of a dropped hammer  ← **correct**
- (b) Diameter of an impression from a ball
- (c) Depth of a scratch made by a diamond
- (d) Load needed to fracture the specimen

**Why:** The scleroscope drops a small hammer onto the surface and reads how high it rebounds; a harder surface returns it higher.

- *(b) wrong:* Measuring a ball impression diameter is the Brinell method.
- *(c) wrong:* A diamond scratch is the principle of scratch hardness tests.
- *(d) wrong:* The hammer only marks the surface slightly and nothing fractures.

*Source:* Module 3 · Rebound, scratch and correlations · Paper III A5

### Q14 (mt200-m3-14) · L2 · apply

Why is the Mohs scale unsuitable for ranking engineering metals?

- (a) Its coarse ordinal steps cannot resolve differences between metals  ← **correct**
- (b) It needs loads far too large for any laboratory machine
- (c) It can be applied to non-metallic minerals but never to metals
- (d) It measures stiffness rather than any surface resistance

**Why:** Mohs only says which mineral scratches which. Most metals fall within a few uneven steps.

- *(b) wrong:* A scratch test uses hand force.
- *(c) wrong:* Metals can be scratch-tested; the resolution is the problem.
- *(d) wrong:* It measures scratch resistance, not modulus.

*Source:* Module 3 · Rebound, scratch and correlations · Paper II B4

### Q15 (mt200-m3-15) · L2 · apply

Why does a harder surface give a higher rebound?

- (a) The harder surface has a lower modulus that stores nothing
- (b) Less of the impact energy is spent in plastic deformation  ← **correct**
- (c) More of the impact energy is turned into heat by the surface
- (d) The hammer falls faster onto a harder surface

**Why:** A harder surface deforms less plastically, so more of the impact energy stays elastic and is returned to the hammer.

- *(a) wrong:* Rebound requires stored elastic energy, so a surface storing none would not return the hammer.
- *(c) wrong:* More dissipation would lower the rebound.
- *(d) wrong:* Impact speed depends on drop height only.

*Source:* Module 3 · Rebound, scratch and correlations · Paper III A5

### Q16 (mt200-m3-16) · L2 · numerical

A steel has BHN 200. Using UTS ≈ 3.45 × BHN (MPa), estimate its UTS.

- (a) 1962 MPa
- (b) 690 MPa  ← **correct**
- (c) 58 MPa
- (d) 600 MPa

**Why:** For steels the empirical relation gives UTS = 3.45 × BHN, so 3.45 × 200 = 690 MPa; other alloys need other factors.

- *(a) wrong:* This converts kgf/mm² to MPa without the empirical factor.
- *(c) wrong:* This divides the hardness by 3.45 instead of multiplying.
- *(d) wrong:* This uses a factor of three on the BHN number as if in MPa.

*Source:* Module 3 · Rebound, scratch and correlations · Paper I B8

### Q17 (mt200-m3-17) · L3 · apply

Why is indentation hardness of a metal about three times its yield stress?

- (a) The indenter is about three times harder than the specimen being tested
- (b) Indentation loads are applied three times faster than tensile loads
- (c) The tensile test measures only one third of the true load
- (d) Surrounding elastic material constrains plastic flow under the indenter  ← **correct**

**Why:** The material cannot escape freely, so a mean pressure near 3σ is needed to make it flow.

- *(a) wrong:* The factor comes from the stress state, not the indenter's hardness.
- *(b) wrong:* Rate is not the source of the factor.
- *(c) wrong:* Load cells read the actual load.

*Source:* Module 3 · Rebound, scratch and correlations · Paper III B7

### Q18 (mt200-m3-18) · L3 · numerical

A hammer dropped from 250 mm rebounds to 90 mm. What fraction of its energy was dissipated?

- (a) 87%
- (b) 40%
- (c) 64%  ← **correct**
- (d) 36%

**Why:** Potential energy is proportional to height, so the fraction of the impact energy lost is 1 − h_r/h_0 = 1 − 90/250.

- *(a) wrong:* This squares the height ratio, though energy is linear in height.
- *(b) wrong:* This uses the velocity ratio instead of energy.
- *(d) wrong:* This is the fraction recovered, not lost.

*Source:* Module 3 · Rebound, scratch and correlations · Paper III A5

### Q19 (mt200-m3-19) · L3 · data

Why can rebound numbers of rubber and steel not be compared as hardness?

- (a) Rubber cannot be struck by a falling hammer
- (b) Steel absorbs no energy at all on impact
- (c) Rebound depends only on the specimen's colour
- (d) Rebound also depends strongly on elastic behaviour  ← **correct**

**Why:** Rebound depends on modulus and elastic recovery too, so soft rubber can return a hammer well while resisting indentation poorly.

- *(a) wrong:* It can be struck; the meaning of the result differs.
- *(b) wrong:* Steel also dissipates some energy, since rebound never reaches the drop height.
- *(c) wrong:* Surface colour has no effect on the mechanics of impact.

*Source:* Module 3 · Rebound, scratch and correlations · Paper III A5

### Q20 (mt200-m3-20) · L4 · apply

A heavily cold-worked metal and an annealed one are tested. The annealed metal shows pile-up or sink-in. Which is usual?

- (a) The annealed metal tends to sink in and the worked one to pile up  ← **correct**
- (b) Both metals pile up by the same amount at equal load
- (c) Neither effect occurs with a spherical ball indenter
- (d) The annealed metal tends to pile up and the worked one to sink in

**Why:** High hardening capacity spreads flow outward and down, giving sinking in; a metal with little hardening pushes material up around the rim.

- *(b) wrong:* Rim shape depends on the hardening exponent.
- *(c) wrong:* Pile-up and sink-in are both commonly seen around ball impressions.
- *(d) wrong:* This reverses the link with strain hardening.

*Source:* Module 3 · Rebound, scratch and correlations · Paper III B7

### Q21 (mt200-m3-21) · L4 · data

Tensile data: 400, 520, 620 MPa at BHN 114, 150, 180. Which value of k in UTS = k×BHN fits best?

- (a) 9.81
- (b) 3.45  ← **correct**
- (c) 0.29
- (d) 2.90

**Why:** Divide each strength by its hardness: the ratios are 3.51, 3.47 and 3.44, so k is about 3.45.

- *(a) wrong:* This is the kgf to newton factor.
- *(c) wrong:* This is BHN divided by UTS.
- *(d) wrong:* This is below all three measured ratios.

*Source:* Module 3 · Rebound, scratch and correlations · Paper IV C1

### Q22 (mt200-m3-22) · L5 · apply

Why does the relation H ≈ 3σ_y use the flow stress near 8% strain for a strain-hardening metal?

- (a) The test always stretches the whole specimen by 8%
- (b) The metal yields only after 8% elastic strain has been stored
- (c) Material under the indenter has already strained and hardened  ← **correct**
- (d) The 8% value is the uniform elongation of every metal

**Why:** Indentation imposes a representative strain, so the resisting stress is the flow stress there, well above initial yield.

- *(a) wrong:* Deformation is local around the indent.
- *(b) wrong:* Metals yield at elastic strains well below 1%.
- *(d) wrong:* Uniform elongation varies widely between metals.

*Source:* Module 3 · Rebound, scratch and correlations · Paper III B7

### Q23 (mt200-m3-23) · L5 · apply

Why does UTS ≈ k × hardness fail for a strongly pre-worked alloy compared with its annealed state?

- (a) Cold work changes the elastic modulus, which rescales every hardness number
- (b) Cold work removes all dislocations so hardness no longer relates to strength
- (c) Cold work makes the indenter sink deeper than the machine can read
- (d) Indentation samples flow stress at a strain beyond that already built in  ← **correct**

**Why:** Hardness adds representative strain to the prior work, while UTS depends on how much hardening remains, so the ratio changes.

- *(a) wrong:* Modulus barely changes with cold work.
- *(b) wrong:* Cold work multiplies dislocations rather than removing them.
- *(c) wrong:* Cold work raises hardness, so the indenter penetrates less, not more.

*Source:* Module 3 · Rebound, scratch and correlations · Paper I B8

### Q24 (mt200-m3-24) · L1 · concept

What does a Rockwell test measure to obtain the hardness number?

- (a) Diameter of the impression
- (b) Permanent depth of penetration  ← **correct**
- (c) Height of rebound
- (d) Diagonal of the impression

**Why:** The Rockwell number is derived from the extra permanent depth left after the major load is removed, measured from the minor-load datum.

- *(a) wrong:* Measuring a ball impression diameter is the Brinell method.
- *(c) wrong:* Rebound height is what the Shore scleroscope reads.
- *(d) wrong:* Measuring a diagonal is how Vickers and Knoop are read.

*Source:* Module 3 · Rockwell · Paper I B5

### Q25 (mt200-m3-25) · L2 · concept

Why is a minor load applied first in Rockwell testing?

- (a) To seat the indenter and set a reference depth  ← **correct**
- (b) To pre-harden the surface before the major load
- (c) To heat the surface to a standard temperature
- (d) To measure the elastic modulus of the specimen

**Why:** The minor load seats the indenter and sets a datum, which removes surface roughness and machine slack from the depth reading.

- *(b) wrong:* It is too small to strengthen anything meaningfully.
- *(c) wrong:* A light load generates no useful heat.
- *(d) wrong:* A Rockwell test gives no value of elastic modulus at all.

*Source:* Module 3 · Rockwell · Paper I B5

### Q26 (mt200-m3-26) · L2 · concept

Which indenter and major load does Rockwell C use?

- (a) A 136° pyramid and 30 kgf total
- (b) A 1/16 inch ball and 100 kgf total
- (c) A 120° diamond cone and 150 kgf total  ← **correct**
- (d) A 120° diamond cone and 60 kgf total

**Why:** Rockwell C, used for hardened steels, presses a 120° diamond cone with a total load of 150 kgf.

- *(a) wrong:* A pyramid is used in Vickers, not Rockwell C.
- *(b) wrong:* A 1/16 inch ball with 100 kgf defines Rockwell scale B.
- *(d) wrong:* A diamond cone with 60 kgf defines Rockwell scale A.

*Source:* Module 3 · Rockwell · Paper I B5

### Q27 (mt200-m3-27) · L2 · apply

Which scale would you use for soft annealed brass?

- (a) Rockwell C
- (b) Rockwell B  ← **correct**
- (c) Rockwell A
- (d) Mohs

**Why:** Scale B uses a 1/16 inch ball with a 100 kgf total load, which suits softer metals such as brass.

- *(a) wrong:* The cone at 150 kgf is for hard steels.
- *(c) wrong:* Scale A is mainly for thin hard materials and carbides.
- *(d) wrong:* Mohs is a mineral scratch scale.

*Source:* Module 3 · Rockwell · Paper I B5

### Q28 (mt200-m3-28) · L3 · apply

In a Rockwell test on aluminium, what goes wrong if the dwell time is too short?

- (a) Plastic flow is incomplete, so the reading is too low
- (b) The minor load is not applied at all
- (c) The indenter fractures from sudden loading
- (d) Plastic flow is incomplete, so the reading is too high  ← **correct**

**Why:** With too short a dwell the indenter has not reached full depth, and a shallower depth is reported as a harder material.

- *(a) wrong:* Less depth gives a higher number, not lower.
- *(b) wrong:* The minor load is applied before the dwell.
- *(c) wrong:* Soft metals do not damage the indenter.

*Source:* Module 3 · Rockwell · Paper I B6

### Q29 (mt200-m3-29) · L3 · numerical

For scale C, HR = 100 − e/0.002 mm. What permanent depth e corresponds to HRC 55?

- (a) 0.045 mm
- (b) 0.150 mm
- (c) 0.090 mm  ← **correct**
- (d) 0.110 mm

**Why:** Rearrange the scale formula for depth: e = (100 − HRC) × 0.002, which is (100 − 55) × 0.002 = 0.090 mm.

- *(a) wrong:* This uses 0.001 mm per unit.
- *(b) wrong:* This uses the scale B constant 130.
- *(d) wrong:* This uses the number itself times 0.002.

*Source:* Module 3 · Rockwell · Paper III C3

### Q30 (mt200-m3-30) · L3 · apply

Why does a harder material give a higher Rockwell number?

- (a) Its larger depth is added to the minor load value
- (b) Its smaller depth is subtracted from a fixed constant  ← **correct**
- (c) The machine raises the load for harder materials
- (d) The indenter is changed to suit the hardness

**Why:** The Rockwell number is defined as a fixed constant minus the depth in units, so a smaller depth leaves a larger number.

- *(a) wrong:* Harder materials give smaller depths, so nothing larger is added.
- *(c) wrong:* The loads are fixed per scale.
- *(d) wrong:* Indenter is fixed for a given scale.

*Source:* Module 3 · Rockwell · Paper I B5

### Q31 (mt200-m3-31) · L3 · apply

Why is Rockwell popular for production inspection?

- (a) It leaves no mark at all on the part
- (b) It works on any thickness, however thin
- (c) It gives the most precise values at any load
- (d) It reads directly and quickly with little operator judgement  ← **correct**

**Why:** The dial or display gives the number directly from depth, so no impression has to be measured under a microscope.

- *(a) wrong:* The test still leaves a small permanent indent on the part.
- *(b) wrong:* Very thin parts let the anvil influence the reading.
- *(c) wrong:* Vickers offers one continuous and finer scale than Rockwell.

*Source:* Module 3 · Rockwell · Paper I B5

### Q32 (mt200-m3-32) · L4 · numerical

For scale B, HR = 130 − e/0.002 mm. Brass reads HRB 90 and a second sample reads HRB 70. How much deeper is the second impression?

- (a) 0.040 mm  ← **correct**
- (b) 0.020 mm
- (c) 0.140 mm
- (d) 0.080 mm

**Why:** Each Rockwell unit corresponds to 0.002 mm of depth, so a difference of 20 units is a depth difference of 0.040 mm.

- *(b) wrong:* This uses 0.001 mm per unit.
- *(c) wrong:* This gives the depth of the softer sample alone.
- *(d) wrong:* This uses 0.004 mm per unit.

*Source:* Module 3 · Rockwell · Paper III C3

### Q33 (mt200-m3-33) · L4 · apply

A thin sheet shows a bright spot on its underside after a Rockwell test. What follows?

- (a) The minor load was skipped, so the test should be repeated unchanged
- (b) The anvil affected the reading, so use a lighter superficial scale  ← **correct**
- (c) The reading is valid, since the mark shows full load was applied
- (d) The indenter was blunt and must simply be replaced before retesting

**Why:** A mark underneath shows that deformation reached the far face, so the anvil added to the resistance and the reading is unreliable.

- *(a) wrong:* Repeating the same load on the same sheet gives the same effect.
- *(c) wrong:* A mark beneath means the anvil influenced the result.
- *(d) wrong:* The bulge comes from thinness, not bluntness.

*Source:* Module 3 · Rockwell · Paper I B5

### Q34 (mt200-m3-34) · L1 · concept

What is the Vickers indenter?

- (a) A tungsten carbide ball of 10 mm diameter
- (b) A diamond with long and short diagonals of 7 to 1
- (c) A 120° diamond cone with a rounded tip
- (d) A square diamond pyramid with 136° between faces  ← **correct**

**Why:** The Vickers test uses a square-based diamond pyramid with 136° between opposite faces, and the same shape serves every load.

- *(a) wrong:* A 10 mm carbide ball is the usual Brinell indenter.
- *(b) wrong:* A rhombic diamond with unequal diagonals is the Knoop indenter.
- *(c) wrong:* A rounded 120° diamond cone is the Rockwell C indenter.

*Source:* Module 3 · Vickers, Knoop and microhardness · Paper I A8

### Q35 (mt200-m3-35) · L2 · concept

Why is Vickers hardness nearly independent of load on a homogeneous material?

- (a) The depth of every impression is the same
- (b) Diamond does not deform, so the load cancels out
- (c) Impressions at all loads are geometrically similar  ← **correct**
- (d) The machine corrects each reading for load

**Why:** A sharp pyramid produces the same shape and strain pattern at every depth, so the mean pressure does not depend on the load.

- *(a) wrong:* A larger load drives the pyramid deeper, so depth is not constant.
- *(b) wrong:* Indenter rigidity does not make hardness load-free.
- *(d) wrong:* No correction is needed for similar shapes.

*Source:* Module 3 · Vickers, Knoop and microhardness · Paper I A8

### Q36 (mt200-m3-36) · L2 · numerical

A Vickers test at 50 kgf gives a mean diagonal of 0.685 mm. What is HV?

- (a) 198  ← **correct**
- (b) 107
- (c) 213
- (d) 135

**Why:** Vickers hardness is load over pyramid surface area, which gives HV = 1.8544 P/d² = 1.8544×50/0.685² = 198 kgf/mm².

- *(b) wrong:* This omits the geometry constant 1.8544.
- *(c) wrong:* This takes the area as d²/2, the projected area.
- *(d) wrong:* This divides by d instead of d squared.

*Source:* Module 3 · Vickers, Knoop and microhardness · Paper I A8

### Q37 (mt200-m3-37) · L2 · apply

Which surface preparation does microhardness testing require?

- (a) A sandblasted matte surface
- (b) A painted surface for contrast
- (c) A flat, polished surface  ← **correct**
- (d) A thick oxide scale left in place

**Why:** Microhardness impressions are only tens of micrometres wide, so a rough surface distorts them or makes their corners unreadable.

- *(a) wrong:* Roughness hides the corners of a tiny mark.
- *(b) wrong:* Paint is soft and would dominate the reading.
- *(d) wrong:* The scale would be measured instead of the metal.

*Source:* Module 3 · Vickers, Knoop and microhardness · Paper III B8

### Q38 (mt200-m3-38) · L3 · numerical

A Vickers microhardness test at 100 gf gives diagonals of 48 µm and 50 µm. What is HV?

- (a) 0.08
- (b) 77  ← **correct**
- (c) 19
- (d) 42

**Why:** Use the mean diagonal 0.049 mm and the load 0.1 kgf in the Vickers formula: 1.8544×0.1/0.049² = 77.

- *(a) wrong:* This leaves the load in gf and the diagonal in µm.
- *(c) wrong:* This adds the diagonals instead of averaging them.
- *(d) wrong:* This leaves out the geometry factor 1.8544 of the pyramid.

*Source:* Module 3 · Vickers, Knoop and microhardness · Paper III C3

### Q39 (mt200-m3-39) · L3 · apply

The diagonal of a Vickers impression is read with a 1% error. About what error follows in HV?

- (a) 2% of the reading  ← **correct**
- (b) 4% of the reading
- (c) 1% of the reading
- (d) 0.5% of the reading

**Why:** Vickers hardness varies as d⁻², so differentiating gives a relative error in HV of twice the relative error in d.

- *(b) wrong:* This doubles the factor of two, as if HV varied with d⁻⁴.
- *(c) wrong:* This ignores the square on d.
- *(d) wrong:* This treats HV as the square root of d.

*Source:* Module 3 · Vickers, Knoop and microhardness · Paper III A9

### Q40 (mt200-m3-40) · L3 · apply

Why is the Knoop indenter preferred for thin layers and brittle materials?

- (a) Its spherical end spreads the load without making any impression
- (b) It uses the heaviest loads of all the common hardness tests
- (c) It measures the depth directly and needs no optical reading
- (d) Its shallow, elongated impression disturbs little depth and cracks less  ← **correct**

**Why:** For a given long diagonal the Knoop impression is very shallow, about one thirtieth of its length, which suits layers and brittle solids.

- *(a) wrong:* Knoop is a sharp rhombic pyramid.
- *(b) wrong:* Knoop is a microhardness method that uses very light loads.
- *(c) wrong:* Knoop measures the long diagonal optically.

*Source:* Module 3 · Vickers, Knoop and microhardness · Paper I A9

### Q41 (mt200-m3-41) · L3 · apply

Why must indentations be spaced several diagonals apart?

- (a) Close marks cannot be distinguished by eye
- (b) The load cell drifts when marks are close
- (c) The indenter needs time to cool between readings
- (d) Each leaves a work-hardened zone that would affect its neighbour  ← **correct**

**Why:** The deformed material around each mark has work hardened and would read harder than the undisturbed metal.

- *(a) wrong:* The concern is the material, not visibility.
- *(b) wrong:* Load cells are unaffected by position.
- *(c) wrong:* A slow indentation generates negligible heat, so no cooling time is needed.

*Source:* Module 3 · Vickers, Knoop and microhardness · Paper III B8

### Q42 (mt200-m3-42) · L4 · numerical

A Vickers impression has diagonal d = 0.14 mm. Using d ≈ 7h, what minimum specimen thickness follows from the rule t ≥ 1.5d?

- (a) 1.47 mm
- (b) 0.14 mm
- (c) 0.21 mm  ← **correct**
- (d) 0.03 mm

**Why:** The rule gives t ≥ 1.5 × 0.14 = 0.21 mm, which is about ten times the impression depth of 0.02 mm.

- *(a) wrong:* This wrongly multiplies the depth ratio 7 into the thickness rule.
- *(b) wrong:* This sets thickness equal to the diagonal.
- *(d) wrong:* This applies 1.5 to the depth h instead of d.

*Source:* Module 3 · Vickers, Knoop and microhardness · Paper III A3

### Q43 (mt200-m3-43) · L4 · apply

What extra property does instrumented nanoindentation give from the load–depth curve?

- (a) Elastic modulus from the unloading slope  ← **correct**
- (b) Fatigue limit from the holding segment
- (c) Density from the maximum depth reached
- (d) Fracture elongation from the loading slope

**Why:** The initial unloading is elastic, so its stiffness together with the contact area gives a reduced elastic modulus.

- *(b) wrong:* Fatigue needs cyclic loading of many cycles.
- *(c) wrong:* Depth depends on hardness, not density.
- *(d) wrong:* Tensile ductility cannot be read from an indent.

*Source:* Module 3 · Vickers, Knoop and microhardness · Paper III B8

### Q44 (mt200-m3-44) · L4 · data

A 40 µm carburised layer must be profiled from the surface inward. Which test is most suitable?

- (a) Scleroscope rebound readings on the surface
- (b) Vickers or Knoop microhardness on a cross-section  ← **correct**
- (c) Brinell with a 10 mm ball at 3000 kgf on the surface
- (d) Rockwell C on the outer surface at 150 kgf

**Why:** Small light-load marks on a cross-section can be placed at several distances from the surface to trace the hardness profile.

- *(a) wrong:* Rebound cannot resolve a depth profile.
- *(c) wrong:* The impression is far deeper than the layer.
- *(d) wrong:* The load drives through into the core.

*Source:* Module 3 · Vickers, Knoop and microhardness · Paper I B7

### Q45 (mt200-m3-45) · L5 · data

At very low loads, measured hardness of many metals rises as the depth falls. What is this called, and what largely causes it?

- (a) Bauschinger effect, from reversed loading on each indent
- (b) Pile-up effect, from the indenter growing blunt at small loads
- (c) Indentation size effect, from extra geometrically necessary dislocations  ← **correct**
- (d) Creep effect, from slow flow while the load is held

**Why:** Small indents need a high dislocation density to accommodate the shape, raising resistance. This is why hardness values should be quoted together with the load used.

- *(a) wrong:* The Bauschinger effect concerns load reversal.
- *(b) wrong:* Blunting is a calibration error, and pile-up is a different effect.
- *(d) wrong:* Creep would deepen the mark with time and lower the hardness reading.

*Source:* Module 3 · Vickers, Knoop and microhardness · Paper III B8


---

# Module 4. Torsion, Impact, Fatigue and Creep Testing

## Questions (55)

### Q1 (mt200-m4-01) · L1 · concept

What is creep?

- (a) Time-dependent permanent strain under sustained load  ← **correct**
- (b) Instant yielding when the load is applied
- (c) Recovery of strain after the load is removed
- (d) Cracking caused by repeated loading cycles

**Why:** Creep is strain that keeps growing with time while the stress is held, and it matters mainly at high homologous temperature.

- *(b) wrong:* Creep builds up with time and is not an instant response.
- *(c) wrong:* That is elastic or anelastic recovery.
- *(d) wrong:* Damage from repeated loading cycles is fatigue, not creep.

*Source:* Module 4 · Creep · Paper II B8

### Q2 (mt200-m4-02) · L2 · concept

Above what homologous temperature does creep usually become significant in metals?

- (a) Only at exactly T_m
- (b) About 0.95 T_m
- (c) About 0.05 T_m
- (d) About 0.4 T_m  ← **correct**

**Why:** Above roughly 0.4 of the absolute melting temperature, diffusion is fast enough for dislocations to climb and creep to matter.

- *(a) wrong:* Creep occurs in the solid, well below the melting temperature.
- *(b) wrong:* Creep is already important far below the melting point.
- *(c) wrong:* Atomic diffusion is far too slow that close to absolute zero.

*Source:* Module 4 · Creep · Paper II B8

### Q3 (mt200-m4-03) · L2 · concept

In which creep stage is the strain rate nearly constant?

- (a) Secondary  ← **correct**
- (b) Elastic
- (c) Tertiary
- (d) Primary

**Why:** In the secondary stage work hardening and thermal recovery balance, so the creep rate settles at its minimum, nearly constant value.

- *(b) wrong:* The initial elastic strain is instantaneous.
- *(c) wrong:* The rate rises during tertiary creep toward rupture.
- *(d) wrong:* The rate falls during primary creep as hardening dominates.

*Source:* Module 4 · Creep · Paper II B8

### Q4 (mt200-m4-04) · L2 · apply

Which microstructure best resists diffusional creep in a turbine blade?

- (a) A heavily cold-worked fibrous structure
- (b) A porous structure with many voids
- (c) A very fine equiaxed grain structure
- (d) A single crystal without grain boundaries  ← **correct**

**Why:** Grain boundaries act as fast diffusion paths and sliding surfaces, so a single crystal removes both sources of creep strain.

- *(a) wrong:* Stored work recovers and speeds creep at high temperature.
- *(b) wrong:* Voids reduce the load-bearing section and speed up rupture.
- *(c) wrong:* Fine grains add boundary area and speed up diffusional creep.

*Source:* Module 4 · Creep · Paper II B8

### Q5 (mt200-m4-05) · L3 · numerical

Steady creep rate is 1.0×10⁻⁸ s⁻¹ at 873 K and 1.5×10⁻⁷ s⁻¹ at 923 K at equal stress. What is the activation energy?

- (a) 158 kJ/mol
- (b) 363 kJ/mol  ← **correct**
- (c) 176 kJ/mol
- (d) 181 kJ/mol

**Why:** Divide the Arrhenius law at the two temperatures and solve: Q = R ln(15)/(1/873 − 1/923), which gives 363 kJ/mol.

- *(a) wrong:* This uses log base 10 without the factor 2.303.
- *(c) wrong:* This puts Celsius temperatures into the Arrhenius law, which needs kelvin.
- *(d) wrong:* This halves the result as if the law had Q/2RT.

*Source:* Module 4 · Creep · Paper II C3

### Q6 (mt200-m4-06) · L3 · apply

The Larson–Miller parameter T(C + log t_r) is used mainly to do what?

- (a) Count the number of fatigue cycles to failure
- (b) Find the elastic modulus at high temperature
- (c) Predict long rupture times from short tests at higher temperature  ← **correct**
- (d) Measure hardness during the creep test

**Why:** The parameter trades temperature against time at a given stress, so short hot tests can be extrapolated to long service lives.

- *(a) wrong:* It concerns time at constant load.
- *(b) wrong:* The parameter deals with rupture life and gives no modulus.
- *(d) wrong:* It is not a hardness measure.

*Source:* Module 4 · Creep · Paper II A6

### Q7 (mt200-m4-07) · L3 · apply

At high stress and intermediate temperature, which mechanism usually dominates creep?

- (a) Elastic stretching of bonds
- (b) Diffusional flow of vacancies alone
- (c) Mechanical twinning at constant load
- (d) Dislocation climb and glide  ← **correct**

**Why:** Dislocations glide and then climb past obstacles with the help of diffusion, which gives a strongly stress-dependent power law.

- *(a) wrong:* Elastic strain is not time dependent.
- *(b) wrong:* Diffusional flow dominates at low stress.
- *(c) wrong:* Twinning is not the usual creep mechanism.

*Source:* Module 4 · Creep · Paper II B8

### Q8 (mt200-m4-08) · L3 · apply

In a constant-load tensile creep test, why does the strain rate speed up in the tertiary stage?

- (a) The specimen temperature falls steadily as it gets longer
- (b) The effective stress rises as necking and voids reduce the section  ← **correct**
- (c) The elastic modulus drops to zero just before rupture
- (d) Work hardening becomes much stronger than recovery

**Why:** The load is fixed, so any loss of load-bearing area from necking or internal voids raises the true stress and accelerates creep.

- *(a) wrong:* The furnace holds the temperature constant, and cooling would slow creep.
- *(c) wrong:* Elastic modulus does not control the creep rate or vanish.
- *(d) wrong:* Dominant hardening would slow the rate, as in primary creep.

*Source:* Module 4 · Creep · Paper II B8

### Q9 (mt200-m4-09) · L4 · numerical

With Q ≈ 363 kJ/mol and a rate of 1.5×10⁻⁷ s⁻¹ at 923 K, about how long does 1% steady creep take at 973 K?

- (a) About 163 h
- (b) About 98 h
- (c) About 1.6 h  ← **correct**
- (d) About 18.5 h

**Why:** Extrapolate with Arrhenius: the rate at 973 K is 1.70e-06 s⁻¹, so the time is 0.01/rate = 5871 s.

- *(a) wrong:* This uses a strain of 1 instead of 0.01.
- *(b) wrong:* This converts seconds to hours with only one factor of 60.
- *(d) wrong:* This uses the rate at 923 K.

*Source:* Module 4 · Creep · Paper II C3

### Q10 (mt200-m4-10) · L4 · numerical

An alloy ruptures in 1000 h at 900 K, with C = 20. At the same stress, what is its life at 950 K?

- (a) About 1478 h
- (b) About 62 h  ← **correct**
- (c) About 947 h
- (d) About 1000 h

**Why:** Equal stress means equal parameter: P = 900×(20+3) = 20700, so at 950 K log t = 20700/950 − 20 = 1.79.

- *(a) wrong:* This multiplies by 24, although the parameter already uses hours.
- *(c) wrong:* This scales life inversely with temperature.
- *(d) wrong:* This assumes life is independent of temperature.

*Source:* Module 4 · Creep · Paper II A6

### Q11 (mt200-m4-11) · L5 · apply

At low stress and very high temperature, how do creep rate and grain size usually relate for diffusional creep?

- (a) Finer grains creep faster, since diffusion paths are shorter  ← **correct**
- (b) Coarser grains creep faster, since diffusion paths are longer
- (c) Grain size has no effect, since only temperature matters
- (d) Finer grains creep slower, as Hall–Petch always applies

**Why:** Vacancies travel a distance set by the grain size, so Nabarro–Herring creep scales with d⁻² and Coble creep with d⁻³.

- *(b) wrong:* Longer diffusion paths slow the vacancy flux rather than raising it.
- *(c) wrong:* Diffusional creep depends strongly on grain size.
- *(d) wrong:* Hall–Petch describes low-temperature yield strength, not creep rate.

*Source:* Module 4 · Creep · Paper II B8

### Q12 (mt200-m4-12) · L1 · concept

What is fatigue failure?

- (a) Cracking under repeated loads, often below yield  ← **correct**
- (b) Slow stretching under a constant load at high heat
- (c) Sudden breakage from a single heavy blow
- (d) Loss of thickness by chemical attack

**Why:** Under repeated loading, damage accumulates until a crack forms and grows, and the remaining section finally breaks.

- *(b) wrong:* Slow stretching under constant load at heat is creep.
- *(c) wrong:* Breaking under one heavy blow is impact loading.
- *(d) wrong:* Loss of section by chemical attack is corrosion, not fatigue.

*Source:* Module 4 · Fatigue · Paper II B7

### Q13 (mt200-m4-13) · L1 · concept

Where do fatigue cracks usually start?

- (a) In the unloaded grip region
- (b) At the exact centre of a solid section
- (c) At surface stress raisers  ← **correct**
- (d) Only at internal grain boundaries

**Why:** Notches, scratches and fillets concentrate stress at the free surface, where slip can also form crack nuclei most easily.

- *(a) wrong:* The grip carries little cyclic stress.
- *(b) wrong:* Bending and torsion put the highest stress at the surface.
- *(d) wrong:* Surface slip bands are the usual origin.

*Source:* Module 4 · Fatigue · Paper II B7

### Q14 (mt200-m4-14) · L2 · numerical

A cycle runs from σ_min = 100 MPa to σ_max = 400 MPa. What are σ_a and σ_m?

- (a) σ_a = 300 MPa, σ_m = 250 MPa
- (b) σ_a = 150 MPa, σ_m = 300 MPa
- (c) σ_a = 250 MPa, σ_m = 150 MPa
- (d) σ_a = 150 MPa, σ_m = 250 MPa  ← **correct**

**Why:** The amplitude is half the range, σ_a = (400 − 100)/2, and the mean is the average, σ_m = (400 + 100)/2.

- *(a) wrong:* The first value is the stress range, not the amplitude.
- *(b) wrong:* The mean is the average of the two, not their difference.
- *(c) wrong:* The amplitude and mean are swapped.

*Source:* Module 4 · Fatigue · Paper II A5

### Q15 (mt200-m4-15) · L2 · numerical

For σ_max = 400 MPa and σ_min = 100 MPa, what is the stress ratio R?

- (a) 4.00
- (b) 0.25  ← **correct**
- (c) −0.25
- (d) 0.60

**Why:** The stress ratio is defined as the minimum over the maximum stress in the cycle, R = 100/400 = 0.25.

- *(a) wrong:* This divides the maximum stress by the minimum, the wrong way round.
- *(c) wrong:* Both stresses are tensile, so the sign is positive.
- *(d) wrong:* This is σ_a/σ_m = 150/250, the amplitude ratio, which is a different parameter.

*Source:* Module 4 · Fatigue · Paper II A5

### Q16 (mt200-m4-16) · L2 · concept

What is the endurance limit of a steel?

- (a) Stress at which creep starts at room heat
- (b) Stress amplitude below which life is practically unlimited  ← **correct**
- (c) Number of cycles at which all steels break
- (d) Highest stress the steel survives once

**Why:** Many steels show an S–N curve that turns flat, and below that amplitude they survive a practically unlimited number of cycles.

- *(a) wrong:* Creep is a different mechanism, driven by time and temperature.
- *(c) wrong:* It is a stress, not a number of cycles.
- *(d) wrong:* The highest stress survived once is the ultimate strength.

*Source:* Module 4 · Fatigue · Paper II B7

### Q17 (mt200-m4-17) · L3 · apply

Which treatment usually improves fatigue life of a steel shaft?

- (a) Leaving a rough as-machined surface
- (b) Grinding deep grooves around the fillet
- (c) Shot peening the surface  ← **correct**
- (d) Plating that leaves tensile residual stress

**Why:** Shot peening leaves compressive residual stress in the surface, which offsets part of the tensile cycle where cracks start.

- *(a) wrong:* Machining marks act as many small crack starting points.
- *(b) wrong:* Deep grooves concentrate stress and shorten fatigue life.
- *(d) wrong:* Tensile residual stress adds to the cycle.

*Source:* Module 4 · Fatigue · Paper II B7

### Q18 (mt200-m4-18) · L3 · data

A fracture surface shows curved beach marks spreading from one point, with a rough remaining area. What does this indicate?

- (a) Brittle cleavage from a single impact
- (b) Ductile overload with necking throughout
- (c) Fatigue crack growth followed by final overload  ← **correct**
- (d) Creep rupture from long service at temperature

**Why:** Beach marks record changes in cyclic loading; the rough zone is the last fast fracture.

- *(a) wrong:* Cleavage shows facets and river lines without beach marks.
- *(b) wrong:* A ductile overload has dimples and a neck.
- *(d) wrong:* Creep rupture shows grain-boundary voids, not beach marks.

*Source:* Module 4 · Fatigue · Paper II B7

### Q19 (mt200-m4-19) · L3 · numerical

A steel (σ_UTS = 600, σ_e = 250 MPa) sees σ_a = 150 and σ_m = 250 MPa. What is the Goodman safety factor?

- (a) 0.98  ← **correct**
- (b) 1.02
- (c) 0.80
- (d) 1.67

**Why:** Goodman gives 1/n = σ_a/σ_e + σ_m/σ_UTS = 0.60 + 0.42 = 1.02, so n is just below 1 and infinite life is not expected.

- *(b) wrong:* This is the reciprocal 1/n, not the safety factor itself.
- *(c) wrong:* This swaps the two strength limits.
- *(d) wrong:* This uses only the amplitude and ignores the mean stress.

*Source:* Module 4 · Fatigue · Paper II C3

### Q20 (mt200-m4-20) · L3 · concept

What distinguishes low-cycle from high-cycle fatigue?

- (a) Low-cycle is measured with a slower machine only
- (b) Low-cycle means the stress never changes sign
- (c) Low-cycle only occurs at very low temperature
- (d) Low-cycle involves significant plastic strain each cycle  ← **correct**

**Why:** In low-cycle fatigue each cycle goes beyond yield, so life is short and is correlated with plastic strain amplitude.

- *(a) wrong:* Test speed does not define the regime.
- *(b) wrong:* The stress can be reversed in either regime.
- *(c) wrong:* Temperature does not define the term.

*Source:* Module 4 · Fatigue · Paper II B7

### Q21 (mt200-m4-21) · L4 · numerical

For the same steel (σ_UTS = 600, σ_e = 250 MPa) with R = 0.25, what is the largest σ_max for infinite life by Goodman?

- (a) 393 MPa  ← **correct**
- (b) 667 MPa
- (c) 250 MPa
- (d) 320 MPa

**Why:** With R = 0.25, σ_a = 0.375σ_max and σ_m = 0.625σ_max; solve the Goodman line 0.375σ/250 + 0.625σ/600 = 1.

- *(b) wrong:* This drops the mean-stress term from the Goodman equation.
- *(c) wrong:* This treats σ_max as the fully reversed limit.
- *(d) wrong:* This exchanges the amplitude and mean fractions.

*Source:* Module 4 · Fatigue · Paper II C3

### Q22 (mt200-m4-22) · L4 · numerical

An S–N line passes through 300 MPa at 10⁴ cycles and 200 MPa at 10⁶ cycles (log–log). What is the Basquin exponent b in σ_a ∝ N^b?

- (a) 0.088
- (b) -0.088  ← **correct**
- (c) -11.4
- (d) -0.167

**Why:** On log–log axes the slope is the ratio of the log differences: b = log(300/200)/log(10⁴/10⁶) = -0.088.

- *(a) wrong:* The exponent is negative, since stress falls with life.
- *(c) wrong:* This divides the two logarithms the wrong way round.
- *(d) wrong:* This divides the one-third fall in stress by two decades without taking logarithms.

*Source:* Module 4 · Fatigue · Paper II A5

### Q23 (mt200-m4-23) · L4 · apply

At equal amplitude and mean stress, which design line is most conservative for a ductile steel?

- (a) Gerber
- (b) Gerber and Goodman equally
- (c) Goodman
- (d) Soderberg  ← **correct**

**Why:** It joins σ_e to the yield strength, which lies below UTS, so it allows the least stress.

- *(a) wrong:* Gerber is a parabola to UTS and the least conservative.
- *(b) wrong:* The parabola lies above the straight Goodman line.
- *(c) wrong:* Goodman ends at UTS, beyond yield.

*Source:* Module 4 · Fatigue · Paper II A5

### Q24 (mt200-m4-24) · L5 · apply

Why can a tensile mean stress shorten fatigue life even when the amplitude is unchanged?

- (a) It changes the elastic modulus during cycling
- (b) It removes all plastic strain at the crack tip
- (c) It keeps cracks open for more of each cycle  ← **correct**
- (d) It raises the endurance limit of the steel

**Why:** A higher mean raises both the maximum and minimum stress, so the crack stays open for more of each cycle and grows further.

- *(a) wrong:* Modulus is unaffected by mean stress.
- *(b) wrong:* Plastic deformation at the crack tip does not disappear.
- *(d) wrong:* A tensile mean stress lowers the allowable amplitude instead.

*Source:* Module 4 · Fatigue · Paper II B7

### Q25 (mt200-m4-25) · L5 · numerical

Using Miner's rule, a part spends 4×10⁴ cycles at a stress with N = 1×10⁵. How many cycles remain at a second stress with N = 5×10⁵?

- (a) 3×10⁵ cycles  ← **correct**
- (b) 6×10⁴ cycles
- (c) 2×10⁵ cycles
- (d) 4.6×10⁵ cycles

**Why:** Miner adds life fractions: 4×10⁴/1×10⁵ = 0.4 is used, so the remaining fraction 0.6 of 5×10⁵ is 3×10⁵ cycles.

- *(b) wrong:* This applies the remaining fraction to the first life.
- *(c) wrong:* This applies the used fraction instead of the remaining one.
- *(d) wrong:* This subtracts the used cycle count from the second life.

*Source:* Module 4 · Fatigue · Paper II B7

### Q26 (mt200-m4-26) · L1 · concept

What does a Charpy test measure?

- (a) Static load needed to bend a plain bar
- (b) Depth of a mark made by a falling ball
- (c) Energy absorbed in breaking a notched specimen  ← **correct**
- (d) Stress at which a fatigue crack starts

**Why:** A swinging pendulum breaks the notched specimen, and the height it fails to regain gives the energy absorbed in fracture.

- *(a) wrong:* Slowly bending a plain bar is a bend test.
- *(b) wrong:* A dent from a falling ball relates to hardness.
- *(d) wrong:* Fatigue crack initiation is studied with repeated loading.

*Source:* Module 4 · Impact · Paper II B6

### Q27 (mt200-m4-27) · L1 · concept

How is the Charpy specimen held?

- (a) Gripped at both ends and pulled rapidly in tension
- (b) Laid flat on an anvil and struck directly on the notch
- (c) Supported at both ends, struck opposite the notch  ← **correct**
- (d) Clamped vertically as a cantilever, struck above the notch

**Why:** The Charpy bar rests on two supports as a simple beam, and the hammer strikes the face opposite the notch.

- *(a) wrong:* That is a tensile impact test.
- *(b) wrong:* The notch faces away from the hammer.
- *(d) wrong:* A vertical cantilever held at one end is the Izod arrangement.

*Source:* Module 4 · Impact · Paper II B6

### Q28 (mt200-m4-28) · L2 · numerical

A pendulum (m = 20 kg, R = 0.80 m) is released at 140° from the downward vertical and rises to 100° after fracture. What energy is absorbed?

- (a) 9 J
- (b) 147 J
- (c) 277 J
- (d) 93 J  ← **correct**

**Why:** The energy lost is the drop in potential energy, E = mgR(cos β − cos α) = 20×9.81×0.8×(cos100° − cos140°) = 93 J.

- *(a) wrong:* This leaves out g and mistakes mass for weight.
- *(b) wrong:* This adds the two cosines instead of subtracting them.
- *(c) wrong:* This is the machine capacity, the energy at release.

*Source:* Module 4 · Impact · Paper II C2

### Q29 (mt200-m4-29) · L2 · numerical

A specimen with an 80 mm² ligament absorbs 110 J. What is the impact energy per unit area?

- (a) 13.75 J/cm²
- (b) 137.5 J/cm²  ← **correct**
- (c) 88 J/cm²
- (d) 1.375 J/cm²

**Why:** Convert the ligament area first, 80 mm² = 0.80 cm², and then divide the absorbed energy: 110/0.80 = 137.5 J/cm².

- *(a) wrong:* This converts mm² to cm² with a factor of ten.
- *(c) wrong:* This multiplies by 0.8 instead of dividing.
- *(d) wrong:* This divides by 80 as if it were in cm².

*Source:* Module 4 · Impact · Paper II C2

### Q30 (mt200-m4-30) · L2 · concept

Why is the friction and windage loss measured with a free swing?

- (a) To set the transition temperature of the steel
- (b) To increase the velocity of the hammer at impact
- (c) To find the yield strength of the specimen
- (d) To subtract it from the energy read after fracture  ← **correct**

**Why:** The pendulum loses some energy even without a specimen, which is not absorbed by the metal.

- *(a) wrong:* Temperature behaviour is a material property.
- *(b) wrong:* Subtracting a loss afterwards cannot add speed to the hammer.
- *(c) wrong:* No strength is obtained from a free swing.

*Source:* Module 4 · Impact · Paper II A4

### Q31 (mt200-m4-31) · L2 · concept

Why should the absorbed energy stay below about 80% of the machine capacity?

- (a) So the friction loss becomes exactly zero
- (b) So the hammer keeps enough speed through the fracture  ← **correct**
- (c) So the specimen does not reach its elastic limit
- (d) So the notch radius does not change on impact

**Why:** If nearly all energy is used, the pendulum slows heavily and conditions change during fracture.

- *(a) wrong:* Friction and windage losses never vanish, whatever the energy used.
- *(c) wrong:* The specimen is meant to break.
- *(d) wrong:* The notch is destroyed by the fracture.

*Source:* Module 4 · Impact · Paper II A4

### Q32 (mt200-m4-32) · L3 · numerical

The same pendulum released from 140° with R = 0.80 m strikes the specimen at what speed?

- (a) 5.26 m/s  ← **correct**
- (b) 3.72 m/s
- (c) 3.96 m/s
- (d) 3.47 m/s

**Why:** Potential energy from the release height becomes kinetic energy at the bottom, so v = √[2gR(1 − cos α)] = 5.26 m/s.

- *(b) wrong:* This drops the factor two in v² = 2gh.
- *(c) wrong:* This takes a drop height equal to the arm length.
- *(d) wrong:* This takes the drop height as R cos 40° and leaves out the arm length below the pivot.

*Source:* Module 4 · Impact · Paper II C2

### Q33 (mt200-m4-33) · L3 · apply

Which steel would most likely show a ductile-to-brittle transition on cooling?

- (a) A copper bar at room temperature
- (b) A pure aluminium alloy sheet
- (c) An austenitic (FCC) stainless steel
- (d) A ferritic (BCC) plain carbon steel  ← **correct**

**Why:** The yield stress of BCC metals rises steeply on cooling and can exceed the cleavage stress.

- *(a) wrong:* Copper is FCC and remains ductile to very low temperature.
- *(b) wrong:* Aluminium is FCC and has no sharp transition.
- *(c) wrong:* FCC yield stress is nearly temperature independent, so it stays tough.

*Source:* Module 4 · Impact · Paper II B6

### Q34 (mt200-m4-34) · L3 · apply

Which change usually **lowers** the transition temperature of a structural steel?

- (a) Raising the carbon content
- (b) Raising the phosphorus content
- (c) Sharpening the notch
- (d) Refining the grain size  ← **correct**

**Why:** Grain refinement raises yield strength but raises cleavage strength even more, so brittle fracture is delayed to lower temperatures.

- *(a) wrong:* More carbon raises the transition temperature.
- *(b) wrong:* Phosphorus segregates to boundaries and embrittles the steel.
- *(c) wrong:* A sharper notch raises constraint and the apparent transition temperature.

*Source:* Module 4 · Impact · Paper II B6

### Q35 (mt200-m4-35) · L3 · apply

Why does a Charpy result not give fracture toughness K_IC directly?

- (a) It loads the specimen too slowly to start a crack
- (b) It gives stress and not energy for the specimen
- (c) It measures total energy from a blunt notch at high rate  ← **correct**
- (d) It can only be run on non-metallic materials

**Why:** K_IC concerns the stress intensity at a sharp crack under plane strain, which a V-notch energy does not isolate.

- *(a) wrong:* The specimen is struck at several metres per second, which is fast.
- *(b) wrong:* The Charpy reading is an absorbed energy, not a stress.
- *(d) wrong:* It is widely used on steels.

*Source:* Module 4 · Impact · Paper II D1

### Q36 (mt200-m4-36) · L4 · data

Charpy energies are: −80 °C 5 J, −40 °C 18 J, −20 °C 45 J, 0 °C 85 J, 20 °C 105 J, 40 °C 108 J. Using the mid-shelf criterion, what is the transition temperature, approximately?

- (a) About −14 °C  ← **correct**
- (b) About −32 °C
- (c) About −60 °C
- (d) About +20 °C

**Why:** Mid-energy is (108 + 5)/2 = 56.5 J, which lies between 45 J at −20 °C and 85 J at 0 °C; interpolation gives about −14 °C.

- *(b) wrong:* This is where the 27 J criterion falls, a different definition.
- *(c) wrong:* This lies near the lower shelf.
- *(d) wrong:* This is the start of the upper shelf, not the midpoint.

*Source:* Module 4 · Impact · Paper II C2

### Q37 (mt200-m4-37) · L4 · data

With energies of 18 J at −40 °C and 45 J at −20 °C, at what temperature is the 27 J criterion met?

- (a) About −20 °C
- (b) About -33 °C  ← **correct**
- (c) About −40 °C
- (d) About -27 °C

**Why:** The 27 J level lies between the two test points, so interpolate linearly: −40 + 20×(27 − 18)/(45 − 18) = −33 °C.

- *(a) wrong:* This takes the upper data point without interpolating.
- *(c) wrong:* This takes the lower data point without interpolating.
- *(d) wrong:* This measures the fraction from the wrong end.

*Source:* Module 4 · Impact · Paper II C2

### Q38 (mt200-m4-38) · L4 · apply

Why does the yield stress of a BCC metal rise so steeply at low temperature?

- (a) The crystal structure changes to FCC on cooling
- (b) The elastic modulus rises many times over on cooling
- (c) Dislocations need thermal help to cross the high lattice resistance  ← **correct**
- (d) The number of dislocations falls to nearly zero

**Why:** Screw dislocations in BCC metals have non-planar cores, so they move only with thermal help, and less is available in the cold.

- *(a) wrong:* Iron does not transform to FCC on cooling below room temperature.
- *(b) wrong:* Modulus changes only slightly with temperature.
- *(d) wrong:* Dislocation density does not vanish on cooling.

*Source:* Module 4 · Impact · Paper II B6

### Q39 (mt200-m4-39) · L4 · apply

Cleavage fracture in steel is most favoured by which set of conditions?

- (a) Low temperature, high loading rate and a sharp notch  ← **correct**
- (b) High temperature, slow loading and a smooth surface
- (c) High temperature, high rate and a smooth surface
- (d) Low temperature, slow loading and no notch

**Why:** Cold, fast loading raises the flow stress and a sharp notch adds constraint, so the cleavage stress is reached before general yield.

- *(b) wrong:* Heat, slow loading and smoothness all favour ductile behaviour.
- *(c) wrong:* Heat lowers flow stress and favours ductility.
- *(d) wrong:* Without rate and constraint the tendency is weaker.

*Source:* Module 4 · Impact · Paper II B6

### Q40 (mt200-m4-40) · L5 · apply

Two steels have equal Charpy energy at room temperature. Why might one still be unsafe for an Arctic pipeline?

- (a) Its Young's modulus falls sharply as it is cooled
- (b) Equal energies at 20 °C guarantee equal energies when cold
- (c) Its density rises enough to overstress the pipe wall
- (d) Its transition temperature may lie above the service temperature  ← **correct**

**Why:** A single room-temperature value says nothing about the temperature at which the energy falls from the upper shelf.

- *(a) wrong:* Elastic modulus changes only slightly over this temperature range.
- *(b) wrong:* The claim is false, which is why it is unsafe to assume so.
- *(c) wrong:* Thermal contraction has no such effect.

*Source:* Module 4 · Impact · Paper II D1

### Q41 (mt200-m4-41) · L1 · concept

In a solid circular shaft under elastic torsion, where is the shear stress largest?

- (a) At mid-radius
- (b) At the central axis
- (c) At the outer surface  ← **correct**
- (d) It is equal at every radius

**Why:** Shear stress grows linearly with radius, τ = Tr/J, so it peaks at the outer surface and is zero at the axis.

- *(a) wrong:* The linear variation gives only half the surface value there.
- *(b) wrong:* The stress is zero on the axis because the radius there is zero.
- *(d) wrong:* A uniform shear stress would need a fully plastic section, not an elastic one.

*Source:* Module 4 · Torsion · Paper II A1

### Q42 (mt200-m4-42) · L1 · concept

Why are torsion specimens made with a circular cross-section?

- (a) Its sections stay plane and undistorted during twist  ← **correct**
- (b) It is the only shape a testing machine can grip
- (c) It removes all shear stress from the outer surface
- (d) It gives a uniform shear stress across the whole section

**Why:** Only circular sections twist without warping, which keeps the simple relation τ/r = T/J = Gθ/L valid for the whole length.

- *(b) wrong:* Grips can be designed for many shapes; the reason is the stress analysis.
- *(c) wrong:* The surface actually carries the highest shear stress.
- *(d) wrong:* The stress varies linearly with radius and is zero at the centre.

*Source:* Module 4 · Torsion · Paper II B5

### Q43 (mt200-m4-43) · L2 · numerical

A solid steel shaft of 30 mm diameter carries 400 N·m. What is the maximum shear stress?

- (a) 75.5 MPa  ← **correct**
- (b) 9.4 MPa
- (c) 150.9 MPa
- (d) 37.7 MPa

**Why:** The peak stress is at the surface, and for a solid shaft it is τ_max = 16T/πd³ = 16×400000/(π×30³) = 75.5 MPa.

- *(b) wrong:* This inserts the diameter as the radius in 16T/πd³.
- *(c) wrong:* This uses πd⁴/64, the diametral second moment, where J is needed.
- *(d) wrong:* This takes J as πd⁴/16, twice the true value, so the stress is halved.

*Source:* Module 4 · Torsion · Paper II C1

### Q44 (mt200-m4-44) · L2 · concept

A ductile metal rod is twisted to failure. On what plane does it usually break?

- (a) A cup-and-cone surface at mid-length
- (b) A flat plane perpendicular to the axis  ← **correct**
- (c) A 45° helical surface around the axis
- (d) A longitudinal plane through the axis only

**Why:** Ductile metals fail in shear, and in torsion the maximum shear stress acts on planes perpendicular to the axis.

- *(a) wrong:* Cup-and-cone is a tensile fracture shape.
- *(c) wrong:* That is the brittle failure plane, set by maximum tensile stress.
- *(d) wrong:* Longitudinal splitting is typical of anisotropic materials like wood.

*Source:* Module 4 · Torsion · Paper II B5

### Q45 (mt200-m4-45) · L2 · data

A shaft breaks on a helical surface at about 45° to its axis. What kind of behaviour is this?

- (a) Ductile fracture from the maximum shear stress
- (b) Brittle fracture from the maximum tensile stress  ← **correct**
- (c) Fatigue initiation from a single overload
- (d) Creep rupture after a long period at heat

**Why:** In pure shear the largest tensile principal stress acts at 45° to the axis, and a brittle solid cracks normal to it.

- *(a) wrong:* Ductile torsion failure is flat and transverse.
- *(c) wrong:* One twisting to failure is not fatigue.
- *(d) wrong:* No time or temperature effect is indicated.

*Source:* Module 4 · Torsion · Paper II B5

### Q46 (mt200-m4-46) · L2 · apply

Why is torsion useful for studying very large plastic strains?

- (a) The stress is the same at every point of the specimen
- (b) The specimen volume increases steadily as it twists
- (c) The shear modulus falls to zero at large twist
- (d) No necking or barrelling limits the deformation  ← **correct**

**Why:** The cross-section keeps its shape during twisting, so very large shear strains can be reached before any localisation.

- *(a) wrong:* Shear stress varies with radius, from zero at the axis.
- *(b) wrong:* Plastic flow keeps the volume of the specimen constant.
- *(c) wrong:* The shear modulus is a material constant and does not vanish.

*Source:* Module 4 · Torsion · Paper II B5

### Q47 (mt200-m4-47) · L3 · numerical

The same 30 mm solid shaft (G = 80 GPa) is 1.0 m long under 400 N·m. What is the angle of twist in radians?

- (a) 0.0314
- (b) 3.60
- (c) 0.0629  ← **correct**
- (d) 0.1258

**Why:** Use θ = TL/GJ with the polar moment J = πd⁴/32 = 79522 mm⁴ and consistent N and mm units, giving 0.0629 rad.

- *(a) wrong:* This uses J = πd⁴/16, the polar moment doubled.
- *(b) wrong:* This is the value in degrees labelled as radians.
- *(d) wrong:* This uses the diametral second moment πd⁴/64 instead of J.

*Source:* Module 4 · Torsion · Paper II C1

### Q48 (mt200-m4-48) · L3 · apply

Compared with a solid shaft of equal outer diameter, why is a hollow shaft more efficient per unit mass?

- (a) The bore stops all torsional shear stress from reaching the surface
- (b) The removed core carried little stress and contributed little torque  ← **correct**
- (c) The hollow section has a larger shear modulus than the solid one
- (d) The hollow shaft has a smaller maximum shear stress at equal torque

**Why:** Material near the axis works at low stress and small lever arm, so removing it saves far more mass than strength.

- *(a) wrong:* The surface still carries the peak shear stress.
- *(c) wrong:* G is a material property and does not change with shape.
- *(d) wrong:* At equal torque it has slightly higher stress, since J is smaller.

*Source:* Module 4 · Torsion · Paper II C1

### Q49 (mt200-m4-49) · L3 · apply

A state of pure shear τ has what principal stresses?

- (a) +τ and −τ on planes at 45°  ← **correct**
- (b) τ/2 and τ/2 on planes at 45°
- (c) τ and τ on the original planes
- (d) 2τ and zero on planes at 45°

**Why:** Mohr's circle for pure shear is centred at zero with radius τ, so planes at 45° carry equal tension and compression.

- *(b) wrong:* Principal values come from the Mohr circle radius τ.
- *(c) wrong:* The original planes carry shear only, not principal stress.
- *(d) wrong:* This would be uniaxial tension, not pure shear.

*Source:* Module 4 · Torsion · Paper II A2

### Q50 (mt200-m4-50) · L3 · numerical

A steel has E = 200 GPa and ν = 0.30. What shear modulus should a torsion test give?

- (a) 142.9 GPa
- (b) 166.7 GPa
- (c) 76.9 GPa  ← **correct**
- (d) 153.8 GPa

**Why:** For an isotropic solid the elastic constants are linked by G = E/[2(1 + ν)], which gives 200/2.6 = 76.9 GPa.

- *(a) wrong:* This uses 2(1 − ν) in the denominator.
- *(b) wrong:* This is the bulk modulus, E/3(1 − 2ν).
- *(d) wrong:* This omits the factor 2 in the denominator.

*Source:* Module 4 · Torsion · Paper II A2

### Q51 (mt200-m4-51) · L3 · numerical

A 30 mm solid shaft has σ_y = 350 MPa. Using τ_y = σ_y/√3, what torque first yields the surface?

- (a) 1.86 kN·m
- (b) 2.14 kN·m
- (c) 0.93 kN·m
- (d) 1.07 kN·m  ← **correct**

**Why:** Von Mises gives τ_y = 202 MPa, and the surface reaches it when T = τ_y πd³/16, which is 1.07 kN·m.

- *(a) wrong:* This uses σ_y as the shear yield stress.
- *(b) wrong:* This uses πd³/8 in place of πd³/16.
- *(c) wrong:* This uses the Tresca value σ_y/2 instead of von Mises.

*Source:* Module 4 · Torsion · Paper II C1

### Q52 (mt200-m4-52) · L4 · numerical

A 30 mm solid shaft is replaced by a hollow one with the same outer diameter and 20 mm bore. By what percentage does the torsional stiffness fall?

- (a) 44%
- (b) 30%
- (c) 67%
- (d) 20%  ← **correct**

**Why:** Stiffness is proportional to J, and J ratio = 1 − (20/30)⁴, so the loss is (20/30)⁴ = 20%.

- *(a) wrong:* This is the loss of cross-sectional area, not of stiffness.
- *(b) wrong:* This uses the cube, which applies to strength-per-radius forms.
- *(c) wrong:* This takes the ratio of diameters directly.

*Source:* Module 4 · Torsion · Paper II C1

### Q53 (mt200-m4-53) · L4 · apply

For an elastic–perfectly plastic solid circular shaft, what is the ratio of fully plastic torque to first-yield torque?

- (a) 4/3  ← **correct**
- (b) 1
- (c) 2
- (d) 3/2

**Why:** Integrating τ_y over the whole section gives T_p = (2π/3)τ_y r³, against T_y = (π/2)τ_y r³.

- *(b) wrong:* This assumes yielding at the surface means collapse.
- *(c) wrong:* This assumes the elastic average is half the surface value.
- *(d) wrong:* This is the shape factor of a rectangular beam in bending.

*Source:* Module 4 · Torsion · Paper II C1

### Q54 (mt200-m4-54) · L4 · data

A material fails in torsion flat across the axis, and in tension shows a neck. What follows?

- (a) It has no yield point and is wholly elastic
- (b) It is ductile and limited by shear strength  ← **correct**
- (c) It is weaker in shear along the axis like wood
- (d) It is brittle and limited by tensile strength

**Why:** Both observations show plastic flow, and a flat torsion fracture across the axis shows that shear controls the failure.

- *(a) wrong:* A neck is itself large plastic deformation, so it was not elastic.
- *(c) wrong:* Wood splits along the grain, which was not observed here.
- *(d) wrong:* Brittle torsion failure is a 45° helix.

*Source:* Module 4 · Torsion · Paper II B5

### Q55 (mt200-m4-55) · L5 · apply

Why is the maximum resolved shear stress in a single crystal in tension at most half the applied stress?

- (a) Half the load is carried by elastic strain alone
- (b) The crystal surface reflects half the applied stress
- (c) The product cosφ·cosλ cannot exceed one half  ← **correct**
- (d) Only half the slip systems can act at one time

**Why:** Schmid's law τ = σcosφcosλ peaks when the slip plane normal and direction are both at 45° to the axis.

- *(a) wrong:* Elastic and plastic strain do not split the load.
- *(b) wrong:* No reflection occurs in static loading.
- *(d) wrong:* The limit is geometric and applies to each system.

*Source:* Module 4 · Torsion · Paper II A3


---

# Module 5. Practical Exposure

## Questions (10)

### Q1 (mt200-m5-01) · L1 · concept

Before a tensile test, why are gauge marks and the initial diameter recorded?

- (a) They harden the specimen surface before loading starts
- (b) They are needed to calculate strain and stress afterwards  ← **correct**
- (c) They decide whether the material is a metal or ceramic
- (d) They set the maximum load that the machine can apply

**Why:** Stress uses the original area and elongation uses the original gauge length, and neither can be recovered once the specimen has deformed.

- *(a) wrong:* Light punch marks or scribes do not harden the specimen in any useful way.
- *(c) wrong:* Material class is not found from the dimensions measured before testing.
- *(d) wrong:* Machine capacity is fixed by the frame and load cell, not by marks on a specimen.

*Source:* Module 5 · Laboratory practice · course plan: hands-on practice

### Q2 (mt200-m5-02) · L1 · concept

In hardness testing, why is the specimen surface made flat, clean and square to the indenter?

- (a) So that the indentation reflects the material accurately  ← **correct**
- (b) So that the indenter needs no load to make a mark
- (c) So that the reading becomes independent of the scale used
- (d) So that the specimen cannot work harden during the test

**Why:** Scale, curvature or tilt change the contact area or depth, so the number would describe the surface condition and not the metal.

- *(b) wrong:* A load is always required to produce an indentation in any metal.
- *(c) wrong:* Each scale still has its own indenter and load, whatever the surface.
- *(d) wrong:* Indentation always deforms and hardens the metal beneath it.

*Source:* Module 5 · Laboratory practice · Paper I B6

### Q3 (mt200-m5-03) · L2 · apply

Why is a certified test block checked before a batch of Rockwell readings?

- (a) To work harden the indenter before measuring parts
- (b) To warm the indenter to the temperature of the parts
- (c) To confirm that the machine and indenter read correctly  ← **correct**
- (d) To replace the need for a minor load on real parts

**Why:** A block of known hardness shows any error from a damaged indenter, wrong load or bad seating before real parts are judged.

- *(a) wrong:* A diamond or hard steel indenter is not meant to change during use.
- *(b) wrong:* A test block is a reference of hardness and transfers no useful heat.
- *(d) wrong:* The minor load is part of every Rockwell reading, checked or not.

*Source:* Module 5 · Laboratory practice · Paper I B6

### Q4 (mt200-m5-04) · L3 · apply

A student measures a modulus far below the handbook value from crosshead displacement. What should be done first?

- (a) Repeat with an extensometer on the gauge length  ← **correct**
- (b) Use a shorter specimen with the same crosshead method
- (c) Multiply the loads by a factor until the values agree
- (d) Report the low value as a new property of the alloy

**Why:** Crosshead travel includes machine and grip deflection, which inflates strain and lowers the apparent modulus.

- *(b) wrong:* A shorter specimen is more compliant relative to the machine, so the error grows.
- *(c) wrong:* Adjusting data to match a handbook is not a measurement and hides the error.
- *(d) wrong:* The discrepancy has a known instrumental cause that must be removed first.

*Source:* Module 5 · Laboratory practice · Paper III A7

### Q5 (mt200-m5-05) · L4 · apply

A Charpy free swing with no specimen reads 3 J. A specimen test then reads 48 J. What absorbed energy should be reported?

- (a) 16 J
- (b) 45 J  ← **correct**
- (c) 48 J
- (d) 51 J

**Why:** The free swing shows 3 J of friction and windage that the specimen did not absorb, so it is subtracted: 48 − 3 = 45 J.

- *(a) wrong:* This divides the reading by the loss, which has no physical meaning.
- *(c) wrong:* This ignores the friction and windage loss that was measured.
- *(d) wrong:* This adds the loss to the reading instead of removing it.

*Source:* Module 5 · Laboratory practice · Paper II A4

### Q6 (mt200-m5-06) · L4 · data

A compression specimen shows one side bulging more than the other and a bent shape. What is the most likely cause?

- (a) A uniform material with perfectly parallel loaded ends
- (b) A tensile stress applied by mistake to the specimen
- (c) Good lubrication of both of the end faces of the specimen
- (d) Off-centre loading or end faces that are not parallel  ← **correct**

**Why:** Uneven ends or misalignment load one side first, adding bending to the compression and making the shape lopsided.

- *(a) wrong:* This ideal case gives symmetrical barrelling at most, with no bend.
- *(b) wrong:* The specimen is between platens, which cannot pull on it.
- *(c) wrong:* Good lubrication reduces barrelling and does not bend the specimen.

*Source:* Module 5 · Laboratory practice · Paper I B3

### Q7 (mt200-m5-07) · L5 · apply

A batch of tensile specimens from one plate gives high strength along rolling and lower ductility across it. What should the report do?

- (a) State the specimen orientation and report both sets separately  ← **correct**
- (b) Discard the transverse specimens as faulty measurements
- (c) Report the longitudinal values only, since they are higher
- (d) Average all the specimens and report one value for the plate

**Why:** Rolled plate is often anisotropic, so direction is part of the result and averaging would hide a real difference.

- *(b) wrong:* Lower transverse ductility is a genuine and common feature of rolled plate.
- *(c) wrong:* Selecting the better values overstates the properties of the plate.
- *(d) wrong:* An average would hide the directional difference that matters to design.

*Source:* Module 5 · Laboratory practice · Paper II B3

### Q8 (mt200-m5-08) · L2 · numerical

Five Brinell readings on one plate are 201, 198, 203, 199 and 199. What is the mean to report?

- (a) 203
- (b) 200  ← **correct**
- (c) 199
- (d) 250

**Why:** The mean is the sum of the five readings, 1000, divided by five, giving 200 as the reported hardness.

- *(a) wrong:* This reports the highest reading rather than a representative value.
- *(c) wrong:* This is the most frequent reading, the mode, not the mean.
- *(d) wrong:* This divides the sum by four instead of by five readings.

*Source:* Module 5 · Recording and reporting · course plan: assignments

### Q9 (mt200-m5-09) · L3 · data

Two students report 24% and 31% elongation for the same steel and diameter. Which record would explain the difference first?

- (a) The order in which the two tests were run
- (b) The Young's modulus each of them assumed
- (c) The colour of each specimen surface
- (d) The gauge length each of them used  ← **correct**

**Why:** Neck extension is a fixed local amount, so a shorter gauge length gives a larger percentage for the same material.

- *(a) wrong:* Test order does not change the deformation of a separate specimen.
- *(b) wrong:* Elongation is measured from length marks and needs no modulus.
- *(c) wrong:* Surface colour has no bearing on how far a specimen stretches.

*Source:* Module 5 · Recording and reporting · Paper II A7

### Q10 (mt200-m5-10) · L5 · data

A yield strength is reported as 352.417 MPa from a load read to ±0.5 kN at about 27.6 kN on an accurately measured area. How should it be stated?

- (a) 352.4 MPa, with an uncertainty near 0.5 MPa
- (b) About 350 MPa, with no uncertainty needed
- (c) About 352 MPa, with an uncertainty near 6 MPa  ← **correct**
- (d) 352.417 MPa, keeping every calculator digit

**Why:** The load error is 0.5/27.6 = 1.8%, which is about 6 MPa, so the decimals carry no information.

- *(a) wrong:* This treats the 0.5 kN load error as if it were in MPa.
- *(b) wrong:* A measured result should state its uncertainty, which is not negligible here.
- *(d) wrong:* Extra digits claim a precision that the load reading cannot support.

*Source:* Module 5 · Recording and reporting · course plan: assignments

