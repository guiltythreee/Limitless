from common import q
import math
T="Torsion"; I="Impact"; F="Fatigue"; C="Creep"
# ---------- torsion (15: L1 2, L2 4, L3 5, L4 3, L5 1)
q(1,"concept",T,"Paper II A1","In a solid circular shaft under elastic torsion, where is the shear stress largest?",
 "At the outer surface","Shear stress grows linearly with radius, τ = Tr/J, so it peaks at the outer surface and is zero at the axis.",
 ("At the central axis","The stress is zero on the axis because the radius there is zero.","axis-peak"),
 ("At mid-radius","The linear variation gives only half the surface value there.","mid-radius"),
 ("It is equal at every radius","A uniform shear stress would need a fully plastic section, not an elastic one.","uniform"))
q(1,"concept",T,"Paper II B5","Why are torsion specimens made with a circular cross-section?",
 "Its sections stay plane and undistorted during twist","Only circular sections twist without warping, which keeps the simple relation τ/r = T/J = Gθ/L valid for the whole length.",
 ("It is the only shape a testing machine can grip","Grips can be designed for many shapes; the reason is the stress analysis.","gripping"),
 ("It gives a uniform shear stress across the whole section","The stress varies linearly with radius and is zero at the centre.","uniform-stress"),
 ("It removes all shear stress from the outer surface","The surface actually carries the highest shear stress.","no-shear"))
J=math.pi*30**4/32; tau=400e3*15/J; th=400e3*1000/(80e3*J)
q(2,"numerical",T,"Paper II C1","A solid steel shaft of 30 mm diameter carries 400 N·m. What is the maximum shear stress?",
 f"{tau:.1f} MPa",f"The peak stress is at the surface, and for a solid shaft it is τ_max = 16T/πd³ = 16×400000/(π×30³) = {tau:.1f} MPa.",
 (f"{tau/2:.1f} MPa","This takes J as πd⁴/16, twice the true value, so the stress is halved.","wrong-j"),
 (f"{tau*2:.1f} MPa","This uses πd⁴/64, the diametral second moment, where J is needed.","double"),
 (f"{tau/8:.1f} MPa","This inserts the diameter as the radius in 16T/πd³.","diameter-as-radius"))
q(3,"numerical",T,"Paper II C1","The same 30 mm solid shaft (G = 80 GPa) is 1.0 m long under 400 N·m. What is the angle of twist in radians?",
 f"{th:.4f}",f"Use θ = TL/GJ with the polar moment J = πd⁴/32 = {J:.0f} mm⁴ and consistent N and mm units, giving {th:.4f} rad.",
 (f"{th*180/math.pi:.2f}","This is the value in degrees labelled as radians.","degrees"),
 (f"{th/2:.4f}","This uses J = πd⁴/16, the polar moment doubled.","j-doubled"),
 (f"{th*2:.4f}","This uses the diametral second moment πd⁴/64 instead of J.","i-for-j"))
Jh=math.pi*(30**4-20**4)/32
q(4,"numerical",T,"Paper II C1","A 30 mm solid shaft is replaced by a hollow one with the same outer diameter and 20 mm bore. By what percentage does the torsional stiffness fall?",
 f"{(1-Jh/J)*100:.0f}%",f"Stiffness is proportional to J, and J ratio = 1 − (20/30)⁴, so the loss is (20/30)⁴ = {(20/30)**4*100:.0f}%.",
 (f"{(20/30)**2*100:.0f}%","This is the loss of cross-sectional area, not of stiffness.","area-loss"),
 (f"{(20/30)*100:.0f}%","This takes the ratio of diameters directly.","diameter-ratio"),
 (f"{(20/30)**3*100:.0f}%","This uses the cube, which applies to strength-per-radius forms.","cubed"))
q(3,"apply",T,"Paper II C1","Compared with a solid shaft of equal outer diameter, why is a hollow shaft more efficient per unit mass?",
 "The removed core carried little stress and contributed little torque","Material near the axis works at low stress and small lever arm, so removing it saves far more mass than strength.",
 ("The hollow section has a larger shear modulus than the solid one","G is a material property and does not change with shape.","modulus"),
 ("The hollow shaft has a smaller maximum shear stress at equal torque","At equal torque it has slightly higher stress, since J is smaller.","lower-stress"),
 ("The bore stops all torsional shear stress from reaching the surface","The surface still carries the peak shear stress.","surface"))
