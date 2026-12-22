from common import q
import math
M="Specimens and procedure"; S="Stress and strain measures"; C="Curve and properties"; N="Necking and hardening"; D="Ductility and fracture"; X="Compression testing"

# --- specimens and procedure
q(1,"concept",M,"Paper II B3","Why does a standard tensile specimen have a reduced gauge section with fillets?",
 "To make failure occur in a region of known, uniform stress",
 "The smaller section carries the highest stress, and smooth fillets keep grip effects and stress concentration away from it.",
 ("To lower the load needed so that any small machine can test it","Load reduction is not the reason; the aim is control of where and how it fails.","load-reduction"),
 ("To let the specimen barrel evenly while it is being pulled","Barrelling is a compression effect caused by platen friction.","barrelling-tension"),
 ("To increase the stress at the grips so that they hold firmly","The design does the opposite and lowers stress at the gripped ends.","grip-stress"))
q(1,"concept",M,"Paper II B3","In a tensile test, what does an extensometer measure?",
 "The change in gauge length of the specimen","It clips onto the gauge section, so grip slip and machine deflection are excluded from the reading.",
 ("The load carried by the specimen","The load cell measures force, not the extensometer.","load-cell"),
 ("The travel of the machine crosshead","Crosshead travel includes machine and grip deflection, which an extensometer avoids.","crosshead"),
 ("The temperature of the gauge section","Temperature is measured by a thermocouple, not an extensometer.","thermocouple"))
q(2,"apply",M,"Paper III A7","Strain is computed from crosshead movement instead of an extensometer. How is the apparent Young's modulus affected?",
 "It comes out lower than the true value","Machine and grip deflection add to the measured displacement, so strain is overstated and σ/ε is understated.",
 ("It comes out higher than the true value","Extra displacement raises the strain, which lowers the slope.","sign"),
 ("It is unaffected, since load is measured correctly","The load is right but the strain is wrong, so the ratio is wrong.","load-only"),
 ("It is unaffected until the specimen starts to yield","Compliance acts from the first load, in the elastic range itself.","elastic-exempt"))
A,L,E,k=math.pi*5**2,50.0,200e3,100e3
kspec=E*A/L; Eapp=E/(1+kspec/k)
q(5,"numerical",M,"Paper III A7",f"A steel specimen (10 mm diameter, 50 mm long, E = 200 GPa) is tested in a machine of stiffness 100 kN/mm, using crosshead displacement. What apparent modulus is obtained?",
 f"{Eapp/1e3:.0f} GPa",f"The crosshead sees specimen and machine stretch together. Specimen stiffness $AE/L={kspec/1e3:.0f}$ kN/mm. Springs in series add compliance: $E_{{app}}=E/(1+k_s/k_m)$.",
 (f"{E*(k/kspec)/1e3:.0f} GPa","This scales E by the stiffness ratio alone and drops the specimen's own compliance.","machine-only"),
 (f"{E/(1+k/kspec)/1e3:.0f} GPa","This inverts the stiffness ratio in the series formula.","inverted-ratio"),
 ("200 GPa","This assumes the machine does not deflect at all.","rigid-machine"))
q(3,"apply",M,"Paper II B3","Two specimens of one ductile steel with equal diameter but gauge lengths 25 mm and 100 mm are broken. How do the elongations compare?",
 "The 25 mm gauge length gives the larger percentage elongation",
 "Necking adds a fixed local extension. Spread over a shorter gauge length, it is a larger percentage.",
 ("The 100 mm gauge length gives the larger percentage elongation","The longer length dilutes the local neck extension, lowering the percentage.","reversed"),
 ("Both give the same percentage since the material is the same","Only uniform strain is independent of length; neck strain is not.","material-only"),
 ("Both give the same extension in millimetres at fracture","The longer length has much more uniform extension, so totals differ.","same-extension"))
q(4,"numerical",M,"Paper II A7","A specimen follows Barba's law e = e_u + β√A₀/L₀ with e_u = 0.18, β = 1.2 and A₀ = 100 mm². What is the elongation for L₀ = 50 mm?",
 f"{(0.18+1.2*10/50)*100:.0f}%",f"Substitute into Barba's law: $\\sqrt{{A_0}}=10$ mm, so the elongation is the uniform part plus the neck part, $e=0.18+1.2\\times10/50={0.18+1.2*10/50:.2f}$.",
 ("18%","This keeps only the uniform part and ignores the necking term.","uniform-only"),
 (f"{1.2*10/50*100:.0f}%","This is the necking term alone, without the uniform strain.","neck-only"),
 (f"{(0.18+1.2*10/100)*100:.0f}%","This uses a gauge length of 100 mm instead of 50 mm.","gauge-slip"))
