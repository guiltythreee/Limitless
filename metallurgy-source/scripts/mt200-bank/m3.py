from common import q
import math
H="Concept and scales"; B="Brinell and Meyer"; V="Vickers, Knoop and microhardness"; R="Rockwell"; D="Rebound, scratch and correlations"

def bhn(P,D_,d): return 2*P/(math.pi*D_*(D_-math.sqrt(D_**2-d**2)))
# concept
q(1,"concept",H,"Paper II B4; Paper III B7","Which best describes hardness as measured in engineering tests?",
 "Resistance of a surface to local permanent deformation","Indentation, scratch and rebound methods all probe how the surface resists being permanently deformed.",
 ("Resistance of a body to elastic bending","Bending stiffness depends on modulus and section shape.","stiffness"),
 ("Energy a body absorbs before it fractures","That is toughness, the area under the stress–strain curve.","toughness"),
 ("Ability of a metal to be drawn into wire","Drawing into wire describes ductility, a tensile property.","ductility"))
q(1,"concept",H,"Paper IV A5","Is hardness a fundamental material property like density?",
 "No, its value depends on the test method used","Indenter shape, load and procedure all affect the number obtained, so the test method must always be stated with the value.",
 ("Yes, every test returns the same number","Brinell, Rockwell and Vickers numbers differ for one sample.","method-independent"),
 ("Yes, it can be derived from density","Hardness is not set by density.","density"),
 ("No, because it changes with specimen colour","Surface colour has no role in the measurement.","colour"))
q(2,"apply",D,"Paper II B4","Why is the Mohs scale unsuitable for ranking engineering metals?",
 "Its coarse ordinal steps cannot resolve differences between metals","Mohs only says which mineral scratches which. Most metals fall within a few uneven steps.",
 ("It can be applied to non-metallic minerals but never to metals","Metals can be scratch-tested; the resolution is the problem.","minerals-only"),
 ("It needs loads far too large for any laboratory machine","A scratch test uses hand force.","load"),
 ("It measures stiffness rather than any surface resistance","It measures scratch resistance, not modulus.","stiffness"))
q(3,"apply",D,"Paper III B7","Why is indentation hardness of a metal about three times its yield stress?",
 "Surrounding elastic material constrains plastic flow under the indenter",
 "The material cannot escape freely, so a mean pressure near 3σ is needed to make it flow.",
 ("The indenter is about three times harder than the specimen being tested","The factor comes from the stress state, not the indenter's hardness.","indenter-hardness"),
 ("Indentation loads are applied three times faster than tensile loads","Rate is not the source of the factor.","rate"),
 ("The tensile test measures only one third of the true load","Load cells read the actual load.","instrument"))
q(4,"apply",D,"Paper III B7","A heavily cold-worked metal and an annealed one are tested. The annealed metal shows pile-up or sink-in. Which is usual?",
 "The annealed metal tends to sink in and the worked one to pile up",
 "High hardening capacity spreads flow outward and down, giving sinking in; a metal with little hardening pushes material up around the rim.",
 ("The annealed metal tends to pile up and the worked one to sink in","This reverses the link with strain hardening.","reversed"),
 ("Both metals pile up by the same amount at equal load","Rim shape depends on the hardening exponent.","independent"),
 ("Neither effect occurs with a spherical ball indenter","Pile-up and sink-in are both commonly seen around ball impressions.","ball-exempt"))
q(5,"apply",D,"Paper III B7","Why does the relation H ≈ 3σ_y use the flow stress near 8% strain for a strain-hardening metal?",
 "Material under the indenter has already strained and hardened",
 "Indentation imposes a representative strain, so the resisting stress is the flow stress there, well above initial yield.",
 ("The metal yields only after 8% elastic strain has been stored","Metals yield at elastic strains well below 1%.","elastic-strain"),
 ("The test always stretches the whole specimen by 8%","Deformation is local around the indent.","global-strain"),
 ("The 8% value is the uniform elongation of every metal","Uniform elongation varies widely between metals.","uniform-elong"))
