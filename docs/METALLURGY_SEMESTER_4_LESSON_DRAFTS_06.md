# Metallurgy Semester 4 — authored lesson samples, tranche 6

**Status:** Draft teaching content for academic review.  
**Companion documents:** `METALLURGY_SEMESTER_4_CURRICULUM_DRAFT.md` and lesson-draft tranches 1–5.  
**Scope:** Lesson 6 for each of MT251–MT256. Each lesson contains four teaching sections, a formula sheet, two worked examples, six solved practice items and a cumulative checkpoint. Numerical values are illustrative, not NITK laboratory or plant data.

---

# MT251 — Transport Phenomena

## Lesson 6: Coupled transport in casting and metallurgical processes

### 6.1 Dimensionless groups connect transport mechanisms

Transport correlations are often expressed using dimensionless groups so that results from one geometry or scale can inform another. The Reynolds number compares inertia with viscosity; Prandtl number compares momentum and thermal diffusivities; Nusselt number compares convective with conductive heat transfer; Schmidt number compares momentum with mass diffusivity; and Sherwood number compares convective mass transfer with molecular diffusion.

`Re=ρuL/μ`, `Pr=μc_p/k`, `Nu=hL/k`, `Sc=μ/(ρD)`, `Sh=k_cL/D`.
A correlation may have the form `Nu=C Re^m Pr^n` or `Sh=C Re^m Sc^n`. The constants and exponents depend on geometry, boundary conditions and flow regime. Do not transfer a correlation from a flat plate to a packed bed without evidence that its assumptions apply.

### 6.2 Heat and mass transfer can be coupled

In metallurgical processes, temperature changes material properties and reaction rates, while composition changes phase stability and heat release. A casting loses heat through the mould and may release latent heat during solidification. Solute is rejected or absorbed at the solid/liquid interface and transported by diffusion and liquid flow. A simplified energy balance must include sensible heat, latent heat and boundary heat flux; a solute balance must include diffusion, convection and interface partitioning.

A useful first model separates the dominant mechanisms and adds complexity only when measurements require it. For example, estimate a thermal time scale and a diffusion time scale, then compare them with the process residence time. If diffusion is slow relative to interface motion, solute gradients and microsegregation are likely. If fluid mixing is strong, bulk-liquid composition may be more uniform, but a boundary layer can remain near the interface.

Ladle teeming is a useful coupled-flow application. For a large open bath discharging through a nozzle, with atmospheric pressure at the free surface and outlet and negligible free-surface velocity, a first estimate is the Torricelli relation with a discharge coefficient: `Q=C_dA_n√(2gh)`, where `h` is the vertical head from the free surface to the nozzle axis and `A_n=πd_n²/4`. The molten-metal mass flow is `ṁ=ρ_mQ`. If the bath has constant horizontal area `A_ladle`, the volume balance is `A_ladle dh/dt=-Q`; with constant `C_d` and density, integration from `h_i` to `h_f` gives `t=2A_ladle(√h_i-√h_f)/(C_dA_n√(2g))`. This is a screening model, not a ladle-flow simulation. Real teeming can involve nozzle erosion/clogging, slag entrainment, vortexing, changing discharge coefficient, thermal losses and nonuniform bath geometry; use measured or validated `C_d` and process limits for equipment design.