q(2,"concept",M,"Paper II B3","What does a standard such as ASTM E8 chiefly fix for tension testing?",
 "Specimen geometry and test procedure, so that results can be compared",
 "Elongation and yield depend on shape and rate, so both are standardised.",
 ("The minimum strength each alloy must reach before sale","Material acceptance values are set by material specifications, not the test method.","spec-vs-method"),
 ("The alloy composition that may be tested in the machine","The method applies to metals of many compositions.","composition"),
 ("The make of testing machine that every laboratory must buy","Machines must meet accuracy classes; no make is prescribed.","equipment-brand"))
# --- stress and strain measures
q(1,"concept",S,"Paper I A1","How is engineering stress defined?",
 "Load divided by the original cross-sectional area","Engineering stress refers every load to the undeformed area A₀, however much the section later changes.",
 ("Load divided by the current cross-sectional area","That is true stress, which follows the changing area.","true-stress"),
 ("Load divided by the area of the neck after fracture","That is used for true fracture stress only.","fracture-area"),
 ("Load multiplied by the original gauge length","This has units of energy, not stress.","energy-units"))
q(2,"numerical",S,"Paper I C3","A rod of 10 mm diameter carries 23.56 kN in tension. What is the engineering stress?",
 f"{23560/(math.pi*25):.0f} MPa",f"The original area is $A_0=\\pi d^2/4=78.5$ mm², so the engineering stress is σ = 23560/78.5 = {23560/(math.pi*25):.0f} MPa.",
 (f"{23560/(math.pi*100):.0f} MPa","This uses the diameter as the radius, making the area four times too big.","diameter-as-radius"),
 (f"{23560/100:.0f} MPa","This takes the area as d², a square section.","square-area"),
 (f"{23560/(math.pi*10):.0f} MPa","This divides by the circumference instead of the area.","circumference"))
q(2,"numerical",S,"Paper I A1","A gauge length stretches from 100 mm to 125 mm. What is the true strain?",
 f"{math.log(1.25):.3f}",f"True strain uses the natural log of the length ratio: $\\varepsilon=\\ln(L/L_0)=\\ln 1.25={math.log(1.25):.3f}$, slightly below the engineering strain.",
 ("0.250","This is the engineering strain ΔL/L₀.","engineering"),
 ("0.200","This divides the extension by the final length.","final-length"),
 (f"{math.log10(1.25):.3f}","This uses log base 10 in place of the natural log.","log10"))
q(3,"numerical",S,"Paper I A1","A bar is stretched from 100 to 110 mm and then to 121 mm. What is the sum of the two true strains and how does it compare with the direct value?",
 f"{2*math.log(1.1):.3f}, equal to the direct value",f"Each step is measured against the current length, so the strains add: $\\ln1.1+\\ln1.1=\\ln1.21={math.log(1.21):.3f}$. This is exactly ln(121/100), the value for a single direct stretch.",
 ("0.200, less than the direct value of 0.210","These are engineering strains, which do not add.","engineering-additive"),
 (f"{2*math.log(1.1):.3f}, less than the direct value","The sum of logarithms equals the logarithm of the product exactly.","not-additive"),
 (f"0.210, equal to the direct value","0.21 is the engineering strain of the whole stretch.","engineering"))
q(3,"numerical",S,"Paper I A2","At an engineering strain of 0.20 before necking, the engineering stress is 400 MPa. What is the true stress?",
 "480 MPa","Volume is constant during uniform plastic flow, so the area is $A_0/(1+e)$ and $\\sigma_T=\\sigma_e(1+e)=400\\times1.2=480$ MPa.",
 ("333 MPa","This divides by (1 + e), which would mean the area grows.","inverted"),
 ("576 MPa","This applies the factor (1 + e) twice.","double"),
 ("400 MPa","This ignores the reduction of area during stretching.","no-correction"))
q(3,"concept",S,"Paper I A2","Why does the relation σ_T = σ_e(1 + e) fail after necking begins?",
 "Strain is no longer uniform along the gauge length",
 "The relation uses $A=A_0/(1+e)$, an average. In a neck the local area is much smaller, so it must be measured.",
 ("Volume is no longer conserved once a neck has formed","Plastic flow still conserves volume; the average strain stops describing the neck.","volume-lost"),
 ("The material stops strain hardening once the load peaks","True stress keeps rising in the neck.","hardening-stops"),
 ("The load cell can no longer read a falling load accurately","Falling loads are measured without difficulty.","instrument"))
q(4,"numerical",S,"Paper II D2","A 12.5 mm bar breaks at 41 kN with a neck diameter of 8.0 mm. What is the true fracture stress (ignore the Bridgman correction)?",
 f"{41000/(math.pi*16):.0f} MPa",f"True stress is load over the actual area, so use the neck area $\\pi(8)^2/4=50.3$ mm²: 41000/50.3 = {41000/(math.pi*16):.0f} MPa.",
 (f"{41000/(math.pi*12.5**2/4):.0f} MPa","This uses the original area and gives the engineering fracture stress.","original-area"),
 (f"{41000/(math.pi*64):.0f} MPa","This takes the neck diameter as the radius.","diameter-as-radius"),
 (f"{41000/64:.0f} MPa","This divides by d² as if the section were square.","square-area"))
