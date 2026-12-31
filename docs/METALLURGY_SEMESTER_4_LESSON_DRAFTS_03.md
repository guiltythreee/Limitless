# Metallurgy Semester 4 — authored lesson samples, tranche 3

**Status:** Draft teaching content for academic review.  
**Companion documents:** `METALLURGY_SEMESTER_4_CURRICULUM_DRAFT.md`, `METALLURGY_SEMESTER_4_LESSON_DRAFTS.md` and `METALLURGY_SEMESTER_4_LESSON_DRAFTS_02.md`.  
**Scope:** Lesson 3 for each of MT251–MT256. Each lesson contains four teaching sections, a formula sheet, two worked examples, six solved practice items and a cumulative checkpoint. Numerical values are illustrative, not NITK laboratory or plant data.

---

# MT251 — Transport Phenomena

## Lesson 3: Engineering flow systems, friction losses and packed beds

### 3.1 From a local velocity field to an engineering pressure-loss model

The laminar pipe model from Lesson 2 is useful when viscous effects dominate and the flow is fully developed. Many metallurgical systems operate outside that regime: cooling-water lines, gas ducts, slurry circuits, packed columns and porous beds can have substantial inertial effects. An engineering calculation therefore starts by identifying the geometry, fluid properties, characteristic velocity and the physical mechanism that creates resistance.

For a straight, constant-diameter pipe, the Darcy–Weisbach equation expresses the distributed pressure loss as
`ΔP = f_D (L/D)(ρu²/2)`,
where `f_D` is the Darcy friction factor, `L` is pipe length, `D` is internal diameter, `ρ` is density and `u` is mean velocity. The factor `ρu²/2` is dynamic pressure. The Darcy factor is not the Fanning factor: for the same flow, `f_D = 4 f_F`. Mixing these conventions creates a factor-of-four error.

The friction factor depends on Reynolds number and relative roughness `ε_r/D`. In laminar circular-pipe flow, `f_D = 64/Re`. In turbulent flow it is obtained from a suitable correlation or Moody chart. A smooth-pipe approximation may be adequate in some ranges, but industrial pipe roughness, deposits, bends and valves can matter. The correlation must match the flow regime and geometry.

### 3.2 Local losses and dimensional analysis

Elbows, contractions, expansions, valves and entrances disturb the velocity field and dissipate mechanical energy. Their losses are commonly represented as
`ΔP_local = K(ρu²/2)`,
where `K` is a dimensionless loss coefficient referenced to a stated velocity. For a system with several fittings, sum the individual losses using consistent reference velocities. A pump calculation then includes both distributed and local losses, elevation change and any required process pressure difference.

Dimensional analysis reduces the number of independent variables in a physical problem. The Buckingham π theorem states that a dimensionally homogeneous relationship involving `n` variables and `k` independent fundamental dimensions can be expressed using `n-k` independent dimensionless groups. Reynolds number compares inertia with viscosity; relative roughness describes wall geometry; and a pressure-loss coefficient normalises pressure drop by dynamic pressure. Similarity is useful only when the important dimensionless groups and boundary conditions are represented adequately.

### 3.3 Flow through packed beds: the Ergun equation

A packed bed contains interconnected void spaces between particles. Fluid passes through tortuous channels, so the pressure drop is larger than it would be in an empty vessel. The Ergun equation combines a viscous contribution and an inertial contribution:
`ΔP/L = 150 μ(1-ε)²u/[ε³ d_p²] + 1.75ρ(1-ε)u²/[ε³ d_p]`,
where `ε` is bed void fraction, `d_p` is an effective particle diameter and `u` is superficial velocity based on the empty column cross-sectional area. The first term scales linearly with velocity; the second scales with velocity squared.

The equation is an engineering correlation for a packed bed of particles. Particle shape, size distribution, wall effects, channeling, bed compaction and non-uniform packing can cause departures. Do not substitute interstitial velocity for superficial velocity without changing the equation consistently. As flow increases, the pressure gradient rises until the bed weight per unit cross-sectional area is balanced by the fluid pressure force; this is the onset of fluidisation. The Ergun relation can support a first estimate, but a minimum-fluidisation calculation needs a force balance and a clearly stated bed condition.

### 3.4 Metallurgical interpretation and equipment choices

Packed beds appear in gas cleaning, filters, some reactors and heat-transfer equipment. Fluidised beds are used where particle–gas contact and mixing are valuable. A pressure-drop estimate helps select a blower or pump, size a line and detect operating changes such as plugging or loss of bed permeability. A rising pressure drop at fixed flow may indicate fouling, compaction or a change in particle distribution; it is not automatically evidence of a higher fluid viscosity.

At incipient fluidisation, the upward fluid pressure force balances the effective weight of solids per unit bed area. Thus `(ΔP/L)_mf≈(ρ_p−ρ_f)(1−ε_mf)g`; combine this force balance with the Ergun equation evaluated at minimum-fluidisation velocity to estimate `u_mf`. The particle density, fluid density and voidage at incipient fluidisation must be stated.

For flow through a porous medium at low Reynolds number, Darcy's law gives the superficial velocity `u=−(k_perm/μ)(dP/dx)`, where `k_perm` is intrinsic permeability in m². Do not confuse permeability with thermal conductivity or the Darcy friction factor. Flow across tube bundles is not a single-pipe problem: tube pitch, arrangement, number of rows, Reynolds number and bypass lanes affect pressure drop and heat transfer, so use a validated tube-bank correlation for the actual geometry.

The mechanical-energy balance for an incompressible fluid is often written `p/(ρg)+u²/(2g)+z+h_p = constant+h_L`; the pump head `h_p` supplies the elevation, velocity and loss terms. Venturi and orifice meters infer flow from differential pressure and a discharge coefficient; a Pitot-static tube estimates local velocity from stagnation-to-static pressure difference. A pump's hydraulic power is `P_h=ρgQH`, and shaft input is larger by the inverse efficiency.

For gases, density changes with pressure and temperature, so incompressible Bernoulli and constant-density pipe equations may fail. Check Mach number and use compressible-flow relations for nozzles and ducts. In a convergent nozzle, choking occurs when the throat reaches Mach 1; a convergent-divergent nozzle can accelerate the gas supersonically after the throat under the required pressure ratio. Vacuum systems are described by throughput `Q_th=pS` and conductance `C=Q_th/(p_1-p_2)`; the effective pumping speed is lower than the pump's nominal speed when connecting-line conductance is finite. For a chamber of constant volume `V` evacuated from `p_0` to `p_1` in time `t`, with constant effective speed and negligible gas load, `S_eff=(V/t)ln(p_0/p_1)`. Pump and line conductance combine as `1/S_eff=1/S_p+1/C`; therefore a pump's nominal speed must exceed the required chamber speed when the line has finite conductance. A pressure-loss estimate must therefore include pipes, fittings and vacuum-line conductance as appropriate.\n\nA vacuum chamber has a continuing gas load even after the initial free gas has been removed. Sources include surface outgassing and desorption, real leaks, permeation through seals/materials, virtual leaks from trapped volumes and any intentional process-gas feed. For a stated surface-specific outgassing rate q_s and internal area A_s, Q_wall=q_s A_s; add the other loads to obtain Q_total. At steady state, p=Q_total/S_eff. The rate-of-rise method estimates a chamber gas load after isolating the pump: Q≈V(Δp/Δt), provided the pressure interval is sufficiently short and the gas load is approximately constant. This measurement includes all sources active during the test; it does not by itself identify them. Outgassing depends strongly on material, cleaning, bake temperature and elapsed pump-down time, so use a measured or explicitly supplied rate rather than a universal material constant.\n\nWith constant Q and S_eff, the chamber pressure follows V(dp/dt)=Q−S_eff p and approaches p_∞=Q/S_eff. The finite-conductance relation 1/S_eff=1/S_p+1/C still applies, so size the pump using the required effective speed at the chamber and the actual line conductance. Pump selection also depends on operating pressure, gas throughput, backing pressure, gas chemistry and contamination tolerance. A roughing pump performs initial evacuation; a diffusion or turbomolecular high-vacuum pump then operates with a suitable backing pump. A diffusion pump needs cooling and protection against oil backstreaming (for example, a correctly designed baffle or trap). A sputter-ion pump is used for clean high/ultra-high-vacuum service after pre-evacuation, but it is not a roughing pump and is unsuitable as the sole choice for a large continuous process-gas load. Check the manufacturer's throughput and forepressure limits rather than selecting from nominal speed alone.