# Brinell
q(1,"concept",B,"Paper I A6","In the Brinell test, the load is divided by which area?",
 "The curved surface area of the impression","Brinell hardness is the applied load divided by the curved surface area of the spherical-cap impression left by the ball.",
 ("The projected circular area of the impression","That ratio is the Meyer hardness.","meyer"),
 ("The cross-sectional area of the specimen","The cross-section of the specimen plays no part in any hardness formula.","specimen-area"),
 ("The whole surface area of the indenter ball","Only the cap of the ball that touched the metal is used.","whole-ball"))
q(1,"concept",B,"Paper I B7","What is the usual Brinell indenter?",
 "A hard ball, commonly 10 mm in diameter","Brinell presses a hardened steel or tungsten carbide ball, commonly 10 mm across, into the surface and measures the impression diameter.",
 ("A 120° diamond cone","This is the Rockwell C indenter.","rockwell-cone"),
 ("A 136° square diamond pyramid","The square diamond pyramid is the indenter used in the Vickers test.","vickers"),
 ("A rhombic diamond pyramid","The rhombic diamond pyramid is the indenter used in the Knoop test.","knoop"))
q(2,"numerical",B,"Paper I D1","A 10 mm ball under 3000 kgf leaves an impression of diameter 4.3 mm. What is the BHN?",
 f"{bhn(3000,10,4.3):.0f}",f"$\\mathrm{{BHN}}=2P/\\pi D(D-\\sqrt{{D^2-d^2}})={bhn(3000,10,4.3):.0f}$ kgf/mm².",
 (f"{3000/(math.pi*4.3**2/4):.0f}","This divides by the projected area and gives Meyer hardness.","meyer"),
 (f"{bhn(3000,10,4.3)*9.81:.0f}","This converts the load to newtons while keeping the kgf/mm² convention.","units"),
 (f"{bhn(3000,10,4.3)/2:.0f}","This drops the factor two in the formula.","missing-two"))
q(2,"apply",B,"Paper I A7","For a valid Brinell test, in what range should d/D lie?",
 "About 0.25 to 0.5","Within this range the impression is deep enough to measure but not so deep that geometry distorts the result.",
 ("About 0.05 to 0.1","Such shallow marks are hard to measure accurately.","too-shallow"),
 ("About 0.6 to 0.9","Very deep impressions depart from similar geometry.","too-deep"),
 ("Any value up to 1","At d = D the ball is buried to its equator.","unbounded"))
q(3,"apply",B,"Paper I A7","Two Brinell tests use balls of 10 mm and 5 mm. What load on the 5 mm ball matches 3000 kgf on the 10 mm ball?",
 "750 kgf","Geometric similarity needs equal P/D², so P = 3000×(5/10)² = 750 kgf.",
 ("1500 kgf","This scales load with D instead of D².","linear"),
 ("375 kgf","This scales load with D cubed.","cubic"),
 ("3000 kgf","The same load on a smaller ball gives a different strain.","same-load"))
q(3,"apply",B,"Paper I B7","Why is Brinell unsuitable for very hard steels?",
 "The ball itself deforms, and the impression is too shallow","A ball not much harder than the sample flattens, and hard surfaces give tiny marks.",
 ("The impression becomes too large to fit on the specimen","Hard steels give small, shallow impressions rather than oversized ones.","too-large"),
 ("The optical microscope cannot see a mark in steel","Steel surfaces can be prepared to show marks well.","optics"),
 ("The load is too small to measure for hard materials","Brinell uses large loads, so measuring the load is not the difficulty.","small-load"))
q(3,"apply",B,"Paper I A6","Why is the Brinell test well suited to grey cast iron?",
 "Its large impression averages over the coarse phases present","A 10 mm ball samples many graphite flakes and grains, giving a representative value.",
 ("Its tiny impression lands within a single phase","A tiny mark would read one phase only.","micro"),
 ("Its ball cuts through graphite without any deformation","The ball deforms the surface; it does not cut.","cutting"),
 ("Its depth reading ignores surface condition entirely","Brinell is read from the impression diameter, and surface condition matters.","depth"))