ef=math.log(1/(1-(1-(8/12.5)**2)))
q(3,"numerical",S,"Paper II D2","A 12.5 mm diameter bar necks to 8.0 mm at fracture. What is the true fracture strain?",
 f"{ef:.2f}",f"True fracture strain comes from the ratio of original to neck area, and area goes as diameter squared: $\\varepsilon_f=\\ln(A_0/A_f)=2\\ln(12.5/8)={ef:.2f}$.",
 (f"{ef/2:.2f}","This takes the log of the diameter ratio without the factor of two.","missing-square"),
 (f"{1-(8/12.5)**2:.2f}","This is the reduction of area, not the true strain.","ra-as-strain"),
 (f"{12.5/8-1:.2f}","This is an engineering-style diameter change.","diameter-engineering"))
q(5,"apply",S,"Paper I A3","A cylinder is compressed to half its height, and a rod is stretched to double its length. How do the true strains compare?",
 "Equal in size and opposite in sign","$\\ln(1/2)=-0.693$ and $\\ln 2=+0.693$; engineering strains are −0.5 and +1.0 and hide this symmetry.",
 ("The stretched rod has twice the size of strain","That compares engineering strains, −0.5 and +1.0.","engineering"),
 ("The compressed cylinder has the larger size of strain","The logarithms are equal in magnitude.","compression-larger"),
 ("Equal in size and both positive in sign","A shorter final length gives a negative logarithm.","sign-lost"))
# --- curve and properties
q(1,"concept",C,"Paper III B4","What does the slope of the initial linear part of a stress–strain curve give?",
 "Young's modulus","In the linear elastic range Hooke's law gives σ = Eε, so the slope of the line is E.",
 ("Yield strength","Yield strength is a stress value at which plasticity starts.","slope-vs-stress"),
 ("Toughness","Toughness is an area under the curve.","area-vs-slope"),
 ("Strain-hardening exponent","The exponent describes the plastic part of the curve.","plastic-part"))
q(1,"concept",C,"Paper III B4","What is the ultimate tensile strength?",
 "The maximum engineering stress on the curve","It is the highest load the specimen carries, divided by the original cross-sectional area.",
 ("The stress at which the specimen breaks","The breaking stress is usually below the peak on an engineering curve.","fracture-stress"),
 ("The stress where permanent strain starts","That is the elastic limit or yield strength.","yield"),
 ("The maximum true stress on the curve","True stress keeps rising to fracture and is not called UTS.","true-curve"))
q(2,"concept",C,"Paper II B4","How is yield strength defined for a metal without a sharp yield point?",
 "Stress at a 0.2% permanent strain offset","Draw a line parallel to the elastic slope from a strain of 0.002; where it cuts the curve is the offset yield stress.",
 ("Stress at a total strain of 0.2%","The offset is permanent strain; total strain also includes the elastic part.","total-strain"),
 ("Stress at the peak of the curve","That is the ultimate tensile strength.","uts"),
 ("Stress at half the ultimate strength","No standard defines yield as a fixed fraction of UTS.","fraction"))
q(2,"concept",C,"Paper II B4","Which lists the usual order, from lowest stress upwards?",
 "Proportional limit, elastic limit, offset yield strength",
 "Linearity ends first, then full recovery ends, and the 0.2% offset needs a measurable permanent strain beyond both.",
 ("Elastic limit, proportional limit, offset yield strength","Some non-linear elastic strain usually follows the end of linearity.","elastic-before-prop"),
 ("Offset yield strength, elastic limit, proportional limit","The offset value needs the most permanent strain and is highest.","reversed"),
 ("Proportional limit, offset yield strength, elastic limit","Permanent set of 0.2% lies well beyond the elastic limit.","yield-before-elastic"))
q(3,"concept",C,"Paper II B4","What causes the sharp yield point and Lüders bands in low-carbon steel?",
 "Solute atoms pin dislocations until a higher stress frees them",
 "Carbon and nitrogen atmospheres lock dislocations. Once freed or multiplied they move at a lower stress, spreading as bands.",
 ("Large grains break up suddenly into much finer grains","Grain size does not change suddenly at yield.","grain-breakup"),
 ("The steel changes from BCC to FCC when the load peaks","No phase change occurs at yielding in this test.","phase-change"),
 ("The machine grips slip and then re-engage on the specimen","The effect is a material property seen with good gripping too.","grip-slip"))