q(2,"concept",T,"Paper II B5","A ductile metal rod is twisted to failure. On what plane does it usually break?",
 "A flat plane perpendicular to the axis","Ductile metals fail in shear, and in torsion the maximum shear stress acts on planes perpendicular to the axis.",
 ("A 45° helical surface around the axis","That is the brittle failure plane, set by maximum tensile stress.","brittle-plane"),
 ("A longitudinal plane through the axis only","Longitudinal splitting is typical of anisotropic materials like wood.","longitudinal"),
 ("A cup-and-cone surface at mid-length","Cup-and-cone is a tensile fracture shape.","tension-shape"))
q(2,"data",T,"Paper II B5","A shaft breaks on a helical surface at about 45° to its axis. What kind of behaviour is this?",
 "Brittle fracture from the maximum tensile stress","In pure shear the largest tensile principal stress acts at 45° to the axis, and a brittle solid cracks normal to it.",
 ("Ductile fracture from the maximum shear stress","Ductile torsion failure is flat and transverse.","ductile"),
 ("Fatigue initiation from a single overload","One twisting to failure is not fatigue.","fatigue"),
 ("Creep rupture after a long period at heat","No time or temperature effect is indicated.","creep"))
q(2,"apply",T,"Paper II B5","Why is torsion useful for studying very large plastic strains?",
 "No necking or barrelling limits the deformation","The cross-section keeps its shape during twisting, so very large shear strains can be reached before any localisation.",
 ("The stress is the same at every point of the specimen","Shear stress varies with radius, from zero at the axis.","uniform-stress"),
 ("The specimen volume increases steadily as it twists","Plastic flow keeps the volume of the specimen constant.","volume"),
 ("The shear modulus falls to zero at large twist","The shear modulus is a material constant and does not vanish.","modulus"))
q(3,"apply",T,"Paper II A2","A state of pure shear τ has what principal stresses?",
 "+τ and −τ on planes at 45°","Mohr's circle for pure shear is centred at zero with radius τ, so planes at 45° carry equal tension and compression.",
 ("τ and τ on the original planes","The original planes carry shear only, not principal stress.","original-planes"),
 ("2τ and zero on planes at 45°","This would be uniaxial tension, not pure shear.","uniaxial"),
 ("τ/2 and τ/2 on planes at 45°","Principal values come from the Mohr circle radius τ.","half"))
q(3,"numerical",T,"Paper II A2","A steel has E = 200 GPa and ν = 0.30. What shear modulus should a torsion test give?",
 f"{200/2.6:.1f} GPa","For an isotropic solid the elastic constants are linked by G = E/[2(1 + ν)], which gives 200/2.6 = 76.9 GPa.",
 ("153.8 GPa","This omits the factor 2 in the denominator.","missing-two"),
 (f"{200/1.4:.1f} GPa","This uses 2(1 − ν) in the denominator.","sign"),
 (f"{200/(3*0.4):.1f} GPa","This is the bulk modulus, E/3(1 − 2ν).","bulk"))
ty=350/math.sqrt(3); Te=ty*math.pi*30**3/16/1000
q(3,"numerical",T,"Paper II C1","A 30 mm solid shaft has σ_y = 350 MPa. Using τ_y = σ_y/√3, what torque first yields the surface?",
 f"{Te/1000:.2f} kN·m",f"Von Mises gives τ_y = {ty:.0f} MPa, and the surface reaches it when T = τ_y πd³/16, which is {Te/1000:.2f} kN·m.",
 (f"{Te/1000*math.sqrt(3):.2f} kN·m","This uses σ_y as the shear yield stress.","no-von-mises"),
 (f"{Te/1000*math.sqrt(3)/2:.2f} kN·m","This uses the Tresca value σ_y/2 instead of von Mises.","tresca"),
 (f"{Te/1000*2:.2f} kN·m","This uses πd³/8 in place of πd³/16.","section-factor"))
q(4,"apply",T,"Paper II C1","For an elastic–perfectly plastic solid circular shaft, what is the ratio of fully plastic torque to first-yield torque?",
 "4/3","Integrating τ_y over the whole section gives T_p = (2π/3)τ_y r³, against T_y = (π/2)τ_y r³.",
 ("3/2","This is the shape factor of a rectangular beam in bending.","bending-rect"),
 ("2","This assumes the elastic average is half the surface value.","average"),
 ("1","This assumes yielding at the surface means collapse.","surface-collapse"))
