from common import q
import math

S="Structure levels"; B="Bonding and material classes"; P="Properties"; C="Crystal structure"; K="Composites and selection"

q(1,"concept",S,"course plan: atomic to mega structures","Which level of structure is chiefly revealed by an optical microscope on a polished and etched steel?",
 "Microstructure","Grains and phases are micrometre-sized, which is the range an optical microscope resolves after etching reveals boundaries.",
 ("Crystal lattice structure","Unit cells are sub-nanometre and need diffraction, not light optics.","scale-confusion"),
 ("Atomic structure","Electron arrangement and bonding cannot be imaged with visible light.","scale-confusion"),
 ("Macrostructure","Macrostructure is what the unaided eye or a low-power lens shows.","macro-vs-micro"))
q(2,"concept",S,"Paper II B1","Which of these properties is **structure-insensitive**, changing very little with grain size or cold work?",
 "Young's modulus","Modulus comes from the stiffness of the interatomic bonds, which grain size and dislocations barely alter.",
 ("Yield strength","Yield strength rises with cold work and grain refinement because dislocations are obstructed.","stiffness-vs-strength"),
 ("Hardness","Indentation hardness measures plastic flow resistance, so processing changes it strongly.","hardness-insensitive"),
 ("Ductility","Cold work uses up strain-hardening capacity and lowers ductility considerably.","ductility-insensitive"))
q(3,"apply",S,"Paper II B1","Two bars have the same steel composition; one was quenched and one slowly cooled. Their hardness differs greatly. What mainly explains this?",
 "Different microstructures formed on cooling","Cooling rate decides which phases form (martensite versus ferrite and pearlite). The composition is the same, so the structure carries the difference.",
 ("Different atomic bonding between iron atoms","Both are metallic iron-based bonding; heat treatment does not change the bond type.","bonding-changed"),
 ("Different Young's moduli after cooling","Modulus is nearly unchanged by heat treatment and does not set hardness.","modulus-sets-hardness"),
 ("Different overall carbon content","The question states the composition is identical for both bars.","composition-ignored"))
q(1,"concept",B,"Paper II B2","Which bonding type explains why metals conduct electricity and can deform plastically?",
 "Metallic bonding with delocalised electrons","Free electrons carry current, and the non-directional bond lets atom planes slide without breaking cohesion.",
 ("Covalent bonding with shared electron pairs","Covalent bonds are directional and localised, giving hard, brittle, poorly conducting solids.","covalent-metal"),
 ("Ionic bonding between oppositely charged ions","Ionic solids are insulators when solid and crack when like charges are pushed together.","ionic-metal"),
 ("Van der Waals attraction between molecules","This weak secondary bond acts between polymer chains or molecules, not in metals.","secondary-bond"))
q(2,"concept",B,"Paper II B2","Why are most ceramics brittle in tension?",
 "Dislocations barely move, so flaws grow before any yielding",
 "Strong directional or charged bonds resist slip. With no plastic flow to blunt a flaw tip, stress concentrates there and the crack runs.",
 ("Their atomic bonds are weak, so planes of atoms separate at low stress","Ceramic bonds are strong, which is why modulus and melting point are high.","weak-bond"),
 ("Their modulus is low, so they stretch too far and tear","Ceramics usually have high modulus and very small fracture strain.","low-modulus"),
 ("Free electrons move away from the crack and weaken it","Ceramics have essentially no free electrons, which is why they insulate.","free-electrons"))
q(2,"concept",B,"Paper II B2","Why does the elastic modulus of a polymer depend strongly on time and temperature?",
 "Chain segments can rearrange against weak secondary bonds","Deformation partly involves chains uncoiling and sliding past one another, a thermally activated process that needs time.",
 ("Its covalent backbone bonds break and reform on loading","The strong backbone bonds do not break at ordinary service loads.","backbone-break"),
 ("Its crystal lattice changes from FCC to BCC on heating","Polymers do not show these metallic crystal transformations.","metal-transfer"),
 ("Its dislocation density rises steeply with each load cycle","Viscoelasticity in polymers is not governed by dislocations.","dislocation-polymer"))