For an ideal gas expanding isentropically from a stagnation state `(p_0,T_0)` through a convergent nozzle, choking begins when the throat reaches Mach 1. The critical pressure ratio is `p*/p_0=[2/(γ+1)]^{γ/(γ−1)}`, with `T*/T_0=2/(γ+1)`. If the back-pressure ratio is below the critical value, reducing back pressure further does not increase the throat mass flux for a fixed stagnation state and throat area. Use absolute pressure and state the ideal-gas, adiabatic and negligible-friction assumptions. A convergent-divergent nozzle can then expand the sonic throat flow to a supersonic exit. The isentropic area–Mach relation is `A/A*=(1/M)[(2/(γ+1))(1+(γ−1)M²/2)]^{(γ+1)/[2(γ−1)]}`; select the supersonic root downstream of the throat. Exit static conditions follow from `T_e/T_0=[1+(γ−1)M_e²/2]⁻¹` and `p_e/p_0=(T_e/T_0)^{γ/(γ−1)}`. The ideal design back pressure equals `p_e`; a mismatch produces an underexpanded or overexpanded jet, and sufficiently strong overexpansion can cause shocks or internal separation, outside this isentropic model.

For cross-flow over a tube bank, the maximum gap velocity—not the frontal velocity—sets the Reynolds number used by most tube-bank correlations. Tube pitch, inline or staggered arrangement, number of rows, bypass and leakage paths all affect the result. Determine pressure drop from the applicable gas-bank friction-factor correlation, and select the heat-transfer correlation separately within its stated Reynolds and Prandtl limits. For heat transfer, one commonly used Zukauskas form for `N_L≥16`, `0.7≤Pr≤500` and `10³≤Re_D≤2×10⁵` is `Nu_D=C Re_D^m Pr^0.36(Pr/Pr_s)^0.25`. In this range, an inline bank uses `C=0.27`, `m=0.63`; a staggered bank uses `C=0.35(S_T/S_L)^0.2`, `m=0.60`. For `N_L<16` and `Re_D>1000`, multiply by the arrangement-specific row factor `F`; for five rows, `F=0.93` for both layouts. Evaluate fluid properties at the mean bulk-fluid temperature and `Pr_s` at the tube surface. This is a heat-transfer correlation, not a pressure-drop correlation.

For gas flow across a tube bank, the Jakob pressure-drop correlation gives an arrangement-dependent empirical friction factor. First determine the minimum-flow-area velocity. For an inline bank, or a staggered bank whose transverse gap is the minimum area, `U_max=U_∞S_n/(S_n−D)`; if the diagonal gap controls in a staggered bank, use `U_max=U_∞(S_n/2)/[√((S_n/2)²+S_p²)−D]`. Then `Re_max=ρU_maxD/μ` and `G_max=ρU_max`. For staggered banks, `f'_s=[0.25+0.118/((S_n−D)/D)^1.08]Re_max^−0.16`; for inline banks, `f'_i=[0.044+0.08(S_p/D)/(((S_n−D)/D)^0.43+1.13D/S_p)]Re_max^−0.15`. The gas-bank pressure drop is `Δp=2f'G_max²N/ρ(μ_w/μ_b)^0.14`, where N is the number of rows in the flow direction. Here f' is the empirical tube-bank factor, not the Darcy or Fanning pipe friction factor. Use the correlation only for the stated gas-bank geometry and Reynolds range; the empirical correlation has appreciable scatter (about ±25% in the cited treatment).

In a real plant, the measured pressure difference may include elevation head, acceleration, taps and instrument-line effects. Separate the process model from the measurement model. Record whether the pressure is gauge, absolute or differential, and whether the reported friction factor is Darcy or Fanning. A calculation is only as defensible as its conventions and boundary conditions.

### Formula sheet

- Reynolds number: `Re = ρuD/μ`.
- Darcy–Weisbach: `ΔP = f_D(L/D)(ρu²/2)`.
- Laminar circular-pipe Darcy factor: `f_D = 64/Re`.
- Local fitting loss: `ΔP_local = K(ρu²/2)`.
- Ergun equation: `ΔP/L = 150μ(1-ε)²u/(ε³d_p²) + 1.75ρ(1-ε)u²/(ε³d_p)`.
- Superficial velocity: `u = Q/A_column`.
- Minimum-fluidisation force balance: `(ΔP/L)_mf≈(ρ_p−ρ_f)(1−ε_mf)g`.
- Darcy porous-media law: `u=−(k_perm/μ)(dP/dx)`.
- Pump hydraulic power: `P_h=ρgQH`.
- Vacuum throughput: `Q_th=pS`; conductance: `C=Q_th/(p_1−p_2)`.
- Tube-bank maximum velocity: `U_max=U_∞S_n/(S_n−D); U_max,diag=U_∞(S_n/2)/[√((S_n/2)²+S_p²)−D]`.
- Jakob staggered-bank friction factor: `f'_s=[0.25+0.118/((S_n−D)/D)^1.08]Re_max^−0.16`.
- Jakob inline-bank friction factor: `f'_i=[0.044+0.08(S_p/D)/(((S_n−D)/D)^0.43+1.13D/S_p)]Re_max^−0.15`.
- Jakob gas tube-bank pressure drop: `G_max=ρU_max; Δp=2f'G_max²N/ρ(μ_w/μ_b)^0.14`.
- Zukauskas inline tube-bank heat transfer: `Nu_D=F(0.27)Re_D^0.63Pr^0.36(Pr/Pr_s)^0.25`.
- Zukauskas staggered tube-bank heat transfer: `Nu_D=F[0.35(S_T/S_L)^0.2]Re_D^0.60Pr^0.36(Pr/Pr_s)^0.25`.
- Isentropic critical pressure ratio: `p*/p_0=[2/(γ+1)]^{γ/(γ−1)}`; throat temperature: `T*/T_0=2/(γ+1)`.
- Choked ideal-gas nozzle mass flow: `ṁ=A_t p_0√(γ/(RT_0))[2/(γ+1)]^{(γ+1)/[2(γ−1)]}`.
- Isentropic nozzle area–Mach relation: `A/A*=(1/M)[(2/(γ+1))(1+(γ−1)M²/2)]^{(γ+1)/[2(γ−1)]}`.
- Chamber evacuation at constant effective speed and negligible gas load: `S_eff=(V/t)ln(p_0/p_1)`.
- Pump speed with finite line conductance: `1/S_eff=1/S_p+1/C`.
- Total vacuum gas load: `Q_total=q_sA_s+Q_process+Q_leak+Q_permeation`.
- Steady chamber pressure under constant gas load: `p=Q_total/S_eff`.
- Rate-of-rise gas-load estimate after isolation: `Q≈V(Δp/Δt)`.
- Constant-load chamber transient: `V(dp/dt)=Q−S_eff p; p(t)=Q/S_eff+[p(0)−Q/S_eff]e^{−S_eff t/V}`.

### Worked example 1 — Pressure loss in a turbulent pipe

**Problem.** Water of density `1000 kg m⁻³` flows at a mean velocity of `2.0 m s⁻¹` through a `0.10 m` diameter, `20 m` long pipe. Use a Darcy friction factor of `0.030` to estimate the distributed pressure loss. Ignore fittings and elevation.

**Solution.**

1. Dynamic pressure is `ρu²/2 = 1000(2.0)²/2 = 2000 Pa`.
2. The length-to-diameter ratio is `L/D = 20/0.10 = 200`.
3. Therefore `ΔP = 0.030(200)(2000) = 12,000 Pa = 12.0 kPa`.

The result is a distributed loss only. A real system calculation would add fitting losses and elevation effects. The friction factor was supplied, so this example does not claim that it has been independently selected from a Moody chart.

### Worked example 2 — Pressure gradient through a packed bed