q(4,"data",T,"Paper II B5","A material fails in torsion flat across the axis, and in tension shows a neck. What follows?",
 "It is ductile and limited by shear strength","Both observations show plastic flow, and a flat torsion fracture across the axis shows that shear controls the failure.",
 ("It is brittle and limited by tensile strength","Brittle torsion failure is a 45° helix.","brittle"),
 ("It has no yield point and is wholly elastic","A neck is itself large plastic deformation, so it was not elastic.","elastic"),
 ("It is weaker in shear along the axis like wood","Wood splits along the grain, which was not observed here.","wood"))
q(5,"apply",T,"Paper II A3","Why is the maximum resolved shear stress in a single crystal in tension at most half the applied stress?",
 "The product cosφ·cosλ cannot exceed one half","Schmid's law τ = σcosφcosλ peaks when the slip plane normal and direction are both at 45° to the axis.",
 ("Half the load is carried by elastic strain alone","Elastic and plastic strain do not split the load.","elastic-split"),
 ("Only half the slip systems can act at one time","The limit is geometric and applies to each system.","half-systems"),
 ("The crystal surface reflects half the applied stress","No reflection occurs in static loading.","reflection"))
# ---------- impact (15: L1 2, L2 4, L3 4, L4 4, L5 1)
q(1,"concept",I,"Paper II B6","What does a Charpy test measure?",
 "Energy absorbed in breaking a notched specimen","A swinging pendulum breaks the notched specimen, and the height it fails to regain gives the energy absorbed in fracture.",
 ("Static load needed to bend a plain bar","Slowly bending a plain bar is a bend test.","bend"),
 ("Stress at which a fatigue crack starts","Fatigue crack initiation is studied with repeated loading.","fatigue"),
 ("Depth of a mark made by a falling ball","A dent from a falling ball relates to hardness.","hardness"))
q(1,"concept",I,"Paper II B6","How is the Charpy specimen held?",
 "Supported at both ends, struck opposite the notch","The Charpy bar rests on two supports as a simple beam, and the hammer strikes the face opposite the notch.",
 ("Clamped vertically as a cantilever, struck above the notch","A vertical cantilever held at one end is the Izod arrangement.","izod"),
 ("Gripped at both ends and pulled rapidly in tension","That is a tensile impact test.","tensile"),
 ("Laid flat on an anvil and struck directly on the notch","The notch faces away from the hammer.","notch-side"))
m,g,R=20,9.81,0.80
E=m*g*R*(math.cos(math.radians(100))-math.cos(math.radians(140)))
cap=m*g*R*(1-math.cos(math.radians(140)))
v=math.sqrt(2*g*R*(1-math.cos(math.radians(140))))
q(2,"numerical",I,"Paper II C2","A pendulum (m = 20 kg, R = 0.80 m) is released at 140° from the downward vertical and rises to 100° after fracture. What energy is absorbed?",
 f"{E:.0f} J",f"The energy lost is the drop in potential energy, E = mgR(cos β − cos α) = 20×9.81×0.8×(cos100° − cos140°) = {E:.0f} J.",
 (f"{cap:.0f} J","This is the machine capacity, the energy at release.","capacity"),
 (f"{m*g*R*(math.cos(math.radians(100))*-1+math.cos(math.radians(140))*-1):.0f} J","This adds the two cosines instead of subtracting them.","sign"),
 (f"{E/g:.0f} J","This leaves out g and mistakes mass for weight.","no-g"))
q(3,"numerical",I,"Paper II C2","The same pendulum released from 140° with R = 0.80 m strikes the specimen at what speed?",
 f"{v:.2f} m/s",f"Potential energy from the release height becomes kinetic energy at the bottom, so v = √[2gR(1 − cos α)] = {v:.2f} m/s.",
 (f"{math.sqrt(2*g*R):.2f} m/s","This takes a drop height equal to the arm length.","height"),
 (f"{math.sqrt(g*R*(1-math.cos(math.radians(140)))):.2f} m/s","This drops the factor two in v² = 2gh.","missing-two"),
 (f"{math.sqrt(2*g*R*math.cos(math.radians(40))):.2f} m/s","This takes the drop height as R cos 40° and leaves out the arm length below the pivot.","angle"))
q(2,"numerical",I,"Paper II C2","A specimen with an 80 mm² ligament absorbs 110 J. What is the impact energy per unit area?",
 "137.5 J/cm²","Convert the ligament area first, 80 mm² = 0.80 cm², and then divide the absorbed energy: 110/0.80 = 137.5 J/cm².",
 ("1.375 J/cm²","This divides by 80 as if it were in cm².","unit"),
 ("88 J/cm²","This multiplies by 0.8 instead of dividing.","multiply"),
 ("13.75 J/cm²","This converts mm² to cm² with a factor of ten.","factor-ten"))