q(3,"apply",B,"Paper III B2","Materials A, B and C melt at 660 °C, 1538 °C and 2620 °C. If they are aluminium, iron and molybdenum, what trend do you expect?",
 "Modulus rises and thermal expansion falls from A to C","A deeper, stiffer potential well raises both the melting point and the modulus, and its smaller asymmetry gives less expansion.",
 ("Modulus and thermal expansion both rise from A to C","Expansion falls as bonds get stronger; only the modulus rises.","expansion-trend"),
 ("Modulus falls and thermal expansion rises from A to C","This is the trend for weakening bonds, opposite to rising melting point.","reversed-trend"),
 ("Modulus stays equal because all three are metals","Metals differ widely: about 70, 200 and 300 GPa here.","class-average"))
q(1,"concept",P,"Paper IV B2","What does the **stiffness** of a material describe?",
 "Its resistance to elastic deformation","Stiffness is measured by the elastic modulus, the slope of the initial straight line of the stress–strain curve.",
 ("Its resistance to permanent indentation","That is hardness, which involves plastic deformation.","stiffness-hardness"),
 ("Its stress at the start of yielding","That is yield strength, a limit of stress and not a slope.","stiffness-strength"),
 ("Its energy absorbed before fracture","That is toughness, the whole area under the curve.","stiffness-toughness"))
q(1,"concept",P,"Paper IV B2","Which property allows a metal to be hammered into thin sheets without cracking?",
 "Malleability","Malleability is the capacity for large plastic deformation in compression without cracking, as in rolling or forging.",
 ("Ductility","Ductility is defined by plastic deformation in tension, as in wire drawing.","malleable-ductile"),
 ("Resilience","Resilience is elastic energy stored up to yield and recovered on unloading.","resilience-confusion"),
 ("Hardness","A very hard metal usually resists shaping and is more likely to crack.","hardness-formability"))
q(2,"concept",P,"Paper IV A3","Which pair of quantities share the units of energy per unit volume?",
 "Toughness and modulus of resilience","Both are areas under a stress–strain curve: stress times strain gives J/m³.",
 ("Young's modulus and fracture strain","Modulus has units of stress but strain is dimensionless; the pair differs.","units-modulus"),
 ("Yield strength and percentage elongation","One is a stress and the other a pure percentage.","units-ductility"),
 ("Compliance and reduction of area","Compliance is inverse stress and reduction of area is dimensionless.","units-compliance"))
q(3,"apply",P,"Paper I B1","A ceramic and a metal have the same Young's modulus. Which conclusion is justified?",
 "At equal elastic stress they show equal strain","Hooke's law gives elastic strain = σ/E, so equal E means equal strain. It says nothing about where either material yields or breaks.",
 ("They have equal tensile strength because stiffness sets strength","Strength depends on flaws and dislocation motion, not on modulus alone.","stiffness-implies-strength"),
 ("They have equal toughness because both curves share one slope","Toughness includes the plastic region, which the two materials do not share.","slope-toughness"),
 ("They have equal ductility because their bonds are equally stiff","Ductility depends on whether slip can occur, not on bond stiffness.","stiffness-ductility"))
# numericals on properties
sy,E=400e6,200e9
q(2,"numerical",P,"Paper I A5","A steel has yield strength 400 MPa and E = 200 GPa. What is its modulus of resilience?",
 "400 kJ/m³",f"The elastic part of the curve is a triangle under the yield point, so $U_r=\\sigma_y^2/2E = (400\\times10^6)^2/(2\\times200\\times10^9)={sy**2/(2*E)/1e3:.0f}$ kJ/m³.",
 ("800 kJ/m³","This drops the half, giving the rectangle instead of the triangle.","missing-half"),
 ("200 kJ/m³","This applies the factor of one half twice.","double-half"),
 ("2 kJ/m³","This divides σ by E, a strain, and reads it as energy.","strain-as-energy"))
a=250e6**2/(2*70e9); b=350e6**2/(2*210e9)
q(4,"numerical",P,"Paper IV A3","Alloy P has σ_y = 250 MPa and E = 70 GPa. Alloy R has σ_y = 350 MPa and E = 210 GPa. Which stores more elastic energy per unit volume, and by what ratio?",
 f"P, by about {a/b:.2f} times",f"$U_r=\\sigma_y^2/2E$: P gives {a/1e3:.0f} kJ/m³ and R gives {b/1e3:.0f} kJ/m³. The lower modulus of P outweighs R's higher yield strength.",
 (f"R, by about {(350/250)**2:.2f} times","This compares only the squares of yield strength and ignores modulus.","ignore-modulus"),
 ("R, by about 1.40 times","This compares yield strengths linearly, ignoring both the square and E.","linear-strength"),
 ("P, by about 3.00 times","This compares only the moduli and ignores the yield strengths.","ignore-strength"))