q(3,"data",C,"Paper I C3","A 0.2% offset construction uses E = 200 GPa and the curve is met at σ = 300 MPa. What is the total strain there?",
 f"{(300/200000+0.002):.4f}",f"At the offset point the total strain is the elastic part plus the permanent part = 300/200000 + 0.002 = {300/200000+0.002:.4f}.",
 ("0.0020","This is only the permanent part of the strain.","plastic-only"),
 ("0.0015","This is only the elastic part, σ/E.","elastic-only"),
 ("0.0005","This subtracts the elastic strain from the offset.","sign"))
q(3,"numerical",C,"Paper III B4","A specimen at 300 MPa is well inside the elastic range with E = 75 GPa and ν = 0.33. What is the lateral strain?",
 f"{-0.33*300/75000:.5f}",f"Within the elastic range the axial strain is 300/75000 = 0.004, and Poisson contraction gives a lateral strain of $-\\nu\\varepsilon={-0.33*0.004:.5f}$.",
 (f"{0.33*0.004:.5f}","The sign is wrong; the bar contracts sideways in tension.","sign"),
 ("-0.00400","This takes the lateral strain equal to the axial strain.","no-poisson"),
 (f"{-0.004/0.33:.5f}","This divides by ν instead of multiplying.","divide"))
q(4,"numerical",C,"Paper II A8","A metal has E = 200 GPa and ν = 0.30. What are its shear and bulk moduli?",
 f"G = {200/2.6:.1f} GPa, K = {200/1.2:.0f} GPa","For an isotropic solid the shear modulus is $G=E/2(1+\\nu)$ and the bulk modulus is $K=E/3(1-2\\nu)$; substitute E = 200 GPa and ν = 0.30.",
 (f"G = {200/1.2:.0f} GPa, K = {200/2.6:.1f} GPa","The two values are assigned to the wrong moduli.","swapped"),
 (f"G = {200/1.4:.1f} GPa, K = {200/1.2:.0f} GPa","G here uses 2(1 − ν) in place of 2(1 + ν).","g-formula"),
 (f"G = {200/2.6:.1f} GPa, K = {200/2.1:.1f} GPa","K uses 3(1 − ν) in place of 3(1 − 2ν).","k-formula"))
q(4,"apply",C,"Paper II A8","What would a Poisson's ratio of exactly 0.5 imply for an isotropic elastic solid?",
 "Its volume does not change under stress","At ν = 0.5 the bulk modulus $K=E/3(1-2\\nu)$ becomes infinite, so no hydrostatic stress can change the volume.",
 ("Its shear modulus becomes infinitely large","$G=E/3$ at ν = 0.5, which is finite.","g-infinite"),
 ("Its sideways strain equals its axial strain","Lateral strain is half the axial strain, with opposite sign.","lateral-equal"),
 ("Its Young's modulus falls to zero under load","E is independent here and stays finite.","e-zero"))
# --- necking and hardening
q(1,"concept",N,"Paper I A4","What happens at the maximum load in a tensile test on a ductile metal?",
 "Deformation concentrates into a neck","Beyond the maximum load, work hardening can no longer make up for the local loss of area.",
 ("The specimen fractures into two pieces","A ductile metal stretches further after the peak before breaking.","fracture-at-peak"),
 ("Plastic deformation begins for the first time","Plasticity started at yield, well before.","yield-at-peak"),
 ("The metal stops work hardening altogether","It still hardens; hardening just no longer compensates.","hardening-stops"))
q(2,"concept",N,"Paper I A4","What is the Considère condition for necking, in true quantities?",
 "dσ/dε = σ","At maximum load dP = 0, and with constant volume this gives a hardening rate dσ/dε equal to the flow stress.",
 ("dσ/dε = E","The elastic modulus plays no part in plastic instability.","modulus"),
 ("dσ/dε = 0","True stress is still rising when necking starts.","engineering-curve-rule"),
 ("dσ/dε = σ/2","The factor of one half does not arise for uniaxial tension.","half"))
q(2,"numerical",N,"Paper I A4","A metal obeys σ = Kεⁿ with n = 0.22. At what true strain does it neck?",
 "0.22","Applying the Considère condition dσ/dε = σ to the Hollomon law gives a necking true strain ε = n.",
 (f"{math.exp(.22)-1:.3f}","This is the engineering strain at necking.","engineering"),
 ("0.11","This halves n, which no instability condition requires.","half"),
 (f"{1/0.22:.2f}","This takes the reciprocal of the strain-hardening exponent.","inverse"))
n,K=0.25,600
q(4,"numerical",N,"Paper I A4","For σ = 600ε^0.25 MPa (true values), what is the engineering UTS?",
 f"{K*(n/math.e)**n:.0f} MPa",f"Combining necking at ε = n with constant volume gives $\\sigma_{{UTS}}=K(n/e)^n$; equivalently true stress {K*n**n:.0f} MPa divided by $e^n$.",
 (f"{K*n**n:.0f} MPa","This is the true stress at necking, not the engineering value.","true-stress"),
 (f"{K*n**n/(1+n):.0f} MPa","This divides by (1 + n), treating true strain as engineering strain.","strain-mix"),
 (f"{K*n:.0f} MPa","This multiplies K by the exponent.","linear"))