q(2,"concept",I,"Paper II A4","Why is the friction and windage loss measured with a free swing?",
 "To subtract it from the energy read after fracture","The pendulum loses some energy even without a specimen, which is not absorbed by the metal.",
 ("To increase the velocity of the hammer at impact","Subtracting a loss afterwards cannot add speed to the hammer.","speed"),
 ("To find the yield strength of the specimen","No strength is obtained from a free swing.","strength"),
 ("To set the transition temperature of the steel","Temperature behaviour is a material property.","dbtt"))
q(2,"concept",I,"Paper II A4","Why should the absorbed energy stay below about 80% of the machine capacity?",
 "So the hammer keeps enough speed through the fracture","If nearly all energy is used, the pendulum slows heavily and conditions change during fracture.",
 ("So the specimen does not reach its elastic limit","The specimen is meant to break.","elastic"),
 ("So the notch radius does not change on impact","The notch is destroyed by the fracture.","notch"),
 ("So the friction loss becomes exactly zero","Friction and windage losses never vanish, whatever the energy used.","friction"))
q(3,"apply",I,"Paper II B6","Which steel would most likely show a ductile-to-brittle transition on cooling?",
 "A ferritic (BCC) plain carbon steel","The yield stress of BCC metals rises steeply on cooling and can exceed the cleavage stress.",
 ("An austenitic (FCC) stainless steel","FCC yield stress is nearly temperature independent, so it stays tough.","fcc"),
 ("A pure aluminium alloy sheet","Aluminium is FCC and has no sharp transition.","al"),
 ("A copper bar at room temperature","Copper is FCC and remains ductile to very low temperature.","cu"))
q(3,"apply",I,"Paper II B6","Which change usually **lowers** the transition temperature of a structural steel?",
 "Refining the grain size","Grain refinement raises yield strength but raises cleavage strength even more, so brittle fracture is delayed to lower temperatures.",
 ("Raising the carbon content","More carbon raises the transition temperature.","carbon"),
 ("Raising the phosphorus content","Phosphorus segregates to boundaries and embrittles the steel.","phosphorus"),
 ("Sharpening the notch","A sharper notch raises constraint and the apparent transition temperature.","notch"))
q(4,"data",I,"Paper II C2","Charpy energies are: −80 °C 5 J, −40 °C 18 J, −20 °C 45 J, 0 °C 85 J, 20 °C 105 J, 40 °C 108 J. Using the mid-shelf criterion, what is the transition temperature, approximately?",
 "About −14 °C","Mid-energy is (108 + 5)/2 = 56.5 J, which lies between 45 J at −20 °C and 85 J at 0 °C; interpolation gives about −14 °C.",
 ("About −32 °C","This is where the 27 J criterion falls, a different definition.","27-joule"),
 ("About +20 °C","This is the start of the upper shelf, not the midpoint.","upper-shelf"),
 ("About −60 °C","This lies near the lower shelf.","lower-shelf"))
q(4,"data",I,"Paper II C2","With energies of 18 J at −40 °C and 45 J at −20 °C, at what temperature is the 27 J criterion met?",
 f"About {-40+20*(27-18)/(45-18):.0f} °C","The 27 J level lies between the two test points, so interpolate linearly: −40 + 20×(27 − 18)/(45 − 18) = −33 °C.",
 (f"About {-20-20*(27-18)/(45-18):.0f} °C","This measures the fraction from the wrong end.","wrong-end"),
 ("About −40 °C","This takes the lower data point without interpolating.","no-interpolation"),
 ("About −20 °C","This takes the upper data point without interpolating.","no-interpolation-upper"))
q(3,"apply",I,"Paper II D1","Why does a Charpy result not give fracture toughness K_IC directly?",
 "It measures total energy from a blunt notch at high rate","K_IC concerns the stress intensity at a sharp crack under plane strain, which a V-notch energy does not isolate.",
 ("It loads the specimen too slowly to start a crack","The specimen is struck at several metres per second, which is fast.","rate"),
 ("It gives stress and not energy for the specimen","The Charpy reading is an absorbed energy, not a stress.","stress"),
 ("It can only be run on non-metallic materials","It is widely used on steels.","material"))