q(3,"data",P,"Paper I A5","Curve X has high strength but breaks at 2% strain. Curve Y has moderate strength and breaks at 30% strain. Which is the likely statement?",
 "Y is tougher because its curve encloses the larger area","Toughness is the total area under the curve; a long plastic range usually more than offsets a lower stress.",
 ("X is tougher because it reaches the higher peak stress","Peak stress is strength; energy also needs strain.","strength-toughness"),
 ("X is tougher because it absorbs more elastic energy","Resilience is only a small part of total absorbed energy.","resilience-toughness"),
 ("They are equally tough if their moduli are the same","Equal slopes fix the elastic line, not the area up to fracture.","slope-toughness"))
q(4,"apply",P,"Paper IV D5","A designer needs a coil spring that must store much elastic energy and return fully. Which property combination should be maximised?",
 "High yield strength together with a low modulus","Recoverable energy per volume is $\\sigma_y^2/2E$, so raise the elastic limit and, where stiffness allows, lower E.",
 ("High modulus together with a low yield strength","This gives a small elastic range and little stored energy.","inverted-index"),
 ("High ductility together with a low hardness","Easy plastic flow causes permanent set, which a spring must avoid.","ductility-spring"),
 ("High toughness with no regard to yield strength","Energy absorbed plastically is not returned when the load is removed.","toughness-spring"))
q(1,"concept",C,"Paper III B1","How many atoms belong to one FCC unit cell?",
 "4","Eight corner atoms give 8 × 1/8 = 1 atom and six face atoms give 6 × 1/2 = 3, so the cell holds a total of 4.",
 ("2","Two atoms per cell is the BCC count, not the FCC count.","bcc-count"),
 ("14","This counts every corner and face site without sharing them between cells.","no-sharing"),
 ("6","Six is the HCP count for the conventional hexagonal cell.","hcp-count"))
q(2,"concept",C,"Paper III B1","Why is FCC aluminium generally more ductile than HCP magnesium at room temperature?",
 "It has more independent slip systems available","FCC has 12 close-packed slip systems, enough to satisfy the five independent ones a grain needs to change shape; HCP magnesium has few easy ones.",
 ("Its atoms are packed much less densely than in HCP","FCC and ideal HCP have the same packing factor of 0.74.","packing-difference"),
 ("Its melting point is much higher than magnesium's","The two melt within about 10 °C of each other.","melting-point"),
 ("It has a BCC region that carries the plastic strain","Aluminium is FCC throughout; no BCC region is involved.","mixed-structure"))
q(3,"numerical",C,"Paper III C1","Copper is FCC with lattice parameter 0.3615 nm. What is its atomic radius?",
 f"{0.3615*math.sqrt(2)/4:.3f} nm","In FCC the atoms touch along the face diagonal, so $4r=\\sqrt2 a$ and therefore $r=\\sqrt2 a/4$.",
 (f"{0.3615*math.sqrt(3)/4:.3f} nm","This uses the body diagonal, which is the BCC contact direction.","bcc-geometry"),
 (f"{0.3615/2:.3f} nm","This assumes atoms touch along the cube edge, as in simple cubic.","sc-geometry"),
 (f"{0.3615*math.sqrt(2)/2:.3f} nm","This is the nearest-neighbour distance, which is two radii.","diameter-as-radius"))
NA=6.022e23
rho=4*63.55/(NA*(0.3615e-7)**3)
q(4,"numerical",C,"Paper III C1","Copper is FCC with a = 0.3615 nm and atomic mass 63.55 g/mol. What is its theoretical density?",
 f"{rho:.2f} g/cm³",f"$\\rho = nM/(N_A a^3)$ with n = 4 and a = 3.615×10⁻⁸ cm gives {rho:.2f} g/cm³.",
 (f"{rho/2:.2f} g/cm³","This uses two atoms per cell, the BCC count.","bcc-count"),
 (f"{rho/4:.2f} g/cm³","This counts only one atom in the whole unit cell.","one-atom"),
 (f"{rho*2:.2f} g/cm³","This uses eight atoms, counting corners without sharing them fully.","no-sharing"))