q(4,"numerical",B,"Paper III A2","For d/D = 0.4, what is the ratio BHN to Meyer hardness?",
 f"{0.5*(1+math.sqrt(1-.4**2)):.3f}","Dividing the two definitions leaves only geometry, the projected area over the cap area: BHN/Meyer = ½[1 + √(1 − (d/D)²)].",
 (f"{math.sqrt(1-.4**2):.3f}","This omits the averaging with one and the half.","missing-half"),
 (f"{2/(1+math.sqrt(1-.4**2)):.3f}","This inverts the ratio and gives Meyer over BHN.","inverted"),
 (f"{0.5*(1+math.sqrt(1-.4)):.3f}","This uses d/D without squaring it.","unsquared"))
m=math.log(2000/1000)/math.log(4.8/3.5)
q(4,"numerical",B,"Paper III C3","Brinell indents on one metal with a 10 mm ball give d = 3.50 mm at 1000 kgf and 4.80 mm at 2000 kgf. What is Meyer's index m in P = kd^m?",
 f"{m:.2f}",f"Take logs of P = kd^m at both points and subtract, so that k cancels: $m=\\ln(2000/1000)/\\ln(4.80/3.50)={m:.2f}$.",
 (f"{math.log(4.8/3.5)/math.log(2):.2f}","This divides the two logarithms the wrong way round.","inverted"),
 (f"{(2000/1000-1)/(4.8/3.5-1):.2f}","This takes ratios of fractional changes without logarithms.","linear"),
 (f"{m-2:.2f}","This is the strain-hardening exponent n = m − 2, not m.","n-not-m"))
q(5,"apply",B,"Paper III A8","A metal gives Meyer index m = 2. Using m = 2 + n, what does this indicate?",
 "A metal with essentially no capacity to strain harden","m = 2 gives n = 0, which means the mean pressure does not rise as the impression grows, as for a metal that cannot harden.",
 ("A metal with very strong capacity to strain harden","Strong hardening gives m near 2.5.","reversed"),
 ("A perfectly elastic metal with no plasticity","Meyer's law describes plastic indentation, which a purely elastic metal would not leave.","elastic"),
 ("A metal whose hardness doubles with the load","With m = 2 mean pressure is independent of load.","doubling"))
# Vickers etc
q(1,"concept",V,"Paper I A8","What is the Vickers indenter?",
 "A square diamond pyramid with 136° between faces","The Vickers test uses a square-based diamond pyramid with 136° between opposite faces, and the same shape serves every load.",
 ("A 120° diamond cone with a rounded tip","A rounded 120° diamond cone is the Rockwell C indenter.","cone"),
 ("A tungsten carbide ball of 10 mm diameter","A 10 mm carbide ball is the usual Brinell indenter.","ball"),
 ("A diamond with long and short diagonals of 7 to 1","A rhombic diamond with unequal diagonals is the Knoop indenter.","knoop"))
q(2,"concept",V,"Paper I A8","Why is Vickers hardness nearly independent of load on a homogeneous material?",
 "Impressions at all loads are geometrically similar","A sharp pyramid produces the same shape and strain pattern at every depth, so the mean pressure does not depend on the load.",
 ("Diamond does not deform, so the load cancels out","Indenter rigidity does not make hardness load-free.","rigid-indenter"),
 ("The depth of every impression is the same","A larger load drives the pyramid deeper, so depth is not constant.","same-depth"),
 ("The machine corrects each reading for load","No correction is needed for similar shapes.","correction"))