q(4,"apply",I,"Paper II B6","Why does the yield stress of a BCC metal rise so steeply at low temperature?",
 "Dislocations need thermal help to cross the high lattice resistance","Screw dislocations in BCC metals have non-planar cores, so they move only with thermal help, and less is available in the cold.",
 ("The crystal structure changes to FCC on cooling","Iron does not transform to FCC on cooling below room temperature.","phase"),
 ("The elastic modulus rises many times over on cooling","Modulus changes only slightly with temperature.","modulus"),
 ("The number of dislocations falls to nearly zero","Dislocation density does not vanish on cooling.","density"))
q(4,"apply",I,"Paper II B6","Cleavage fracture in steel is most favoured by which set of conditions?",
 "Low temperature, high loading rate and a sharp notch","Cold, fast loading raises the flow stress and a sharp notch adds constraint, so the cleavage stress is reached before general yield.",
 ("High temperature, slow loading and a smooth surface","Heat, slow loading and smoothness all favour ductile behaviour.","ductile"),
 ("High temperature, high rate and a smooth surface","Heat lowers flow stress and favours ductility.","heat"),
 ("Low temperature, slow loading and no notch","Without rate and constraint the tendency is weaker.","weak"))
q(5,"apply",I,"Paper II D1","Two steels have equal Charpy energy at room temperature. Why might one still be unsafe for an Arctic pipeline?",
 "Its transition temperature may lie above the service temperature","A single room-temperature value says nothing about the temperature at which the energy falls from the upper shelf.",
 ("Its Young's modulus falls sharply as it is cooled","Elastic modulus changes only slightly over this temperature range.","modulus"),
 ("Its density rises enough to overstress the pipe wall","Thermal contraction has no such effect.","density"),
 ("Equal energies at 20 °C guarantee equal energies when cold","The claim is false, which is why it is unsafe to assume so.","equal-assumption"))
# ---------- fatigue (15: L1 2, L2 3, L3 4, L4 3, L5 2)
q(1,"concept",F,"Paper II B7","What is fatigue failure?",
 "Cracking under repeated loads, often below yield","Under repeated loading, damage accumulates until a crack forms and grows, and the remaining section finally breaks.",
 ("Slow stretching under a constant load at high heat","Slow stretching under constant load at heat is creep.","creep"),
 ("Sudden breakage from a single heavy blow","Breaking under one heavy blow is impact loading.","impact"),
 ("Loss of thickness by chemical attack","Loss of section by chemical attack is corrosion, not fatigue.","corrosion"))
q(1,"concept",F,"Paper II B7","Where do fatigue cracks usually start?",
 "At surface stress raisers","Notches, scratches and fillets concentrate stress at the free surface, where slip can also form crack nuclei most easily.",
 ("At the exact centre of a solid section","Bending and torsion put the highest stress at the surface.","centre"),
 ("In the unloaded grip region","The grip carries little cyclic stress.","grip"),
 ("Only at internal grain boundaries","Surface slip bands are the usual origin.","boundary"))
smax,smin=400,100
q(2,"numerical",F,"Paper II A5","A cycle runs from σ_min = 100 MPa to σ_max = 400 MPa. What are σ_a and σ_m?",
 "σ_a = 150 MPa, σ_m = 250 MPa","The amplitude is half the range, σ_a = (400 − 100)/2, and the mean is the average, σ_m = (400 + 100)/2.",
 ("σ_a = 250 MPa, σ_m = 150 MPa","The amplitude and mean are swapped.","swapped"),
 ("σ_a = 300 MPa, σ_m = 250 MPa","The first value is the stress range, not the amplitude.","range"),
 ("σ_a = 150 MPa, σ_m = 300 MPa","The mean is the average of the two, not their difference.","mean"))
q(2,"numerical",F,"Paper II A5","For σ_max = 400 MPa and σ_min = 100 MPa, what is the stress ratio R?",
 "0.25","The stress ratio is defined as the minimum over the maximum stress in the cycle, R = 100/400 = 0.25.",
 ("4.00","This divides the maximum stress by the minimum, the wrong way round.","inverted"),
 ("0.60","This is σ_a/σ_m = 150/250, the amplitude ratio, which is a different parameter.","wrong-def"),
 ("−0.25","Both stresses are tensile, so the sign is positive.","sign"))
q(2,"concept",F,"Paper II B7","What is the endurance limit of a steel?",
 "Stress amplitude below which life is practically unlimited","Many steels show an S–N curve that turns flat, and below that amplitude they survive a practically unlimited number of cycles.",
 ("Highest stress the steel survives once","The highest stress survived once is the ultimate strength.","uts"),
 ("Number of cycles at which all steels break","It is a stress, not a number of cycles.","cycles"),
 ("Stress at which creep starts at room heat","Creep is a different mechanism, driven by time and temperature.","creep"))