apf_f=math.pi*math.sqrt(2)/6; apf_b=math.pi*math.sqrt(3)/8
q(2,"numerical",C,"Paper III C1","What are the atomic packing factors of FCC and BCC, in that order?",
 f"{apf_f:.2f} and {apf_b:.2f}","FCC packs 4 spheres with $r=\\sqrt2a/4$ (0.74); BCC packs 2 with $r=\\sqrt3a/4$ (0.68).",
 (f"{apf_b:.2f} and {apf_f:.2f}","These are the correct numbers assigned to the wrong structures.","swapped"),
 (f"{apf_f:.2f} and {math.pi/6:.2f}","The second value is for simple cubic, not BCC.","sc-for-bcc"),
 (f"{math.pi/6:.2f} and {apf_b:.2f}","The first value is for simple cubic, not FCC.","sc-for-fcc"))
# composites
Ec=.3*70+.7*3; Et=1/(.3/70+.7/3); frac=.3*70/Ec
q(3,"numerical",K,"Paper II D1","A composite has 30 vol% glass fibre (E = 70 GPa) in epoxy (E = 3 GPa). What is the modulus **along** the continuous fibres?",
 f"{Ec:.1f} GPa",f"Fibre and matrix share the same strain, so the rule of mixtures for equal strain gives $E = V_fE_f+V_mE_m={Ec:.1f}$ GPa.",
 (f"{Et:.1f} GPa","This is the isostress result for loading across the fibres.","wrong-bound"),
 ("36.5 GPa","This averages the two moduli and ignores the volume fractions.","unweighted"),
 (f"{.7*70+.3*3:.1f} GPa","This swaps the volume fractions of fibre and matrix.","swapped-fraction"))
q(4,"numerical",K,"Paper II D1","For the same composite (30 vol% fibre, E_f = 70 GPa, E_m = 3 GPa) loaded along the fibres, what fraction of the load do the fibres carry?",
 f"{frac*100:.0f}%",f"Under equal strain each phase carries load in proportion to $EV$: $V_fE_f/E_c = 21/{Ec:.1f}$.",
 ("30%","This assumes load divides by volume alone, which needs equal stress in both.","volume-only"),
 (f"{70/73*100:.0f}%","This divides by moduli only and leaves out the volume fractions.","modulus-only"),
 (f"{(1-frac)*100:.0f}%","This is the share carried by the epoxy matrix.","matrix-share"))
q(5,"apply",K,"Paper II A9","Why is the isostress (across-fibre) modulus of a composite close to that of the matrix even when the fibres are very stiff?",
 "Both carry the same stress, so the soft matrix supplies most strain",
 "Strains add in series: $1/E=V_f/E_f+V_m/E_m$. The large $V_m/E_m$ term dominates the sum.",
 ("Both phases undergo the same strain, so the matrix limits how much stress builds","Equal strain is the along-fibre case and gives a fibre-dominated modulus.","isostrain-isostress"),
 ("The fibres carry no stress at all when the load is applied across their axis","The fibres carry the full applied stress; they just strain very little.","fibres-unloaded"),
 ("The stiff fibres force the matrix to stay rigid in the loading direction","A rigid matrix would give a high modulus, contrary to the observation.","rigid-matrix"))
d={"steel":(210,400,7.85),"Al":(69,275,2.70),"Ti":(114,880,4.43),"CFRP":(135,1500,1.6)}
q(4,"data",K,"Paper III D2","Data (E in GPa, density in g/cm³): steel 210, 7.85; Al 69, 2.70; Ti alloy 114, 4.43; CFRP 135, 1.6. Which gives the lightest **stiff beam** of square section?",
 "CFRP","For a stiff square beam, maximise $E^{1/2}/\\rho$: CFRP about 7.3, Al 3.1, Ti 2.4, steel 1.8.",
 ("Aluminium","Aluminium is second on this index but well below CFRP.","second-best"),
 ("Steel","Steel has the highest E, but its density makes the index the lowest.","max-modulus"),
 ("Titanium alloy","Its index is about 2.4, below both CFRP and aluminium.","strength-preference"))
q(5,"data",K,"Paper III D2","For a light stiff **tie**, E/ρ is (GPa per g/cm³): steel 26.8, Al 25.6, Ti 25.7, CFRP 84. What follows for replacing a steel tie by aluminium at the same stiffness and length?",
 "Mass stays nearly the same, because the specific moduli are nearly equal",
 "Tie mass for a given stiffness scales as ρ/E. With E/ρ almost equal, the aluminium tie needs a larger area that cancels its low density.",
 ("Mass falls to about one third, because aluminium's density is one third","This keeps the area unchanged, so the tie would be only one third as stiff.","density-only"),
 ("Mass rises about threefold, because aluminium's modulus is one third","The area rises threefold, but the lower density cancels it.","modulus-only"),
 ("Mass falls to about the level of CFRP, because both are light materials","CFRP's specific modulus is over three times that of aluminium.","light-equals-stiff"))