**Problem.** A gas with `ρ = 1.0 kg m⁻³` and `μ = 1.0×10⁻⁵ Pa s` passes through a bed with void fraction `ε = 0.40`, effective particle diameter `d_p = 5.0 mm` and superficial velocity `u = 0.20 m s⁻¹`. Estimate the pressure gradient using the Ergun equation.

**Solution.**

The viscous contribution is
`150(1.0×10⁻⁵)(0.60)²(0.20)/[(0.40)³(0.005)²] = 67.5 Pa m⁻¹`.

The inertial contribution is
`1.75(1.0)(0.60)(0.20)²/[(0.40)³(0.005)] = 131.3 Pa m⁻¹`.

Thus `ΔP/L ≈ 198.8 Pa m⁻¹`. For a uniform bed of length `2.0 m`, the predicted bed pressure drop is approximately `397.5 Pa`. The inertial term still dominates, but the viscous contribution is not negligible. The result assumes a uniformly packed bed and the superficial-velocity convention.

### Solved practice

1. **Select a tube-bank heat-transfer correlation. Air flows across a five-row bank of `D=25 mm` tubes at `Re_D=1.00×10⁴`, `Pr=Pr_s=0.70`; the staggered layout has `S_T/S_L=1.50`. Use `k=0.030 W m⁻¹ K⁻¹`. Compare the mean heat-transfer coefficients for inline and staggered layouts using the Zukauskas correlation.**  
   At `Re_D=10⁴`, the `N_L≥16` inline relation gives `Nu_D=0.27Re_D^0.63Pr^0.36=78.63`; the staggered relation gives `Nu_D=0.35(1.50)^0.2Re_D^0.60Pr^0.36=83.85`. For five rows and `Re_D>1000`, `F=0.93` for both layouts, so `Nu_D=73.13` (inline) and `77.98` (staggered). Since `h=Nu_D k/D`, `h_inline=87.8 W m⁻² K⁻¹` and `h_staggered=93.6 W m⁻² K⁻¹`. This comparison is valid only within the stated correlation range and assumes uniform cross-flow without bypass/leakage; it does not determine pressure drop.

2. **Choked convergent-divergent nozzle design. Air (`γ=1.40`, `R=287 J kg⁻¹ K⁻¹`) enters an adiabatic, frictionless nozzle at `p_0=500 kPa` absolute and `T_0=500 K`. The throat area is `2.00 cm²` and exit area is `4.00 cm²`. Determine the critical throat state and mass flow, then find the supersonic exit Mach number, temperature, pressure and velocity for an ideally expanded design.**  
   The critical pressure ratio is `p*/p_0=0.5283`; the exit pressure found below is lower than `p*`, so the throat is choked. Thus `p*=264.2 kPa`, `T*=416.7 K` and `ṁ=0.1808 kg s⁻¹`. With `A_e/A*=2.00`, solve the area–Mach relation on the supersonic branch to obtain `M_e=2.197`. Then `T_e=T_0/[1+0.2M_e²]=254.4 K`, `p_e=p_0(T_e/T_0)^3.5=46.97 kPa`, and `u_e=M_e√(γRT_e)=702.5 m s⁻¹`. The ideally expanded operating pressure is `p_b=p_e`; a different back pressure creates a non-ideally-expanded jet. This is an isentropic ideal-gas design calculation; real-gas effects, boundary layers, nozzle efficiency and shock/separation losses are excluded.

3. **Vacuum pump and line sizing.** A `2.0 m³` chamber must be evacuated from `1000 Pa` to `100 Pa` in `300 s`. Neglect gas load and assume constant speed. The connecting-line conductance is `C=0.020 m³ s⁻¹`. Find the required effective speed at the chamber and the nominal pump speed.  
   `S_eff=(V/t)ln(p_0/p_1)=(2.0/300)ln(10)=0.01535 m³ s⁻¹`. Since `1/S_eff=1/S_p+1/C`, `S_p=S_eff C/(C−S_eff)=0.0660 m³ s⁻¹` (approximately `3.96 m³ min⁻¹`). The nominal pump speed must exceed the chamber speed because the line conductance limits throughput.

4. **Vacuum gas-load and pump sizing. A chamber has internal surface area `A_s=5.0 m²` and a qualified outgassing rate `q_s=2.0×10⁻⁷ Pa m³ s⁻¹ m⁻²`. During the process it also receives a gas load `Q_process=4.0×10⁻⁶ Pa m³ s⁻¹`. Size the effective chamber pumping speed for `p_target=1.0×10⁻⁴ Pa`. The pump is connected through a line with conductance `C=0.20 m³ s⁻¹`; find the nominal pump speed. State one suitable high-vacuum pump arrangement and one limitation that must be checked.**  
   The wall load is `Q_wall=q_sA_s=(2.0×10⁻⁷)(5.0)=1.0×10⁻⁶ Pa m³ s⁻¹`. Thus `Q_total=Q_wall+Q_process=5.0×10⁻⁶ Pa m³ s⁻¹`. At steady state, `S_eff=Q_total/p_target=0.050 m³ s⁻¹`. With finite line conductance, `S_p=S_eff C/(C−S_eff)=(0.050×0.20)/(0.20−0.050)=0.0667 m³ s⁻¹` (approximately `240 m³ h⁻¹`). A diffusion or turbomolecular high-vacuum pump with a correctly sized backing pump is a possible arrangement; check throughput/forepressure limits, and for a diffusion pump control oil backstreaming. The supplied outgassing rate is a design datum, not a universal value; actual gas load changes with surface preparation, temperature and time.

5. **Tube-bank pressure-drop correlation. Air at 1 atm and 300 K flows across a five-row bank of `D=25 mm` tubes at an approach velocity `U_∞=3.0 m s⁻¹`. The transverse and longitudinal pitches are `S_n=S_p=50 mm`. Use `ρ=1.177 kg m⁻³`, `μ=1.846×10⁻⁵ Pa s`, and `μ_w/μ_b=1.00`. For the staggered bank, verify which gap controls the maximum velocity. Calculate `Re_max`, the Jakob friction factor and pressure drop for both inline and staggered arrangements.**  
   The transverse gap is `S_n−D=25.0 mm`. For the staggered layout, the diagonal gap is `√[(S_n/2)²+S_p²]−D=30.9 mm`, so the transverse gap is smaller and controls both layouts. Thus `U_max=U_∞S_n/(S_n−D)=3.0(0.050/0.025)=6.00 m s⁻¹`. The Reynolds number is `Re_max=ρU_maxD/μ=(1.177)(6.00)(0.025)/(1.846×10⁻⁵)=9.56×10³`; `G_max=ρU_max=7.062 kg m⁻² s⁻¹`. For the inline bank, `f'_i=[0.044+0.08(2.0)/(1.0^0.43+1.13/2.0)]Re_max^−0.15=0.03698`, giving `Δp_i=2f'_iG_max²(5)/ρ=15.7 Pa`. For the staggered bank, `f'_s=[0.25+0.118/1.0^1.08]Re_max^−0.16=0.08491`, giving `Δp_s=2f'_sG_max²(5)/ρ=36.0 Pa`. The viscosity correction is unity by the supplied assumption. These are empirical estimates; the cited correlation carries approximately ±25% scatter and does not include header, bypass, leakage or entrance/exit losses. The bank friction factor is not a pipe Darcy/Fanning factor.

6. **A bed has `ρ_p=2500 kg m⁻³`, `ρ_f=1.2 kg m⁻³` and `ε_mf=0.45`. Estimate the minimum-fluidisation pressure gradient.**  
   `(ΔP/L)_mf≈(2500−1.2)(1−0.45)(9.81)=1.35×10⁴ Pa m⁻¹`. The estimate assumes a uniform bed and neglects wall/support effects.

### Checkpoint

A packed-bed filter shows a higher pressure drop than predicted at the same measured flow. Identify at least three physical or measurement causes, and state which additional observations would help distinguish plugging, compaction, channeling and a faulty pressure measurement.

---

# MT252 — Phase Diagrams

## Lesson 3: Binary invariant reactions and microstructure formation

### 3.1 What makes a reaction invariant?

A binary phase diagram describes equilibrium among phases as temperature and composition vary at fixed pressure. At an invariant reaction, three phases coexist at a particular temperature and composition. The Gibbs phase rule for a condensed binary system at fixed pressure is
$F = C - P + 1 = 2 - P + 1 = 3-P$.
For three phases, $F=0$: temperature and phase compositions are fixed at equilibrium. This is why a three-phase reaction occurs at a horizontal isotherm in a conventional binary diagram.