q(3,"apply",F,"Paper II B7","Which treatment usually improves fatigue life of a steel shaft?",
 "Shot peening the surface","Shot peening leaves compressive residual stress in the surface, which offsets part of the tensile cycle where cracks start.",
 ("Grinding deep grooves around the fillet","Deep grooves concentrate stress and shorten fatigue life.","notch"),
 ("Leaving a rough as-machined surface","Machining marks act as many small crack starting points.","rough"),
 ("Plating that leaves tensile residual stress","Tensile residual stress adds to the cycle.","tensile-residual"))
q(3,"data",F,"Paper II B7","A fracture surface shows curved beach marks spreading from one point, with a rough remaining area. What does this indicate?",
 "Fatigue crack growth followed by final overload","Beach marks record changes in cyclic loading; the rough zone is the last fast fracture.",
 ("Creep rupture from long service at temperature","Creep rupture shows grain-boundary voids, not beach marks.","creep"),
 ("Brittle cleavage from a single impact","Cleavage shows facets and river lines without beach marks.","cleavage"),
 ("Ductile overload with necking throughout","A ductile overload has dimples and a neck.","overload"))
su,se=600,250; sa,sm=150,250
q(3,"numerical",F,"Paper II C3","A steel (σ_UTS = 600, σ_e = 250 MPa) sees σ_a = 150 and σ_m = 250 MPa. What is the Goodman safety factor?",
 f"{1/(sa/se+sm/su):.2f}",f"Goodman gives 1/n = σ_a/σ_e + σ_m/σ_UTS = {sa/se:.2f} + {sm/su:.2f} = {sa/se+sm/su:.2f}, so n is just below 1 and infinite life is not expected.",
 (f"{se/sa:.2f}","This uses only the amplitude and ignores the mean stress.","no-mean"),
 (f"{1/(sa/su+sm/se):.2f}","This swaps the two strength limits.","swapped"),
 (f"{sa/se+sm/su:.2f}","This is the reciprocal 1/n, not the safety factor itself.","inverted"))
q(4,"numerical",F,"Paper II C3","For the same steel (σ_UTS = 600, σ_e = 250 MPa) with R = 0.25, what is the largest σ_max for infinite life by Goodman?",
 f"{1/(0.375/250+0.625/600):.0f} MPa",f"With R = 0.25, σ_a = 0.375σ_max and σ_m = 0.625σ_max; solve the Goodman line 0.375σ/250 + 0.625σ/600 = 1.",
 ("250 MPa","This treats σ_max as the fully reversed limit.","endurance"),
 (f"{250/0.375:.0f} MPa","This drops the mean-stress term from the Goodman equation.","no-mean"),
 (f"{1/(0.625/250+0.375/600):.0f} MPa","This exchanges the amplitude and mean fractions.","swapped"))
b=math.log(300/200)/math.log(1e4/1e6)
q(4,"numerical",F,"Paper II A5","An S–N line passes through 300 MPa at 10⁴ cycles and 200 MPa at 10⁶ cycles (log–log). What is the Basquin exponent b in σ_a ∝ N^b?",
 f"{b:.3f}",f"On log–log axes the slope is the ratio of the log differences: b = log(300/200)/log(10⁴/10⁶) = {b:.3f}.",
 (f"{-b:.3f}","The exponent is negative, since stress falls with life.","sign"),
 (f"{1/b:.1f}","This divides the two logarithms the wrong way round.","inverted"),
 ("-0.167","This divides the one-third fall in stress by two decades without taking logarithms.","linear"))
q(4,"apply",F,"Paper II A5","At equal amplitude and mean stress, which design line is most conservative for a ductile steel?",
 "Soderberg","It joins σ_e to the yield strength, which lies below UTS, so it allows the least stress.",
 ("Goodman","Goodman ends at UTS, beyond yield.","goodman"),
 ("Gerber","Gerber is a parabola to UTS and the least conservative.","gerber"),
 ("Gerber and Goodman equally","The parabola lies above the straight Goodman line.","equal"))
