# Metallurgy Semester 4 — authored lesson samples, tranche 4

**Status:** Draft teaching content for academic review.  
**Companion documents:** `METALLURGY_SEMESTER_4_CURRICULUM_DRAFT.md` and lesson-draft tranches 1–3.  
**Scope:** Lesson 4 for each of MT251–MT256. Each lesson contains four teaching sections, a formula sheet, two worked examples, six solved practice items and a cumulative checkpoint. Numerical values are illustrative, not NITK laboratory or plant data.

---

# MT251 — Transport Phenomena

## Lesson 4: Heat transport — conduction, convection and radiation

### 4.1 Heat flux and Fourier's law

Heat transfer is energy transfer caused by a temperature difference. In a stationary solid, conduction transfers energy through microscopic interactions without bulk material motion. Fourier's law in one dimension is
`q''_x=-k(dT/dx)`,
where `q''` is heat flux in `W m⁻²`, `k` is thermal conductivity in `W m⁻¹ K⁻¹` and `dT/dx` is the temperature gradient. The negative sign means heat flows down the temperature gradient.

For a plane wall of thickness `L`, constant conductivity and steady one-dimensional conduction with no internal generation, integration gives
`Q̇=kA(T_1-T_2)/L`.
This model assumes the area is constant and edge losses are negligible. For a composite wall, thermal resistances in series add: `R_cond=L/(kA)` and `Q̇=ΔT/R_total`. Contact resistance can matter when surfaces are rough or imperfectly joined.

### 4.2 Cylindrical conduction and transient response

A furnace wall, pipe insulation or cylindrical refractory lining has a changing area with radius. For steady radial conduction through a cylindrical layer,
`Q̇=2πkL(T_i-T_o)/ln(r_o/r_i)`.
The logarithm appears because the heat-flow area is `2πrL`, not a constant. For multiple concentric layers, the cylindrical resistances add in series. Always use radii, not diameters, in the logarithmic expression.

Transient conduction occurs when temperature changes with time. The thermal diffusivity is `α_t=k/(ρc_p)`, with SI unit `m² s⁻¹`. A characteristic diffusion time over length `L_c` scales as `t_c≈L_c²/α_t`. The lumped-capacitance approximation treats a body as spatially uniform in temperature; it is usually defensible when the Biot number `Bi=hL_c/k_s` is small (a common screening threshold is `Bi<0.1`). A small Biot number means internal conduction is fast relative to surface convection.

### 4.3 Convection and radiation

Convection transfers heat between a surface and a moving fluid. Newton's cooling law is `Q̇=hA(T_s-T_∞)`, where `h` is the convective heat-transfer coefficient. Its value depends on geometry, flow regime, fluid properties and boundary conditions; it is not a universal material constant. Correlations often use Nusselt, Reynolds and Prandtl numbers to estimate `h`.

For fully developed turbulent flow in a smooth circular tube, the Dittus–Boelter correlation is a common first estimate: `Nu=0.023Re^0.8Pr^n`, with `n≈0.4` when the fluid is heated and `n≈0.3` when it is cooled. It is not a universal formula; verify the Reynolds/Prandtl range, tube development length, property evaluation temperature and surface condition before use. Natural-convection correlations use Rayleigh and Prandtl numbers and depend on orientation and geometry; choose a correlation for the actual plate, cylinder or enclosure rather than reusing a forced-flow relation.

Thermal radiation is electromagnetic energy emitted by matter. For a small grey surface exchanging radiation with a large isothermal enclosure,
`Q̇=εσA(T_s⁴-T_sur⁴)`,
where `ε` is emissivity and `σ=5.670×10⁻⁸ W m⁻² K⁻⁴`. Absolute temperature in kelvin is required. Radiation rises strongly with temperature because of the fourth-power dependence. A real furnace may involve view factors, participating gases and multiple surfaces; the simple enclosure model is an estimate, not a full furnace radiation network.

Combustion gases are participating media: `CO₂` and `H₂O` absorb and emit in molecular bands, so a single grey-surface relation does not represent the gas spectrum. The weighted-sum-of-grey-gases (WSGG) model replaces the spectrum with a clear window and several fictitious grey gases. For a uniform gas path,
`ε_g=Σ_{i=1}^{N_g}a_{e,i}(T_g)[1-exp(-k_i p_gL)]`,
where `p_g` is the sum of the participating-species partial pressures and `L` is the mean beam path. The clear-gas term has `k_0=0`; the clear and absorbing weights together sum to one. Emissivity weights depend on gas temperature. Gas absorptivity for incoming wall radiation is instead
`α_g=Σ_{i=1}^{N_g}a_{a,i}(T_g,T_w)[1-exp(-k_i p_gL)]`,
where `T_w` is the irradiation-source temperature; the absorptivity weights can depend on both gas and source temperatures. Therefore, do not set `α_g=ε_g` automatically when the wall and gas temperatures differ. For a uniform gas slab exchanging with a black wall of unit view factor, the simplified net gas-to-wall flux is `q''=ε_gσT_g⁴−α_gσT_w⁴`. Real furnace analysis additionally needs spatially varying gas temperature/composition, wall emissivity/view factors, soot or particle radiation where present, and a radiative-transfer solution. Use coefficients fitted for the actual gas mixture and temperature range; the coefficients in the practice exercise below are explicitly illustrative teaching data, not a literature fit.

### 4.4 Metallurgical applications and model selection

Heat-transfer models support furnace sizing, refractory selection, casting cooling estimates, heat treatment and thermal protection. The dominant mechanism changes with the process: conduction through a refractory, convection to a cooling fluid and radiation across a hot furnace chamber can act simultaneously. Build a resistance network only when the physical paths and boundary conditions justify it.

Transient conduction in a semi-infinite solid with an imposed surface-temperature step has the error-function solution `[(T(x,t)−T_i)/(T_s−T_i)]=erfc[x/(2√(α_t t))]`. A finite slab or cylinder requires finite-body solutions, Heisler charts or a numerical method; a finite-difference scheme discretises the heat equation in space and time. For a one-dimensional explicit scheme, the Fourier number `Fo=α_tΔt/(Δx)²` must satisfy a stability restriction (for the simple uniform-grid scheme, `Fo≤1/2`). State the boundary conditions and whether latent heat is included.

Insulation has a critical radius because adding insulation increases the outer heat-transfer area while increasing conduction resistance. For a long cylinder, `r_c=k_ins/h`; for a sphere, `r_c=2k_ins/h`. Adding insulation below the critical radius can initially increase heat loss; above it, heat loss decreases. This is a geometric effect and should not be confused with a recommendation to use less insulation in a real furnace, where other constraints dominate.

A heat exchanger transfers energy between hot and cold streams. Start with independent energy balances, `Q̇_h=ṁ_h c_{p,h}(T_{h,in}-T_{h,out})` and `Q̇_c=ṁ_c c_{p,c}(T_{c,out}-T_{c,in})`; reconcile any mismatch rather than silently averaging inconsistent duties.

For true counter-current flow, `ΔT_1=T_{h,in}-T_{c,out}` and `ΔT_2=T_{h,out}-T_{c,in}`, and `ΔT_lm=(ΔT_1-ΔT_2)/ln(ΔT_1/ΔT_2)`. A multipass shell-and-tube exchanger is not true counter-current throughout. For a one-shell-pass/two-or-more-even-tube-pass arrangement, use `ΔT_actual=F_TΔT_lm`, where the correction factor is calculated from the terminal temperatures and pass arrangement.

Define `R=(T_{h,in}-T_{h,out})/(T_{c,out}-T_{c,in})` and `P=(T_{c,out}-T_{c,in})/(T_{h,in}-T_{c,in})`. For the standard 1–2 arrangement and `R≠1`, `F_T=[√(R²+1)/(R-1)]·ln[(1-P)/(1-PR)]/ln{[2-P(R+1-√(R²+1))]/[2-P(R+1+√(R²+1))]}`; use the limiting form when `R=1` and check the chosen geometry against a standard chart or validated implementation. The required outside area is `A_o=Q̇/(U_oF_TΔT_lm)`; `U_o` must be based on the same outside-area convention and include the stated film, wall and fouling resistances.

For a preliminary tube layout, `A_o=N_tπd_oL_t`; round the tube count up and divide it evenly between tube passes. A first tube-side hydraulic screen uses `u_t=ṁ_t/[ρ_tN_parallel(πd_i²/4)]`, `Re_t=ρ_tu_td_i/μ_t` and `Δp_t=[f_D(L_flow/d_i)+ΣK]ρ_tu_t²/2`. Here `f_D` is the Darcy friction factor, not a Fanning factor; for a smooth tube in the approximate turbulent range `4×10³<Re_t<10⁵`, the Blasius estimate `f_D≈0.3164Re_t^{-0.25}` may be used as a screening approximation. For a two-pass tube circuit, `L_flow≈2L_t`.