**Reference for the ladle-flow screening relation:** NPTEL, [*Flow Through Orifices and Mouthpieces*, Lecture 16](https://archive.nptel.ac.in/content/storage2/courses/112104118/lecture-16/16-4_flow_orifices-mouthpieces.htm), for Bernoulli/Torricelli discharge and the coefficient of discharge. The ladle calculation is an application of that idealised orifice model, not a validated metallurgical ladle design.

### 6.3 Solidification and solute redistribution

At a planar solid/liquid interface, the partition coefficient is often defined as `k_p=C_s^*/C_l^*`, the ratio of equilibrium solid and liquid compositions at the interface. When `k_p<1`, the growing solid rejects solute into the liquid; when `k_p>1`, the solid preferentially incorporates it. The liquid composition ahead of the interface can therefore change as solidification proceeds.

The Scheil model is a limiting approximation for microsegregation: complete mixing in the liquid, no diffusion in the solid and local equilibrium at the interface. It predicts
`C_l=C_0(1-f_s)^{k_p-1}`,
where `f_s` is solid fraction. The model is not a universal casting law. Solid-state back-diffusion, liquid mixing, dendrite geometry, non-constant partition coefficient and finite interface kinetics can change the result.

### 6.4 Model validation and engineering judgement

A transport model should be checked against conservation, units, limiting behaviour and measurements. A heat balance should close within stated uncertainty; mass fractions must sum to one; pressure loss must have the correct sign; and a predicted time or length scale must be physically plausible. Sensitivity analysis identifies which uncertain input dominates the result.

For a casting or furnace model, report the geometry, material properties, initial/boundary conditions, heat-transfer coefficients, phase-change treatment, diffusion data and assumptions about mixing. Compare predictions with measured temperature histories, composition profiles or pressure drops. A model that fits one data set is not automatically validated outside that operating range.

### Formula sheet

- `Re=ρuL/μ`; `Pr=μc_p/k`; `Nu=hL/k`.
- `Sc=μ/(ρD)`; `Sh=k_cL/D`.
- Partition coefficient: `k_p=C_s^*/C_l^*`.
- Scheil relation: `C_l=C_0(1-f_s)^{k_p-1}` under its limiting assumptions.
- Sensible heat: `Q=m c_p ΔT`.
- Latent heat: `Q_latent=m L_f`.
- Diffusion time scale: `t_D≈L_c²/D`.
- Ladle discharge flow rate: `Q=C_dA_n√(2gh)`.
- Ladle teeming mass flow rate: `ṁ=ρ_mQ`.
- Constant-area ladle drain time: `t=2A_ladle(√h_i-√h_f)/(C_dA_n√(2g))`.

### Worked example 1 — Solute enrichment during Scheil solidification

**Problem.** An alloy begins with liquid solute concentration `C₀=1.0 wt%`. Take partition coefficient `k_p=0.30` and assume the Scheil model. Estimate the liquid concentration when `f_s=0.80`.

**Solution.**

The remaining liquid fraction is `1-f_s=0.20`.

`C_l=C_0(1-f_s)^{k_p-1}=1.0(0.20)^{-0.70}`.

`0.20^{-0.70}=3.085`, so
`C_l≈3.09 wt%`.

This is the liquid composition predicted by the ideal Scheil assumptions. It is not the average composition of the whole casting and should not be extrapolated to the final instant of solidification without considering terminal phases and model limitations.

### Worked example 2 — Compare thermal and diffusion time scales

**Problem.** A characteristic casting length is `L_c=2.0 mm`. Take thermal diffusivity `α_t=5.0×10⁻⁶ m² s⁻¹` and solute diffusivity `D=1.0×10⁻⁹ m² s⁻¹`. Estimate thermal and solute diffusion time scales over this length.

**Solution.**

Convert length: `L_c=2.0×10⁻³ m`, so `L_c²=4.0×10⁻⁶ m²`.

Thermal time:
`t_T≈L_c²/α_t=4.0×10⁻⁶/(5.0×10⁻⁶)=0.80 s`.

Solute diffusion time:
`t_D≈L_c²/D=4.0×10⁻⁶/(1.0×10⁻⁹)=4000 s`.

The solute diffusion time is much longer than the thermal diffusion time for these illustrative values. This supports the possibility of solute gradients during rapid solidification; it is not a complete casting simulation.

### Solved practice

1. **A fluid has `ρ=1000 kg m⁻³`, `u=0.5 m s⁻¹`, `L=0.02 m` and `μ=0.001 Pa s`. Find Re.**  
   `Re=1000×0.5×0.02/0.001=10,000`.

2. **A material has `μ=0.002 Pa s`, `c_p=800 J kg⁻¹ K⁻¹` and `k=20 W m⁻¹ K⁻¹`. Find Pr.**  
   `Pr=μc_p/k=0.002×800/20=0.080`.

3. **If `k_p=1`, what does the partition-coefficient definition imply at the interface?**  
   `C_s^*=C_l^*`; there is no equilibrium composition partitioning at the interface.

4. **Under the Scheil assumptions, why does the liquid solute concentration rise when `k_p<1`?**  
   The solid incorporates less solute than the adjacent liquid, rejecting solute into the shrinking liquid fraction.

5. **Why is the Scheil model not a complete description of a real casting?**  
   It neglects solid-state diffusion and assumes complete liquid mixing and local interfacial equilibrium; real castings may violate all three.

6. **A ladle containing molten steel of density `ρ_m=7000 kg m⁻³` has a constant horizontal bath area `A_ladle=1.20 m²`. It drains through a circular nozzle of diameter `d_n=50 mm` with discharge coefficient `C_d=0.80`. The head above the nozzle axis falls from `h_i=1.50 m` to `h_f=0.30 m`. Assuming an open discharge, negligible free-surface velocity, constant density and constant `C_d`, calculate the initial volumetric flow rate, initial mass flow rate and time to reach the final head. Use `g=9.81 m s⁻²`.**  
   Nozzle area: `A_n=πd_n²/4=π(0.050)²/4=1.963×10⁻³ m²`. Initial ideal velocity is `√(2gh_i)=√(2×9.81×1.50)=5.425 m s⁻¹`; the discharge-coefficient estimate is `v=C_d√(2gh_i)=4.340 m s⁻¹`. Thus `Q_i=C_dA_n√(2gh_i)=8.52×10⁻³ m³ s⁻¹` and `ṁ_i=ρ_mQ_i=7000(8.52×10⁻³)=59.7 kg s⁻¹`. For the falling head, `t=2A_ladle(√h_i−√h_f)/(C_dA_n√(2g))=233.5 s=3.89 min`. This idealised drain time excludes changes in `C_d`, nozzle blockage/erosion, slag entrainment, vortexing, temperature-dependent properties and nonuniform bath geometry; it is not a plant teeming schedule.

### Checkpoint

Build a first-order model for a casting that couples heat removal and solute redistribution. Identify the energy and species balances, define the dominant dimensionless groups, and state which measurements would be needed to validate the model.

---

# MT252 — Phase Diagrams

## Lesson 6: Engineering alloy systems and phase-diagram determination

### 6.1 The Fe–Fe₃C diagram as an engineering map

The metastable iron–iron carbide diagram is central to understanding steels and cast irons. It shows ferrite, austenite, cementite and liquid fields, along with invariant reactions and composition limits. The eutectoid reaction is important for steel microstructure; the eutectic reaction is important for cast-iron solidification. The diagram is metastable because graphite is the stable carbon phase under many conditions, but cementite is commonly retained in practical steel processing.

A phase diagram predicts equilibrium phases and their compositions at a given temperature and bulk composition. It does not directly predict hardness, grain size, pearlite spacing, transformation rate or final mechanical properties. Those depend on kinetics, thermal history and microstructure. Use the diagram to establish possible phase fields, then connect to transformation kinetics and processing where appropriate.

### 6.2 Al–Si and other commercial alloy systems

The Al–Si system is an important casting-alloy example. The eutectic reaction produces an aluminium-rich solid solution and silicon-rich phase. Near-eutectic compositions have good casting behaviour; hypoeutectic and hypereutectic alloys contain primary aluminium-rich or silicon-rich constituents respectively. Modification and cooling rate can alter eutectic silicon morphology without changing the basic equilibrium phase fields.

Cu–Ni is a classic isomorphous system over its higher-temperature solidification range, with continuous liquid and FCC solid-solution fields. Do not generalise that description to all temperatures: the pinned an Mey (1992) TDB/ORCHID assessment predicts a low-temperature FCC miscibility-gap critical point at 641.72 K and x_Ni≈0.599; Turchanin et al. (2007) report 605 K at x_Ni=0.60 from a different thermodynamic assessment. Both are model predictions, not experimental measurements. Always identify the assessment/database when quoting a critical point. Pb–Sn is a familiar eutectic system. Cu–Zn illustrates a more complex sequence of terminal solid solutions and intermediate brass phases, including ordering in the β-derived phase field. Al–Cu illustrates an aluminium-rich solid solution in equilibrium with the θ (Al₂Cu) intermetallic phase and is important for precipitation-hardening alloys. These diagrams illustrate different types of phase relationships and should be used to compare solidification paths, phase fractions and engineering implications. Commercial alloys contain additional elements, so binary diagrams are simplified references rather than complete multicomponent predictions.

### 6.3 Determining and validating phase diagrams

Phase diagrams are built from experimental evidence such as differential thermal analysis (DTA), differential scanning calorimetry (DSC), cooling/heating curves, isothermal equilibration followed by quenching, optical/electron microscopy, X-ray diffraction and composition measurements (for example EPMA/WDS). Thermal arrests constrain transformation temperatures; microscopy reveals phase morphology and partitioning; diffraction identifies crystal structures; and microanalysis constrains phase compositions. A defensible determination combines methods because no single technique establishes temperature, structure and composition simultaneously. Record calibration, sample homogeneity, heating/cooling rate, equilibration time, quench conditions and uncertainty. Each method may miss metastable or low-volume phases.

Thermodynamic assessment combines experimental data with models for Gibbs energy to calculate phase equilibria. CALPHAD methods optimise model parameters against selected data and generate phase diagrams for multicomponent systems. The output is only as reliable as the database, assessed descriptions and intended composition/temperature range. A calculated phase boundary should be compared with experimental or authoritative data when a design decision depends on it.

### 6.4 Computational tools and responsible interpretation

Tools such as pycalphad can calculate equilibrium phase assemblages from thermodynamic databases. A typical workflow defines the elements, phases, composition range, temperature range and database; calculates equilibrium; and plots phase fractions or phase boundaries. The user must check that the database contains the relevant phases and elements and that the chosen thermodynamic descriptions are appropriate.

A calculation should not be presented as experimental proof. Databases may differ, metastable phases may be excluded, and kinetic effects are not captured by equilibrium minimisation alone. Record the database version, phase selection, composition basis, units and constraints. The diagram remains a model of equilibrium, not a full process simulation.

### Formula sheet

- Fixed-pressure phase rule: $F=C-P+1$.
- Lever rule in a two-phase field: $f_\alpha =\frac{C_\beta -C_0}{C_\beta -C_\alpha }$.
- Overall composition balance: $C_0=\sum _i f_i C_i$.
- Thermal arrest: a temperature-time feature associated with latent heat or a transformation.
- CALPHAD: Gibbs-energy-based thermodynamic assessment and equilibrium calculation.
- Phase-diagram validation: compare calculations with experimental thermal, diffraction, microscopy and composition evidence.

### Worked example 1 — Primary silicon fraction in a hypereutectic Al–Si alloy

**Problem.** For an illustrative binary Al–Si diagram, take eutectic composition $C_e=12.6\,\mathrm{wt\%}\,\mathrm{Si}$, primary silicon composition $C_{\mathrm{Si}}=100\,\mathrm{wt\%}\,\mathrm{Si}$, and an alloy composition $C_0=18.0\,\mathrm{wt\%}\,\mathrm{Si}$. Estimate the primary silicon fraction immediately before the eutectic reaction.

**Solution.**

The alloy is hypereutectic because $C_0>C_e$. Just above the eutectic temperature, the phases are liquid and primary silicon. The lever rule gives
$f_{\mathrm{Si},\text{primary}}=\frac{C_0-C_e}{C_{\mathrm{Si}}-C_e}$.

$f_{\mathrm{Si},\text{primary}}=\frac{18.0-12.6}{100-12.6}=\frac{5.4}{87.4}=0.0618$.

The primary silicon fraction is approximately $6.18\,\mathrm{wt\%}$. The remaining liquid fraction is approximately $93.82\,\mathrm{wt\%}$ and becomes the eutectic microconstituent under the equilibrium assumption.

### Worked example 2 — Check a binary lever-rule balance

**Problem.** In a two-phase field, an alloy has $C_0=40\,\mathrm{wt\%}\,\mathrm{B}$; phase compositions are $C_\alpha =20\,\mathrm{wt\%}\,\mathrm{B}$ and $C_\beta =80\,\mathrm{wt\%}\,\mathrm{B}$. Verify the lever-rule fractions using the composition balance.

**Solution.**

$f_\alpha =\frac{80-40}{80-20}=0.667$; $f_\beta =0.333$.

Reconstruct the bulk composition:
$C_{\text{calc}}=0.667(20)+0.333(80)$
$\approx 13.34+26.64=39.98\,\mathrm{wt\%}\,\mathrm{B}\approx 40\,\mathrm{wt\%}\,\mathrm{B}$.

The small difference is rounding. The reconstructed composition confirms the mass balance.

### Solved practice

1. **What does the Fe–Fe₃C diagram predict directly?**  
   Equilibrium phase fields, phase compositions and invariant relationships for the metastable iron–cementite system.

2. **Why can a binary Al–Si diagram be insufficient for a commercial casting alloy?**  
   Commercial alloys contain additional elements that can create extra phases and shift equilibria.

3. **Which evidence can identify phases in a diagram-determination study?**  
   Diffraction and microscopy can identify phases; thermal analysis and composition measurements provide complementary evidence.

4. **What does CALPHAD minimise to calculate equilibrium?**  
   The total Gibbs energy subject to specified composition, temperature, pressure and phase constraints.

5. **Why is a calculated phase boundary not experimental proof?**  
   It depends on assessed thermodynamic descriptions and database scope; it must be validated against suitable experimental evidence.

6. **For a hypereutectic Al–Si alloy, which primary phase forms before the eutectic reaction?**  
   The primary phase on the hypereutectic side forms first; in the Al–Si example, this is primary silicon.

### Checkpoint

Use an Al–Si phase diagram to explain the difference between primary silicon and eutectic microconstituent in a hypereutectic casting alloy. Describe how thermal analysis, microscopy and a CALPHAD calculation could be combined to test the interpretation.

---

# MT253 — Principles of Extractive Metallurgy

## Lesson 6: Nickel extraction, stoichiometric calculations and sustainable flowsheets

### 6.1 Nickel resources require mineralogy-led route selection

Nickel is produced from sulfide and laterite resources, whose mineralogy and chemistry lead to different extraction routes. Sulfide concentrates may be processed by flotation followed by smelting, converting and refining. Laterites include limonitic and saprolitic materials with different iron, magnesium and nickel distributions; hydrometallurgical pressure-acid leaching and pyrometallurgical routes are used depending on ore type and process economics.

A route cannot be selected from nickel grade alone. Mineral association, moisture, acid consumption, magnesium, iron, cobalt, impurity limits, energy, water, location and product specification all matter. A process-selection matrix should state the feed assumptions and compare the same system boundary for each candidate route.

### 6.2 Refining and by-product recovery

After extraction, crude metal or intermediate products may require refining to remove iron, sulfur, copper, cobalt and other impurities. Refining can involve oxidation, reduction, leaching, precipitation, solvent extraction, electrorefining or carbonyl chemistry depending on the route. By-product recovery can improve resource efficiency but adds process complexity and impurity-control requirements.

Nickel carbonyl refining (the Mond process) uses the reversible formation of volatile nickel tetracarbonyl: `Ni+4CO⇌Ni(CO)₄`. Under controlled conditions, impure nickel reacts with carbon monoxide to form the volatile carbonyl; the carbonyl is separated from less volatile impurities and decomposed at a higher temperature to deposit high-purity nickel and release CO for recycle. Nickel carbonyl is acutely toxic, so this is an enclosed industrial refining process, not a laboratory demonstration. The operating window, gas purification, containment and carbon-monoxide recycle are integral to the process rather than optional safety notes.

In electrolytic nickel refining, impure nickel is the soluble anode and high-purity nickel is deposited at the cathode from a controlled electrolyte. Less-noble impurities may remain in solution while noble or insoluble constituents report to anode slime; electrolyte composition, current density and impurity build-up determine cathode quality and current efficiency. This is distinct from electrowinning nickel from a purified leach solution: the feed to the cell and the role of the anode differ. Track nickel in anode, cathode, electrolyte, slime and bleed streams.

A metal balance should track nickel through concentrate, matte, slag, leach residue, solution, intermediate precipitate and final product. Report nickel recovery separately from by-product recovery. A high-grade intermediate is not equivalent to high overall recovery if significant nickel remains in slag or residue.

### 6.3 Energy, emissions, water and residue management

Extractive flowsheets consume energy for comminution, heating, drying, smelting, pressure leaching and electrolysis. They also generate off-gas, slag, tailings, leach residue and process water. A sustainability comparison must include the system boundary and avoid shifting burdens between stages. For example, a hydrometallurgical route may reduce high-temperature energy demand but require large reagent quantities and generate a substantial residue.

Useful indicators include energy per unit metal, water withdrawal and consumption, greenhouse-gas emissions, acid/reagent use, metal recovery, residue stability and land/tailings requirements. These indicators should be calculated from supplied or cited data. Do not invent environmental performance values for an illustrative flowsheet.

### 6.4 Stoichiometric calculations, material balances and flowsheet optimisation

A defensible process calculation follows a fixed sequence. First choose a basis (for example, 1,000 kg of dry concentrate) and state whether the assay is on a dry or as-received basis. Convert each assayed component to mass and then to amount of substance using its molar mass. Write and balance every independent reaction before calculating reagent demand or product yield. Keep the reaction coefficients as mole ratios; they are not mass ratios.

For a reaction with coefficients `ν_i`, the reaction extent allowed by a reactant is `n_i/ν_i`. The smallest value identifies the limiting reactant for the stated reaction set. Calculate the theoretical reagent requirement and theoretical product from the balanced equation, then apply conversion, selectivity, recovery or current efficiency at the stage where each is defined. Do not multiply an overall recovery by a conversion that already includes the same loss. If a reagent is supplied in excess, report the basis explicitly:
`% excess = 100(n_{supplied}−n_{stoichiometric})/n_{stoichiometric}`.
For gases, convert mole fractions to mole flows before calculating mass; an air mass fraction must not be substituted for a mole fraction.

A multi-component feed may undergo several simultaneous reactions. Calculate each reaction's oxygen or reductant demand separately, sum the demands, and then account for the products and unreacted excess reagent. In a roast, the calcine, sulphur-bearing off-gas, excess oxygen and nitrogen must all be included. In a leach, the residue and solution streams must both be included. In an electrolytic step, charge determines the theoretical metal deposition, but current efficiency and side reactions determine the actual amount.

Close both total-mass and valuable-element balances. For a steady, non-accumulating system, `Σm_{in}=Σm_{out}`; for a component, sum that element across every product, residue, gas, recycle and purge stream. A useful mass-balance closure diagnostic is `closure(%)=100Σm_{out}/Σm_{in}`. A result that does not close is not repaired by silently assigning the difference to an unspecified loss: identify the missing stream, inconsistent basis, unbalanced reaction, moisture term or rounding effect.

A defensible flowsheet then identifies recycle streams, purge streams, waste treatment and off-gas capture. Sensitivity analysis can show whether grade, recovery, reagent consumption, energy price or by-product credit dominates the decision. Optimisation is constrained: maximising extraction may increase reagent use or impurity dissolution; maximising throughput may reduce residence time and recovery. Engineering judgement balances recovery, cost, product quality, safety and environmental performance.

### Formula sheet

- Metal in feed: `m_M=m_{feed}w_M`.
- Stage recovery: `R_i=m_{M,out,i}/m_{M,in,i}`.
- Overall recovery: `R_{overall}=Π_i R_i` when stages are sequential and consistently defined.
- Moles from mass: `n=m/M`.

When mass is in kg and molar mass is in kg kmol⁻¹, the amount is in kmol.
- Stoichiometric reagent demand: `n_{B,stoich}=n_A(ν_B/ν_A)`.
- Limiting-reagent extent: `ξ_{max}=min(n_i/ν_i)` over reactants.
- Percentage excess reagent: `100(n_{supplied}−n_{stoichiometric})/n_{stoichiometric}`.
- Theoretical product: `n_{P,theoretical}=n_A(ν_P/ν_A)` for a single limiting reactant.
- Mass-balance closure: `closure(%)=100Σm_{out}/Σm_{in}`.
- Energy intensity: `E_s=E_{process}/m_{metal,product}`.
- Reagent intensity: `r=m_{reagent}/m_{metal,product}`.
- Mass-balance closure: `closure(%)=100×(inputs accounted for)/(total inputs)`.
- Nickel carbonyl formation: `Ni+4CO⇌Ni(CO)₄`.

### Worked example 1 — Overall nickel recovery through sequential stages

**Problem.** A simplified nickel flowsheet has three sequential stages: beneficiation recovery `R_1=90%`, extraction recovery `R_2=92%` of nickel entering that stage, and refining recovery `R_3=98%`. Estimate overall recovery from ore feed to refined product.

**Solution.**

Convert each recovery to a fraction:
`R_{overall}=0.90×0.92×0.98`.

`R_{overall}=0.81144=81.1%`.

The overall recovery is lower than each individual stage recovery because losses compound. The result assumes that each stage recovery is defined on the nickel entering that stage and that no recycle changes the boundary.

### Worked example 2 — Multi-component sulphide roasting balance

**Problem.** A dry concentrate contains `1000 kg`: `80 wt%` ZnS, `10 wt%` FeS₂ and `10 wt%` inert gangue. Assume complete roasting by

`2ZnS+3O₂→2ZnO+2SO₂`

and

`4FeS₂+11O₂→2Fe₂O₃+8SO₂`.

Assume all ZnS becomes ZnO, all FeS₂ becomes Fe₂O₃, all sulphur leaves as SO₂, no SO₃ or sulphate forms, and the inert gangue remains in the calcine. Dry air contains `21 mol%` O₂ and `79 mol%` N₂. Supply `20%` excess air relative to the stoichiometric oxygen requirement. Calculate the theoretical oxygen demand, dry-air mass, calcine, SO₂ and excess oxygen, then check the total mass balance. Use molar masses in `kg kmol⁻¹`: ZnS 97.44, ZnO 81.38, FeS₂ 119.965, Fe₂O₃ 159.69, SO₂ 64.06, O₂ 32.00 and N₂ 28.014.

**Solution.**

1. Feed basis: ZnS = `800 kg`, FeS₂ = `100 kg`, inert = `100 kg`.
2. Amounts: `n_{ZnS}=800/97.44=8.2102 kmol`; `n_{FeS₂}=100/119.965=0.8336 kmol`.
3. Oxygen for ZnS: `1.5×8.2102=12.3153 kmol O₂`. Oxygen for FeS₂: `(11/4)×0.8336=2.2923 kmol O₂`. Total theoretical oxygen = `14.6076 kmol = 467.44 kg`.
4. With 20% excess, oxygen supplied = `1.20×14.6076=17.5291 kmol = 560.93 kg`. Nitrogen supplied = `17.5291×(79/21)=65.9429 kmol = 1847.32 kg`. Total dry air = `2408.26 kg`.
5. Calcine products: ZnO = `8.2102×81.38=668.14 kg`; Fe₂O₃ = `(0.8336/2)×159.69=66.56 kg`; inert = `100.00 kg`. Total calcine = `834.70 kg`.
6. Sulphur dioxide = `(8.2102+2×0.8336)×64.06=632.74 kg`. Excess oxygen in the off-gas = `(17.5291−14.6076)×32.00=93.49 kg`. Nitrogen in the off-gas = `1847.32 kg`.
7. Inputs = concentrate `1000.00 kg` + dry air `2408.26 kg` = `3408.26 kg`. Outputs = calcine `834.70 kg` + SO₂ `632.74 kg` + excess O₂ `93.49 kg` + N₂ `1847.32 kg` = `3408.25 kg` using displayed rounded values. Before rounding, both sides are `3408.2567 kg`; closure is `100.00%`.

The small `0.01 kg` displayed difference is rounding, not an unassigned process loss. The example is a simplified teaching balance: real concentrates contain additional sulphides and gangue, and industrial roasters may form minor sulphate/SO₃ or carry dust into the gas-cleaning circuit.

### Solved practice

1. **Why do nickel sulfide and laterite ores often use different extraction routes?**  
   Their mineralogy, iron/magnesium content, moisture and beneficiation behaviour differ, changing the suitable reaction and separation sequence.

2. **For `2ZnS+3O₂→2ZnO+2SO₂`, how many kmol of O₂ are required for `250 kg` pure ZnS? Use `M_{ZnS}=97.44 kg kmol⁻¹`.**  
   `n_{ZnS}=250/97.44=2.5657 kmol`; `n_{O₂}=1.5×2.5657=3.8485 kmol`.

3. **A roast requires `100 kmol` O₂ stoichiometrically and receives `115 kmol`. Find percentage excess oxygen.**  
   `% excess=100(115−100)/100=15%`.

4. **A feed contains `100 kmol` ZnS and `120 kmol` O₂. For `2ZnS+3O₂→2ZnO+2SO₂`, identify the limiting reactant and maximum ZnO formed.**  
   `100 kmol` ZnS requires `150 kmol` O₂, so O₂ is limiting. It reacts with `(2/3)×120=80 kmol` ZnS and forms `80 kmol ZnO`; `20 kmol ZnS` remains.

5. **Why must a roast balance include nitrogen as well as excess oxygen in the off-gas?**  
   Nitrogen enters with air and leaves the process; omitting it prevents total-mass closure even though it does not react.

6. **A total balance gives 100% closure but the copper component balance gives only 92% recovery. Is the result necessarily inconsistent? Explain.**  
   No. Total mass can close while valuable copper reports to slag, residue, dust or another non-product stream. Recovery requires a separate copper component balance.

### Checkpoint

Compare a sulfide and a laterite nickel route using feed mineralogy, major unit operations, metal-bearing residues, energy/reagent demand and environmental streams. Identify the data needed before recommending one route for a specific ore.

---

# MT254 — X-ray Diffraction & Electron Microscopy

## Lesson 6: Transmission electron microscopy and electron diffraction

### 6.1 TEM forms images from transmitted electrons

Transmission electron microscopy (TEM) sends a high-energy electron beam through a thin specimen. Electrons transmitted without strong scattering and electrons scattered by the specimen are focused by electromagnetic lenses to form images or diffraction patterns. The specimen must be sufficiently thin for useful transmission; thickness, density, orientation and preparation influence contrast.

TEM can resolve nanoscale and atomic-scale structural features under suitable conditions. Bright-field images often use the transmitted beam; dark-field images select a diffracted beam. Contrast can arise from mass-thickness differences, diffraction, strain, defects and phase boundaries. An image must be interpreted with its imaging condition because contrast is not a direct composition map.

In conventional TEM, the objective lens forms a real-space image in its image plane and a diffraction pattern in its back focal plane. The intermediate/projector lens system selects which plane is projected to the viewing screen or camera: image mode projects the image plane, while diffraction mode projects the back focal plane. A selected-area aperture in the image plane limits the specimen region contributing to SAED; an objective aperture in the back focal plane selects transmitted or diffracted beams for bright-field or dark-field imaging.

Diffraction contrast is orientation-sensitive. Local strain, dislocations, interfaces and bend contours change how regions satisfy the Bragg condition, so contrast can change when the specimen is tilted or the selected reflection changes. Under simplified two-beam conditions, the criterion `g·b=0` is commonly used as an invisibility condition for a dislocation, but it is not a universal guarantee of zero contrast; line direction, residual excitation and dynamical effects also matter. Do not interpret diffraction contrast as a direct map of composition.

### 6.2 Electron diffraction and reciprocal space

Electrons have wave character and can diffract from crystal lattices. The selected-area electron diffraction (SAED) pattern records reciprocal-lattice information from a selected region. Spot patterns are associated with single-crystal or strongly oriented regions; rings can arise from many randomly oriented crystallites. The geometry of the pattern can reveal crystal symmetry, lattice spacings and orientation relationships.

For a calibrated camera length `L_c` and camera constant `K_c=L_cλ`, the product of ring/spot radius `R` and real-space spacing `d` is approximately constant:
`Rd=L_cλ=K_c`.
The exact convention depends on the microscope calibration and diffraction geometry. Use a calibration standard and report the camera length and accelerating voltage.

**SAED references:** [ISO 25498:2025](https://www.iso.org/standard/87733.html), the current standard for selected-area electron-diffraction acquisition, indexing and camera-constant calibration; [*Electron Diffraction of 3D Molecular Crystals*, Chemical Reviews (2022)](https://pubs.acs.org/doi/full/10.1021/acs.chemrev.1c00879), for the relativistically corrected electron wavelength; and [*Materials Characterization*, §3.28](https://www.saetw.org/ebooks/phychem/409.pdf), for the small-angle derivation of `Rd≈L_cλ`.

### 6.3 Specimen preparation and analytical modes

TEM specimens may be prepared by electropolishing, mechanical thinning, ion milling, focused-ion-beam lift-out or other methods. Preparation can introduce damage, amorphisation, contamination or redeposition. A specimen that is too thick produces multiple scattering and poor contrast; one that is too thin may not represent the bulk microstructure.

Analytical TEM combines imaging with EDS or electron energy-loss spectroscopy (EELS). EDS identifies elements through characteristic X-rays; EELS measures energy lost by transmitted electrons and can provide elemental and bonding information. The methods require careful thickness, background and beam-damage considerations. Beam-sensitive materials may change during acquisition.

### 6.4 Choose SEM, TEM, XRD and EPMA by the question

SEM is suited to surface morphology, fracture features and microstructural contrast over relatively large fields. TEM is suited to nanoscale internal structure, defects, interfaces and local diffraction. XRD gives bulk-averaged crystalline phase and lattice information over a much larger sampled volume. EPMA/WDS provides quantitative microanalysis at micrometre-scale locations with suitable standards.

These methods are complementary. A TEM image from a tiny selected region should not be treated as representative of an entire casting without a sampling strategy. XRD may miss a low-volume nanoscale precipitate; SEM may not resolve it; TEM may reveal it but sample only a small region. State the scale and sampling limits of every conclusion.

Scanning tunnelling microscopy (STM), introduced in the surface-characterisation context of MT255, uses a conductive tip brought within tunnelling distance of a conductive or semiconductive surface. A bias voltage drives a tunnelling current that depends exponentially on tip–sample separation; feedback maintains a selected current while the tip scans, producing a surface-topography map at atomic-scale sensitivity under suitable conditions. STM requires a sufficiently conductive surface and is sensitive to electronic states as well as geometric height. It is therefore not interchangeable with AFM, which detects tip–sample forces and can also examine insulating materials. In this course, use STM as a linked method-selection topic rather than duplicating the full MT255 surface-probe treatment.

For method selection, use XRD for representative crystalline phase/lattice information, SEM for surface morphology and broader-area microstructural contrast, EPMA/WDS for calibrated local composition, TEM/SAED for nanoscale internal structure and local crystallography, FIM for atomic-scale tip-surface structure, and STM for conductive-surface topography/electronic contrast. Sampling volume, specimen preparation and the measurand must be stated before selecting a method.

### Formula sheet

- Relativistic electron wavelength: `λ=h/√[2m_e eV(1+eV/(2m_ec²))]` (with `V` in volts).
- Electron diffraction camera relation: `Rd≈L_cλ=K_c` (for a calibrated geometry).
- Bright-field imaging: transmitted beam selected.
- Dark-field imaging: selected diffracted beam selected.
- SAED: local reciprocal-lattice pattern from a selected area.
- TEM specimen: thin enough for electron transmission; preparation artefacts must be considered.
- EDS: characteristic X-rays; EELS: energy loss of transmitted electrons.
- STM: tunnelling current varies strongly with tip–sample separation; conductive surface required.
- FIM: field-ion image from a sharp, high-field specimen tip.
- TEM image plane: objective lens forms a real-space image.
- TEM back focal plane: objective lens forms a diffraction pattern.
- Simplified dislocation invisibility: g·b=0 under stated two-beam assumptions.

### Worked example 1 — Relativistic SAED calibration and BCC indexing

**Problem.** A candidate BCC Fe-rich region is examined in a TEM at accelerating voltage `V=200 kV` and calibrated camera length `L_c=1.00 m`. Use the relativistic electron wavelength `λ=2.51 pm`. Two SAED ring radii measured from the transmitted-beam centre are `R_1=12.4 mm` and `R_2=17.5 mm`. Calculate both d-spacings, test whether their ratio is consistent with the first two allowed BCC reflections `(110)` and `(200)`, and estimate the cubic lattice parameter from each ring.

**Solution.**

Convert to SI units: `λ=2.51×10⁻¹² m`, `R_1=0.0124 m` and `R_2=0.0175 m`. The camera constant is `K_c=L_cλ=(1.00)(2.51×10⁻¹²)=2.51×10⁻¹² m²`. From `R_id_i=K_c`, `d_1=2.51×10⁻¹²/0.0124=2.024×10⁻¹⁰ m=0.2024 nm` and `d_2=2.51×10⁻¹²/0.0175=1.434×10⁻¹⁰ m=0.1434 nm`.

The measured ratio is `d_1/d_2=0.2024/0.1434=1.411`, close to `√2=1.414`. For BCC `(110)`, `d_110=a/√2`, giving `a_110=√2d_1=0.2862 nm`. For `(200)`, `d_200=a/2`, giving `a_200=2d_2=0.2868 nm`. The mean estimate is `a≈0.2865 nm`; the two estimates differ by about 0.2%, consistent with the rounded ring radii and wavelength. This supports, but does not by itself prove, the BCC indexing: verify additional reflections/zone-axis geometry and compare with composition or an independent phase measurement.

### Worked example 2 — Compare the sampled information volume

**Problem.** A laboratory has SEM, TEM and powder XRD available. It needs (a) fracture-surface morphology, (b) nanoscale precipitate structure and local diffraction, and (c) average crystalline phases in a bulk powder. Select a primary method for each task.

**Solution.**

- Fracture-surface morphology: SEM, using an appropriate secondary-electron detector.
- Nanoscale precipitate structure and local diffraction: TEM with imaging and selected-area electron diffraction.
- Average crystalline phases in bulk powder: powder XRD.

The methods are selected by the physical question and sampling volume. A complementary method may still be needed to confirm a conclusion.

### Solved practice

1. **Why must a TEM specimen be thin?**  
   Electrons must transmit through it; excessive thickness causes strong scattering and degrades image/diffraction interpretation.

2. **What does a ring pattern in SAED often indicate?**  
   Many crystallites with different orientations, as in a polycrystalline or nanocrystalline region.

3. **A calibrated camera constant is `10 mm Å` and spot radius is `5 mm`. Find d-spacing.**  
   `d=10/5=2.0 Å`.

4. **Which TEM imaging mode selects a diffracted beam?**  
   Dark-field imaging.

5. **What is one preparation artefact from ion milling or FIB lift-out?**  
   Amorphisation, implantation, redeposition, curtaining or surface damage can occur.

6. **Why is a single TEM micrograph not automatically representative of a bulk alloy?**  
   It samples a very small selected volume; a statistically defensible sampling strategy is needed.

### Checkpoint

A heat-treated alloy contains nanoscale precipitates suspected of controlling strength. Design a complementary SEM/TEM/XRD investigation. State what each method measures, how the TEM specimen should be prepared, and how sampling bias will be controlled.

---

# MT255 — Instrumental Methods of Analysis

## Lesson 6: Analytical method selection, calibration and uncertainty

### 6.1 Start with the measurand, not the instrument

Analytical method selection begins with the question: what quantity is required, at what concentration or temperature range, in what matrix, with what spatial resolution and uncertainty? Thermal analysis measures mass or heat-flow response during a controlled temperature programme; IR/UV–Vis measures molecular/electronic absorption; AAS measures element-specific atomic absorption; XPS measures surface composition and chemical state; AFM/STM measure surface response and topography.

The same specimen may require several methods because bulk composition, surface chemistry, phase constitution and morphology are different measurands. A method should be chosen for its validated capability, not because it is available or produces an attractive spectrum.

Reverse engineering must also transfer across material classes. For a metal component, combine bulk elemental analysis (for example AAS after validated digestion), XRD phase identification, SEM/EDS microstructure and XPS surface chemistry where needed. For a polymer, use FTIR for molecular-family evidence and DSC/TGA for transitions and thermal stability; do not assign a unique grade from one spectrum. For a ceramic, use XRD for crystalline phases and SEM/EDS for morphology and elemental distribution. For a fibre-reinforced composite, combine cross-sectional SEM, FTIR of the matrix and TGA residue while accounting for fibre/matrix sampling. For a biomedical metallic component, assess alloy composition and phase constitution separately from surface oxide/contamination (XPS), roughness (AFM) and any extractable-ion test. These are synthetic case-study routes, not a claim that every listed instrument is required for every product.

### 6.2 Calibration and traceability across instruments

Calibration links an instrument response to reference standards. A calibration model may be linear or nonlinear; residuals and range determine whether it is adequate. A blank measures background, replicate standards assess repeatability, check standards monitor drift and reference materials test accuracy against an independent value. Sample preparation must be included in the calibration or recovery assessment when it can introduce losses.

Traceability requires documented reference standards and calibration chains. The uncertainty budget should include standard uncertainty, repeatability, calibration fit, sample preparation, blank correction, dilution, instrument resolution and relevant matrix effects. A numerical result should not report more significant digits than the method supports.

### 6.3 Thermal and hyphenated techniques

Thermogravimetric analysis (TGA) records mass as temperature or time changes. Differential thermal analysis (DTA) compares sample and reference temperature; differential scanning calorimetry (DSC) measures differential heat flow. Modulated DSC separates reversing and non-reversing heat-flow contributions under suitable conditions. Dynamic mechanical thermal analysis (DMTA) measures mechanical response as temperature, time or frequency changes.

Hyphenated techniques combine separation or thermal methods with an additional detector, such as TGA–MS or GC–MS. They can help identify evolved gases or separate complex mixtures. The coupling adds interfaces, calibration requirements and potential transfer losses. Interpret each signal according to the physical quantity the detector actually measures.

### 6.4 Reporting a defensible analytical conclusion

A report should state sample identity and preparation, instrument and operating conditions, calibration, blank, replicate count, data processing, result with units and uncertainty, detection/quantification limits where relevant, and limitations. A spectrum should be interpreted using reference data and multiple features rather than one peak. A concentration should be linked to the original sample basis after all dilutions and recoveries.

A method comparison should use the same sample and measurand where possible. For example, bulk elemental composition by AAS may be compared with surface composition by XPS, but disagreement can be physically meaningful rather than an instrument failure. The conclusion should distinguish bulk from surface, crystalline from amorphous, and chemical-state evidence from elemental identity.

A reverse-engineering report should state the candidate material family, the evidence supporting and contradicting it, the method-specific sampling volume, calibration/reference provenance, uncertainty and what remains unresolved. Distinguish identification from confirmation: a polymer-family FTIR match, a ceramic phase match or an alloy composition estimate may narrow candidates without proving the exact commercial grade, processing history or service performance.

### Formula sheet

- Calibration residual: `r_i=y_i-y_{fit,i}`.
- Mean of repeated measurements: `x̄=(1/n)Σx_i`.
- Sample standard deviation: `s=√[Σ(x_i-x̄)²/(n-1)]`.
- Relative standard uncertainty: `u_r=u_c/x̄`.
- Combined uncertainty for independent inputs: `u_c=√(Σu_i²)`.
- Thermal method: TGA (mass), DTA (temperature difference), DSC (heat flow), DMTA (mechanical response).
- Method choice: match measurand, range, matrix, resolution, uncertainty and sample preparation.

### Worked example 1 — Mean and repeatability from replicate analysis

**Problem.** Five replicate measurements of an element concentration give `9.8, 10.1, 10.0, 9.9 and 10.2 mg L⁻¹`. Calculate the mean and sample standard deviation.

**Solution.**

Mean:
`x̄=(9.8+10.1+10.0+9.9+10.2)/5=50.0/5=10.0 mg L⁻¹`.

Squared deviations are `0.04, 0.01, 0, 0.01, 0.04`; their sum is `0.10 (mg L⁻¹)²`.

`s=√[0.10/(5-1)]=√0.025=0.158 mg L⁻¹`.

The standard deviation describes repeatability of these five measurements; it does not include calibration bias or sample-preparation uncertainty.

### Worked example 2 — Combine independent standard uncertainties

**Problem.** A reported concentration has independent standard uncertainty contributions of `0.10 mg L⁻¹` from repeatability, `0.12 mg L⁻¹` from calibration and `0.05 mg L⁻¹` from dilution. Find the combined standard uncertainty.

**Solution.**

`u_c=√(0.10²+0.12²+0.05²)`.

`u_c=√(0.0100+0.0144+0.0025)=√0.0269`.

`u_c=0.164 mg L⁻¹`.

The root-sum-square combination assumes the contributions are independent and expressed as standard uncertainties. Correlated contributions require covariance terms.

### Solved practice

1. **Which quantity does TGA measure directly?**  
   Sample mass as a function of temperature or time.

2. **Which quantity does DSC measure?**  
   Differential heat flow between sample and reference under the programmed conditions.

3. **A method gives three independent standard uncertainty contributions of `0.3, 0.4 and 0.0 mg L⁻¹`. Find combined uncertainty.**  
   `u_c=√(0.3²+0.4²)=0.5 mg L⁻¹`.

4. **Why are check standards measured during a long analytical sequence?**  
   They monitor drift and help detect changes in calibration or instrument response.

5. **Can a bulk AAS result be compared directly with an XPS surface atomic fraction?**  
   Not without accounting for the different sampling depths, units, measurands and chemical-state sensitivity.

6. **Why should a report include sample preparation and dilution?**  
   They determine the relationship between the measured aliquot and the original specimen and can introduce uncertainty or bias.

### Checkpoint

A single alloy specimen must be assessed for bulk elemental composition, surface oxidation, phase constitution and thermal stability. Select an appropriate method for each measurand and outline the calibration, sample preparation, uncertainty and reporting requirements.

---

# MT256 — Measurements and Control

## Lesson 6: Integrated process instrumentation and control-loop evaluation

### 6.1 The measurement-to-actuation chain

A process-control loop links the physical process to a sensor, transmitter, controller and final control element. The sensor responds to the measurand; the transmitter conditions and scales the signal; the controller compares the measured variable with the setpoint; and the actuator changes the manipulated variable. The process responds, and the sensor closes the loop.

A process instrumentation diagram (P&ID) records equipment, instruments, signal connections, control valves and process lines using standardised symbols. Read the instrument tag by identifying the measured variable and function letters (for example, `TT` for a temperature transmitter, `TIC` for a temperature-indicating controller and `TAH` for a temperature alarm-high), then trace the process connection, instrument bubble, signal line, controller and final element. Distinguish process piping from pneumatic/electrical signal lines and identify whether a signal is measured, transmitted, controlled or alarmed. The diagram should distinguish measured variables, control functions, alarms, interlocks and shutdown devices. A controller is not a substitute for independent safety protection. Alarm and interlock setpoints require process hazard and engineering review.

### 6.2 Loop dynamics and tuning evidence

A control loop contains process, sensor, transmitter, controller and actuator dynamics. A first-order approximation may be useful for a simple element, but a real process can include multiple time constants, dead time, nonlinearities and disturbances. Controller tuning should be based on process response data and safe test procedures rather than arbitrary gain increases.

A step test changes the manipulated variable by a known small amount and records the process response. The response can be used to estimate steady-state gain, time constant and delay. Tuning methods such as conservative reaction-curve approaches can provide initial settings, but the result must be checked for overshoot, settling time, disturbance rejection, actuator movement and operating constraints.

### 6.3 Instrument range, alarms and failure modes

Sensor range should cover normal operation and credible excursions while maintaining adequate resolution. A range that is too wide can reduce useful signal resolution; a range that is too narrow can saturate during a transient. Alarm limits should provide enough time for operator action and should not be set so tightly that nuisance alarms obscure important events.

Failure modes include open-circuit thermocouples, drifted RTDs, blocked impulse lines, plugged sample probes, failed transmitters, stuck valves and loss of actuator power. The loop design should identify failure indication, safe state, diagnostics, maintenance and calibration intervals. A measurement value that is plausible but biased can be more dangerous than an obvious sensor failure.

Use a structured fault-isolation sequence: (1) define the symptom and operating state; (2) check the process independently where safe; (3) trace the P&ID from sensing element through transmitter, signal path, controller and final element; (4) verify power, wiring, grounding, impulse/sample lines and instrument range; (5) compare local indication with control-room value; (6) inject or simulate a known signal using approved test equipment to separate sensor/transmitter faults from downstream faults; and (7) document the cause, safe state, corrective action and proof test. Do not bypass an alarm, interlock or trip to make a process test easier.

### 6.4 Validate the loop as a system

A loop check verifies the signal path from field sensor to control-room indication and final control element. Calibration verifies the measurement relationship; a functional test verifies the controller and actuator response; a process test verifies behaviour under operating conditions. Document test conditions, acceptance limits, observed deviations and corrective action.

The course outcome names MATLAB and LABVIEW. The software exercises below are designed for an institutionally licensed/local installation; do not assume GNU Octave automatically satisfies a MATLAB outcome or that a text simulation satisfies a LabVIEW virtual-instrument outcome.

**MATLAB task — second-order sensor response.** Simulate a unit-step response, plot it and calculate overshoot and settling time. The following script uses base MATLAB functions and does not require a hosted service:

```matlab
zeta = 0.50;
wn = 10;                 % natural frequency, rad/s
t = (0:0.01:2)';
wd = wn*sqrt(1-zeta^2);
y = 1 - exp(-zeta*wn*t).*(cos(wd*t) + ...
    (zeta/sqrt(1-zeta^2))*sin(wd*t));
plot(t,y); grid on;
xlabel('Time (s)'); ylabel('Normalised response');
Mp = 100*exp(-pi*zeta/sqrt(1-zeta^2));
ts_2pct = 4/(zeta*wn);
```

**LabVIEW task — virtual measurement instrument.** Build a VI that acquires a simulated or approved DAQ analogue-input signal, applies a documented voltage-to-engineering-unit calibration, displays the live value and trend, logs timestamped values, indicates out-of-range readings and stops safely. Include a calibration/zero control and a test-signal mode. Submit the block diagram, front-panel screenshot, calibration equation, sampling rate and a verification table. If the institution cannot provide LabVIEW access, record the software-outcome gap and obtain explicit academic approval for an alternative; do not silently substitute a different tool.

Any virtual model is for learning and preliminary design. State assumptions, validate against reference data and do not connect unverified student code to a live process or safety function.

### Formula sheet

- Loop error: `e(t)=SP-PV(t)`.
- First-order process: `τ(dy/dt)+y=Ku`.
- Steady-state gain: `K=ΔPV/ΔMV` for a suitable step test.
- Settling-time estimate for a first-order element: about `4τ` for 98% and `5τ` for 99.3%.
- Controller output: `u=u_0+K_Pe+K_I∫e dt+K_D(de/dt)` (ideal PID form; practical implementations add limits/filters).
- Loop verification: calibration, loop check, functional test and process validation are distinct checks.

### Worked example 1 — Estimate process gain from a step test

**Problem.** A furnace fuel-valve command is increased by `5 percentage points`. After the transient settles, furnace temperature increases by `20 °C`. Estimate the steady-state process gain in `°C per percentage point`.

**Solution.**

`K=ΔPV/ΔMV=20/5=4.0 °C per percentage point`.

This is a local gain estimate around the tested operating point. A nonlinear furnace may have a different gain at another load or temperature.

### Worked example 2 — Estimate settling time from a first-order time constant

**Problem.** A simplified temperature-measurement/control element has time constant `τ=30 s`. Estimate the time required to reach approximately 98% of a step response using the `4τ` rule.

**Solution.**

`t_s≈4τ=4×30=120 s`.

The estimate applies to a first-order response without significant dead time or interacting dynamics. A measured loop response may settle more slowly.

### Solved practice

1. **Name the four main blocks in a basic feedback chain after the process.**  
   Sensor, transmitter/signal conditioning, controller and final control element (actuator).

2. **A step test changes manipulated variable by 2 units and steady process variable by 10 units. Find process gain.**  
   `K=10/2=5` process-variable units per manipulated-variable unit.

3. **A first-order element has `τ=15 s`. Estimate 99.3% response time.**  
   `5τ=75 s`.

4. **Why should an alarm not be treated as an automatic safety interlock?**  
   An alarm relies on detection and operator action; an interlock is a defined protective function with separate design and validation requirements.

5. **What can happen if a temperature transmitter is biased low?**  
   The controller may drive the heater harder than required because it believes the process is colder than it actually is.

6. **What is the difference between a calibration and a loop check?**  
   Calibration verifies the sensor/instrument relationship to a reference; a loop check verifies signal transmission and operation through the connected control chain.

### Checkpoint

Prepare a loop-verification plan for a furnace temperature controller. Include sensor calibration, transmitter scaling, controller action, actuator response, alarm/interlock boundaries, step-test evidence and acceptance criteria. Explain how you would identify a biased sensor versus a sluggish process.

---

## Tranche 6 numerical and dimensional audit

- MT251 Scheil example: `C_l=3.09 wt%`; thermal and solute diffusion time scales `0.80 s` and `4000 s`.
- MT252 Al–Si example: primary silicon fraction `0.0618` (6.18 wt%); remaining liquid/eutectic microconstituent `0.9382`.
- MT253 sequential recovery: `0.90×0.92×0.98=81.1%`; energy intensity `9.0 GJ t⁻¹`.
- MT254 calibrated TEM diffraction: `d=2.0 Å`; method-selection example maps SEM, TEM and XRD to the correct measurands.
- MT255 replicate analysis: mean `10.0 mg L⁻¹`, sample standard deviation `0.158 mg L⁻¹`; combined uncertainty `0.164 mg L⁻¹`.
- MT256 process gain `4.0 °C per percentage point`; first-order settling estimate `120 s`.