q(5,"apply",F,"Paper II B7","Why can a tensile mean stress shorten fatigue life even when the amplitude is unchanged?",
 "It keeps cracks open for more of each cycle","A higher mean raises both the maximum and minimum stress, so the crack stays open for more of each cycle and grows further.",
 ("It raises the endurance limit of the steel","A tensile mean stress lowers the allowable amplitude instead.","raise-limit"),
 ("It changes the elastic modulus during cycling","Modulus is unaffected by mean stress.","modulus"),
 ("It removes all plastic strain at the crack tip","Plastic deformation at the crack tip does not disappear.","plastic"))
N1,N2=1e5,5e5
q(5,"numerical",F,"Paper II B7","Using Miner's rule, a part spends 4×10⁴ cycles at a stress with N = 1×10⁵. How many cycles remain at a second stress with N = 5×10⁵?",
 "3×10⁵ cycles","Miner adds life fractions: 4×10⁴/1×10⁵ = 0.4 is used, so the remaining fraction 0.6 of 5×10⁵ is 3×10⁵ cycles.",
 ("4.6×10⁵ cycles","This subtracts the used cycle count from the second life.","subtract-cycles"),
 ("2×10⁵ cycles","This applies the used fraction instead of the remaining one.","used-fraction"),
 ("6×10⁴ cycles","This applies the remaining fraction to the first life.","wrong-life"))
q(3,"concept",F,"Paper II B7","What distinguishes low-cycle from high-cycle fatigue?",
 "Low-cycle involves significant plastic strain each cycle","In low-cycle fatigue each cycle goes beyond yield, so life is short and is correlated with plastic strain amplitude.",
 ("Low-cycle only occurs at very low temperature","Temperature does not define the term.","temperature"),
 ("Low-cycle means the stress never changes sign","The stress can be reversed in either regime.","sign"),
 ("Low-cycle is measured with a slower machine only","Test speed does not define the regime.","speed"))
# ---------- creep (10: L1 1, L2 3, L3 4, L4 2, L5 1) 
q(1,"concept",C,"Paper II B8","What is creep?",
 "Time-dependent permanent strain under sustained load","Creep is strain that keeps growing with time while the stress is held, and it matters mainly at high homologous temperature.",
 ("Cracking caused by repeated loading cycles","Damage from repeated loading cycles is fatigue, not creep.","fatigue"),
 ("Recovery of strain after the load is removed","That is elastic or anelastic recovery.","recovery"),
 ("Instant yielding when the load is applied","Creep builds up with time and is not an instant response.","instant"))
q(2,"concept",C,"Paper II B8","Above what homologous temperature does creep usually become significant in metals?",
 "About 0.4 T_m","Above roughly 0.4 of the absolute melting temperature, diffusion is fast enough for dislocations to climb and creep to matter.",
 ("About 0.05 T_m","Atomic diffusion is far too slow that close to absolute zero.","too-low"),
 ("About 0.95 T_m","Creep is already important far below the melting point.","too-high"),
 ("Only at exactly T_m","Creep occurs in the solid, well below the melting temperature.","melting"))
q(2,"concept",C,"Paper II B8","In which creep stage is the strain rate nearly constant?",
 "Secondary","In the secondary stage work hardening and thermal recovery balance, so the creep rate settles at its minimum, nearly constant value.",
 ("Primary","The rate falls during primary creep as hardening dominates.","primary"),
 ("Tertiary","The rate rises during tertiary creep toward rupture.","tertiary"),
 ("Elastic","The initial elastic strain is instantaneous.","elastic"))
q(2,"apply",C,"Paper II B8","Which microstructure best resists diffusional creep in a turbine blade?",
 "A single crystal without grain boundaries","Grain boundaries act as fast diffusion paths and sliding surfaces, so a single crystal removes both sources of creep strain.",
 ("A very fine equiaxed grain structure","Fine grains add boundary area and speed up diffusional creep.","fine-grain"),
 ("A heavily cold-worked fibrous structure","Stored work recovers and speeds creep at high temperature.","cold-work"),
 ("A porous structure with many voids","Voids reduce the load-bearing section and speed up rupture.","pores"))
Q=8.314*math.log(15)/(1/873-1/923)
q(3,"numerical",C,"Paper II C3","Steady creep rate is 1.0×10⁻⁸ s⁻¹ at 873 K and 1.5×10⁻⁷ s⁻¹ at 923 K at equal stress. What is the activation energy?",
 f"{Q/1000:.0f} kJ/mol",f"Divide the Arrhenius law at the two temperatures and solve: Q = R ln(15)/(1/873 − 1/923), which gives {Q/1000:.0f} kJ/mol.",
 (f"{Q/1000/math.log(15)*math.log10(15):.0f} kJ/mol","This uses log base 10 without the factor 2.303.","log10"),
 (f"{8.314*math.log(15)/(1/600-1/650)/1000:.0f} kJ/mol","This puts Celsius temperatures into the Arrhenius law, which needs kelvin.","celsius"),
 (f"{Q/2000:.0f} kJ/mol","This halves the result as if the law had Q/2RT.","half"))