P,d1=50,0.685
q(2,"numerical",V,"Paper I A8","A Vickers test at 50 kgf gives a mean diagonal of 0.685 mm. What is HV?",
 f"{1.8544*50/d1**2:.0f}",f"Vickers hardness is load over pyramid surface area, which gives HV = 1.8544 P/d² = 1.8544×50/0.685² = {1.8544*50/d1**2:.0f} kgf/mm².",
 (f"{50/d1**2:.0f}","This omits the geometry constant 1.8544.","no-constant"),
 (f"{2*50/d1**2:.0f}","This takes the area as d²/2, the projected area.","projected"),
 (f"{1.8544*50/d1:.0f}","This divides by d instead of d squared.","unsquared"))
q(3,"numerical",V,"Paper III C3","A Vickers microhardness test at 100 gf gives diagonals of 48 µm and 50 µm. What is HV?",
 f"{1.8544*0.1/0.049**2:.0f}",f"Use the mean diagonal 0.049 mm and the load 0.1 kgf in the Vickers formula: 1.8544×0.1/0.049² = {1.8544*0.1/0.049**2:.0f}.",
 (f"{1.8544*100/49**2:.2f}","This leaves the load in gf and the diagonal in µm.","units"),
 (f"{1.8544*0.1/0.098**2:.0f}","This adds the diagonals instead of averaging them.","sum"),
 (f"{0.1/0.049**2:.0f}","This leaves out the geometry factor 1.8544 of the pyramid.","no-constant"))
q(3,"apply",V,"Paper III A9","The diagonal of a Vickers impression is read with a 1% error. About what error follows in HV?",
 "2% of the reading","Vickers hardness varies as d⁻², so differentiating gives a relative error in HV of twice the relative error in d.",
 ("1% of the reading","This ignores the square on d.","linear"),
 ("0.5% of the reading","This treats HV as the square root of d.","root"),
 ("4% of the reading","This doubles the factor of two, as if HV varied with d⁻⁴.","fourth"))
q(3,"apply",V,"Paper I A9","Why is the Knoop indenter preferred for thin layers and brittle materials?",
 "Its shallow, elongated impression disturbs little depth and cracks less",
 "For a given long diagonal the Knoop impression is very shallow, about one thirtieth of its length, which suits layers and brittle solids.",
 ("Its spherical end spreads the load without making any impression","Knoop is a sharp rhombic pyramid.","ball"),
 ("It uses the heaviest loads of all the common hardness tests","Knoop is a microhardness method that uses very light loads.","heavy"),
 ("It measures the depth directly and needs no optical reading","Knoop measures the long diagonal optically.","depth"))
q(4,"numerical",V,"Paper III A3","A Vickers impression has diagonal d = 0.14 mm. Using d ≈ 7h, what minimum specimen thickness follows from the rule t ≥ 1.5d?",
 "0.21 mm","The rule gives t ≥ 1.5 × 0.14 = 0.21 mm, which is about ten times the impression depth of 0.02 mm.",
 ("0.03 mm","This applies 1.5 to the depth h instead of d.","depth-rule"),
 ("1.47 mm","This wrongly multiplies the depth ratio 7 into the thickness rule.","extra-seven"),
 ("0.14 mm","This sets thickness equal to the diagonal.","equal-d"))
q(2,"apply",V,"Paper III B8","Which surface preparation does microhardness testing require?",
 "A flat, polished surface","Microhardness impressions are only tens of micrometres wide, so a rough surface distorts them or makes their corners unreadable.",
 ("A sandblasted matte surface","Roughness hides the corners of a tiny mark.","rough"),
 ("A thick oxide scale left in place","The scale would be measured instead of the metal.","scale"),
 ("A painted surface for contrast","Paint is soft and would dominate the reading.","paint"))
q(3,"apply",V,"Paper III B8","Why must indentations be spaced several diagonals apart?",
 "Each leaves a work-hardened zone that would affect its neighbour","The deformed material around each mark has work hardened and would read harder than the undisturbed metal.",
 ("The indenter needs time to cool between readings","A slow indentation generates negligible heat, so no cooling time is needed.","cooling"),
 ("Close marks cannot be distinguished by eye","The concern is the material, not visibility.","visibility"),
 ("The load cell drifts when marks are close","Load cells are unaffected by position.","drift"))