An invariant reaction is written with the phases on the two sides of the reaction. The notation is not merely a label: it records which phase disappears and which phases form. A eutectic reaction is $L \to \alpha + \beta$; a peritectic reaction is $L + \alpha \to \beta$; and a eutectoid reaction is $\gamma \to \alpha + \beta$. Monotectic and syntectic reactions involve liquid phases and have different reactant/product arrangements. Read the arrows before predicting a microstructure.

### 3.2 Eutectic and eutectoid transformations

At a eutectic composition and temperature, one liquid transforms into two solid phases. The two solids generally grow cooperatively because both must reject or absorb solute to maintain their compositions. The resulting eutectic microconstituent may be lamellar, rod-like or otherwise morphologically arranged; morphology depends on growth conditions and interfacial energies, not only on the equilibrium diagram.

A eutectoid reaction has the same phase-count structure but occurs entirely in the solid state: one solid phase transforms into two different solid phases. In steels, the eutectoid transformation of austenite produces ferrite and cementite under the conditions represented by the metastable Fe–Fe₃C diagram. The product is pearlite, a two-phase microconstituent. Do not confuse a phase with a microconstituent: pearlite is not a single thermodynamic phase.

### 3.3 Peritectic, monotectic and syntectic reactions

A peritectic reaction occurs when liquid and one solid phase react to form a different solid phase. Because the product layer can separate the reactants, diffusion through that layer may limit completion in practical cooling. The equilibrium diagram predicts the reaction; kinetics determine how fully it proceeds in a real casting.

A monotectic reaction has one liquid transforming into another liquid plus a solid, commonly written $L_1 \to L_2 + \alpha$. Liquid immiscibility is central to this reaction. A syntectic reaction combines two liquids to form one solid, $L_1 + L_2 \to \alpha$. These reactions are less common in introductory alloy examples than eutectic and peritectic reactions, but their notation and phase relationships must be recognised. The exact reaction direction is determined by the diagram and cooling/heating path.

A binary diagram can contain more than one invariant point. An intermediate compound may split the composition range into two subsidiary diagrams, so each side can contain its own eutectic or peritectic reaction; additional liquid immiscibility can introduce monotectic features. Read every invariant isotherm from its phase fields and reaction direction rather than assuming a diagram has only one eutectic. The order in which invariant reactions are encountered depends on the alloy composition and thermal path.

### 3.4 Tie lines, phase fractions and microconstituents

At a temperature inside a two-phase field, a horizontal tie line gives the equilibrium composition of each phase at its boundary. The lever rule follows from conservation of total composition. For an $\alpha +\beta$ field with bulk composition $C_0$, phase compositions $C_\alpha$ and $C_\beta$, and mass fractions $f_\alpha$, $f_\beta$:
$f_\alpha =\frac{C_\beta -C_0}{C_\beta -C_\alpha }$ and $f_\beta =\frac{C_0-C_\alpha }{C_\beta -C_\alpha }$.
The fractions must sum to one. These are phase fractions at the selected temperature, not necessarily the fractions of named microconstituents formed earlier during cooling.

For a hypoeutectic alloy, primary α forms before the eutectic temperature; the remaining liquid then forms the eutectic microconstituent. The fraction of eutectic microconstituent just below the eutectic temperature equals the liquid fraction just above it. A corresponding distinction applies to hypereutectic alloys. Always specify whether the question asks for phase fraction, primary constituent fraction or eutectic microconstituent fraction.

### Formula sheet

- Fixed-pressure condensed binary phase rule: $F=C-P+1=3-P$.
- Eutectic: $L \to \alpha +\beta$.
- Peritectic: $L+\alpha \to \beta$.
- Eutectoid: $\gamma \to \alpha +\beta$.
- Monotectic: $L_1 \to L_2+\alpha$.
- Syntectic: $L_1+L_2 \to \alpha$.
- Lever rule: $f_\alpha =\frac{C_\beta -C_0}{C_\beta -C_\alpha }$; $f_\beta =\frac{C_0-C_\alpha }{C_\beta -C_\alpha }$.

### Worked example 1 — Phase fractions in a eutectic two-solid field

**Problem.** Just below the eutectic temperature, an alloy has overall composition $C_0=40\,\mathrm{wt\%}\,\mathrm{B}$. The equilibrium compositions of α and β at that temperature are $C_\alpha =20\,\mathrm{wt\%}\,\mathrm{B}$ and $C_\beta =80\,\mathrm{wt\%}\,\mathrm{B}$. Find the mass fractions of α and β.

**Solution.**

$f_\alpha =\frac{80-40}{80-20}=\frac{40}{60}=0.667$.

$f_\beta =\frac{40-20}{80-20}=\frac{20}{60}=0.333$.

The sum is $1.000$, satisfying the mass-fraction balance. The result gives phase fractions, not automatically the eutectic microconstituent fraction if primary solid formed before the eutectic reaction.

### Worked example 2 — Primary solid and eutectic microconstituent

**Problem.** A hypoeutectic alloy has $C_0=40\,\mathrm{wt\%}\,\mathrm{B}$. At the eutectic temperature, the α composition is $18\,\mathrm{wt\%}\,\mathrm{B}$ and the eutectic liquid composition is $61\,\mathrm{wt\%}\,\mathrm{B}$. Estimate the primary α fraction formed before the eutectic reaction and the eutectic microconstituent fraction formed from the remaining liquid.

**Solution.**

Immediately above the eutectic temperature, the system is $\alpha +L$. The lever rule gives the primary α fraction:
$f_{\alpha ,\text{primary}}=\frac{61-40}{61-18}=\frac{21}{43}=0.488$.

The liquid fraction is
$f_L=\frac{40-18}{61-18}=\frac{22}{43}=0.512$.

At the eutectic temperature, that remaining liquid transforms into the eutectic microconstituent. Therefore the eutectic microconstituent fraction is approximately $0.512$ by mass, assuming equilibrium immediately before the reaction and no material loss.

### Solved practice

1. **For a condensed binary system at fixed pressure, find F when two phases coexist.**  
   $F=3-2=1$; one independent intensive variable remains.

2. **Write the eutectoid reaction in phase notation.**  
   $\gamma \to \alpha +\beta$.

3. **An alloy has $C_0=30$, $C_\alpha =10$ and $C_\beta =70\,\mathrm{wt\%}\,\mathrm{B}$. Find $f_\alpha$.**  
   $f_\alpha =\frac{70-30}{70-10}=\frac{40}{60}=0.667$.

4. **For the same alloy, find $f_\beta$.**  
   $f_\beta =\frac{30-10}{70-10}=\frac{20}{60}=0.333$; the fractions sum to one.

5. **Why is pearlite a microconstituent rather than a phase?**  
   It contains two distinct phases, ferrite and cementite, arranged in a characteristic morphology.

6. **A peritectic product forms around a primary solid. Why may the reaction be incomplete during practical cooling?**  
   The product layer can separate liquid from the original solid, requiring diffusion through the product layer; finite time and cooling rate can prevent equilibrium completion.

### Checkpoint

For a hypoeutectic binary alloy, explain the sequence from liquid to primary α plus liquid and then to primary α plus eutectic microconstituent. Identify which lever-rule result gives the eutectic microconstituent fraction and why it is not the same as the final α phase fraction.

---

# MT253 — Principles of Extractive Metallurgy

## Lesson 3: Pyrometallurgical foundations — combustion, roasting, calcination and smelting

### 3.1 Why high-temperature extraction uses distinct unit operations

Pyrometallurgy uses heat to drive chemical reactions and separate phases. The route may include drying, calcination, roasting, agglomeration, smelting, converting and refining. These operations are not interchangeable. Drying removes physically held moisture; calcination decomposes a compound by heating, often releasing a gas; roasting heats an ore in a controlled atmosphere to change its chemical state; smelting produces a molten phase separation, commonly metal or matte plus slag.

A process flowsheet links the operations. For each stage, identify the feed, product, reaction, atmosphere, temperature range, heat source and material streams. The same metal may be extracted through different routes depending on mineralogy, grade, impurities, energy cost and environmental constraints. A balanced reaction is the starting point for a material balance, not a complete plant design.