q(4,"numerical",N,"Paper III C2","Flow data give true stress 437 MPa at true strain 0.049 and 522 MPa at 0.140. Estimate n in σ = Kεⁿ.",
 f"{math.log(522/437)/math.log(.14/.049):.2f}",f"Taking logs of σ = Kεⁿ at both points and subtracting gives $n=\\ln(522/437)/\\ln(0.140/0.049)={math.log(522/437)/math.log(.14/.049):.2f}$.",
 (f"{math.log(.14/.049)/math.log(522/437):.2f}","This divides the two logarithms the wrong way round.","inverted"),
 (f"{(522-437)/437:.2f}","This uses the fractional stress rise alone.","stress-only"),
 (f"{(522/437-1)/(.14/.049-1):.2f}","This uses ratios of differences instead of logarithms.","linear-fit"))
q(5,"apply",N,"Paper III A6","A metal follows the Voce law σ = σs − (σs − σ0)exp(−ε/εc) with σ0 = 200, σs = 600 MPa and εc = 0.5. What is the true stress at necking?",
 "400 MPa","Differentiate the Voce law and set it equal to the stress (Considère): $(\\sigma_s-\\sigma)/\\varepsilon_c=\\sigma$, so $\\sigma=\\sigma_s/(1+\\varepsilon_c)=400$ MPa.",
 ("600 MPa","This is the saturation stress, approached only at large strain.","saturation"),
 ("200 MPa","This is the initial flow stress at zero plastic strain.","initial"),
 ("300 MPa","This divides σs by 1/εc = 2, omitting the added one.","missing-one"))
q(3,"concept",N,"Paper I B2","Why does strain hardening raise strength but reduce remaining ductility?",
 "Dislocations multiply and obstruct one another",
 "A denser tangle needs more stress to move and leaves less capacity to harden before instability.",
 ("Grains grow larger and weaken the boundaries","Cold deformation elongates grains but does not grow them.","grain-growth"),
 ("Atomic bonds become stiffer, raising the modulus","Modulus barely changes with cold work.","modulus-rises"),
 ("Vacancies vanish, so atoms can no longer move","Deformation creates vacancies; slip is by dislocations.","vacancy"))
q(3,"apply",N,"Paper I A4","Two sheets have n = 0.10 and n = 0.45 and are otherwise alike. Which stretches more uniformly before necking?",
 "The sheet with n = 0.45","The uniform true strain equals n, so a higher strain-hardening exponent delays localisation of strain.",
 ("The sheet with n = 0.10","A lower hardening rate lets necking start earlier.","reversed"),
 ("Both, since yield strength sets necking","Necking depends on the hardening rate relative to stress.","yield-controls"),
 ("Neither, since uniform strain is fixed by E","Elastic modulus does not control plastic instability.","modulus-controls"))
q(4,"apply",N,"Paper I A4","A metal obeying σ = Kεⁿ with n = 0.30 has already been cold worked to a true strain of 0.20. What further true uniform strain can it take in tension?",
 "0.10","The necking condition applies to total strain: $\\varepsilon_{total}=n$, so 0.30 − 0.20 = 0.10.",
 ("0.30","This ignores the hardening already used up.","ignore-history"),
 ("0.50","This adds the prior strain instead of subtracting.","add"),
 ("zero","Necking is immediate only if the prior strain reaches n.","all-used"))
q(5,"apply",N,"Paper III B5","Why is a Bridgman correction applied to true stress in a neck?",
 "The neck develops a triaxial stress state that raises the axial stress",
 "Curvature produces radial and hoop tension, so the mean axial stress exceeds the true flow stress.",
 ("The neck cools down and becomes stronger than the rest","Deformation heats the neck slightly if anything.","thermal"),
 ("Volume increases sharply once voids begin to form in it","The correction is geometric and stress-state based.","volume"),
 ("The extensometer is removed before the neck has formed","The correction concerns stress state, not strain gauging.","instrument"))
# --- ductility and fracture
q(1,"concept",D,"Paper II A7","Which two quantities are the usual measures of ductility from a tensile test?",
 "Percentage elongation and reduction of area","Both describe how much permanent deformation the specimen has undergone by the time it fractures.",
 ("Yield strength and ultimate strength","These are strengths, measures of stress.","strength"),
 ("Young's modulus and Poisson's ratio","These are elastic constants and describe no permanent deformation.","elastic"),
 ("Resilience and hardness","Neither measures how far a metal stretches before breaking.","other"))