q(5,"data",V,"Paper III B8","At very low loads, measured hardness of many metals rises as the depth falls. What is this called, and what largely causes it?",
 "Indentation size effect, from extra geometrically necessary dislocations",
 "Small indents need a high dislocation density to accommodate the shape, raising resistance.",
 ("Pile-up effect, from the indenter growing blunt at small loads","Blunting is a calibration error, and pile-up is a different effect.","pile-up"),
 ("Creep effect, from slow flow while the load is held","Creep would deepen the mark with time and lower the hardness reading.","creep"),
 ("Bauschinger effect, from reversed loading on each indent","The Bauschinger effect concerns load reversal.","bauschinger"))
q(4,"apply",V,"Paper III B8","What extra property does instrumented nanoindentation give from the load–depth curve?",
 "Elastic modulus from the unloading slope","The initial unloading is elastic, so its stiffness together with the contact area gives a reduced elastic modulus.",
 ("Fracture elongation from the loading slope","Tensile ductility cannot be read from an indent.","elongation"),
 ("Fatigue limit from the holding segment","Fatigue needs cyclic loading of many cycles.","fatigue"),
 ("Density from the maximum depth reached","Depth depends on hardness, not density.","density"))
q(4,"data",V,"Paper I B7","A 40 µm carburised layer must be profiled from the surface inward. Which test is most suitable?",
 "Vickers or Knoop microhardness on a cross-section","Small light-load marks on a cross-section can be placed at several distances from the surface to trace the hardness profile.",
 ("Brinell with a 10 mm ball at 3000 kgf on the surface","The impression is far deeper than the layer.","brinell"),
 ("Rockwell C on the outer surface at 150 kgf","The load drives through into the core.","rockwell"),
 ("Scleroscope rebound readings on the surface","Rebound cannot resolve a depth profile.","rebound"))
# Rockwell
q(1,"concept",R,"Paper I B5","What does a Rockwell test measure to obtain the hardness number?",
 "Permanent depth of penetration","The Rockwell number is derived from the extra permanent depth left after the major load is removed, measured from the minor-load datum.",
 ("Diameter of the impression","Measuring a ball impression diameter is the Brinell method.","diameter"),
 ("Diagonal of the impression","Measuring a diagonal is how Vickers and Knoop are read.","diagonal"),
 ("Height of rebound","Rebound height is what the Shore scleroscope reads.","rebound"))
q(2,"concept",R,"Paper I B5","Why is a minor load applied first in Rockwell testing?",
 "To seat the indenter and set a reference depth","The minor load seats the indenter and sets a datum, which removes surface roughness and machine slack from the depth reading.",
 ("To pre-harden the surface before the major load","It is too small to strengthen anything meaningfully.","pre-harden"),
 ("To measure the elastic modulus of the specimen","A Rockwell test gives no value of elastic modulus at all.","modulus"),
 ("To heat the surface to a standard temperature","A light load generates no useful heat.","heat"))
q(2,"concept",R,"Paper I B5","Which indenter and major load does Rockwell C use?",
 "A 120° diamond cone and 150 kgf total","Rockwell C, used for hardened steels, presses a 120° diamond cone with a total load of 150 kgf.",
 ("A 1/16 inch ball and 100 kgf total","A 1/16 inch ball with 100 kgf defines Rockwell scale B.","scale-b"),
 ("A 120° diamond cone and 60 kgf total","A diamond cone with 60 kgf defines Rockwell scale A.","scale-a"),
 ("A 136° pyramid and 30 kgf total","A pyramid is used in Vickers, not Rockwell C.","vickers"))
q(2,"apply",R,"Paper I B5","Which scale would you use for soft annealed brass?",
 "Rockwell B","Scale B uses a 1/16 inch ball with a 100 kgf total load, which suits softer metals such as brass.",
 ("Rockwell C","The cone at 150 kgf is for hard steels.","scale-c"),
 ("Rockwell A","Scale A is mainly for thin hard materials and carbides.","scale-a"),
 ("Mohs","Mohs is a mineral scratch scale.","mohs"))