# extra to fill plan
q(3,"apply",B,"Paper II B2","A composite of glass fibres in polyester is used for a boat hull. What does it achieve that neither constituent does alone?",
 "Fibre strength in a tough, shapeable body",
 "Fine fibres are strong but fragile and cannot hold a shape; the matrix binds them, transfers load and deflects cracks.",
 ("A new chemical compound having the bonds of both","The constituents remain distinct phases with an interface between them.","compound-formation"),
 ("A modulus higher than that of the glass fibres","The mixture cannot be stiffer than its stiffest constituent.","exceeds-fibre"),
 ("A higher service temperature than the glass itself","The polymer matrix limits the usable temperature.","temperature-gain"))
q(3,"apply",P,"Paper III B3","A metal is strengthened by grain refinement. What happens to its toughness, compared with strengthening by heavy cold work?",
 "Refinement can keep or improve toughness while cold work lowers it",
 "Fine grains block slip and also shorten crack paths. Cold work raises strength by using up the capacity to harden and deform.",
 ("Both lower toughness equally since any strengthening costs toughness","Grain refinement is the recognised exception to that trade-off.","always-tradeoff"),
 ("Cold work improves toughness while refinement lowers it","The effects are the other way round.","reversed"),
 ("Neither changes toughness because the composition is fixed","Toughness depends strongly on structure at fixed composition.","composition-only"))
q(3,"numerical",P,"Paper III B3","A steel follows the Hall–Petch relation σ_y = σ_0 + k/√d with σ_0 = 70 MPa and k = 0.74 MPa·m^½. What is σ_y for a grain size of 10 µm?",
 f"{70+0.74/math.sqrt(10e-6):.0f} MPa",f"$\\sqrt d=\\sqrt{{10^{{-5}}}}=3.16\\times10^{{-3}}$ m^½, so $k/\\sqrt d={0.74/math.sqrt(1e-5):.0f}$ MPa; add σ_0 = 70 MPa.",
 (f"{0.74/math.sqrt(1e-5):.0f} MPa","This omits the friction stress σ_0.","missing-sigma0"),
 (f"{70+0.74/math.sqrt(1e-4):.0f} MPa","This uses 100 µm instead of 10 µm in the root.","unit-slip"),
 (f"{0.74/math.sqrt(1e-5)-70:.0f} MPa","This subtracts σ_0 instead of adding it.","sign-error"))
q(5,"numerical",P,"Paper III B3","Using σ_y = σ_0 + k/√d, a metal has σ_y = 200 MPa at d = 100 µm and 300 MPa at d = 25 µm. What is σ_y at d = 4 µm?",
 "600 MPa","$d^{-1/2}$ in mm⁻¹ᐟ² is 3.16, 6.32 and 15.81. The first two give k = 31.6 and σ_0 = 100 MPa, so σ_y = 100 + 31.6×15.81 = 600 MPa.",
 ("500 MPa","This is k/√d for the fine grain without adding σ_0.","missing-sigma0"),
 ("1350 MPa","This treats strength as linear in 1/d instead of 1/√d.","inverse-d"),
 ("400 MPa","This steps up 100 MPa again, ignoring the grain-size law.","linear-step"))
q(2,"apply",S,"Paper III B1","A nickel turbine blade and a nickel wire have nearly the same Young's modulus along the same crystal direction, but creep very differently at 900 °C. Why is this consistent?",
 "Modulus reflects bonding, while creep resistance depends on microstructure",
 "Elastic stiffness is structure-insensitive; creep depends on grain size, precipitates and dislocation obstacles.",
 ("Modulus reflects grain size, while creep resistance depends on bonding only","This reverses which property is structure-sensitive.","reversed-sensitivity"),
 ("Creep is elastic, so it should follow the modulus and the data must be wrong","Creep is time-dependent permanent strain, not elastic.","creep-elastic"),
 ("The two must differ in modulus, since a different creep rate proves it","Creep rate differences do not imply a different modulus.","creep-implies-modulus"))