q(2,"numerical",D,"Paper II D2","A 50 mm gauge length measures 62.5 mm after fracture. What is the percentage elongation?",
 "25%","Elongation is extension over original gauge length: (62.5 − 50)/50 × 100 = 25%.",
 ("20%","This divides the extension by the final length.","final-length"),
 ("125%","This reports the final length as a percentage of the original.","ratio"),
 ("12.5%","This takes the extension in millimetres as the percentage.","mm-as-percent"))
q(2,"numerical",D,"Paper II D2","A 12.5 mm diameter bar has a neck diameter of 8.0 mm after fracture. What is the reduction of area?",
 f"{(1-(8/12.5)**2)*100:.0f}%",f"Reduction of area compares areas, which go as diameter squared: RA = 1 − (8.0/12.5)² = {(1-(8/12.5)**2)*100:.0f}%.",
 (f"{(1-8/12.5)*100:.0f}%","This uses diameters instead of areas.","diameter-ratio"),
 (f"{(8/12.5)**2*100:.0f}%","This is the remaining area, not the reduction.","remaining"),
 (f"{((12.5/8)**2-1)*100:.0f}%","This divides the change by the final area.","final-area"))
q(3,"concept",D,"Paper II A7","Why is reduction of area often preferred to elongation as a measure of local ductility?",
 "It does not depend on the gauge length chosen",
 "It is measured at the neck itself, while elongation averages neck and uniform strain over the gauge.",
 ("It is measured before the specimen begins to neck","It is measured after fracture at the neck.","before-neck"),
 ("It is unaffected by inclusions and other defects","Reduction of area is quite sensitive to inclusions.","defect-free"),
 ("It can be found without breaking the specimen","The neck must be measured on the fractured specimen.","nondestructive"))
q(3,"concept",D,"Paper III B5","In a cup-and-cone fracture, where does failure begin?",
 "By voids at the centre of the neck","Triaxial tension is highest on the axis, so voids nucleate there, grow and join; the outer rim finally shears at 45°.",
 ("By a shear crack at the outer surface","The slanted shear lip is the last part to form.","surface-first"),
 ("By cleavage across the whole section at once","Cleavage is a brittle mode without a cup shape.","cleavage"),
 ("By slip bands at the grip shoulders","Failure is in the neck of the gauge section.","grips"))
q(3,"data",D,"Paper III B6","A round bar breaks with a flat surface normal to the axis and no visible neck. What does this indicate?",
 "Brittle fracture governed by the maximum tensile stress","Little plastic flow occurred and the crack ran on the plane of greatest normal stress.",
 ("Ductile fracture governed by the maximum shear stress","Ductile failure shows necking and 45° shear lips.","ductile"),
 ("Creep rupture from slow flow at high temperature","Nothing in the observation suggests time or temperature effects.","creep"),
 ("Buckling of a slender member under axial load","Buckling needs a compressive load and gives no fracture surface.","buckling"))
q(4,"apply",D,"Paper I A5","For which material is toughness ≈ σ_u × ε_f the best estimate?",
 "A nearly perfectly plastic metal","Its stress–strain curve is close to a rectangle of height σ_u and width ε_f, so the product is the area.",
 ("A linear elastic brittle solid","Its curve is a triangle, so the product is about twice the area.","triangle"),
 ("A strongly hardening metal","Much of its curve lies well below σ_u, so the product overestimates.","hardening"),
 ("A polymer that yields then draws down","A large load drop after yield leaves the rectangle poorly filled.","draw"))
q(4,"numerical",D,"Paper I A5","A brittle solid is linear to fracture at 300 MPa with E = 100 GPa. What is its toughness?",
 f"{300**2/(2*100000)*1000:.0f} kJ/m³","A linear curve to fracture encloses a triangle, so the energy per volume is $\\sigma_f^2/2E=(300)^2/(2\\times10^5)$ MJ/m³ = 0.45 MJ/m³.",
 (f"{300**2/100000*1000:.0f} kJ/m³","This uses the rectangle and misses the factor of one half.","missing-half"),
 (f"{300**2/(4*100000)*1000:.0f} kJ/m³","This applies the triangle factor of one half twice.","double-half"),
 ("3 kJ/m³","This quotes the fracture strain figure as an energy.","strain-as-energy"))
q(5,"apply",D,"Paper III B6","Why does a brittle material such as cast iron resist compression far better than tension?",
 "Compression closes its flaws, while tension opens them",
 "Graphite flakes and cracks concentrate tensile stress; under compression their faces bear on each other and need far higher load to grow.",
 ("Its modulus in compression is many times the tensile value","Elastic modulus is similar in both senses.","modulus"),
 ("Its dislocations move only when the stress is tensile","Slip responds to shear, which acts in both cases.","dislocation"),
 ("Its density rises in compression and seals in new bonds","Density changes are negligible at these stress levels.","density"))