Qv=Q; r3=1.5e-7*math.exp(Qv/8.314*(1/923-1/973))
q(4,"numerical",C,"Paper II C3",f"With Q ≈ {Q/1000:.0f} kJ/mol and a rate of 1.5×10⁻⁷ s⁻¹ at 923 K, about how long does 1% steady creep take at 973 K?",
 f"About {0.01/r3/3600:.1f} h",f"Extrapolate with Arrhenius: the rate at 973 K is {r3:.2e} s⁻¹, so the time is 0.01/rate = {0.01/r3:.0f} s.",
 (f"About {0.01/1.5e-7/3600:.1f} h","This uses the rate at 923 K.","wrong-temp"),
 (f"About {1/r3/3600:.0f} h","This uses a strain of 1 instead of 0.01.","percent"),
 (f"About {0.01/r3/60:.0f} h","This converts seconds to hours with only one factor of 60.","unit"))
q(3,"apply",C,"Paper II A6","The Larson–Miller parameter T(C + log t_r) is used mainly to do what?",
 "Predict long rupture times from short tests at higher temperature","The parameter trades temperature against time at a given stress, so short hot tests can be extrapolated to long service lives.",
 ("Find the elastic modulus at high temperature","The parameter deals with rupture life and gives no modulus.","modulus"),
 ("Measure hardness during the creep test","It is not a hardness measure.","hardness"),
 ("Count the number of fatigue cycles to failure","It concerns time at constant load.","fatigue"))
P1=900*(20+math.log10(1000))
q(4,"numerical",C,"Paper II A6","An alloy ruptures in 1000 h at 900 K, with C = 20. At the same stress, what is its life at 950 K?",
 f"About {10**(P1/950-20):.0f} h",f"Equal stress means equal parameter: P = 900×(20+3) = 20700, so at 950 K log t = 20700/950 − 20 = {P1/950-20:.2f}.",
 (f"About {1000*900/950:.0f} h","This scales life inversely with temperature.","linear"),
 ("About 1000 h","This assumes life is independent of temperature.","no-effect"),
 (f"About {10**(P1/950-20)*24:.0f} h","This multiplies by 24, although the parameter already uses hours.","unit"))
q(3,"apply",C,"Paper II B8","At high stress and intermediate temperature, which mechanism usually dominates creep?",
 "Dislocation climb and glide","Dislocations glide and then climb past obstacles with the help of diffusion, which gives a strongly stress-dependent power law.",
 ("Diffusional flow of vacancies alone","Diffusional flow dominates at low stress.","diffusional"),
 ("Elastic stretching of bonds","Elastic strain is not time dependent.","elastic"),
 ("Mechanical twinning at constant load","Twinning is not the usual creep mechanism.","twinning"))
q(5,"apply",C,"Paper II B8","At low stress and very high temperature, how do creep rate and grain size usually relate for diffusional creep?",
 "Finer grains creep faster, since diffusion paths are shorter","Vacancies travel a distance set by the grain size, so Nabarro–Herring creep scales with d⁻² and Coble creep with d⁻³.",
 ("Coarser grains creep faster, since diffusion paths are longer","Longer diffusion paths slow the vacancy flux rather than raising it.","reversed"),
 ("Grain size has no effect, since only temperature matters","Diffusional creep depends strongly on grain size.","no-effect"),
 ("Finer grains creep slower, as Hall–Petch always applies","Hall–Petch describes low-temperature yield strength, not creep rate.","hall-petch"))

q(3,"apply",C,"Paper II B8","In a constant-load tensile creep test, why does the strain rate speed up in the tertiary stage?",
 "The effective stress rises as necking and voids reduce the section","The load is fixed, so any loss of load-bearing area from necking or internal voids raises the true stress and accelerates creep.",
 ("The specimen temperature falls steadily as it gets longer","The furnace holds the temperature constant, and cooling would slow creep.","temperature"),
 ("Work hardening becomes much stronger than recovery","Dominant hardening would slow the rate, as in primary creep.","hardening"),
 ("The elastic modulus drops to zero just before rupture","Elastic modulus does not control the creep rate or vanish.","modulus"))