q(3,"apply",R,"Paper I B6","In a Rockwell test on aluminium, what goes wrong if the dwell time is too short?",
 "Plastic flow is incomplete, so the reading is too high","With too short a dwell the indenter has not reached full depth, and a shallower depth is reported as a harder material.",
 ("Plastic flow is incomplete, so the reading is too low","Less depth gives a higher number, not lower.","sign"),
 ("The minor load is not applied at all","The minor load is applied before the dwell.","sequence"),
 ("The indenter fractures from sudden loading","Soft metals do not damage the indenter.","fracture"))
q(3,"numerical",R,"Paper III C3","For scale C, HR = 100 − e/0.002 mm. What permanent depth e corresponds to HRC 55?",
 "0.090 mm","Rearrange the scale formula for depth: e = (100 − HRC) × 0.002, which is (100 − 55) × 0.002 = 0.090 mm.",
 ("0.110 mm","This uses the number itself times 0.002.","no-subtraction"),
 ("0.150 mm","This uses the scale B constant 130.","scale-b-constant"),
 ("0.045 mm","This uses 0.001 mm per unit.","unit-size"))
q(4,"numerical",R,"Paper III C3","For scale B, HR = 130 − e/0.002 mm. Brass reads HRB 90 and a second sample reads HRB 70. How much deeper is the second impression?",
 "0.040 mm","Each Rockwell unit corresponds to 0.002 mm of depth, so a difference of 20 units is a depth difference of 0.040 mm.",
 ("0.080 mm","This uses 0.004 mm per unit.","unit-size"),
 ("0.020 mm","This uses 0.001 mm per unit.","half-unit"),
 ("0.140 mm","This gives the depth of the softer sample alone.","single-depth"))
q(3,"apply",R,"Paper I B5","Why does a harder material give a higher Rockwell number?",
 "Its smaller depth is subtracted from a fixed constant","The Rockwell number is defined as a fixed constant minus the depth in units, so a smaller depth leaves a larger number.",
 ("Its larger depth is added to the minor load value","Harder materials give smaller depths, so nothing larger is added.","larger-depth"),
 ("The machine raises the load for harder materials","The loads are fixed per scale.","load-change"),
 ("The indenter is changed to suit the hardness","Indenter is fixed for a given scale.","indenter-change"))
q(3,"apply",R,"Paper I B5","Why is Rockwell popular for production inspection?",
 "It reads directly and quickly with little operator judgement","The dial or display gives the number directly from depth, so no impression has to be measured under a microscope.",
 ("It gives the most precise values at any load","Vickers offers one continuous and finer scale than Rockwell.","precision"),
 ("It leaves no mark at all on the part","The test still leaves a small permanent indent on the part.","no-mark"),
 ("It works on any thickness, however thin","Very thin parts let the anvil influence the reading.","thickness"))
q(4,"apply",R,"Paper I B5","A thin sheet shows a bright spot on its underside after a Rockwell test. What follows?",
 "The anvil affected the reading, so use a lighter superficial scale",
 "A mark underneath shows that deformation reached the far face, so the anvil added to the resistance and the reading is unreliable.",
 ("The reading is valid, since the mark shows full load was applied","A mark beneath means the anvil influenced the result.","valid"),
 ("The indenter was blunt and must simply be replaced before retesting","The bulge comes from thinness, not bluntness.","blunt"),
 ("The minor load was skipped, so the test should be repeated unchanged","Repeating the same load on the same sheet gives the same effect.","minor-load"))
# rebound and correlations
q(1,"concept",D,"Paper III A5","What does a Shore scleroscope measure?",
 "Rebound height of a dropped hammer","The scleroscope drops a small hammer onto the surface and reads how high it rebounds; a harder surface returns it higher.",
 ("Depth of a scratch made by a diamond","A diamond scratch is the principle of scratch hardness tests.","scratch"),
 ("Diameter of an impression from a ball","Measuring a ball impression diameter is the Brinell method.","brinell"),
 ("Load needed to fracture the specimen","The hammer only marks the surface slightly and nothing fractures.","fracture"))