# --- compression
q(1,"concept",X,"Paper I B3","What causes barrelling in a compression test?",
 "Friction between the platens and the specimen ends","Friction holds the end faces back from spreading outward while the mid-height is free to bulge.",
 ("Heating of the middle of the specimen by the load","Barrelling occurs even in slow, cool tests.","thermal"),
 ("A lower yield strength at the middle of the specimen","Even a perfectly uniform specimen barrels if friction acts.","inhomogeneity"),
 ("Elastic buckling of the specimen under axial load","Buckling is a sideways bend of a slender piece.","buckling"))
q(2,"apply",X,"Paper I B3","Why is a very long, slender specimen unsuitable for a compression test?",
 "It tends to buckle before the material property is measured","A slender column bends sideways by buckling, which is set by geometry and stiffness rather than by compressive strength.",
 ("It barrels far more than a short specimen at equal strain","Friction effects are relatively smaller in long specimens.","barrel"),
 ("It cannot be loaded without a neck forming at mid-height","Necking is a tensile instability and does not occur here.","neck"),
 ("It needs a much larger load than a short one of equal area","Load depends on stress and area, not height.","load"))
q(3,"concept",X,"Paper I A3","For the same true strain, how does true stress compare with engineering stress in compression?",
 "True stress is smaller in magnitude","The area grows during compression, so dividing by the current area gives a smaller number.",
 ("True stress is larger in magnitude","That is the tension case, where area shrinks.","tension-rule"),
 ("The two are exactly equal in magnitude","They are equal only if area is unchanged.","no-change"),
 ("True stress changes sign relative to it","Both are compressive and have the same sign.","sign"))
h0,h,P,A0=30,15,120e3,314
q(4,"numerical",X,"Paper I A3","A cylinder of area 314 mm² and height 30 mm is compressed to 15 mm by 120 kN. Assuming constant volume and no barrelling, what is the true stress?",
 f"{P/(A0*h0/h):.0f} MPa",f"Constant volume gives a current area $A_0h_0/h=628$ mm², so the true stress is 120000/628 = {P/628:.0f} MPa.",
 (f"{P/A0:.0f} MPa","This divides by the original area, giving engineering stress.","original-area"),
 (f"{P/(A0/2):.0f} MPa","This halves the area as if it shrank like a tension bar.","area-shrinks"),
 (f"{P/(A0*4):.0f} MPa","This squares the height ratio for the area.","ratio-squared"))
q(4,"apply",X,"Paper III A4","Which specimen and lubrication change lowers the friction-hill rise in mean pressure?",
 "A smaller diameter to height ratio with better lubrication",
 "Mean pressure is about $\\sigma_0(1+2\\mu a/3h)$, so lower μ and lower a/h both help.",
 ("A larger diameter to height ratio with better lubrication","A larger a/h raises the friction term.","ratio-up"),
 ("A smaller diameter to height ratio with rough platens","Higher friction raises the mean pressure rather than lowering it.","friction-up"),
 ("A larger diameter to height ratio with rough platens","Both changes raise the friction hill.","both-wrong"))
mu,a,hh=0.15,10,15
q(5,"numerical",X,"Paper III A4","A disc of radius 10 mm and height 15 mm with flow stress 300 MPa is compressed with μ = 0.15. Using p_avg ≈ σ₀(1 + 2μa/3h), find the mean pressure.",
 f"{300*(1+2*mu*a/(3*hh)):.0f} MPa",f"The friction term is $2\\mu a/3h=3/45=0.0667$, so the mean pressure is p = 300×1.0667 = {300*(1+2*mu*a/(3*hh)):.0f} MPa.",
 (f"{300*(1+2*mu*a/hh):.0f} MPa","This omits the factor 3 in the denominator.","missing-three"),
 (f"{300*(1+2*mu*20/(3*hh)):.0f} MPa","This uses the diameter in place of the radius.","diameter"),
 ("300 MPa","This ignores friction at the platens altogether.","frictionless"))
q(3,"apply",X,"Paper I B3","In a barrelled ductile cylinder, where do cracks usually start?",
 "On the bulged side surface","Bulging stretches the outer surface in the hoop direction, a tensile stress that opens cracks.",
 ("At the centre of the end faces","The ends are held by friction in a near-static zone under compression.","dead-zone"),
 ("At the geometric centre of the cylinder","The centre is largely under compressive stress.","centre"),
 ("On the platen surfaces away from the specimen","Cracks form in the specimen, not the platens.","platen"))
q(2,"concept",X,"Paper I B3","Which lubricant is commonly used to reduce barrelling in compression specimens?",
 "Molybdenum disulphide","Molybdenum disulphide is a solid layered lubricant that stays at the interface under high platen pressure.",
 ("Ordinary thin machine oil","Liquids get squeezed out or trapped, and behaviour becomes erratic.","liquid"),
 ("Distilled water","Water gives no useful film under platen pressure.","water"),
 ("Fine silicon carbide","This is an abrasive and raises friction.","abrasive"))