### 3.2 Combustion and theoretical oxygen

Fuel combustion supplies heat and may also create a reducing atmosphere. For complete carbon combustion:
`C + O₂ → CO₂`.
For incomplete combustion:
`2C + O₂ → 2CO`.
Carbon monoxide can act as a reducing gas in a furnace. The oxygen requirement follows from reaction stoichiometry. Actual furnaces often use excess air to promote combustion, but excess air also heats additional nitrogen and residual oxygen, increasing flue-gas volume and potentially reducing thermal efficiency.

For a fuel containing several combustible species, calculate the oxygen requirement for each reaction and sum the contributions. Convert air to oxygen using the stated dry-air composition assumption; a common first approximation is 21 mol% oxygen. Distinguish theoretical oxygen from actual supplied oxygen. If the excess-air ratio is `λ`, then actual air is `λ` times the stoichiometric air, where `λ>1` indicates excess air.

### 3.3 Roasting and calcination: control the reaction atmosphere

Sulfide roasting commonly uses oxygen to convert sulfide minerals into oxides while producing sulfur dioxide. For zinc sulfide:
`ZnS + 3/2 O₂ → ZnO + SO₂`.
The equation shows one mole of ZnS produces one mole each of ZnO and SO₂. Sulfur dioxide is an important emissions and process-gas stream; in industrial practice it may be captured and converted to sulfuric acid rather than released.

Calcination can decompose carbonates. For limestone:
`CaCO₃ → CaO + CO₂`.
The reaction consumes heat and releases carbon dioxide. The calcined lime can serve as a flux in a later smelting stage. The temperature and gas partial pressure affect equilibrium and reaction rate. A balanced equation does not by itself establish the required residence time or furnace temperature.

### 3.4 Smelting, slag and reduction

Smelting uses high temperature to produce a liquid phase separation. A slag collects selected gangue and impurity oxides; a metal or matte phase concentrates valuable components. Fluxes are added to adjust slag chemistry and melting behaviour. Slag basicity is often expressed using a specified oxide ratio, but conventions differ by process; state the exact definition rather than using the word "basicity" without a formula.

Reduction removes oxygen from a metal oxide. Carbon and carbon monoxide are common reducing agents in high-temperature processes. Whether reduction is thermodynamically favourable depends on temperature and gas composition; kinetics, contact and mass transfer also matter. Slag viscosity, density difference and settling time influence metal/slag separation. A good extraction calculation therefore tracks valuable metal, slag-forming oxides, gas products and unrecovered losses.

### Formula sheet

- Carbon complete combustion: `C+O₂→CO₂`.
- Carbon incomplete combustion: `2C+O₂→2CO`.
- Stoichiometric oxygen: sum the oxygen coefficients from balanced reactions on a consistent molar basis.
- Excess-air ratio: `λ = actual air / stoichiometric air`.
- Zinc sulfide roasting: `ZnS + 3/2 O₂ → ZnO + SO₂`.
- Limestone calcination: `CaCO₃ → CaO + CO₂`.
- Theoretical product mass: `m_product = m_feed × purity × (ν_product M_product)/(ν_feed M_feed)`.

### Worked example 1 — Zinc sulfide roasting material balance

**Problem.** A feed contains `1000 kg` of material at `90 wt%` ZnS. Assume complete roasting by `ZnS + 3/2 O₂ → ZnO + SO₂`. Estimate the theoretical ZnO produced and oxygen consumed. Use molar masses `M_ZnS=97.44 kg kmol⁻¹`, `M_ZnO=81.38 kg kmol⁻¹` and `M_O₂=32.00 kg kmol⁻¹`.

**Solution.**

1. Pure ZnS in the feed is `1000×0.90=900 kg`.
2. ZnS amount is `900/97.44=9.236 kmol`.
3. The reaction gives one mole ZnO per mole ZnS, so ZnO is `9.236×81.38=751.7 kg`.
4. Oxygen requirement is `1.5×9.236=13.854 kmol`, or `13.854×32.00=443.3 kg O₂`.

These are theoretical values for complete conversion. They exclude excess air, incomplete reaction, dust loss and downstream yield.

### Worked example 2 — Theoretical air for carbon combustion

**Problem.** A furnace burns `100 kg` of pure carbon completely to CO₂. Estimate the stoichiometric oxygen and dry air required. Use `M_C=12 kg kmol⁻¹` and assume dry air contains `21 mol%` O₂.

**Solution.**

1. Carbon amount is `100/12=8.333 kmol`.
2. The reaction requires one mole O₂ per mole C, so oxygen required is `8.333 kmol`, or `266.7 kg O₂`.
3. Dry air amount is `8.333/0.21=39.68 kmol air`.
4. Using an average dry-air molar mass of approximately `28.97 kg kmol⁻¹`, air mass is `39.68×28.97≈1150 kg`.

This is stoichiometric air, not a practical furnace setpoint. Real operation generally requires an excess-air or controlled-atmosphere specification.

### Solved practice

1. **Balance the calcination reaction for magnesium carbonate.**  
   `MgCO₃ → MgO + CO₂` is already balanced 1:1:1.

2. **How many kmol O₂ are needed to burn 2.0 kmol C completely to CO₂?**  
   The ratio is 1:1, so `2.0 kmol O₂`.

3. **For 10 kmol C, calculate stoichiometric dry air at 21 mol% O₂.**  
   `n_air=10/0.21=47.62 kmol`.

4. **A feed has 500 kg of ZnS at 80 wt% purity. Find pure ZnS mass.**  
   `500×0.80=400 kg ZnS`.

5. **Name the main gas product of ZnS oxidative roasting and one responsible process concern.**  
   `SO₂`; it requires effective capture and treatment because of its environmental and health impacts.

6. **Why is a balanced reduction reaction insufficient to guarantee high metal recovery?**  
   Equilibrium, kinetics, gas/solid contact, slag chemistry, mass transfer, residence time and physical separation all affect actual conversion and recovery.

### Checkpoint

Compare roasting and calcination using one sulfide and one carbonate example. Then explain how the products of roasting enter a subsequent smelting or reduction stage, identifying at least one gas stream and one slag-forming stream that must be managed.

---

# MT254 — X-ray Diffraction & Electron Microscopy

## Lesson 3: Powder diffraction, indexing and lattice parameters

### 3.1 A diffraction peak is a geometric constraint

In a crystalline solid, regularly spaced lattice planes scatter X-rays. Constructive interference occurs when the path difference between rays scattered by adjacent planes equals an integer number of wavelengths. For first-order diffraction:
`λ = 2d sinθ`,
where `λ` is the X-ray wavelength, `d` is interplanar spacing and `θ` is the Bragg angle. A powder diffractometer usually reports the detector angle `2θ`, so calculations must use half the displayed angle.

Each peak therefore constrains a plane spacing. A pattern contains a set of peaks, and indexing assigns Miller indices `(hkl)` to them. A single peak rarely identifies a structure uniquely. Reliable identification uses several peaks, their relative positions and intensities, expected systematic absences, reference patterns and the possibility of overlapping phases.

### 3.2 Cubic lattice geometry and systematic absences

For a cubic crystal with lattice parameter `a`, the spacing of the `(hkl)` planes is
`d_{hkl}=a/√(h²+k²+l²)`.
Combining this with Bragg's law gives a relationship between measured peak position and the lattice parameter. For a cubic powder pattern, the sequence of `1/d²` values is proportional to `h²+k²+l²`. This helps identify candidate indexing sequences.

Do not apply the cubic spacing equation to non-cubic crystals. For a tetragonal lattice, `1/d²=(h²+k²)/a²+l²/c²`; for a hexagonal lattice, `1/d²=4(h²+hk+k²)/(3a²)+l²/c²`. These relations assume the stated crystal systems and their conventional lattice parameters. Establish the likely symmetry before indexing, test several reflections and check whether one consistent set of lattice parameters explains the pattern. Lower-symmetry systems require the full unit-cell metric.