q(3,"numerical",D,"Paper III A5","A hammer dropped from 250 mm rebounds to 90 mm. What fraction of its energy was dissipated?",
 f"{1-90/250:.0%}","Potential energy is proportional to height, so the fraction of the impact energy lost is 1 − h_r/h_0 = 1 − 90/250.",
 (f"{90/250:.0%}","This is the fraction recovered, not lost.","recovered"),
 (f"{1-math.sqrt(90/250):.0%}","This uses the velocity ratio instead of energy.","velocity"),
 (f"{1-(90/250)**2:.0%}","This squares the height ratio, though energy is linear in height.","squared"))
q(2,"apply",D,"Paper III A5","Why does a harder surface give a higher rebound?",
 "Less of the impact energy is spent in plastic deformation","A harder surface deforms less plastically, so more of the impact energy stays elastic and is returned to the hammer.",
 ("More of the impact energy is turned into heat by the surface","More dissipation would lower the rebound.","dissipation"),
 ("The harder surface has a lower modulus that stores nothing","Rebound requires stored elastic energy, so a surface storing none would not return the hammer.","modulus"),
 ("The hammer falls faster onto a harder surface","Impact speed depends on drop height only.","speed"))
q(3,"data",D,"Paper III A5","Why can rebound numbers of rubber and steel not be compared as hardness?",
 "Rebound also depends strongly on elastic behaviour","Rebound depends on modulus and elastic recovery too, so soft rubber can return a hammer well while resisting indentation poorly.",
 ("Rubber cannot be struck by a falling hammer","It can be struck; the meaning of the result differs.","cannot-test"),
 ("Steel absorbs no energy at all on impact","Steel also dissipates some energy, since rebound never reaches the drop height.","no-loss"),
 ("Rebound depends only on the specimen's colour","Surface colour has no effect on the mechanics of impact.","colour"))
q(2,"numerical",D,"Paper I B8","A steel has BHN 200. Using UTS ≈ 3.45 × BHN (MPa), estimate its UTS.",
 "690 MPa","For steels the empirical relation gives UTS = 3.45 × BHN, so 3.45 × 200 = 690 MPa; other alloys need other factors.",
 ("58 MPa","This divides the hardness by 3.45 instead of multiplying.","divide"),
 ("600 MPa","This uses a factor of three on the BHN number as if in MPa.","factor-three"),
 ("1962 MPa","This converts kgf/mm² to MPa without the empirical factor.","conversion"))
q(4,"data",D,"Paper IV C1","Tensile data: 400, 520, 620 MPa at BHN 114, 150, 180. Which value of k in UTS = k×BHN fits best?",
 "3.45",f"Divide each strength by its hardness: the ratios are {400/114:.2f}, {520/150:.2f} and {620/180:.2f}, so k is about 3.45.",
 ("2.90","This is below all three measured ratios.","low"),
 ("9.81","This is the kgf to newton factor.","conversion"),
 ("0.29","This is BHN divided by UTS.","inverted"))
q(5,"apply",D,"Paper I B8","Why does UTS ≈ k × hardness fail for a strongly pre-worked alloy compared with its annealed state?",
 "Indentation samples flow stress at a strain beyond that already built in",
 "Hardness adds representative strain to the prior work, while UTS depends on how much hardening remains, so the ratio changes.",
 ("Cold work changes the elastic modulus, which rescales every hardness number","Modulus barely changes with cold work.","modulus"),
 ("Cold work makes the indenter sink deeper than the machine can read","Cold work raises hardness, so the indenter penetrates less, not more.","depth"),
 ("Cold work removes all dislocations so hardness no longer relates to strength","Cold work multiplies dislocations rather than removing them.","dislocations"))