q(1,"concept",C,"Paper III B4","What is meant by **elastic** deformation?",
 "Deformation that is fully recovered on unloading","Atoms are displaced only slightly from their sites and return to them when the load is removed.",
 ("Deformation that remains after the load is removed","Permanent deformation is the definition of plastic strain.","plastic"),
 ("Deformation that grows with time under constant load","Time-dependent strain under constant load is creep.","creep"),
 ("Deformation that occurs only after necking begins","Necking is well inside the plastic range.","necking"))
q(2,"numerical",S,"Paper IV D1","A ring with a bore of 50.00 mm is pushed onto a 50.20 mm rigid shaft. What hoop strain does the ring take?",
 f"{0.2/50:.4f}","The bore must stretch from 50.00 to 50.20 mm, and circumference scales with diameter, so strain = 0.20/50.00.",
 (f"{0.2/50/2:.4f}","This halves the value as if both parts shared the interference.","shared"),
 (f"{0.2/50*math.pi:.4f}","This multiplies by π, which cancels in a circumference ratio.","pi-factor"),
 (f"{50.2/50:.4f}","This is the diameter ratio, not the strain.","ratio"))
q(2,"numerical",C,"Paper I C3","A steel carries 240 MPa within its elastic range and E = 200 GPa. What is the strain?",
 f"{240/200000:.4f}","Within the elastic range Hooke's law applies: ε = σ/E = 240/200000.",
 (f"{240/200:.1f}","This leaves E in GPa while the stress is in MPa.","unit-slip"),
 (f"{240/200000*100:.2f}","This is the strain in per cent quoted as a fraction.","percent"),
 (f"{200000/240:.0f}","This inverts Hooke's law and gives a ratio, not a strain.","inverted"))
q(2,"data",D,"Paper IV D5","Alloy A: fracture strain 0.02 at 900 MPa. Alloy B: fracture strain 0.25 at 500 MPa. Which would give the better warning before failing as a crane hook?",
 "Alloy B, because it deforms visibly before fracture","A large plastic strain lets the hook open noticeably before it breaks.",
 ("Alloy A, because its higher strength means it cannot fail","Any material fails when its strength is exceeded.","strength-safety"),
 ("Alloy A, because it stretches less under the same load","A part that stretches little gives hardly any visible warning.","less-stretch"),
 ("Either, because warning depends only on the applied load","Warning depends on the ductility of the material.","load-only"))
q(3,"apply",M,"Paper II B3","Why must strain rate be controlled when tensile results are compared?",
 "Flow stress of many metals changes with strain rate","Faster loading gives less time for thermally activated slip, so measured strength can change.",
 ("Young's modulus of steel doubles at normal test rates","Modulus is practically rate-independent in metals.","modulus-rate"),
 ("The load cell reads zero at slow loading rates","Load cells read static loads perfectly well.","instrument"),
 ("The original area of the specimen depends on the rate","The starting dimensions are fixed before loading.","area-rate"))
q(3,"data",C,"Paper IV D2","A steel wire is strained to 0.010 where the stress is 1400 MPa, then unloaded (E = 200 GPa). What permanent strain remains?",
 f"{0.010-1400/200000:.4f}","Unloading is elastic, parallel to the initial line, recovering σ/E = 0.0070 of the 0.010 total.",
 (f"{1400/200000:.4f}","This is the recovered elastic strain, not what remains.","elastic"),
 ("0.0100","This assumes nothing is recovered on unloading.","no-recovery"),
 (f"{0.010+1400/200000:.4f}","This adds the elastic strain instead of subtracting it.","sign"))
q(3,"numerical",S,"Paper IV D2","A 2.0 mm wire is wound on a 40 mm diameter mandrel. What is the maximum tensile strain in the outer fibre (neutral axis at the wire centre)?",
 f"{1.0/21.0:.4f}","The neutral axis has radius 20 + 1 = 21 mm and the outer fibre is 1 mm beyond it: 1/21.",
 (f"{1.0/20.0:.4f}","This uses the mandrel radius as the neutral-axis radius.","mandrel-radius"),
 (f"{2.0/21.0:.4f}","This uses the full wire diameter as the distance from the neutral axis.","full-diameter"),
 (f"{1.0/42.0:.4f}","This divides by the neutral-axis diameter.","diameter"))
q(4,"numerical",S,"Paper IV D4","An M12 bolt with 1.75 mm pitch has a 50 mm grip and rigid plates. What is the bolt strain for a quarter turn beyond snug?",
 f"{1.75/4/50:.5f}","A quarter turn advances the nut 1.75/4 mm, all taken up by the 50 mm grip length.",
 (f"{1.75/50:.5f}","This uses a full turn of the nut.","full-turn"),
 (f"{1.75/4/12:.5f}","This divides by the bolt diameter instead of the grip length.","diameter-length"),
 (f"{1.75/4/100:.5f}","This doubles the length, as if both ends of the grip stretched separately.","double-length"))