The lattice type controls which reflections are allowed. For a body-centred cubic (BCC) lattice, reflections are allowed when `h+k+l` is even. For a face-centred cubic (FCC) lattice, allowed reflections have indices that are all odd or all even. These are systematic absences caused by the lattice structure factor. They are not random weak peaks. Real patterns can still contain extra peaks from another phase, impurities, texture, multiple diffraction or instrument artefacts.

### 3.3 Structure factor and intensity

Peak position primarily provides lattice-spacing information; peak intensity contains additional structural information. The structure factor is the complex sum of scattering amplitudes from atoms in the unit cell:
`F_{hkl}=Σ_j f_j exp[2πi(hx_j+ky_j+lz_j)]`,
where `f_j` is the atomic scattering factor and `(x_j,y_j,z_j)` is the fractional coordinate of atom `j`. The measured intensity is proportional to `|F_{hkl}|²` multiplied by geometric, multiplicity, Lorentz-polarisation, absorption and other factors.

A reflection can be systematically absent when the structure-factor sum cancels. Relative intensities also depend on atomic species, thermal motion, preferred orientation, absorption and specimen preparation. Do not infer phase abundance directly from raw peak height without a suitable quantitative method and corrections.

### 3.4 Indexing workflow and common errors

A defensible introductory indexing workflow is: calibrate or verify the instrument; identify candidate peaks; convert `2θ` to `θ`; calculate `d` using Bragg's law; test candidate `(hkl)` sequences; estimate `a` from several reflections; check systematic absences; and compare all strong peaks against a reference pattern. Report the radiation wavelength and whether a correction for instrumental zero shift or specimen displacement was applied.

Peak overlap, Kα doublets, residual stress, crystallite-size broadening and microstrain can complicate the pattern. A broad peak is not automatically evidence of a small particle: coherent diffraction-domain size, microstrain and instrumental broadening all contribute. Use multiple peaks and an appropriate model before drawing a microstructural conclusion.

### Formula sheet

- Bragg law: `nλ=2d sinθ` (usually use `n=1`).
- Cubic spacing: `d_{hkl}=a/√(h²+k²+l²)`.
- Cubic lattice parameter: `a=d_{hkl}√(h²+k²+l²)`.
- Tetragonal spacing: `1/d²=(h²+k²)/a²+l²/c²`.
- Hexagonal spacing: `1/d²=4(h²+hk+k²)/(3a²)+l²/c²`.
- BCC reflection condition: `h+k+l` even.
- FCC reflection condition: `h,k,l` all odd or all even.
- Structure factor: `F_{hkl}=Σ_j f_j exp[2πi(hx_j+ky_j+lz_j)]`; intensity contains `|F_{hkl}|²`.

### Worked example 1 — Lattice parameter of a BCC metal

**Problem.** A powder pattern collected using Cu Kα radiation (`λ=1.5406 Å`) has a peak at `2θ=44.70°`. Treat it as the BCC (110) reflection. Estimate the lattice parameter.

**Solution.**

1. Bragg angle is `θ=44.70°/2=22.35°`.
2. For first order, `d=λ/(2 sinθ)=1.5406/[2 sin(22.35°)]≈2.026 Å`.
3. For (110), `h²+k²+l²=1+1+0=2`.
4. Therefore `a=d√2≈2.026×1.4142=2.865 Å`.

The result is consistent with a BCC lattice parameter near `2.87 Å`. A real indexing result should use several peaks rather than one assumed assignment.

### Worked example 2 — Interplanar spacing from a measured angle

**Problem.** A first-order diffraction peak occurs at `2θ=30.00°` using radiation of wavelength `1.5406 Å`. Calculate the interplanar spacing.

**Solution.**

`θ=15.00°`.

`d=λ/(2 sinθ)=1.5406/[2 sin(15.00°)]≈2.976 Å`.

The detector angle is not substituted directly into the sine. Using `2θ` instead of `θ` would produce an incorrect spacing.

### Solved practice

1. **A peak is reported at `2θ=60°`. What Bragg angle is used in the first-order equation?**  
   `θ=30°`.

2. **For cubic (200), write `d` in terms of `a`.**  
   `d_{200}=a/√4=a/2`.

3. **Is the BCC (111) reflection allowed?**  
   `1+1+1=3`, which is odd; it is systematically absent for an ideal BCC lattice.

4. **Is the FCC (220) reflection allowed?**  
   All indices are even, so it is allowed.

5. **A cubic reflection has `d=1.50 Å` and indices (200). Find `a`.**  
   `a=d√4=1.50×2=3.00 Å`.

6. **Why should several peaks be used to estimate a lattice parameter?**  
   Multiple reflections reveal indexing mistakes and reduce sensitivity to peak-position uncertainty, specimen displacement and zero shift.

### Checkpoint

Given a powder pattern with several measured `2θ` values, outline a reproducible indexing sequence for testing BCC and FCC candidates. Explain how systematic absences and a multi-peak lattice-parameter consistency check distinguish a plausible assignment from a coincidental match.

---

# MT255 — Instrumental Methods of Analysis

## Lesson 3: Molecular spectroscopy — infrared and ultraviolet-visible methods

### 3.1 Spectroscopy measures transitions between energy states

Spectroscopy studies how matter interacts with electromagnetic radiation. A molecule can absorb radiation when the photon energy matches an allowed transition between molecular energy states. Infrared (IR) absorption commonly excites vibrational modes; ultraviolet-visible (UV–Vis) absorption commonly involves electronic transitions. The instrument records a response as a function of wavelength or wavenumber, and the pattern can reveal chemical bonds, chromophores or concentration.

Photon energy is `E=hν=hc/λ`. Wavenumber is `ṽ=1/λ`, commonly expressed in `cm⁻¹` for IR spectroscopy. Shorter wavelength corresponds to higher photon energy. Keep wavelength and wavenumber units explicit; converting metres to centimetres incorrectly creates powers-of-ten errors.

### 3.2 Infrared absorption and molecular vibrations

A molecular vibration is IR-active when it produces a change in dipole moment. The vibrational frequency depends approximately on the bond's force constant and the reduced mass of the vibrating atoms. A simplified diatomic oscillator model gives
`ν=(1/2π)√(k/μ_r)`,
where `k` is the effective force constant and `μ_r` is reduced mass. Stronger bonds generally vibrate at higher frequency; heavier atoms generally lower the frequency for a comparable bond.

An IR spectrum is often plotted as absorbance or transmittance versus wavenumber. Functional-group regions provide useful clues, while the fingerprint region contains many coupled vibrations that can help distinguish compounds. A peak should not be assigned from one number alone: compare the full pattern, sample state, reference spectrum and possible overlap. FTIR instruments use an interferometer and Fourier transformation to recover the spectrum; the transformation is a measurement-processing step, not a different molecular selection rule.

For an ideal harmonic vibrational oscillator, the principal IR transition obeys `Δv=±1`. Real molecular potentials are anharmonic, so weak overtones and combination bands can also appear. A normal mode is IR-active only when vibration changes the molecular dipole moment; mathematically, the dipole moment derivative along the normal coordinate must be non-zero. Symmetry can therefore make some modes weak or inactive. Do not interpret every absent band as proof that a bond or functional group is absent: concentration, sample geometry, overlap and selection rules also affect intensity.

### 3.3 UV–Visible absorption and Beer–Lambert law

UV–Vis absorption is useful for species with electronic transitions in the measured spectral range. For a dilute absorbing solution under suitable conditions, the Beer–Lambert law is
`A=εbc`,
where `A` is absorbance, `ε` is molar absorptivity, `b` is optical path length and `c` is concentration. Absorbance is dimensionless; if `ε` is in `L mol⁻¹ cm⁻¹` and `b` is in cm, concentration is in `mol L⁻¹`.

The law assumes a suitable monochromatic beam, a stable chemical species, a clear sample and a concentration range where the response is linear. Stray light, scattering, chemical equilibria, high concentration and dirty cuvettes can cause departures. Quantitative work should use a blank and a calibration curve over the relevant range. If a sample lies outside the calibrated range, dilute it and account for the dilution factor.