A preliminary shell-side estimate may use the Kern method. For a single shell pass, a common cross-flow area estimate is `A_s≈D_sB(P_t-d_o)/P_t`; for triangular pitch, `D_e≈1.10(P_t²-0.917d_o²)/d_o`, then `Re_s=(ṁ_s/A_s)D_e/μ_s`. One published simplified Kern-form correlation is `h_s≈0.36(k_s/D_e)Re_s^{0.55}Pr_s^{1/3}` over its stated `2×10³<Re_s<10⁶` range. Treat this as preliminary: shell-side leakage, bypass, baffle windows, clearances and bundle geometry affect both heat transfer and pressure drop. The Kern heat-transfer estimate is generally more useful for preliminary sizing than its shell-side pressure-drop estimate; a real design needs the matching friction-factor method, baffle geometry, allowable pressure drops, vibration checks, fouling/material allowances and applicable construction code. These equations do not constitute a mechanical design.

Casting solidification time is often estimated with Chvorinov's rule `t_s=B(V/A)^n`, with `n` near 2 in a simple moulding context; `B` is empirical and depends on mould/alloy conditions.

**Design references:** NPTEL, [*Process Design of Heat Exchanger*, Module 1](https://archive.nptel.ac.in/content/storage2/courses/103103027/pdf/mod1.pdf) (shell-and-tube thermal sizing and 1–2 LMTD correction); NPTEL, [*Heat Exchangers*, Module 8](https://archive.nptel.ac.in/content/storage2/courses/103103032/module8/lec35/1.html) (multipass LMTD correction and assumptions); and [*Heat Exchanger Design and Optimization*](https://www.intechopen.com/chapters/79390) (Kern-method shell-side relations). These support preliminary teaching calculations only; use the applicable TEMA/API requirements and a detailed mechanical design for real equipment.

**Participating-gas radiation references:** [ANSYS CFX Theory Guide, §8.6.3](https://ansyshelp.ansys.com/public/Views/Secured/corp/v271/en/cfx_thry/cfxRadiWeig.html) (WSGG representation and `CO₂/H₂O` contributors); D.N. Trivic, “Modeling of 3-D non-gray gases radiation by coupling the finite volume method with weighted sum of gray gases model,” *International Journal of Heat and Mass Transfer* 47 (2004), 1367–1382, [doi:10.1016/j.ijheatmasstransfer.2003.09.027](https://doi.org/10.1016/j.ijheatmasstransfer.2003.09.027), especially Eqs. (19) and (22) for separate emissivity and irradiation-temperature-dependent absorptivity weights.

Radiation between real surfaces requires emissivity, view factors and surface resistances. A radiation shield reduces net exchange by adding radiative resistance; multiple shields can reduce transfer further if their emissivity and geometry are known. Participating furnace gases can absorb and emit radiation, so a surface-to-surface grey enclosure model is not sufficient for every furnace. Use a gas-radiation model or validated furnace correlation where required.

For a casting, latent heat released during solidification changes the energy balance. A simple sensible-heat cooling calculation cannot predict a solidification plateau unless latent heat and phase-change behaviour are included. For refractory design, conductivity can vary with temperature and porosity; a constant-`k` model should be labelled as an approximation. Report whether temperatures are surface, bulk-fluid or furnace-gas values.

### Formula sheet

- Fourier's law: `q''=-k(dT/dx)`.
- Plane-wall conduction: `Q̇=kAΔT/L`.
- Plane conduction resistance: `R=L/(kA)`.
- Cylindrical conduction: `Q̇=2πkLΔT/ln(r_o/r_i)`.
- Thermal diffusivity: `α_t=k/(ρc_p)`.
- Biot number: `Bi=hL_c/k_s`.
- Convection: `Q̇=hA(T_s-T_∞)`.
- Dittus–Boelter (turbulent internal flow): `Nu=0.023Re^0.8Pr^n` (`n≈0.4` heating, `0.3` cooling; check applicability).
- Grey-surface radiation to a large enclosure: `Q̇=εσA(T_s⁴-T_sur⁴)`.
- WSGG gas emissivity: `ε_g=Σ_{i=1}^{N_g}a_{e,i}(T_g)[1-exp(-k_i p_gL)]` (clear gas: `k_0=0`; all weights sum to one).
- WSGG gas absorptivity: `α_g=Σ_{i=1}^{N_g}a_{a,i}(T_g,T_w)[1-exp(-k_i p_gL)]`; evaluate irradiation weights at the source temperature.
- Net WSGG flux to a black wall: `q''=ε_gσT_g⁴−α_gσT_w⁴`.
- Critical insulation radius, cylinder: `r_c=k_ins/h`; sphere: `r_c=2k_ins/h`.
- Semi-infinite solid surface-step solution: `(T−T_i)/(T_s−T_i)=erfc[x/(2√(α_t t))]`.
- Explicit 1-D finite-difference Fourier number: `Fo=α_tΔt/(Δx)²` (simple scheme stable for `Fo≤1/2`).
- Explicit interior-node update: `T_i^{n+1}=T_i^n+Fo(T_{i+1}^n−2T_i^n+T_{i−1}^n)`.
- Insulated end-node update: T_N^{n+1}=T_N^n+2Fo(T_{N−1}^n−T_N^n).
- Counter-current heat-exchanger LMTD: `ΔT_lm=(ΔT_1-ΔT_2)/ln(ΔT_1/ΔT_2)`
- Multipass shell-and-tube correction: `ΔT_actual=F_TΔT_lm`; for a 1–2 exchanger, `R=(T_h,in-T_h,out)/(T_c,out-T_c,in)` and `P=(T_c,out-T_c,in)/(T_h,in-T_c,in)`
- Required outside heat-transfer area: `A_o=Q̇/(U_oF_TΔT_lm)`
- Tube-side velocity and Reynolds number: `u_t=ṁ_t/[ρ_tN_parallel(πd_i²/4)]`; `Re_t=ρ_tu_td_i/μ_t`
- Tube-side Darcy–Weisbach pressure drop: `Δp_t=[f_D(L_flow/d_i)+ΣK]ρ_tu_t²/2`
- Kern shell-side preliminary geometry: `A_s≈D_sB(P_t-d_o)/P_t`; triangular-pitch equivalent diameter: `D_e≈1.10(P_t²-0.917d_o²)/d_o`
- Simplified Kern shell-side heat-transfer estimate: `h_s≈0.36(k_s/D_e)Re_s^0.55Pr_s^(1/3)` (`2×10³<Re_s<10⁶`; check correlation applicability and geometry).
- Chvorinov's rule: `t_s=B(V/A)^n`.

### Worked example 1 — Cylindrical refractory heat loss and critical insulation radius

**Problem.** A cylindrical furnace lining has inner radius `r_i=0.10 m`, outer radius `r_o=0.20 m`, length `L=2.0 m` and constant conductivity `k=1.5 W m⁻¹ K⁻¹`. The inner and outer surface temperatures are `800 °C` and `300 °C`. Estimate steady radial heat loss, neglecting end effects.

**Solution.**

The temperature difference is `ΔT=500 K`. Use the cylindrical expression:
`Q̇=2π(1.5)(2.0)(500)/ln(0.20/0.10)`.

Since `ln 2=0.6931`,
`Q̇≈9424.8/0.6931≈13,600 W=13.6 kW`.

The calculation assumes constant conductivity and fixed surface temperatures. It excludes external convection and radiation beyond the stated outer surface.

Now consider adding a cylindrical insulation layer with conductivity `k_ins=0.080 W m⁻¹ K⁻¹` to a cylinder whose bare outer radius is `0.20 m`. If the external convection coefficient is `h=15 W m⁻² K⁻¹`, the critical radius is

`r_c=k_ins/h=0.080/15=5.33×10⁻³ m=5.33 mm`.

The bare radius (`200 mm`) is much greater than the critical radius. Under this convection-only criterion, adding insulation increases the total thermal resistance and reduces heat loss. The critical-radius test predicts the direction of the change; calculating the new heat rate still requires the insulation thickness and the outer boundary conditions.

### Worked example 2 — Transient temperature field in a finite refractory slab

**Problem.** A one-dimensional refractory slab is initially at `800 °C`. At `t=0`, its left face (`x=0`) is suddenly held at `300 °C`; the right face (`x=0.040 m`) is insulated. Use an explicit finite-difference model with `α_t=5.0×10⁻⁶ m² s⁻¹`, uniform spacing `Δx=0.010 m` and time step `Δt=5.0 s`. Calculate the temperature field through `25 s`. Neglect internal heat generation and temperature dependence of properties.

**Solution.**

Use five nodes at `x=0, 0.010, 0.020, 0.030, 0.040 m`. Set the surface node to `300 °C` and the four interior nodes to `800 °C` initially. The right boundary has zero heat flux, `∂T/∂x=0`.

The Fourier number is `Fo=α_tΔt/(Δx)²=(5.0×10⁻⁶×5.0)/(0.010)²=0.25`. Since `Fo≤0.5`, the explicit interior scheme is stable. The maximum stable step is `Δt_max=0.5(Δx)²/α_t=10.0 s`.

For interior nodes `i=1,2,3`, update
`T_i^{n+1}=T_i^n+Fo(T_{i+1}^n−2T_i^n+T_{i−1}^n)`.
At the insulated end node, use the zero-gradient ghost-node condition:
`T_4^{n+1}=T_4^n+2Fo(T_3^n−T_4^n)`.
The left boundary remains `T_0=300 °C` at every time step.

Applying the recurrence gives the following temperature field (values rounded to 0.1 °C):

| Time (s) | x=0 m | x=0.010 m | x=0.020 m | x=0.030 m | x=0.040 m |
|---:|---:|---:|---:|---:|---:|
| 0 | 300.0 | 800.0 | 800.0 | 800.0 | 800.0 |
| 5 | 300.0 | 675.0 | 800.0 | 800.0 | 800.0 |
| 10 | 300.0 | 612.5 | 768.8 | 800.0 | 800.0 |
| 15 | 300.0 | 573.4 | 737.5 | 792.2 | 800.0 |
| 20 | 300.0 | 546.1 | 710.2 | 780.5 | 796.1 |
| 25 | 300.0 | 525.6 | 686.7 | 766.8 | 788.3 |

At `25 s`, the near-surface node has cooled substantially while the insulated far face remains near its initial temperature. This is a transient temperature field, not a single lumped body temperature. The result depends on the stated sudden surface-temperature boundary, uniform properties and one-dimensional geometry; a convective boundary or phase change requires a different boundary/energy model.

### Solved practice

1. **A plane wall has `k=10 W m⁻¹ K⁻¹`, area `2 m²`, thickness `0.10 m` and temperature difference `50 K`. Find heat rate.**  
   `Q̇=kAΔT/L=10×2×50/0.10=10,000 W`.

2. **A composite wall has two conduction resistances of `0.20 K W⁻¹` and `0.30 K W⁻¹`. At `100 K` total temperature difference, find heat rate.**  
   `R_total=0.50 K W⁻¹`; `Q̇=100/0.50=200 W`.

3. **A solid has `k=20 W m⁻¹ K⁻¹`, density `8000 kg m⁻³` and heat capacity `500 J kg⁻¹ K⁻¹`. Find thermal diffusivity.**  
   `α_t=20/(8000×500)=5.0×10⁻⁶ m² s⁻¹`.

4. **Participating-gas radiation using supplied WSGG teaching coefficients. A uniform `CO₂/H₂O` gas path has combined participating-gas partial pressure `p_g=0.20 bar` and mean beam length `L=1.0 m`. The gas is at `T_g=1200 K` and exchanges radiation with a black wall at `T_w=800 K`, with unit view factor. For this exercise only, use the following illustrative coefficients (they are not a published fit): clear-gas weight `a_e,0=0.30`; emissivity weights `a_e,1=0.25`, `a_e,2=0.45`; absorptivity weights for irradiation from the wall `a_a,0=0.25`, `a_a,1=0.35`, `a_a,2=0.40`; and absorption coefficients `k_0=0`, `k_1=0.50 (bar m)⁻¹`, `k_2=5.0 (bar m)⁻¹`. Calculate gas emissivity, gas absorptivity and net radiative heat flux to the wall. Use `σ=5.670×10⁻⁸ W m⁻² K⁻⁴`.**  
   `p_gL=0.20 bar m`; the clear-gas term contributes zero because `k_0=0`. The emissivity weights sum to one and give `ε_g=0.25(1−e⁻⁰·¹)+0.45(1−e⁻¹)=0.3082`. The absorptivity weights also sum to one, but are evaluated for irradiation from the `800 K` wall: `α_g=0.35(1−e⁻⁰·¹)+0.40(1−e⁻¹)=0.2862`. Thus `q''=ε_gσT_g⁴−α_gσT_w⁴=0.3082(5.670×10⁻⁸)(1200⁴)−0.2862(5.670×10⁻⁸)(800⁴)=29.6 kW m⁻²` to the black wall. Do not replace `α_g` by `ε_g`: the irradiation source temperature changes the absorptivity weights. This idealised result excludes soot, scattering, nonuniform gas fields and wall-reflection effects.

5. **An explicit one-dimensional finite-difference model uses `α_t=5.0×10⁻⁶ m² s⁻¹`, grid spacing `Δx=0.010 m` and time step `Δt=5.0 s`. Calculate the Fourier number and the maximum time step allowed by `Fo≤1/2`. Is the chosen step stable?**  
   `Fo=α_tΔt/(Δx)²=(5.0×10⁻⁶×5.0)/(0.010)²=0.25`. The maximum stable time step is `Δt_max=0.5(Δx)²/α_t=10.0 s`; the chosen `5.0 s` step satisfies the stability limit.

6. **Preliminary 1–2 shell-and-tube sizing and tube-side hydraulic check.** Hot water flows at `0.50 kg s⁻¹` and cools from `90 °C` to `60 °C`. Cold water flows at `0.60 kg s⁻¹` and heats from `20 °C` to `45 °C`. Take `c_p=4180 J kg⁻¹ K⁻¹` for both streams and an assumed dirty overall coefficient based on outside tube area of `U_o=500 W m⁻² K⁻¹`. Design a first-pass one-shell-pass/two-tube-pass thermal area. Use `d_o=19.05 mm`, `L_t=4.0 m`, tube-side cold water, `d_i=15.75 mm`, `ρ_t=995 kg m⁻³`, `μ_t=0.00075 Pa s`, and total minor-loss coefficient `ΣK=2.0`. For the tube-side friction estimate, use the smooth-tube Blasius relation when applicable. Calculate duty, `ΔT_lm`, `R`, `P`, `F_T`, required area, an even tube count, tube-side velocity, Reynolds number and approximate tube-side pressure drop. State what is still needed for a complete shell-side/mechanical design.**

   **Energy balance.** Hot side: `Q̇_h=0.50×4180×(90−60)=62.7 kW`. Cold side: `Q̇_c=0.60×4180×(45−20)=62.7 kW`; the two duties close.

   **Counter-current terminal differences.** `ΔT_1=90−45=45 K`; `ΔT_2=60−20=40 K`. Thus `ΔT_lm=(45−40)/ln(45/40)=42.45 K`.

   **1–2 correction.** `R=(90−60)/(45−20)=1.20`; `P=(45−20)/(90−20)=0.3571`. Substitution in the 1–2 correction relation gives `F_T=0.9262` (greater than 0.8). The effective mean difference is `F_TΔT_lm=39.32 K`.

   **Required area.** `A_o=62,700/[500×0.9262×42.45]=3.19 m²`. One 4.0 m tube provides `πd_oL_t=0.2394 m²`; `3.19/0.2394=13.32`, so choose 14 tubes, seven in parallel per pass. The installed outside area is `14π(0.01905)(4.0)=3.35 m²`; the 5.1% difference is only the tube-count rounding margin, not a complete design allowance.

   **Tube-side hydraulics.** Flow area per pass is `7π(0.01575²)/4=1.364×10⁻³ m²`. Mean velocity is `u_t=0.60/[995(1.364×10⁻³)]=0.442 m s⁻¹`. `Re_t=995(0.442)(0.01575)/0.00075=9.24×10³`, so the stated smooth-tube turbulent screening relation is applicable. `f_D=0.3164Re_t^{-0.25}=0.0323`. With two 4.0 m passes, `L_flow=8.0 m`; `Δp_t=[0.0323(8.0/0.01575)+2.0](995)(0.442²)/2≈1.79 kPa`. This is an estimate using the supplied combined minor-loss coefficient; it excludes nozzle, header and detailed return-channel losses.

   **Design boundary.** This is a preliminary thermal area and tube-side hydraulic screen, not a complete shell-and-tube design. A shell-side pressure-drop calculation still needs shell diameter, tube layout/pitch, baffle cut and spacing, clearances and a matching Kern friction-factor method; detailed design must also check fouling, allowable pressure drops, tube vibration, thermal expansion, materials, fabrication and applicable code.

### Checkpoint

A steel casting cools in a mould while the mould loses heat to the surroundings. Draw the sequence of heat-transfer resistances and identify where latent heat enters the energy balance. State which data are needed before a cooling-time prediction can be trusted.

---

# MT252 — Phase Diagrams

## Lesson 4: Non-equilibrium solidification and solid-state transformations

### 4.1 Hypoeutectic and hypereutectic microstructures

The eutectic composition separates hypoeutectic and hypereutectic alloys. On cooling a hypoeutectic alloy, primary α forms first; the remaining liquid becomes progressively richer in the other component until it reaches the eutectic composition and transforms to α+β. A hypereutectic alloy forms primary β before the residual liquid undergoes the eutectic reaction. The final structure therefore contains primary material plus a eutectic microconstituent.

The lever rule immediately above the eutectic temperature gives the primary-solid fraction and remaining-liquid fraction. The liquid fraction becomes the eutectic microconstituent fraction when the eutectic reaction completes. This does not equal the final fraction of either α or β phase, because the eutectic microconstituent itself contains both phases. Always identify the temperature and the quantity requested.

### 4.2 Eutectoid steels and proeutectoid phases

In the metastable Fe–Fe₃C diagram, the eutectoid reaction is approximately $\gamma \to \alpha +\mathrm{Fe_3C}$ near $0.76\,\mathrm{wt\%}\,\mathrm{C}$ and $727\,^{\circ}\mathrm{C}$. A hypoeutectoid steel contains less carbon than the eutectoid composition. On slow cooling, proeutectoid ferrite forms before the remaining austenite transforms to pearlite. A hypereutectoid steel contains more carbon; proeutectoid cementite forms before the remaining austenite becomes pearlite.

For a hypoeutectoid steel, the lever rule just above the eutectoid temperature estimates
$f_{\alpha ,\text{pro}}=\frac{C_e-C_0}{C_e-C_{\alpha ,e}}$.
The remaining austenite fraction becomes pearlite. For a hypereutectoid steel,
$f_{\mathrm{Fe_3C},\text{pro}}=\frac{C_0-C_e}{C_{\mathrm{Fe_3C}}-C_e}$.
These are equilibrium estimates using the metastable diagram. They do not predict pearlite spacing, hardness or transformation kinetics.

### 4.3 Cooling rate, metastability and diffusion limits

Equilibrium diagrams assume sufficient time for diffusion and equilibration. Real cooling may be too rapid for long-range diffusion. Solute can become trapped, phases can be retained metastably, and microstructures can depart from equilibrium. A cooling path on an equilibrium diagram therefore indicates thermodynamic possibilities, not the complete time-dependent transformation history.

Coring occurs when a solid solution forms with a composition gradient because the solid/liquid interface moves faster than diffusion can homogenise the solid. Homogenisation heat treatment promotes diffusion and reduces that gradient, but it may also cause grain growth or incipient melting if the temperature is poorly selected. Rapid quenching can suppress diffusional transformations and retain metastable phases; subsequent ageing or tempering changes the microstructure through kinetics not represented by an equilibrium phase diagram alone.

### 4.4 Miscibility gaps, spinodal decomposition and order–disorder

A miscibility gap is a composition/temperature region where one homogeneous solution is unstable or metastable relative to two phases of different compositions. The common-tangent construction on Gibbs-energy curves identifies equilibrium phase compositions. Inside the spinodal region, the curvature of the free-energy curve with composition is negative ($\frac{\partial ^2G}{\partial x^2}<0$), so small composition fluctuations lower the free energy and can grow spontaneously by spinodal decomposition.

Between the binodal and spinodal boundaries, a homogeneous solution is metastable: a finite nucleation barrier must be overcome before decomposition proceeds. Order–disorder transformations involve atoms changing from a random distribution to preferred sublattice arrangements. These transformations alter the ordered state and may produce superlattice diffraction reflections. A phase diagram gives equilibrium boundaries, while the observed ordering and decomposition also depend on time, temperature and diffusion.

### Formula sheet

- Hypoeutectic primary α: $f_{\alpha ,\text{primary}}=\frac{C_e-C_0}{C_e-C_{\alpha ,e}}$.
- Hypoeutectic eutectic microconstituent: $f_{\text{eutectic}}=1-f_{\alpha ,\text{primary}}$.
- Hypereutectic primary β: $f_{\beta ,\text{primary}}=\frac{C_0-C_e}{C_{\beta ,e}-C_e}$.
- Hypoeutectoid proeutectoid ferrite: $f_{\alpha ,\text{pro}}=\frac{C_e-C_0}{C_e-C_{\alpha ,e}}$.
- Hypereutectoid proeutectoid cementite: $f_{\mathrm{Fe_3C},\text{pro}}=\frac{C_0-C_e}{C_{\mathrm{Fe_3C}}-C_e}$.
- Spinodal condition for a binary solution: $\frac{\partial ^2G}{\partial x^2}<0$.

### Worked example 1 — Proeutectoid ferrite and pearlite in a steel

**Problem.** A slowly cooled hypoeutectoid steel contains $0.40\,\mathrm{wt\%}\,\mathrm{C}$. Use $C_e=0.76\,\mathrm{wt\%}\,\mathrm{C}$ and ferrite composition at the eutectoid temperature $C_{\alpha ,e}=0.022\,\mathrm{wt\%}\,\mathrm{C}$. Estimate the proeutectoid ferrite fraction and the pearlite fraction.

**Solution.**

The proeutectoid ferrite fraction just above the eutectoid temperature is
$f_{\alpha ,\text{pro}}=\frac{0.76-0.40}{0.76-0.022}=\frac{0.36}{0.738}=0.488$.

The remaining austenite fraction is
$f_\gamma =1-0.488=0.512$.
On equilibrium completion of the eutectoid reaction, this remaining fraction becomes pearlite. Thus the estimated microconstituent fractions are approximately $48.8\,\mathrm{wt\%}$ proeutectoid ferrite and $51.2\,\mathrm{wt\%}$ pearlite. This does not mean pearlite is a single phase.

### Worked example 2 — Proeutectoid cementite in a hypereutectoid steel

**Problem.** A slowly cooled hypereutectoid steel contains $1.20\,\mathrm{wt\%}\,\mathrm{C}$. Use $C_e=0.76\,\mathrm{wt\%}\,\mathrm{C}$ and cementite composition $C_{\mathrm{Fe_3C}}=6.70\,\mathrm{wt\%}\,\mathrm{C}$. Estimate proeutectoid cementite and pearlite fractions.

**Solution.**

$f_{\mathrm{Fe_3C},\text{pro}}=\frac{1.20-0.76}{6.70-0.76}=\frac{0.44}{5.94}=0.0741$.

The remaining austenite fraction is $1-0.0741=0.9259$, which transforms to pearlite under the stated equilibrium cooling assumption. Therefore the estimates are $7.41\,\mathrm{wt\%}$ proeutectoid cementite and $92.59\,\mathrm{wt\%}$ pearlite.

### Solved practice

1. **In a binary eutectic diagram with α on the A-rich side, which phase forms first when an A-rich hypoeutectic alloy cools from the liquid field?**  
   The primary α phase forms first; the remaining liquid approaches the eutectic composition.

2. **A eutectic microconstituent contains α and β. Is it a single phase?**  
   No. It is a microconstituent containing two distinct phases.

3. **Why does rapid cooling promote coring?**  
   The solidification front advances before diffusion can homogenise solute through the solid, leaving a composition gradient.

4. **A homogeneous solution has $\frac{\partial ^2G}{\partial x^2}<0$. What region does this indicate?**  
   It indicates the spinodal region, where infinitesimal composition fluctuations can lower free energy.

5. **Why can a quenched alloy contain phases not predicted by an equilibrium cooling path?**  
   Diffusion may be too slow for equilibrium transformations; metastable phases can be retained.

6. **What is the difference between a binodal and spinodal boundary?**  
   The binodal marks equilibrium coexistence compositions; the spinodal marks loss of local stability of the homogeneous solution.

### Checkpoint

For a 0.40 wt% C hypoeutectoid steel, explain why the final structure contains proeutectoid ferrite plus pearlite. Calculate their approximate fractions and state which assumptions would fail during rapid quenching.

---

# MT253 — Principles of Extractive Metallurgy

## Lesson 4: Major non-ferrous extraction routes — aluminium and copper

### 4.1 Aluminium extraction begins with alumina purification

Aluminium is highly reactive, so it is not extracted by ordinary carbon reduction of its oxide. The Bayer process first converts suitable bauxite into purified alumina. In simplified terms, aluminium-bearing minerals dissolve in hot concentrated caustic liquor; insoluble residue is separated; aluminium hydroxide is precipitated from the liquor; and the hydroxide is calcined to alumina (`Al₂O₃`). Actual bauxite mineralogy, silica content, digestion conditions and residue chemistry determine process performance.

The Bayer process is a hydrometallurgical purification route followed by thermal calcination. It does not itself produce aluminium metal. Its material balance must distinguish bauxite feed, alumina content, extraction/recovery, residue and product purity. A high alumina recovery cannot be assumed from feed grade alone; it is an explicit process yield.

### 4.2 Hall–Héroult electrolysis and Faraday's law

Aluminium metal is produced by electrolytic reduction of alumina dissolved in a molten fluoride bath. The electrolyte lowers the operating temperature compared with melting pure alumina. Carbon anodes participate in the cell reaction and are consumed; the overall cell chemistry is more complex than simply depositing aluminium from an inert electrode.

The cathode reaction is `Al³⁺+3e⁻→Al`. Faraday's law gives the theoretical deposited mass:
`m = (MIt)/(nF)`,
where `M` is molar mass, `I` is current, `t` is time, `n` electrons per ion and `F=96485 C mol⁻¹`. With current efficiency `η`, actual mass is `m_actual=ηMIt/(nF)`. Current efficiency accounts for side reactions and other losses; cell voltage and electrical energy must be considered separately.

### 4.3 Copper matte smelting and converting

Copper sulfide concentrates are commonly processed by smelting to produce a copper-rich matte and a slag. The matte contains copper and iron sulfides; flux and oxygen help transfer iron into slag and sulfur into process gas. Converting oxidises remaining iron sulfide and then copper sulfide to produce blister copper. Sulfur dioxide-rich off-gas can be captured for acid production. The exact reactions and furnace arrangement vary by process. After converting, blister copper is commonly fire-refined in an anode furnace: an oxidising stage removes sulfur and other oxidisable impurities, followed by a reducing stage to adjust dissolved oxygen. The fire-refined copper is cast into impure anodes for the separate electrorefining step. In electrorefining, copper dissolves from the anode into an acidified copper-sulfate electrolyte and deposits on a cathode; soluble impurities are controlled through electrolyte purification/bleed, while noble or insoluble components can report to anode slime for by-product recovery. This completes the conventional concentrate → matte → blister copper → fire-refined anode → cathode route; the exact impurity deportment is feed- and operating-condition-dependent.

A simplified reaction for converting iron sulfide is
`2FeS+3O₂→2FeO+2SO₂`.
Iron oxide reacts with silica flux to form iron-silicate slag. For the idealised fayalite formation used in the MT253-P3 teaching balance, the stoichiometric relation is `2FeO+SiO₂→Fe₂SiO₄`. This identifies the silica requirement for that simplified model; industrial slags are multicomponent liquids and should not be represented as a single pure compound in detailed design.

**Copper refining reference:** [*Extractive Metallurgy of Copper*, §1.3.5](https://www.sciencedirect.com/book/9780128218754/extractive-metallurgy-of-copper) (fire refining and electrorefining route, anodes, cathodes, electrolyte and slime); see also the [Aalto University copper electrorefining review](https://aaltodoc.aalto.fi/bitstreams/2730dc7d-4cc2-4694-8f94-6b920be0db05/download).

### 4.4 Zinc, lead, magnesium and halide routes

Zinc sulfide concentrates are commonly roasted to zinc oxide before extraction. The idealised roasting reaction is `2ZnS+3O₂→2ZnO+2SO₂`. In the roast–leach–electrowin route, zinc oxide is leached, the solution is purified to control Fe, Cu, Cd and other impurities, and zinc is deposited at the cathode. A pyrometallurgical alternative reduces zinc oxide to zinc vapour; the vapour must be condensed without reoxidation. The route comparison must include sulphur capture, residue handling and the energy and reagent requirements of the complete flowsheet.

The Imperial Smelting Process (ISP) treats prepared mixed zinc/lead feed in a coke-fired shaft furnace. Reduction produces zinc vapour and molten lead; zinc vapour is recovered in a lead-splash condenser, while lead bullion and slag leave as separate liquid streams. Simplified oxide-reduction reactions are `ZnO+C→Zn(g)+CO` and `PbO+C→Pb(l)+CO`; the real furnace contains coupled CO/CO₂ equilibria, multiple feed species and recycle streams. Do not model the condenser as an ordinary water-cooled zinc condenser: rapid contact with circulating molten lead is central to recovering zinc vapour. The process is valuable where co-treatment of zinc and lead feeds is justified, but feed preparation, coke quality, gas handling and product separation control its performance.

Lead sulfide concentrates are commonly sintered or partially oxidised before reduction smelting. A simplified oxidation is `2PbS+3O₂→2PbO+2SO₂`; lead oxide can then be reduced by carbon monoxide or carbon, for example `PbO+CO→Pb+CO₂`. In a lead blast furnace, coke supplies heat and reducing gas, flux combines with gangue/iron-bearing material to form slag, and crude lead bullion is tapped separately. The bullion is not saleable refined lead: copper, arsenic, antimony, bismuth, silver and other impurities require staged drossing/softening and refining operations selected for the feed and product specification. Sulphur-bearing off-gas and lead-bearing dust/residues require explicit accounting.

Magnesium is produced by both electrolytic and thermal routes. In the Pidgeon silicothermic route, calcined dolomite (MgO·CaO) reacts with ferrosilicon under high temperature and reduced pressure; magnesium leaves as vapour and is condensed, while calcium silicate remains in the retort residue. A simplified stoichiometric relation is `2MgO+2CaO+Si→2Mg(g)+Ca₂SiO₄`. In the electrolytic route, anhydrous MgCl₂ is electrolysed in a molten-salt cell to produce magnesium and chlorine. Hydration control is essential because water in the feed can hydrolyse the chloride and disrupt cell operation. Compare the routes using feed preparation, electricity/thermal energy, chlorine handling, reductant, vacuum, recovery and residue burdens.

Halide metallurgy uses a volatile halide intermediate when direct reduction or purification of an oxide is difficult. For titanium, chlorination of a suitable TiO₂-bearing feed with carbon produces TiCl₄, which can be purified by distillation and reduced with magnesium in the Kroll process: `TiCl₄+2Mg→Ti+2MgCl₂`. The product is a porous titanium sponge that requires separation from salts and further consolidation. The route illustrates the roles of carbon, chlorine, volatility and selective purification; it is not a generic recipe for every metal halide. Moisture exclusion, corrosion, toxic/corrosive reagents and closed off-gas handling are essential process constraints.

Route selection depends on ore mineralogy, impurity behaviour, energy availability, water, emissions, capital cost, metal recovery and by-product markets. The best route is not determined by reaction stoichiometry alone. A process comparison should use the same system boundary and include off-gas, slag, residue, recycle and product-quality requirements.

### Formula sheet

- Bayer alumina recovery: `m_{Al₂O₃,product}=m_{feed}×w_{Al₂O₃}×R`.
- Aluminium metal from alumina: `Al₂O₃→2Al + 3/2 O₂` (formal stoichiometric relation).
- Faraday's law: `m_actual=ηMIt/(nF)`.
- Charge: `Q=It`.
- Copper converting simplification: `2FeS+3O₂→2FeO+2SO₂`.
- Slag formation illustration: `2FeO+SiO₂→Fe₂SiO₄`.
- Zinc sulfide roasting: `2ZnS+3O₂→2ZnO+2SO₂`.
- ISP oxide reduction (simplified): `ZnO+C→Zn(g)+CO`; `PbO+C→Pb(l)+CO`.
- Lead oxide reduction: `PbO+CO→Pb+CO₂`.
- Pidgeon silicothermic reduction: `2MgO+2CaO+Si→2Mg(g)+Ca₂SiO₄`.
- Kroll reduction: `TiCl₄+2Mg→Ti+2MgCl₂`.

### Worked example 1 — Alumina recovery from a bauxite feed

**Problem.** A bauxite feed is `1000 kg` and contains `50 wt%` available alumina. Assume the Bayer circuit recovers `90%` of that alumina into product. Estimate the alumina product mass and the theoretical aluminium mass that this alumina could contain. Use `M_{Al₂O₃}=101.96 kg kmol⁻¹` and `M_{Al}=26.98 kg kmol⁻¹`.

**Solution.**

Available alumina is `1000×0.50=500 kg`. Recovered alumina is
`m_{Al₂O₃}=500×0.90=450 kg`.

One mole of alumina contains two moles of aluminium. The aluminium mass fraction in alumina is
`(2×26.98)/101.96=0.5292`.

The theoretical aluminium content is
`450×0.5292≈238.1 kg Al`.
This is a stoichiometric content, not the actual metal output of an electrolytic plant; current efficiency and process losses remain.

### Worked example 2 — Aluminium production by Faraday's law

**Problem.** An electrolytic cell operates at `I=10,000 A` for `t=3600 s`. Assume current efficiency `η=0.90`, `M_{Al}=26.98 g mol⁻¹`, `n=3` and `F=96485 C mol⁻¹`. Estimate aluminium produced.

**Solution.**

`m=ηMIt/(nF)`.

`m=0.90×26.98×10,000×3600/(3×96485)` grams.

`m≈3017 g≈3.02 kg`.

The current efficiency reduces the theoretical deposition by 10%. The calculation does not estimate electrical energy because cell voltage was not supplied.

### Solved practice

1. **What is the role of the Bayer process in aluminium production?**  
   It purifies aluminium-bearing bauxite into alumina; it does not produce aluminium metal.

2. **How many electrons are required to reduce one `Al³⁺` ion to aluminium?**  
   Three electrons.

3. **A cell passes `1000 A` for `1 h`. Find charge in coulombs.**  
   `Q=It=1000×3600=3.60×10⁶ C`.

4. **Why are carbon anodes consumed in the Hall–Héroult cell?**  
   Oxygen formed from alumina reacts with carbon anodes, producing carbon oxides; the anode is therefore not inert.

5. **What are the main destinations of iron and sulfur during copper matte converting?**  
   Iron is transferred largely to slag after oxidation; sulfur is oxidised to sulfur dioxide in the off-gas.

6. **Why should a route comparison include residue and off-gas streams?**  
   They contain unrecovered metal, impurities and emissions; ignoring them overstates recovery and hides environmental and economic burdens.

### Checkpoint

Compare the Bayer and Hall–Héroult stages by feed, driving force, product and major loss stream. Then explain how Faraday's law connects charge to metal production and why current efficiency must be included in an industrial estimate.

---

# MT254 — X-ray Diffraction & Electron Microscopy

## Lesson 4: Phase identification, peak broadening, texture and residual stress

### 4.1 From indexed peaks to phase identification

Once diffraction peaks have been indexed, the set of peak positions and relative intensities can be compared with reference patterns to identify crystalline phases. A defensible identification uses several independent reflections, considers possible overlap and checks whether the proposed phases are chemically plausible for the specimen. A match on one strong peak is not sufficient because different phases can have peaks at similar positions.

A multiphase specimen produces a superposition of patterns. Peak overlap, preferred orientation and absorption can change apparent intensities. Quantitative phase analysis requires an appropriate refinement or calibration method; raw peak heights are not directly equal to mass fractions. Amorphous material contributes diffuse scattering and may be underestimated by methods designed only for crystalline phases.

### 4.2 Peak broadening and coherent diffraction-domain size

Diffraction peaks have finite width. Instrumental resolution, coherent domain size, microstrain, defects and overlapping reflections can all contribute. The Scherrer equation estimates a mean coherent diffraction-domain size:
`D=Kλ/(β cosθ)`,
where `K` is a shape factor, `λ` is wavelength, `β` is the specimen broadening in radians of `2θ` after instrumental correction, and `θ` is the Bragg angle. The angle in the cosine is half the reported detector angle.

A coherent diffraction domain is not necessarily the same as a particle or grain. One particle can contain several domains, and a grain can contain subgrain boundaries. The Scherrer estimate is most defensible when size broadening dominates. If microstrain is significant, use a method such as Williamson–Hall analysis or a suitable whole-pattern model rather than attributing all broadening to size.

### 4.3 Texture and preferred orientation

A randomly oriented powder contains crystallites with orientations distributed approximately uniformly. A rolled, drawn or directionally solidified metal may have preferred orientation, called texture. Texture changes relative diffraction intensities because some plane normals occur more frequently in the measurement geometry. A missing or weak reflection may therefore result from orientation, not necessarily from a forbidden lattice reflection or absence of a phase.

Texture can be measured using pole figures or inferred using suitable diffraction methods. A simple texture coefficient compares a measured relative intensity with a reference intensity and normalises across selected reflections. This is a screening indicator, not a full orientation distribution function. Specimen preparation and measurement geometry must be reported.

A stereographic projection converts crystal directions or plane normals on a reference sphere into a two-dimensional map. In the standard construction, a point at colatitude `θ` and azimuth `φ` is projected from the south pole onto the equatorial plane. Its radial distance from the projection centre is `r=R tan(θ/2)`, where `R` is the sphere radius. Thus a direction 60° from the projection axis lies at `r=0.577R`. Great circles represent planes through the sphere centre; their projected traces are circles or straight lines. A pole is the normal to a plane, so a pole figure plots the distribution of selected crystallographic plane normals relative to specimen axes. A stereographic net supports angle measurement, zone-axis relationships and orientation construction; it does not by itself provide a complete orientation distribution function. Always state the projection convention, reference direction and specimen coordinate system.

A solvus is the equilibrium boundary between a single solid-solution field and a two-solid-phase field. Crossing the solvus on cooling can make a supersaturated solid solution thermodynamically unstable with respect to precipitation of a second phase. The solvus indicates the equilibrium limit; it does not specify the precipitate nucleation rate, size or spacing, which depend on diffusion and the time-temperature path. In an ordered alloy, different atomic species occupy distinct sublattices. Long-range order can produce superlattice reflections in XRD that are absent or weak in the disordered parent structure. Compare patterns across the ordering transition and distinguish genuine superlattice peaks from impurities, multiple diffraction and instrumental artefacts.

To construct a simple projection, draw the primitive circle, mark the projection centre and reference axes, locate each direction using its angular distance and azimuth, and project it using the half-angle relation. Check symmetry-equivalent poles and distinguish upper- from lower-hemisphere conventions before comparing diagrams.

Particle-size analysis must also be distinguished from Scherrer broadening. Sieving reports an aperture-based size for suitable coarse particles; laser diffraction infers an equivalent-sphere distribution from angular scattering; image analysis measures projected dimensions and depends on segmentation and sampling. Report the distribution basis (number, area or volume), dispersion protocol and statistic such as `D50`. A Scherrer value is a coherent-domain size and must not be relabelled as a particle-size median.

### 4.4 Residual stress and the limits of a peak shift

Residual stress can change lattice spacing and therefore shift diffraction peaks. In a common sin²ψ method, the specimen is measured at several tilt angles `ψ`; the change in lattice spacing is related to elastic strain and, with appropriate diffraction elastic constants and geometry, to stress. A single peak shift is not enough to calculate a general stress state because zero shift, specimen displacement, temperature, composition and instrumental alignment can also move peaks.

The diffraction method samples a near-surface volume whose depth depends on radiation and material absorption. It measures lattice strain in diffracting crystallites, not macroscopic force directly. Report the reflection, radiation, geometry, tilt range, elastic constants and stress convention. Texture, coarse grains and multiphase stress partitioning can complicate interpretation.

### Formula sheet

- Phase identification: compare multiple d-spacings and relative intensities with reference patterns.
- Scherrer estimate: `D=Kλ/(β cosθ)`.
- Convert peak width: `β_{rad}=β_{deg}π/180`.
- Simple texture coefficient: `TC_i=(I_i/I_{ref,i})/[ (1/N)Σ_j(I_j/I_{ref,j}) ]`.
- Stereographic radial coordinate: `r=R tan(θ/2)`.
- Solvus: equilibrium boundary between one- and two-solid-phase fields.
- Order–disorder: long-range order can produce superlattice reflections.
- Particle-size median: the D50 value is the size below which 50% of the stated distribution basis lies.
- Small lattice strain: `ε_d≈Δd/d`.
- Stress measurement: use a validated multi-tilt `sin²ψ` model with suitable diffraction elastic constants; do not infer stress from one uncorrected peak shift.

### Worked example 1 — Coherent domain size from peak broadening

**Problem.** A diffraction peak has specimen broadening `β=0.20°` in `2θ`, after instrumental broadening correction. Use `K=0.90`, `λ=0.15406 nm` and `θ=20°` to estimate the coherent domain size.

**Solution.**

Convert the breadth to radians:
`β=0.20×π/180=0.003491 rad`.

Then
`D=0.90×0.15406/[0.003491×cos(20°)] nm`.

Since `cos(20°)=0.9397`,
`D≈0.13865/0.003281≈42.3 nm`.

This is a coherent diffraction-domain estimate. It is not automatically a particle diameter or metallographic grain size, and microstrain must be negligible or separately accounted for.

### Worked example 2 — Plot crystallographic poles on a stereographic projection

**Problem.** For a cubic crystal, construct the upper-hemisphere stereographic coordinates of directions [101] and [111]. Take [001] as the projection axis, [100] as the zero-azimuth reference and [010] as the positive azimuth direction. Use a unit projection-circle radius, so report x/R and y/R. Then calculate the two-reflection texture coefficients if the measured-to-reference intensity ratios are 2.0 and 1.0.

**Solution.**

For a direction [uvw], first normalise its Cartesian vector. The colatitude θ is measured from [001], and azimuth φ is measured from [100] toward [010]. For the stated upper-hemisphere convention, the stereographic radial coordinate is `r/R=tan(θ/2)`, with `x/R=(r/R)cosφ` and `y/R=(r/R)sinφ`.

For [101], the normalised direction is `(1/√2, 0, 1/√2)`. Thus `θ=cos⁻¹(1/√2)=45°` and `φ=0°`. Therefore `r/R=tan(22.5°)=0.4142`, giving `(x/R,y/R)=(0.4142,0)`.

For [111], the normalised direction is `(1/√3, 1/√3, 1/√3)`. Thus `θ=cos⁻¹(1/√3)=54.7356°` and `φ=45°`. Therefore `r/R=tan(27.3678°)=0.5176`, giving `x/R=y/R=0.5176/√2=0.3660`.

For the two-reflection texture comparison, the average measured-to-reference ratio is `(2.0+1.0)/2=1.5`. Hence `TC_1=2.0/1.5=1.33` and `TC_2=1.0/1.5=0.667`. This two-reflection calculation illustrates normalisation only; a real texture analysis requires more reflections and a justified reference pattern.

The projection coordinates depend on the stated specimen axes, hemisphere and azimuth convention. A different convention rotates or reflects the plotted points; it does not change the crystallographic directions.

### Solved practice

1. **Why is one diffraction peak insufficient for phase identification?**  
   Different phases can have overlapping peaks; multiple reflections and chemical plausibility are needed.

2. **A measured peak width is `0.10°`. Convert it to radians.**  
   `β=0.10π/180=1.745×10⁻³ rad`.

3. **Does Scherrer size necessarily equal particle diameter?**  
   No. It estimates coherent diffraction-domain size; a particle may contain several domains.

4. **Using Worked example 2's projection convention, calculate the unit-circle coordinates for [101] and [111].**  
   [101]: `θ=45°`, `φ=0°`, so `(x/R,y/R)=(0.4142,0)`. [111]: `θ=54.7356°`, `φ=45°`, so `(x/R,y/R)=(0.3660,0.3660)`. The specimen axes, hemisphere and azimuth convention must be stated because changing them rotates or reflects the plotted coordinates.

5. **Why is a multi-tilt measurement used for residual stress?**  
   It measures lattice-spacing changes with specimen tilt, allowing elastic strain to be separated and related to stress under a validated model.

6. **Name two causes of peak-position shift other than residual stress.**  
   Instrument zero error/specimen displacement and changes in composition or temperature are examples.

### Checkpoint

An XRD pattern from a rolled multiphase alloy shows overlapping peaks, strong intensity variation and broadening. Separate the possible evidence for phase identity, texture, coherent domain size and residual stress. State which additional measurement or correction is required for each claim.

---

# MT255 — Instrumental Methods of Analysis

## Lesson 4: Atomic absorption spectroscopy and elemental concentration

### 4.1 Atomic absorption measures element-specific light absorption

Atomic absorption spectroscopy (AAS) determines an element's concentration by measuring absorption by free ground-state atoms. A line source emits radiation characteristic of the element; the atomiser converts the sample into free atoms; and the detector measures the reduction in transmitted intensity. The analytical wavelength is selected to match an atomic transition of the target element.

For a simple absorbance measurement,
`A=log₁₀(I₀/I)`,
where `I₀` is incident intensity and `I` is transmitted intensity. The instrument response is calibrated against standards because atomisation efficiency, matrix composition and instrument conditions affect the signal. AAS is element-selective but generally measures one element at a time in conventional configurations.

### 4.2 Flame and electrothermal atomisation

In flame AAS, a liquid sample is nebulised into an aerosol and transported into a flame. The flame desolvates droplets, vaporises material and produces free atoms. The flame composition and temperature influence atomisation and chemical interference. Flame AAS is useful for routine concentrations but may be less sensitive than electrothermal graphite-furnace AAS for low-level analytes.

In graphite-furnace AAS, a small sample is heated through programmed drying, ashing and atomisation stages. The longer residence time can improve sensitivity, but matrix effects and background correction are important. The method choice depends on concentration range, sample matrix, throughput, precision and available instrumentation. Instrument settings must follow validated method conditions rather than generic temperature values.

### 4.3 Calibration, matrix effects and quality control

A calibration curve relates absorbance to concentration over a validated range. Standards should bracket the expected sample concentration, and blanks reveal contamination or background signal. Replicates assess repeatability. A sample above the calibration range should be diluted and remeasured; extrapolating far beyond the standards is not defensible.

Chemical interference occurs when the analyte forms a stable compound that atomises poorly. Ionisation interference changes the fraction of neutral ground-state atoms. Physical interference arises when viscosity, surface tension or dissolved solids alter nebulisation and transport. Matrix matching, releasing/protective agents, ionisation buffers, standard additions or an alternative atomisation method may help, but the remedy must be selected for the specific analyte and matrix. In the standard-addition method, equal sample aliquots receive increasing known analyte additions and are brought to the same final volume. Plot response against added-standard volume; extrapolation to the negative x-intercept estimates the analyte already present in the sample. For a linear response and fixed sample aliquot `V_x`, standard concentration `C_s` and x-intercept `V_{s,int}`, `C_x=C_s|V_{s,int}|/V_x`. This compensates for a constant multiplicative matrix effect only while the response remains linear and the matrix is effectively unchanged across flasks; it does not automatically remove chemical interference or non-linearity.

AAS also requires correction for non-specific background absorption and scattering from molecular species or particulates. A deuterium continuum source estimates broad background near the analytical line; Zeeman correction uses a magnetic field to separate analyte absorption from background under the instrument's validated design. Neither correction is universal: check the correction range and possible over- or under-correction for the analyte and matrix. Spectral interference can arise from a nearby atomic line, molecular band or stray radiation; select an alternative analytical line, adjust the method or use a higher-resolution technique when overlap cannot be corrected reliably.

Estimate detection and quantification limits from blank variability and calibration sensitivity only as a stated method-specific approximation: `LOD≈3σ_blank/m` and `LOQ≈10σ_blank/m`, where `m` is the calibration slope. Matrix-matched blanks and replicate low-level samples are preferable to a solvent blank when the matrix contributes background. Confirm the practical limit with recovery, precision and bias near the proposed reporting threshold; do not report a numerical LOD from an unvalidated calibration alone.

### 4.4 From a measured signal to a reported result

The analytical result must include sample preparation and dilution. If a solid alloy is dissolved and diluted before analysis, convert the measured solution concentration back to the original sample mass using the final volume, dilution factor and sample mass. Include blank correction, calibration range, replicate variability and any recovery correction.

A result is not automatically accurate because the instrument displays several decimal places. Accuracy depends on traceable standards, representative sampling, complete digestion, contamination control and matrix effects. A spike-recovery check can reveal losses or suppression: add a known amount of analyte to a sample and compare the measured increase with the amount added. Recovery close to 100% is supportive but does not prove all biases are absent.

### Formula sheet

- Absorbance: `A=log₁₀(I₀/I)`.
- Linear calibration: `A=mc+b₀`.
- Concentration from calibration: `c=(A-b₀)/m`.
- Standard addition (fixed sample aliquot and final volume): `C_x=C_s|V_{s,int}|/V_x`.
- Dilution factor: `DF=V_final/V_aliquot`.
- Original solution concentration: `c_original=DF×c_measured`.
- Spike recovery: `Recovery(%)=[(C_spiked-C_unspiked)/C_added]×100`.
- Approximate method detection limit: `LOD≈3σ_blank/m`.
- Approximate quantification limit: `LOQ≈10σ_blank/m`.

### Worked example 1 — Element concentration from an AAS calibration

**Problem.** An AAS calibration for an element is `A=0.0100c+0.005`, with `c` in `mg L⁻¹`. A prepared sample gives `A=0.255`. Find the concentration in the measured solution.

**Solution.**

`c=(A-b₀)/m=(0.255-0.005)/0.0100`.

`c=25.0 mg L⁻¹`.

This result is valid only if the calibration is linear and the sample response lies within the validated standard range.

### Worked example 2 — Correcting for dilution and sample mass

**Problem.** A `0.500 g` alloy sample is digested and made up to `100.0 mL`. A `10.0 mL` aliquot is diluted to `50.0 mL`. AAS reports `4.00 mg L⁻¹` in the diluted solution. Find the analyte mass in the original alloy and its mass fraction in `mg kg⁻¹`.

**Solution.**

The dilution factor is `50.0/10.0=5.00`. The digest concentration is
`c_digest=5.00×4.00=20.0 mg L⁻¹`.

The digest volume is `0.1000 L`, so analyte mass is
`m=20.0×0.1000=2.00 mg`.

The original sample mass is `0.000500 kg`. Therefore
`C=2.00/0.000500=4000 mg kg⁻¹`.

The result assumes complete digestion, no contamination or analyte loss, and a valid matrix-matched calibration.

### Solved practice

1. **If `I₀=100` units and `I=10` units, find absorbance.**  
   `A=log₁₀(100/10)=1.00`.

2. **A calibration is `A=0.020c+0.010`; sample absorbance is `0.410`. Find concentration.**  
   `c=(0.410-0.010)/0.020=20.0 mg L⁻¹`.

3. **A `5 mL` aliquot is diluted to `25 mL`. Find dilution factor.**  
   `DF=25/5=5`.

4. **Why can high dissolved-solids content change a flame-AAS result?**  
   It can alter viscosity, nebulisation and aerosol transport, causing physical matrix interference.

5. **What does a spike-recovery test assess?**  
   It checks whether a known added analyte amount is recovered through the sample preparation and measurement procedure.

6. **AAS standard addition is used for a matrix-rich steel digest. Four equal `10.00 mL` sample aliquots are each brought to `25.00 mL` after adding `0.00`, `1.00`, `2.00` and `3.00 mL` of a `10.0 mg L⁻¹` Cu standard, respectively. The measured absorbances are `0.210`, `0.290`, `0.370` and `0.450`. Assuming a linear response and constant final volume, determine the calibration line against added-standard volume, the x-intercept and the Cu concentration in the original digest aliquot. Explain one limitation of the method.**  
   The absorbance increases by `0.080` per `1.00 mL` standard addition, so `A=0.0800V_s+0.210` with `V_s` in mL. The x-intercept is `V_{s,int}=−0.210/0.0800=−2.625 mL`. Therefore `C_x=C_s|V_{s,int}|/V_x=(10.0)(2.625)/(10.00)=2.625 mg L⁻¹` in the original digest. Standard addition compensates for a constant multiplicative matrix effect, but it does not correct non-linear response, changing matrix chemistry or unresolved spectral/chemical interference.

### Checkpoint

A steel sample is digested and analysed by flame AAS. Describe the calibration, blank, dilution and spike-recovery checks needed before reporting the element concentration. Identify one chemical and one physical matrix interference and a suitable way to investigate each.

---

# MT256 — Measurements and Control

## Lesson 4: Force, torque, load cells and process-variable measurement

### 4.1 Force and torque are inferred through calibrated mechanical elements

A force transducer converts applied force into a measurable response, commonly strain in an elastic element. A load cell combines a mechanical structure, strain gauges and a bridge circuit. The elastic element deforms within its calibrated range; the bridge converts resistance changes into an electrical output. The output is related to force through a calibration curve, not by treating strain as force directly.

Torque is a turning moment:
`T=Fr_⊥`,
where `F` is force and `r_⊥` is the perpendicular lever arm. In a shaft, torque produces shear stress and angular twist. A torque transducer may use strain gauges oriented to detect the relevant shear strain. Alignment, mounting, cross-axis sensitivity and temperature affect the result.

### 4.2 Load-cell calibration and bridge output

A common load-cell sensitivity is specified in millivolts per volt at rated load. If rated output is `S` mV/V and excitation is `V_ex`, full-scale output is `S V_ex` mV. For a linear calibration, the fraction of full-scale load is approximately measured output divided by full-scale output. This assumes the zero offset has been removed and the sensor is within its calibrated range.

For example, a load cell rated at `2 mV/V` with `10 V` excitation has a nominal full-scale output of `20 mV`. A measured output of `12 mV` above zero corresponds to 60% of rated load. Real calibration includes zero, span, hysteresis, creep, repeatability and nonlinearity; the simple ratio is a first-order interpretation.

### 4.3 Other process measurements

Metallurgical processes may require measurement of level, density, specific gravity, viscosity, humidity, acceleration, speed and displacement. Liquid level may be inferred from hydrostatic head (with density compensation), a float/displacer, ultrasonic time-of-flight or radar reflection. Foam, vapour, dust, slag build-up, vessel geometry and changing liquid density can bias a level measurement; select the method for the vessel and process conditions. Density can be measured from calibrated mass and volume, hydrostatic pressure or a vibrating-tube instrument; specific gravity is a density ratio and must state the reference temperature. Viscosity may be measured with capillary, rotational or falling-ball methods. A viscosity result is incomplete without temperature, geometry and (for non-Newtonian materials) shear rate or shear history.

Acceleration is measured with accelerometers. A piezoelectric accelerometer converts dynamic inertial force into charge and is well suited to vibration but does not measure static acceleration reliably; a capacitive MEMS accelerometer can measure static gravity and low-frequency acceleration. Mounting orientation, cross-axis sensitivity, frequency response, cable/conditioning and calibration on a vibration reference affect the result.

Humidity may be measured using capacitive or resistive sensors, a psychrometer or a chilled-mirror dew-point instrument. Relative humidity is the ratio of actual water-vapour partial pressure to saturation vapour pressure at the same temperature, expressed as a percentage. Capacitive sensors infer moisture-dependent dielectric change; resistive sensors infer electrical-property change. Temperature compensation, condensation, contamination, response time and calibration are important limitations.

The method must match the material and operating environment. Slurries can foul probes; molten metals impose extreme temperature and chemical compatibility requirements; vibrating equipment can bias force measurements; and non-Newtonian fluids require a defined shear rate for viscosity. The instrument's range, response time, installation, calibration and uncertainty should be selected together.

### 4.4 Calibration chain, traceability and uncertainty

A calibration compares an instrument's indication with a reference standard of known uncertainty. Traceability requires an unbroken documented chain of calibrations to recognised standards, with uncertainty stated at each step. Calibration does not guarantee that the instrument remains correct indefinitely: drift, overload, thermal cycling, wear and maintenance can change its response.

A measurement specification should state the measurand, range, units, reference, calibration relation, installation, environmental conditions, resolution, repeatability and uncertainty. A process-control system also needs a reliable signal path from sensor to transmitter, controller and final control element. A precise sensor is not useful if the mounting or signal conversion introduces a larger error.

### Formula sheet

- Torque: `T=Fr_⊥`.
- Density: `ρ=m/V`; specific gravity is a dimensionless density ratio at stated reference temperatures.
- Relative humidity: `RH=100 p_v/p_{sat}(T)`.
- Accelerometer output: interpret through its calibrated sensitivity and frequency response.
- Load-cell full-scale output: `V_FS=S V_ex` (consistent mV/V and mV units).
- Linear load estimate: `F/F_rated≈V_out/V_FS` after zero correction.
- Normalised measurement error: `e=(x_indicated-x_reference)`.
- Relative error: `e_r=e/x_reference`.
- Combined standard uncertainty for independent inputs: `u_c=√(u_1²+u_2²+…)`.

### Worked example 1 — Load from a bridge-type load cell

**Problem.** A load cell has rated capacity `5.0 kN` and rated output `2.0 mV/V`. Its excitation is `10.0 V`. After zero correction, the measured output is `12.0 mV`. Estimate the applied load using a linear calibration.

**Solution.**

Full-scale output is
`V_FS=2.0 mV/V×10.0 V=20.0 mV`.

The fraction of full scale is
`12.0/20.0=0.60`.

Applied load is
`F=0.60×5.0=3.0 kN`.

This is a linear estimate. A traceable calibration certificate is required for a defensible measurement uncertainty.

### Worked example 2 — Torque from a lever arm

**Problem.** A force of `50 N` acts perpendicular to a lever arm of `0.40 m`. Find the torque about the pivot.

**Solution.**

`T=Fr_⊥=50×0.40=20 N m`.

If the force is not perpendicular, use the perpendicular component or `T=rF sinθ`. The sign depends on the chosen rotational convention.

### Solved practice

1. **A `3 mV/V` load cell is excited at `5 V`. Find full-scale output.**  
   `V_FS=3×5=15 mV`.

2. **A `10 kN` load cell has `20 mV` full-scale output. A zero-corrected output is `5 mV`. Estimate load.**  
   `F=(5/20)×10=2.5 kN`.

3. **A `100 N` force acts perpendicular to a `0.25 m` arm. Find torque.**  
   `T=100×0.25=25 N m`.

4. **The same force acts at `30°` to a `0.25 m` arm. Find torque magnitude.**  
   `T=rF sinθ=0.25×100×0.5=12.5 N m`.

5. **Why should a load cell be zeroed before applying a linear output-to-load ratio?**  
   The unloaded output offset otherwise appears as a false applied load.

6. **A sensor has good resolution but poor repeatability. Is it suitable for precise process monitoring?**  
   Not without addressing repeatability; fine display increments do not compensate for inconsistent measurements.

### Checkpoint

Specify a measurement chain for monitoring force on a furnace charging mechanism. Identify the load cell, mechanical mounting, excitation/transmitter, calibration reference, likely environmental errors and the information needed to report a force with uncertainty.

---

## Tranche 4 numerical and dimensional audit

- MT251 cylindrical conduction: `Q̇≈13.6 kW`; radiation example: `Q̇≈18.2 kW`.
- MT252 Fe–C estimates: 0.40 wt% C steel gives `f_{α,pro}=0.488`, `f_{pearlite}=0.512`; 1.20 wt% C steel gives `f_{Fe₃C,pro}=0.0741`, `f_{pearlite}=0.9259`.
- MT253 Bayer balance: 450 kg recovered Al₂O₃ contains approximately 238.1 kg Al theoretically; Hall–Héroult example gives approximately 3.02 kg Al at 90% current efficiency.
- MT254 Scherrer estimate: `β=0.003491 rad`, `D≈42.3 nm`; two-reflection texture coefficients `1.33` and `0.667`.
- MT255 AAS: measured solution `25.0 mg L⁻¹`; diluted digest example gives `4000 mg kg⁻¹` in the alloy.
- MT256 load cell: full-scale output `20.0 mV`; 12.0 mV corresponds to `3.0 kN`; lever torque `20 N m`.