Electronic transitions also obey selection rules. For an electric-dipole transition, spin is normally conserved (`ΔS=0`); transitions that change total spin are spin-forbidden and are often weak. In centrosymmetric complexes, the Laporte rule allows transitions that change parity (`g↔u`) and forbids `g↔g` or `u↔u` electric-dipole transitions. Many transition-metal `d–d` bands are therefore weak, although vibronic coupling, distortion and loss of inversion symmetry can relax the rule. These rules guide interpretation; they do not replace comparison with the full spectrum and chemical environment.

### 3.4 Calibration, sample preparation and interpretation

A calibration curve relates instrument response to known standards. For a linear calibration `A=mc+b_0`, the slope `m` is sensitivity and `b_0` is the intercept. The intercept should not be forced to zero unless the measurement design and residuals justify it. Use replicate standards and samples to assess repeatability; inspect residuals rather than relying only on a high coefficient of determination.

Sample preparation can dominate analytical uncertainty. Solids may need dissolution, digestion, extraction or controlled surface preparation. For IR, sample thickness, contact and moisture affect the spectrum; for UV–Vis, path length, solvent, blank and turbidity matter. A reported concentration should include the calibration range, dilution, blank treatment and uncertainty where known. This course complements MT254: spectroscopy identifies molecular/electronic response and does not replace XRD or electron microscopy for crystal structure and morphology.

### Formula sheet

- Photon energy: `E=hν=hc/λ`.
- Wavenumber: `ṽ=1/λ` (use consistent length units).
- Approximate diatomic vibration: `ν=(1/2π)√(k/μ_r)`.
- Harmonic vibrational selection rule: `Δv=±1`; IR activity requires a non-zero dipole-moment derivative.
- Electric-dipole electronic transitions: `ΔS=0`; centrosymmetric systems follow the Laporte parity rule.
- Beer–Lambert: `A=εbc`.
- Linear calibration: `A=mc+b_0`.
- Dilution: `C_1V_1=C_2V_2`.

### Worked example 1 — Concentration from Beer–Lambert law

**Problem.** A solution has absorbance `A=0.600` at the analytical wavelength. Its molar absorptivity is `ε=150 L mol⁻¹ cm⁻¹`, and the cuvette path length is `b=1.00 cm`. Estimate concentration.

**Solution.**

`c=A/(εb)=0.600/[150×1.00]=0.00400 mol L⁻¹`.

Thus `c=4.00×10⁻³ mol L⁻¹`. The result assumes the sample lies in the linear Beer–Lambert range and the blank and wavelength are appropriate.

### Worked example 2 — Concentration from a calibration line

**Problem.** A UV–Vis calibration is `A=0.0250c+0.010`, where `c` is concentration in `mg L⁻¹`. A diluted sample gives `A=0.510`. The original sample was diluted by a factor of 5. Find the original concentration.

**Solution.**

For the diluted sample:
`c_d=(A-0.010)/0.0250=(0.510-0.010)/0.0250=20.0 mg L⁻¹`.

Undo the dilution:
`c_original=5×20.0=100 mg L⁻¹`.

The reported value is valid only if the diluted sample lies within the calibration range and the calibration matrix is appropriate.

### Solved practice

1. **A solution has `A=0.30`, `ε=100 L mol⁻¹ cm⁻¹` and `b=1.0 cm`. Find `c`.**  
   `c=0.30/(100×1.0)=0.0030 mol L⁻¹`.

2. **A cuvette path length doubles while concentration and absorptivity remain constant. What happens to absorbance in the Beer–Lambert range?**  
   Absorbance doubles because `A∝b`.

3. **A stock solution of `0.20 mol L⁻¹` is used to prepare `100 mL` of `0.050 mol L⁻¹` solution. Find stock volume.**  
   `V_1=C_2V_2/C_1=(0.050×100)/0.20=25 mL`.

4. **A sample has strong scattering/turbidity. Why can direct UV–Vis concentration measurement be biased?**  
   Scattering removes light from the detector and can be interpreted as absorption, violating the simple Beer–Lambert model.

5. **What molecular change is required for a vibration to be IR-active?**  
   The vibration must produce a change in molecular dipole moment.

6. **Why is a calibration intercept not automatically set to zero?**  
   Blank offset, background signal and instrument response may produce a real intercept; forcing zero can bias the slope and inferred concentration.

### Checkpoint

A solid alloying additive is dissolved and analysed by UV–Vis using a coloured complex. Describe the calibration and sample-preparation steps needed for a defensible concentration result. Identify two ways the matrix could change the response and explain how you would detect or control them.

---

# MT256 — Measurements and Control

## Lesson 3: Temperature and strain measurement in metallurgical systems

### 3.1 Temperature is inferred from a calibrated physical response

Temperature scales must be stated with the measurement. Kelvin and Celsius have equal interval sizes with `T(K)=t(°C)+273.15`; Fahrenheit uses `t(°F)=1.8t(°C)+32`. Temperature differences in kelvin and degrees Celsius have the same numerical magnitude, but absolute-temperature equations require kelvin.

A sensor does not measure temperature in the abstract; it produces a physical response that is related to temperature through a calibration model. Liquid-in-glass thermometers infer temperature from liquid expansion; bimetallic thermometers use differential expansion of bonded metals; filled-system thermometers transmit bulb-fluid expansion through a capillary to a pressure-responsive indicator. Their range, response, installation, mechanical shock, ambient compensation and calibration differ. Thermocouples use the Seebeck effect: a voltage develops around a circuit made from dissimilar conductors when their junctions are at different temperatures. The measured voltage depends on both the measuring and reference junction temperatures, so cold-junction compensation is essential.

For a limited temperature interval, a thermocouple may be approximated by `E≈S(T_h-T_c)`, where `S` is an average Seebeck coefficient. Real thermocouple response is nonlinear and type-specific; practical instruments use standard reference tables or calibrated polynomial functions. The simple linear approximation is useful for understanding, not for replacing the appropriate calibration. For a local high-temperature check, use the reference function and local Seebeck coefficient rather than extending one average sensitivity across the range. NIST Monograph 175, Table 7.3.3, gives a Type K reference emf of `41.2756 mV` and local Seebeck coefficient `38.981 μV °C⁻¹` at `1000 °C` with a `0 °C` reference junction. A small deviation may be estimated by `ΔT≈ΔE/S(T)`; final calibration should use the NIST ITS-90 reference table/inverse function and the probe's own calibration certificate.

### 3.2 Resistance thermometers and thermistors

A resistance temperature detector (RTD) uses the temperature dependence of electrical resistance, commonly in a platinum element. Over a limited range, a first-order approximation is
`R_T=R_0[1+α(T-T_0)]`,
where `R_0` is resistance at reference temperature `T_0` and `α` is the temperature coefficient. A Pt100 has nominal resistance `100 Ω` at `0 °C`. The linear equation is an approximation; standard RTD calibration curves include additional terms over wider ranges.

Thermistors use semiconducting materials and can have a much larger, nonlinear resistance change with temperature. They are sensitive but may have a narrower useful range than industrial thermocouples or RTDs. Sensor selection depends on temperature range, response time, environment, accuracy, drift, mechanical robustness and installation. A furnace sensor also needs suitable protection from oxidation, slag attack, radiation and thermal shock.

### 3.3 Non-contact temperature and measurement installation

Optical and radiation pyrometers infer temperature from emitted thermal radiation. Their accuracy depends on emissivity, wavelength, optical path, target size, reflected background radiation and calibration. A shiny or changing surface can produce a large error if emissivity is assumed incorrectly. A two-colour pyrometer can reduce some emissivity sensitivity under particular assumptions, but it does not eliminate all optical and surface effects. For a narrow-band monochromatic pyrometer operating in the Wien region, equating the measured radiance of a grey surface to blackbody radiance at brightness temperature `T_b` gives `1/T_b=1/T−(λ/c_2)ln ε_λ`, where `λ` is wavelength, `ε_λ` is spectral emissivity and `c_2=1.4388×10⁻² m K`. For `ε_λ<1`, the brightness temperature is below the actual surface temperature. This correction requires a defensible wavelength-specific emissivity and control of reflected background radiation; it is not a substitute for manufacturer calibration or a full Planck-law calculation outside the Wien approximation.

Pyrometric cones, crayons, paints and pellets provide threshold or heatwork indications rather than continuous temperature readings. A pyrometric cone bends or deforms when its calibrated heatwork is reached; heatwork depends on both temperature and time, so cone number is not a unique instantaneous temperature. Temperature-indicating crayons/paints change state or mark at a specified nominal threshold under stated conditions, while pellets may soften or melt. Use the manufacturer's calibration range, atmosphere and heating-rate instructions; surface contact, thermal lag and local gradients limit interpretation.

Installation can matter as much as sensor choice. A thermocouple inserted too shallowly may measure a stem-conduction-biased temperature; poor contact creates lag; an RTD with unsuitable lead wiring can include lead resistance; and a pyrometer aimed at a reflected hot surface may not measure the target itself. A complete measurement specification states the sensor, range, calibration, mounting, response time, reference junction or wiring arrangement, uncertainty and maintenance interval.

### 3.4 Strain gauges and mechanical measurement

A resistance strain gauge changes electrical resistance when stretched or compressed. Its gauge factor is
`GF=(ΔR/R)/ε_s`,
where `ε_s` is mechanical strain. Strain is dimensionless and is often reported in microstrain (`με`), where `1 με=10⁻⁶`. Bonded foil gauges are attached directly to the test surface and measure local surface strain; unbonded wire gauges are tensioned between supports inside a transducer and are commonly used in load-cell/force-sensor assemblies. The bridge circuit converts the small resistance change into a measurable voltage. Temperature compensation, gauge alignment, bonding quality, lead-wire effects and mechanical creep must be controlled.

Gauge alloys are selected for gauge factor, temperature coefficient, fatigue life, stability, self-heating and service environment. Constantan and Ni–Cr-based Karma-type alloys are common foil-gauge materials; the exact grade and compensation range must be taken from the manufacturer's data. Do not assume one alloy is suitable for high-temperature service merely because it has a high gauge factor.

A strain gauge measures local strain, not force directly. Force or stress requires a mechanical model and suitable geometry/material properties. A load cell combines an elastic element and strain gauges with a calibration linking bridge output to force. In a hot metallurgical process, sensor placement and thermal protection are critical; a room-temperature calibration may not remain valid under severe thermal gradients.

### Formula sheet

- Celsius/Kelvin: `T(K)=t(°C)+273.15`.
- Celsius/Fahrenheit: `t(°F)=1.8t(°C)+32`.
- Linear thermocouple approximation: `E≈S(T_h-T_c)` (local approximation only).
- Local thermocouple temperature error: ΔT≈ΔE/S(T).
- First-order RTD model: `R_T=R_0[1+α(T-T_0)]`.
- Monochromatic pyrometer, Wien approximation: 1/T_b=1/T−(λ/c_2)ln ε_λ.
- Gauge factor: `GF=(ΔR/R)/ε_s`.
- Strain: `ε_s=ΔL/L`.
- Microstrain: `1 με=10⁻⁶`.
- Force from a calibrated load cell: use its stated calibration relation, not strain alone.

### Worked example 1 — Pt100 resistance at elevated temperature

**Problem.** A Pt100 RTD has `R_0=100.0 Ω` at `0 °C`. Use the first-order coefficient `α=0.00385 °C⁻¹` to estimate resistance at `150 °C`.

**Solution.**

`R_T=100.0[1+0.00385(150-0)]`.

`R_T=100.0(1+0.5775)=157.75 Ω`.

The value is a first-order estimate. A calibrated industrial measurement should use the appropriate RTD standard curve and account for lead-wire configuration.

### Worked example 2 — Strain from a resistance-gauge measurement

**Problem.** A strain gauge has gauge factor `GF=2.00`. Under load its resistance changes by `0.16 Ω` from an initial `200 Ω`. Estimate strain in microstrain.

**Solution.**

`ΔR/R=0.16/200=0.00080`.

`ε_s=(ΔR/R)/GF=0.00080/2.00=0.00040`.

In microstrain:
`ε_s=0.00040×10⁶=400 με`.

The sign (tension or compression) requires the direction of resistance change and gauge wiring convention; the calculation above gives the magnitude.

### Solved practice

1. **A thermocouple has local average sensitivity `40 μV °C⁻¹` and a junction temperature difference of `250 °C`. Estimate output.**  
   `E≈40×250=10,000 μV=10.0 mV`.

2. **A Pt100 has `R_0=100 Ω`, `α=0.00385 °C⁻¹`. Estimate resistance at `100 °C` using the linear model.**  
   `R=100[1+0.00385×100]=138.5 Ω`.

3. **A thermocouple reference junction is not compensated. What error can result?**  
   The measured voltage reflects the temperature difference between both junctions; interpreting it as a hot-junction voltage relative to 0 °C gives a biased temperature.

4. **A gauge with `GF=2` has `ΔR/R=0.0002`. Find strain.**  
   `ε_s=0.0002/2=0.0001=100 με`.

5. **A narrow-band pyrometer at `λ=1.00 μm` reports brightness temperature `T_b=1400 K` for a grey surface with spectral emissivity `ε_λ=0.80`. Estimate the actual surface temperature using the Wien approximation and `c_2=1.4388×10⁻² m K`.**  
   `1/T=1/T_b+(λ/c_2)ln ε_λ`, so `T=1/[1/1400+(1.00×10⁻⁶/1.4388×10⁻²)ln(0.80)]≈1431 K`. Assuming blackbody emissivity would under-read the surface by about `31 K` in this idealised case; reflected radiation and wavelength-dependent emissivity remain additional uncertainties.

6. **At `1000 °C`, a Type K thermocouple has NIST reference emf `41.2756 mV` and local Seebeck coefficient `38.981 μV °C⁻¹` (reference junction `0 °C`). A measured emf is `41.2000 mV`. Estimate the local temperature error and indicated temperature. State what is still needed before accepting the probe.**  
   `ΔE=41.2000−41.2756=−0.0756 mV=−75.6 μV`. Thus `ΔT≈ΔE/S(T)=−75.6/38.981=−1.94 °C`, so the local estimate is `998.1 °C`. This is a local linearisation; use the NIST inverse reference function for the exact conversion and compare with the probe's calibration certificate and the applicable ASTM E230/E230M tolerance/temperature-limit requirements before accepting it.

### Checkpoint

Choose between a thermocouple, Pt100 RTD and optical pyrometer for (a) a protected furnace thermowell, (b) a precision moderate-temperature bath and (c) a rapidly moving hot strip. Defend each choice using range, response, installation and dominant uncertainty. Then explain why a strain gauge on a load cell needs calibration.

---

## Tranche 3 numerical and dimensional audit

- MT251 turbulent pipe: `0.030×(20/0.10)×[1000×(2.0)²/2] = 12.0 kPa`.
- MT251 Ergun example (corrected): viscous term `67.5 Pa m⁻¹`; inertial term `131.3 Pa m⁻¹`; total `198.8 Pa m⁻¹`; 2.0 m bed drop `397.5 Pa`.
- MT252 eutectic phases: `f_α=0.667`, `f_β=0.333`; hypoeutectic primary α `0.488`, eutectic microconstituent `0.512`.
- MT253 roasting: 900 kg pure ZnS yields `751.7 kg ZnO` theoretically and consumes `443.3 kg O₂`; 100 kg carbon needs `266.7 kg O₂` and approximately `1150 kg` stoichiometric dry air.
- MT254 Cu Kα at `2θ=44.70°`: `d≈2.026 Å`; BCC (110) gives `a≈2.865 Å`. At `2θ=30.00°`, `d≈2.976 Å`.
- MT255 Beer–Lambert: `c=0.00400 mol L⁻¹`; calibration example gives `20.0 mg L⁻¹` diluted and `100 mg L⁻¹` original.
- MT256 Pt100: `R(150 °C)=157.75 Ω`; strain-gauge example: `400 με`; Type K at 1000 °C: `41.2756 mV`, `S=38.981 μV °C⁻¹`; a `41.2000 mV` reading gives a local estimate of `998.1 °C`.


- MT256 Type K high-temperature reference: NIST Monograph 175, Table 7.3.3 (ITS-90, 0 °C reference junction): https://nvlpubs.nist.gov/nistpubs/Legacy/MONO/nistmonograph175.pdf. Use the current ASTM E230/E230M edition for applicable initial tolerances and recommended temperature limits: https://doi.org/10.1520/E0230_E0230M-23A.