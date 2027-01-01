# Metallurgy Semester 4 — authored lesson samples, tranche 5

**Status:** Draft teaching content for academic review.  
**Companion documents:** `METALLURGY_SEMESTER_4_CURRICULUM_DRAFT.md` and lesson-draft tranches 1–4.  
**Scope:** Lesson 5 for each of MT251–MT256. Each lesson contains four teaching sections, a formula sheet, two worked examples, six solved practice items and a cumulative checkpoint. Numerical values are illustrative, not NITK laboratory or plant data.

---

# MT251 — Transport Phenomena

## Lesson 5: Mass transport — diffusion, convection and interfacial transfer

### 5.1 Diffusion is driven by a concentration gradient

Mass transfer moves a chemical species from one location to another. Diffusion is molecular transport caused by random molecular motion in the presence of a concentration or chemical-potential gradient. For a dilute species in a simple one-dimensional system, Fick's first law is
$J_{A}=-D_{\mathrm{AB}}\left(\frac{d C_{A}}{d x}\right)$,
where $J_{A}$ is molar or mass flux (depending on the concentration basis), $D_{\mathrm{AB}}$ is the diffusion coefficient and $C_{A}$ is the corresponding concentration. The negative sign indicates transport down the concentration gradient.

The concentration basis must be consistent. If $C_{A}$ is in $\mathrm{kg}\,\mathrm{m}^{-3}$ and $D$ in $m^{2}\,\mathrm{s}^{-1}$, the flux is in $\mathrm{kg}\,\mathrm{m}^{-2}\,\mathrm{s}^{-1}$. If concentration is in $\mathrm{mol}\,\mathrm{m}^{-3}$, the flux is molar. Do not combine a mass concentration with a molar diffusion coefficient without converting the basis.

### 5.2 Steady and transient diffusion

For steady diffusion through a planar layer of thickness $L$, constant diffusivity and fixed surface concentrations, integration gives
$J_{A}=\frac{D_{\mathrm{AB}}(C_{A,1}-C_{A,2})}{L}$.
The flux is uniform through the layer if there is no generation or accumulation. This model is useful for diffusion through a stagnant film or a thin solid layer, but it assumes a constant diffusion coefficient and a simple geometry.

For unsteady diffusion in a stationary medium with constant diffusivity and no reaction, Fick's second law is
$\frac{\partial C_{A}}{\partial t}=\frac{D_{\mathrm{AB}}\partial^{2}C_{A}}{\partial x^{2}}$.
A characteristic diffusion distance scales as $ℓ\approx\sqrt{Dt}$. This scaling is not an exact concentration profile; it estimates how far diffusion can act over a given time. In alloys, diffusivity depends strongly on temperature and may depend on composition and phase.

### 5.3 Convective mass transfer and boundary layers

Bulk fluid motion carries species by convection, while molecular diffusion transports species across thin boundary layers next to surfaces. A common engineering expression is
$N_{A}=k_{c}(C_{A,s}-C_{A,b})$,
where $k_{c}$ is a mass-transfer coefficient, $C_{A,s}$ is interfacial concentration and $C_{A,b}$ is bulk concentration. The coefficient depends on geometry, flow regime and fluid properties; it is not a universal material constant.

Dimensionless correlations often express the Sherwood number as a function of Reynolds and Schmidt numbers:
$\mathrm{Sh}=k_{c}\frac{L_{c}}{D_{\mathrm{AB}}}$, $\mathrm{Sc}=\frac{\mu}{\rho D_{\mathrm{AB}}}$.
The Sherwood number is the mass-transfer analogue of the Nusselt number. Correlations must be selected for the correct geometry and flow regime. A mass-transfer resistance may be controlled by the fluid film, the solid, or both; changing agitation can reduce a liquid-film resistance but cannot eliminate slow diffusion inside a solid particle.

### 5.4 Metallurgical applications and coupled transport

Diffusion controls processes such as carburising, decarburising, homogenisation, oxidation, reduction and solute redistribution during solidification. A diffusion calculation should identify the species, phase, temperature, boundary condition, diffusion distance and time. The diffusion coefficient can vary by orders of magnitude with temperature, so quoting a value without its temperature and phase is incomplete.

When a species diffuses through a moving mixture, total molar flux includes both molecular diffusion and bulk motion. For a binary mixture, $N_{A}=J_{A}+y_{A}(N_{A}+N_{B})$; equimolar counterdiffusion has $N_{A}+N_{B}=0$, while diffusion of A through stagnant B has $N_{B}=0$ and a non-zero bulk-flow contribution. The driving force for a finite concentration change may be expressed using a logarithmic mean concentration difference, $\Delta C_{\mathrm{lm}}=\frac{\Delta C_{1}-\Delta C_{2}}{\ln\left(\frac{\Delta C_{1}}{\Delta C_{2}}\right)}$, when the end differences are positive and the chosen film model justifies it.

In very small pores, the molecular mean free path can become comparable to pore radius and molecule–wall collisions dominate. This is Knudsen diffusion. For a cylindrical pore of radius $r_{p}$, $D_{K}=\left(\frac{2}{3}\right)r_{p}\sqrt{\frac{8R T}{\pi M_{A}}}$; when molecular and Knudsen resistances act in series, a common Bosanquet approximation is $\frac{1}{D_{\mathrm{eff}}}=\frac{1}{D_{\mathrm{AB}}}+\frac{1}{D_{K}}$. Use consistent SI units and distinguish pore diffusivity from effective diffusivity in a tortuous porous solid.

Many metallurgical separations are staged. In a counter-current cascade for leaching or extraction, fresh solvent contacts the most depleted solid/raffinate while the richest feed contacts the most loaded solvent, maintaining a driving force along the equipment. An ideal-stage calculation combines an equilibrium relation with an operating line; the number of theoretical stages is found by stepping between the two relations (the graphical McCabe–Thiele construction for suitable systems). Real stages have finite efficiency, so theoretical stage count is not automatically the number of physical vessels. For a first screening estimate, an overall stage efficiency $E_{o}=\frac{N_{\mathrm{ideal}}}{N_{\mathrm{actual}}}$ gives $N_{\mathrm{actual}}\approx\operatorname{ceil}\left(\frac{N_{\mathrm{ideal}}}{E_{o}}\right)$. This ratio assumes a representative overall efficiency and is only a preliminary count: individual stage efficiencies vary with flow rate, phase dispersion, contact area, mixing, residence time and hydraulic regime. A final contactor design requires equipment-specific efficiency data or a validated mass-transfer model.

At a gas–liquid or liquid–solid interface, chemical reaction and transport may occur in series. A reaction can be fast while the overall rate is limited by transport to the interface; alternatively, slow surface kinetics may dominate. In casting, solute is redistributed by both diffusion and fluid flow. The appropriate model depends on whether the liquid is mixed, whether the solid can back-diffuse, and how quickly the interface advances.

### Formula sheet

- Fick's first law: $J_{A}=-D_{\mathrm{AB}}\left(\frac{d C_{A}}{d x}\right)$.
- Steady planar diffusion: $J_{A}=\frac{D_{\mathrm{AB}}(C_{A,1}-C_{A,2})}{L}$.
- Fick's second law: $\frac{\partial C_{A}}{\partial t}=\frac{D_{\mathrm{AB}}\partial^{2}C_{A}}{\partial x^{2}}$.
- Diffusion length scale: $ℓ\approx\sqrt{Dt}$.
- Convective mass transfer: $N_{A}=k_{c}(C_{A,s}-C_{A,b})$.
- Sherwood number: $\mathrm{Sh}=\frac{k_{c}L_{c}}{D_{\mathrm{AB}}}$.
- Schmidt number: $\mathrm{Sc}=\frac{\mu}{\rho D_{\mathrm{AB}}}$.
- Binary total molar flux: $N_{A}=J_{A}+y_{A}(N_{A}+N_{B})$.
- Logarithmic mean concentration difference: $\Delta C_{\mathrm{lm}}=\frac{\Delta C_{1}-\Delta C_{2}}{\ln\left(\frac{\Delta C_{1}}{\Delta C_{2}}\right)}$.
- Knudsen diffusivity: $D_{K}=\left(\frac{2}{3}\right)r_{p}\sqrt{\frac{8R T}{\pi M_{A}}}$.
- Bosanquet approximation: $\frac{1}{D_{\mathrm{eff}}}=\frac{1}{D_{\mathrm{AB}}}+\frac{1}{D_{K}}$.
- Kremser relation for ideal counter-current extraction stages with linear equilibrium: $\frac{x_{N}}{x_{0}}=\frac{E-1}{E^{N+1}-1}=\frac{1}{1+E+\cdots+E^{N}}$, where $E=\frac{m V}{L}$.
- Counter-current extraction operating line: $y_{n+1}=\left(\frac{L}{V}\right)(x_{n}-x_{N})$.
- Overall stage efficiency (preliminary count): $E_{o}=\frac{N_{\mathrm{ideal}}}{N_{\mathrm{actual}}}$; $N_{\mathrm{actual}}\approx\operatorname{ceil}\left(\frac{N_{\mathrm{ideal}}}{E_{o}}\right)$.

### Worked example 1 — Steady diffusion through a solid layer

**Problem.** Carbon diffuses through a planar solid layer of thickness $L=1.0\,\mathrm{mm}$. At the stated temperature, take $D=2.0\times10^{-11}\,\mathrm{m}^{2}\,\mathrm{s}^{-1}$. The carbon mass concentration decreases from $1.0\,\mathrm{kg}\,\mathrm{m}^{-3}$ to $0.20\,\mathrm{kg}\,\mathrm{m}^{-3}$ across the layer. Estimate the steady mass flux.

**Solution.**

Convert thickness: $L=1.0\times10^{-3}\,\mathrm{m}$. The concentration difference is $0.80\,\mathrm{kg}\,\mathrm{m}^{-3}$.

$J=\frac{D\Delta C}{L}=\frac{(2.0\times10^{-11})(0.80)}{1.0\times10^{-3}}$.

$J=1.6\times10^{-8}\,\mathrm{kg}\,\mathrm{m}^{-2}\,\mathrm{s}^{-1}$.

The result assumes steady one-dimensional diffusion, constant diffusivity and no reaction or accumulation within the layer.

### Worked example 2 — Minimum ideal stages in counter-current solvent extraction

**Problem.** A dilute solute is extracted from a metallurgical aqueous feed into an immiscible solvent in an ideal counter-current cascade. Assume a linear equilibrium relation $y^{\ast}=m x$, constant carrier and solvent flow rates, negligible mutual solubility, dilute solute and no reaction. The extraction factor is $E=\frac{m V}{L}=2.0$. The feed concentration is $x_{0}=10.0\,\mathrm{kg}\,\mathrm{m}^{-3}$; fresh solvent enters solute-free. Determine the minimum number of ideal stages required to reduce the raffinate concentration to at most $1.0\,\mathrm{kg}\,\mathrm{m}^{-3}$.

**Solution.**

For the stated ideal-stage assumptions, the Kremser relation is
$\frac{x_{N}}{x_{0}}=\frac{E-1}{E^{N+1}-1}=\frac{1}{1+E+\cdots+E^{N}}$.

The target ratio is $\frac{x_{N}}{x_{0}}\le\frac{1.0}{10.0}=0.10$.

For two stages,
$\frac{x_{2}}{x_{0}}=\frac{1}{1+2+2^{2}}=\frac{1}{7}=0.1429$, so $x_{2}=1.429\,\mathrm{kg}\,\mathrm{m}^{-3}$. Two stages do not meet the target.

For three stages,
$\frac{x_{3}}{x_{0}}=\frac{1}{1+2+2^{2}+2^{3}}=\frac{1}{15}=0.0667$, so $x_{3}=0.667\,\mathrm{kg}\,\mathrm{m}^{-3}$. Three stages meet the target.

The minimum is therefore **three ideal equilibrium stages**. A real plant may require more physical stages because stage efficiency is below 100%; the Kremser result is not a direct vessel count without an efficiency/design allowance.

**Graphical McCabe–Thiele construction.** Take $m=0.50$, so $\frac{L}{V}=\frac{m}{E}=0.25$. For the three-stage result $x_{3}=0.667\,\mathrm{kg}\,\mathrm{m}^{-3}$, the operating line is $y_{n+1}=0.25(x_{n}-0.667)$; the equilibrium line is $y_{n}=0.50x_{n}$. Start at the feed point $x_{0}=10.0$ on the operating line, move horizontally to the equilibrium line, then vertically to the operating line. Repeat until the fresh-solvent boundary $y_{4}=0$ is reached.

| Stage | Entering raffinate xₙ₋₁ (kg m⁻³) | Equilibrium extract yₙ (kg m⁻³) | Leaving raffinate xₙ (kg m⁻³) | Next extract yₙ₊₁ (kg m⁻³) |
|---:|---:|---:|---:|---:|
| 1 | 10.000 | 2.333 | 4.667 | 1.000 |
| 2 | 4.667 | 1.000 | 2.000 | 0.333 |
| 3 | 2.000 | 0.333 | 0.667 | 0.000 |

The three horizontal/vertical steps are the three ideal stages. Plot $y=0.50x$ and $y=0.25(x-0.667)$ on the same $x-y$ axes; the table supplies the coordinates for the staircase. The graphical construction and Kremser result agree.

### Solved practice

1. **A species has $D=1.0\times10^{-9}\,\mathrm{m}^{2}\,\mathrm{s}^{-1}$ and concentration gradient $\frac{d C}{d x}=200\,\mathrm{mol}\,\mathrm{m}^{-4}$. Find the magnitude of molar flux.**  
   $\vert J\vert =\frac{D\vert d C}{d x\vert }=2.0\times10^{-7}\,\mathrm{mol}\,\mathrm{m}^{-2}\,\mathrm{s}^{-1}$.

2. **What is the direction of diffusive flux when concentration increases with x?**  
   The flux is in the negative x direction because of the negative sign in Fick's first law.

3. **A diffusion layer thickness doubles while D and concentration difference remain fixed. What happens to steady flux?**  
   It halves because $J\propto\frac{1}{L}$.

4. **If diffusivity increases by a factor of four at fixed time, how does the characteristic diffusion distance change?**  
   It doubles because $ℓ\propto\sqrt{D}$.

5. **For a counter-current extraction cascade with $E=2.0$, fresh solute-free solvent, a linear equilibrium relation and a target $\frac{x_{N}}{x_{0}}\le0.10$, determine the minimum ideal stages. If the estimated overall stage efficiency is $E_{o}=0.70$, estimate the preliminary number of physical stages.**  
   Two ideal stages give $\frac{x_{2}}{x_{0}}=\frac{1}{7}=0.1429$, which fails. Three give $\frac{x_{3}}{x_{0}}=\frac{1}{15}=0.0667$, which meets the target, so $N_{\mathrm{ideal}}=3$. The preliminary physical count is $N_{\mathrm{actual}}\approx\operatorname{ceil}\left(\frac{3}{0.70}\right)=\operatorname{ceil}(4.286)=5\ \text{stages}$. This is a screening estimate only; verify the efficiency at the design loading and with the selected contactor, since individual stage efficiencies and hydraulic limits are not uniform.

6. **Estimate Knudsen diffusivity for a gas of molar mass $0.028\,\mathrm{kg}\,\mathrm{mol}^{-1}$ in a pore of radius $1.0\,\mathrm{\mu m}$ at $1000\,\mathrm{K}$. Use $R=8.314\,\mathrm{J}\,\mathrm{mol}^{-1}\,\mathrm{K}^{-1}$.**  
   $D_{K}=\left(\frac{2}{3}\right)(1.0\times10^{-6})\sqrt{\frac{8(8.314)(1000)}{\pi\times0.028}}\approx5.8\times10^{-4}\,\mathrm{m}^{2}\,\mathrm{s}^{-1}$. This is a pore-scale estimate; tortuosity and porosity affect effective diffusivity.

### Checkpoint

A carburising process is limited by carbon transfer from a gas to a steel surface and then by diffusion into the steel. Draw the two resistances in series, identify the relevant concentration gradients and explain how increasing gas flow differs from increasing temperature.

---

# MT252 — Phase Diagrams

## Lesson 5: Ternary phase diagrams and composition geometry

### 5.1 A ternary composition is a point in a triangle

A ternary system has three components, conventionally labelled A, B and C. At fixed pressure, a composition can be represented by a point inside an equilateral composition triangle. The three component fractions sum to one:
$x_A+x_B+x_C=1$.
Each vertex represents 100% of one component; each side represents a binary subsystem where the opposite component is zero. Read the axis direction carefully: parallel lines to one side represent a constant fraction of the component at the opposite vertex.

A ternary diagram may show an isothermal section, a vertical section, a liquidus projection or a set of phase fields. These are different views of a three-dimensional composition–temperature space. A tie line is used in a two-phase field; a tie triangle connects the equilibrium compositions of three coexisting phases in a three-phase field.

### 5.2 Phase rule and invariant equilibria in ternary systems

For a condensed ternary system at fixed pressure, the Gibbs phase rule is
$F=C-P+1=4-P$.
A single phase has three degrees of freedom; two phases have two; three phases have one. Four phases coexist invariantly at fixed pressure and therefore have zero degrees of freedom. This is the ternary analogue of the binary phase-rule reasoning, with one additional component.

A ternary isothermal section fixes temperature and displays phase fields and tie lines/triangles at that temperature. A vertical section fixes a composition path and varies temperature. An isopleth is a vertical section along a specified composition path, commonly a fixed ratio of two components while the third component and temperature vary. A liquidus projection maps the temperature at which liquid first begins to solidify across the composition triangle. Do not treat a liquidus projection as a complete set of phase fractions: it indicates primary crystallisation fields and invariant features, while detailed phase fractions require suitable sections and tie relationships.

Ternary invariant reactions involve four coexisting phases at fixed pressure because $F=4-P$; when $P=4$, $F=0$. A ternary eutectic can be written $L \to \alpha +\beta +\gamma$, while a ternary peritectic may involve liquid and two solids forming a different solid assemblage. The exact reaction and invariant temperature/compositions must be read from the assessed diagram; do not infer them from a liquidus projection alone. A reaction path through a ternary system can cross binary boundary reactions as well as genuinely ternary invariant reactions.

### 5.3 Tie triangles and phase-fraction calculation

In a three-phase field, the bulk composition lies inside a tie triangle whose vertices are the equilibrium compositions of the three phases. The phase fractions are found by solving three component mass balances plus the condition that fractions sum to one. In geometric terms, each fraction is proportional to the area of the subtriangle opposite the corresponding phase vertex. The algebraic mass-balance method is safer when numerical coordinates are supplied.

For phases α, β and γ:
$x_{A,0}=f_\alpha x_{A,\alpha }+f_\beta x_{A,\beta }+f_\gamma x_{A,\gamma }$,
with equivalent balances for B and C and $f_\alpha +f_\beta +f_\gamma =1$. The fractions are mass or mole fractions according to the composition basis of the diagram. Never combine mass-percent coordinates with mole fractions in one balance.

### 5.4 Reading ternary diagrams for alloy design

Ternary diagrams are used to understand alloying additions, phase stability, solidification paths and processing windows. A small addition can move an alloy into a different phase field or alter the liquidus temperature. In practical systems, the diagram may be a section through a larger multicomponent system; omitted elements are held fixed or neglected. That approximation must be stated.

Commercial alloys often contain more than three elements. A ternary diagram is then a simplified map, not a complete thermodynamic description. Use it to answer the question it supports, and state when a quaternary or CALPHAD calculation is needed. Experimental validation remains important because databases and equilibrium calculations depend on assessed thermodynamic descriptions.

### Formula sheet

- Ternary composition: $x_A+x_B+x_C=1$.
- Fixed-pressure ternary phase rule: $F=4-P$.
- Three-phase balances: $x_{i,0}=\sum _j f_jx_{i,j}$ for each component $i$.
- Phase-fraction closure: $\sum _j f_j=1$.
- Tie-triangle geometry: each phase fraction is the opposite subtriangle area divided by the tie-triangle area (on a consistent composition plot).
- Liquidus projection: identifies primary solidification fields; it is not by itself a complete phase-fraction map.
- Isopleth: vertical section along a specified composition path, often with a fixed ratio of two components.
- Ternary invariant: four phases coexist at fixed pressure ($F=4-P=0$); e.g. $L\to \alpha +\beta +\gamma$ for a ternary eutectic.

### Worked example 1 — Solve phase fractions in a ternary tie triangle

**Problem.** At a fixed temperature, three equilibrium phases have the following compositions (mole fractions): α = (0.80 A, 0.10 B, 0.10 C), β = (0.10 A, 0.80 B, 0.10 C), and γ = (0.10 A, 0.10 B, 0.80 C). The bulk alloy is (0.30 A, 0.30 B, 0.40 C). Find the phase fractions.

**Solution.**

Let the fractions be $f_\alpha$, $f_\beta$ and $f_\gamma$. They sum to one. The A and B balances are:
$0.80f_\alpha +0.10f_\beta +0.10f_\gamma =0.30$,
$0.10f_\alpha +0.80f_\beta +0.10f_\gamma =0.30$.

Subtracting gives $f_\alpha =f_\beta =x$. Using $f_\gamma =1-2x$ in the A balance:
$0.80x+0.10x+0.10(1-2x)=0.30$,
$0.70x=0.20$, so $x=0.2857$.

Therefore $f_\alpha =0.2857$, $f_\beta =0.2857$, and $f_\gamma =0.4286$. The C balance gives $0.10(0.2857+0.2857)+0.80(0.4286)=0.4000$, confirming the result.

### Worked example 2 — Degrees of freedom in a ternary equilibrium

**Problem.** Find the degrees of freedom for a condensed ternary system at fixed pressure when three phases coexist.

**Solution.**

$F=C-P+1=3-3+1=1$.

One independent intensive variable remains. If temperature is fixed by the selected isothermal section, the remaining equilibrium compositions are constrained by the phase relations represented in that section.

### Solved practice

1. **A ternary alloy contains 25 mol% A and 35 mol% B. Find mol% C.**  
   $x_C=100-25-35=40\,\mathrm{mol\%}$.

2. **How many components and phases give $F=1$ for a fixed-pressure ternary system?**  
   With $C=3$, $F=4-P=1$, so $P=3$ phases.

3. **What does a point on the AB side of a ternary composition triangle represent?**  
   A composition with zero C; it belongs to the binary AB subsystem.

4. **Why is a tie triangle used in a three-phase field?**  
   It connects the three coexisting phase compositions and allows the bulk composition to be balanced among all three phases.

5. **Why must mass fractions not be mixed with mole-fraction coordinates?**  
   They are different composition bases and produce inconsistent component balances unless converted.

6. **What does a liquidus projection tell you first?**  
   It identifies which solid phase appears first from the liquid across composition space and shows liquidus/invariant features.

### Checkpoint

A ternary alloy lies inside a three-phase tie triangle. Explain how you would obtain its phase fractions from the three phase compositions, which composition basis must be preserved, and why a liquidus projection alone is insufficient for the calculation.

---

# MT253 — Principles of Extractive Metallurgy

## Lesson 5: Hydrometallurgy, solution purification and electrowinning

### 5.1 Leaching transfers a valuable species into solution

Hydrometallurgy extracts metals through aqueous chemistry. Leaching contacts an ore, concentrate or intermediate solid with a solution that dissolves the target species. The leachant may be acidic, alkaline, oxidising or complexing, depending on the metal and mineral. The process must balance chemical driving force with selectivity, reagent consumption, kinetics, temperature, particle size and downstream solution treatment.

A leach recovery is the fraction of metal in the feed that enters the leach solution or recovered product, depending on the stated boundary. If the feed contains $m_{f}$ metal and a fraction $R$ is extracted, then $m_{\mathrm{leached}}=R m_{f}$. Distinguish extraction from final plant recovery: metal may be lost in residue, purification, solvent extraction, precipitation or electrowinning.

### 5.2 Solution purification and separation

The pregnant leach solution (PLS) may contain target metal plus dissolved impurities. Purification can use precipitation, cementation, solvent extraction or ion exchange. Cementation uses a more reactive metal to displace a less reactive metal from solution; solvent extraction transfers a selected species between aqueous and organic phases; ion exchange uses selective binding sites in a resin.

Zinc hydrometallurgy provides an important by-product example. Cadmium can dissolve alongside zinc during leaching and become enriched in purification residues or controlled bleed streams. Zinc-dust cementation can recover cadmium from a suitable solution; the idealised displacement is $\mathrm{Cd}^{2+}+\mathrm{Zn}\to\mathrm{Cd}+\mathrm{Zn}^{2+}$. The recovered cadmium-bearing material still requires separation and refining. Recovery depends on solution composition, acidity, oxidation state, zinc-dust dosage, residence time and competing ions; do not infer a quantitative cadmium yield from the displacement equation alone. The residue/bleed stream and recovered cadmium must both appear in the metal balance.

The separation factor and selectivity matter because an impurity that follows the target can contaminate the final product or interfere with electrolysis. Reagent recycle and aqueous/organic phase separation are important process operations. A flowsheet should identify the aqueous stream, organic stream, loaded/stripped phases, residues and recycle loops rather than treating purification as a black box.

### 5.3 Electrowinning and electrorefining

Electrowinning deposits metal from a purified solution using an applied electrical current. Electrorefining dissolves an impure anode and deposits purer metal at the cathode. Both depend on electrode reactions, current density, electrolyte composition, mass transfer, overpotential and current efficiency. Faraday's law connects charge to the theoretical amount of metal deposited. In copper electrorefining, fire-refined impure copper is the soluble anode and a starter sheet or permanent cathode receives copper from an acidified $\mathrm{CuSO}_{4}\text{–}\mathrm{H}_{2}\mathrm{SO}_{4}\text{–}\mathrm{H}_{2}O$ electrolyte. The half-reactions are $\mathrm{Cu}(s)\to\mathrm{Cu}^{2+}+2e^{-}$ at the anode and $\mathrm{Cu}^{2+}+2e^{-}\to\mathrm{Cu}(s)$ at the cathode. Less-noble impurities such as Fe and Ni can dissolve and build up in the electrolyte; a controlled bleed/purification circuit limits their accumulation. Noble or poorly soluble constituents such as Ag and Au, together with other insoluble phases, can report to anode slime, which is processed as a secondary resource. Do not assign all anode impurities to slime: impurity deportment depends on composition, potential, electrolyte chemistry and operating conditions. In electrowinning, by contrast, metal is deposited from a purified leach solution using an insoluble or otherwise non-dissolving anode.

For a metal ion $M^{z+}$, the cathode reaction is $M^{z+}+z e^{-}\to M$. The actual deposited mass is
$m=\frac{\eta M I t}{z F}$.
Current efficiency is reduced by side reactions, incomplete current use and operating losses. The cell voltage and energy consumption require an electrical balance beyond Faraday's mass calculation.

**Copper electrorefining references:** [*Extractive Metallurgy of Copper*, §1.3.5](https://www.sciencedirect.com/book/9780128218754/extractive-metallurgy-of-copper); [Aalto University, *Copper Electrorefining*](https://aaltodoc.aalto.fi/bitstreams/2730dc7d-4cc2-4694-8f94-6b920be0db05/download), for anode/cathode reactions, acidified sulfate electrolyte and impurity deportment; and the [U.S. EPA primary copper refining process document](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100Q76G.TXT), for electrolyte bleed and slime/by-product streams.

### 5.4 Process integration and recovery accounting

A hydrometallurgical flowsheet is a sequence of leach, solid/liquid separation, purification, metal recovery and solution recycle. Overall recovery is the product of stage recoveries only when the stage boundaries and metal streams are defined consistently. For example, a 90% leach extraction followed by 95% downstream recovery gives 85.5% overall recovery if the downstream percentage applies to the leached metal.

Water balance, reagent recycle, impurity build-up, residue stability and effluent treatment affect process sustainability. A high extraction percentage may be uneconomic if reagent consumption is excessive or the residue is difficult to manage. A sound process comparison includes metal recovery, reagent use, energy, water, impurity rejection and environmental controls.

### Formula sheet

- Leach extraction: $m_{\mathrm{leached}}=R_{L}m_{\mathrm{metal},\ \text{feed}}$.
- Solution concentration: $C=\frac{m_{\mathrm{solute}}}{V_{\mathrm{solution}}}$.
- Overall sequential recovery: $R_{\mathrm{overall}}=R_{1}R_{2}\dots R_{n}$ when stage boundaries are consistent.
- Cathode reaction: $M^{z+}+z e^{-}\to M$.
- Faraday's law: $m=\frac{\eta M I t}{z F}$.
- Charge: $Q=I t$.
- Cadmium cementation by zinc: $\mathrm{Cd}^{2+}+\mathrm{Zn}\to\mathrm{Cd}+\mathrm{Zn}^{2+}$.
- Copper electrorefining anode reaction: $\mathrm{Cu}(s)\to\mathrm{Cu}^{2+}+2e^{-}$.
- Copper electrorefining cathode reaction: $\mathrm{Cu}^{2+}+2e^{-}\to\mathrm{Cu}(s)$.
- Copper cathode mass from Faraday's law: $m_{\mathrm{Cu}}=\frac{\eta M_{\mathrm{CuIt}}}{2F}$.
- Anode-slime by-product recovery: $m_{\mathrm{Ag},\mathrm{slime}}=R_{\mathrm{Ag},\mathrm{slime}}w_{\mathrm{Ag}}m_{\mathrm{anode}}$ (and analogously for Au).

### Worked example 1 — Copper leach and pregnant-solution concentration

**Problem.** An ore feed of $1000\,\mathrm{kg}$ contains $2.0\,\mathrm{wt\%}$ copper. The leach extracts $85\%$ of the copper into $10.0\,\mathrm{m}^{3}$ of solution. Estimate copper mass leached and solution concentration in $\mathrm{g}\,\mathrm{L}^{-1}$.

**Solution.**

Copper in feed is $1000\times0.020=20.0\,\mathrm{kg}$. Leached copper is
$m_{\mathrm{leached}}=0.85\times20.0=17.0\,\mathrm{kg}$.

Solution volume is $10.0\,\mathrm{m}^{3}=10{,}000\,\mathrm{L}$. Therefore
$C=17.0\,\mathrm{kg}/10{,}000\,\mathrm{L}=0.00170\,\mathrm{kg}\,\mathrm{L}^{-1}=1.70\,\mathrm{g}\,\mathrm{L}^{-1}$.

The calculation assumes the leached copper is uniformly distributed in the stated solution volume and ignores entrained solution in residue.

### Worked example 2 — Copper electrowinning by Faraday's law

**Problem.** A copper electrowinning cell operates at $I=500\,\mathrm{A}$ for $4.0\,\mathrm{h}$. Use current efficiency $\eta=0.95$, copper molar mass $M=63.546\,\mathrm{g}\,\mathrm{mol}^{-1}$, $z=2$ and $F=96485\,\mathrm{C}\,\mathrm{mol}^{-1}$. Estimate deposited copper mass.

**Solution.**

Convert time: $t=4.0\times3600=14{,}400\,\mathrm{s}$.

$m=\frac{\eta M I t}{z F}$
$=0.95\times63.546\times500\times\frac{14{,}400}{2\times96{,}485}g$
$\approx2252\,\mathrm{g}=2.25\,\mathrm{kg}$.

The result estimates deposited mass. It does not calculate energy use because cell voltage and electrical losses were not supplied.

### Solved practice

1. **An ore contains $50\,\mathrm{kg}$ of target metal and leach extraction is $80\%$. Find metal entering solution.**  
   $m=0.80\times50=40\,\mathrm{kg}$.

2. **A $2.0\,\mathrm{m}^{3}$ solution contains $6.0\,\mathrm{kg}$ dissolved metal. Find concentration in $\mathrm{g}\,\mathrm{L}^{-1}$.**  
   $6.0\,\mathrm{kg}/2000\,\mathrm{L}=0.0030\,\mathrm{kg}\,\mathrm{L}^{-1}=3.0\,\mathrm{g}\,\mathrm{L}^{-1}$.

3. **Leach extraction is 90% and downstream recovery is 95%. Find overall recovery.**  
   $R=0.90\times0.95=0.855=85.5\%$.

4. **A copper refinery treats a $500\,\mathrm{kg}$ fire-refined anode containing $98.0\,\mathrm{wt\%}\,\mathrm{Cu}$, $0.20\,\mathrm{wt\%}\,\mathrm{Ag}$ and $0.10\,\mathrm{wt\%}\,\mathrm{Au}$. A cell operates at $I=15.0\,\mathrm{kA}$ for $t=24.0\,\mathrm{h}$ with copper current efficiency $\eta=95\%$. Use $M_{\mathrm{Cu}}=63.546\,\mathrm{g}\,\mathrm{mol}^{-1}$, $F=96485\,\mathrm{C}\,\mathrm{mol}^{-1}$ and the cathode reaction $\mathrm{Cu}^{2+}+2e^{-}\to\mathrm{Cu}$. For this material-balance exercise, assume $95\%$ of the anode Ag and $98\%$ of the anode Au report to collected anode slime. Calculate cathode copper deposited, Ag and Au in the anode feed, Ag and Au recovered to slime, and copper in the anode feed not represented by cathode product during this operating period. Explain why this is electrorefining, not electrowinning.**  
   Copper in the anode feed is $0.980\times500=490\,\mathrm{kg}$. Faraday's law gives $m_{\mathrm{Cu}}=\frac{\eta M_{\mathrm{CuIt}}}{2F}=\frac{0.95(0.063546)(15{,}000)(24\times3600)}{2\times96{,}485}=405.4\,\mathrm{kg}$ deposited at the cathode. The anode contains $0.0020\times500=1.00\,\mathrm{kg}\,\mathrm{Ag}$ and $0.0010\times500=0.500\,\mathrm{kg}\,\mathrm{Au}$; the stipulated slime recoveries are $0.95\times1.00=0.950\,\mathrm{kg}\,\mathrm{Ag}$ and $0.98\times0.500=0.490\,\mathrm{kg}\,\mathrm{Au}$. The copper inventory not represented by cathode product in this time window is $490-405.4=84.6\,\mathrm{kg}$. Do not assign all of this difference to slime: copper may remain in the anode butt, slime, electrolyte or bleed/recycle streams, and the stated data do not close those individual streams. This is electrorefining because an impure copper anode dissolves and copper deposits on a cathode; electrowinning instead deposits copper from a purified leach solution using a non-dissolving anode.

5. **Why is purification required before electrowinning?**  
   Dissolved impurities can co-deposit, contaminate cathode metal or interfere with electrolyte and electrode behaviour.

6. **Name two environmental streams that a hydrometallurgical flowsheet must manage.**  
   Leach residue/tailings and spent or impurity-bearing aqueous effluent are two examples.

### Checkpoint

Design the block sequence for a copper hydrometallurgical route from ore to cathode metal. Show where metal can be lost, how solution purification protects the electrowinning stage, and how stage recoveries combine into an overall recovery.

---

# MT254 — X-ray Diffraction & Electron Microscopy

## Lesson 5: Scanning electron microscopy and microanalysis

### 5.1 Electron–matter interactions create different signals

A scanning electron microscope (SEM) focuses an electron beam onto a specimen and raster-scans the surface. Beam electrons interact with atoms and generate signals including secondary electrons, backscattered electrons and characteristic X-rays. The signals carry different information: secondary electrons are sensitive to near-surface topography; backscattered electrons are sensitive to average atomic number and composition; characteristic X-rays support elemental analysis.

The interaction volume depends on accelerating voltage, atomic number, density and specimen geometry. Higher beam energy generally increases penetration and interaction volume, which can reduce spatial localisation of an X-ray signal. A thin coating may reduce charging in non-conductive samples but can alter surface chemistry and fine topographic detail. Sample preparation must match the intended measurement.

### 5.2 Secondary and backscattered electron imaging

Secondary electrons are low-energy electrons that escape from a shallow region near the surface. Their yield depends on surface inclination, edges and detector geometry, producing strong topographic contrast. Backscattered electrons are incident electrons elastically scattered out of the specimen. Their yield generally increases with mean atomic number, so compositionally different phases can appear with different brightness.

Neither signal is a direct photograph of the surface. Contrast depends on detector position, beam conditions, working distance, charging, topography and specimen tilt. A bright region in a backscattered image may indicate a higher mean atomic number, but crystallographic channeling and topographic effects can also affect brightness.

### 5.3 EDS and electron-probe microanalysis

Energy-dispersive X-ray spectroscopy (EDS) measures the energies and counts of characteristic X-rays generated by the electron beam. It can identify elements and estimate composition. Quantification requires standards or a validated standardless correction, background subtraction, peak deconvolution and matrix corrections. Peak overlap, absorption, fluorescence, detector efficiency and light-element sensitivity limit accuracy.

Electron-probe microanalysis (EPMA) commonly uses wavelength-dispersive spectrometers for higher spectral resolution and quantitative analysis with standards. EDS is often faster and more convenient for broad survey work; WDS can resolve overlapping lines and provide improved trace/quantitative capability. The correct choice depends on the question, concentration range, spatial scale and required uncertainty.

Field-ion microscopy (FIM) images atoms at the surface of a very sharp, needle-shaped specimen. A strong electric field near the tip ionises an imaging gas; the resulting ions are projected onto a detector, producing a pattern related to the surface atomic arrangement. FIM can reveal atomic-scale surface structure and defects, but it requires specialised high-field conditions and specimen preparation. It is not a general-purpose bulk microstructure microscope and should not be confused with EPMA elemental quantification. Atom-probe methods build on related field-evaporation physics but are a distinct analytical technique.

### 5.4 Resolution, magnification and specimen preparation

Magnification is the ratio of displayed image size to the corresponding specimen dimension. It does not equal resolution. Resolution is the ability to distinguish two nearby features; it depends on probe size, interaction volume, signal, working distance, beam energy, specimen and detector. Increasing magnification beyond the available resolution only enlarges blur or noise.

Conductive mounting, grounding, polishing, coating and contamination control affect image quality. A polished cross-section is useful for phase morphology and compositional contrast; a fracture surface is useful for failure morphology but may be unsuitable for quantitative microanalysis. Always record accelerating voltage, working distance, detector, coating, calibration and scale bar.

Electron optics controls probe formation and image resolution. The electron gun supplies the beam; condenser lenses and apertures set probe current and convergence; objective lenses focus the beam at or within the specimen; scan coils raster the probe in SEM. In TEM, objective and projector lenses form and magnify the image or diffraction pattern. Electromagnetic lenses are affected by spherical and chromatic aberration, astigmatism, lens-current stability and specimen drift. Smaller apertures can improve angular selectivity but reduce current; higher beam current improves signal but can enlarge the probe or damage a sensitive specimen. Working distance, accelerating voltage, aperture and detector settings must therefore be selected for the measurement objective, not maximised independently.

### Formula sheet

- Magnification: $M=\frac{\text{image size}}{\text{specimen size}}$.
- Approximate relativistic electron wavelength: $\lambda(\text{Å})\approx\frac{12.27}{\sqrt{V(1+0.978\times10^{-6}V)}}$, with accelerating voltage $V$ in volts.
- Secondary electrons: near-surface topographic contrast.
- Backscattered electrons: atomic-number/compositional contrast plus topographic/channeling effects.
- EDS: energy-dispersive characteristic X-ray spectrum.
- EPMA/WDS: wavelength-dispersive X-ray analysis, often used for higher-resolution quantitative work.
- FIM: field ionisation at a sharp tip produces an atomic-scale surface image.
- Electron optics: condenser/objective lenses and apertures control probe formation and imaging.

### Worked example 1 — Calculate SEM magnification

**Problem.** A feature that is $10\,\mathrm{\mu m}$ wide on the specimen is displayed as $50\,\mathrm{mm}$ wide on the image. Find the magnification.

**Solution.**

Convert the displayed size to micrometres: $50\,\mathrm{mm}=50{,}000\,\mathrm{\mu m}$.

$M=\frac{50{,}000}{10}=5000$.

The image magnification is $5000\times$. This does not establish that the feature edges are resolved; resolution must be assessed separately.

### Worked example 2 — Electron wavelength at 20 kV

**Problem.** Estimate the relativistic electron wavelength for an SEM accelerating voltage of $20\,\mathrm{kV}$ using $\lambda(\text{Å})\approx\frac{12.27}{\sqrt{V(1+0.978\times10^{-6}V)}}$.

**Solution.**

$V=20{,}000\,\mathrm{V}$.

The correction factor is $1+0.978\times10^{-6}\times20{,}000=1.01956$.

$\lambda=\frac{12.27}{\sqrt{20{,}000\times1.01956}}$
$=\frac{12.27}{\sqrt{20{,}391.2}}\approx\frac{12.27}{142.8}\approx0.0859\,\text{Å}$.

This is the electron de Broglie wavelength, not the practical SEM image resolution. Probe size and specimen interactions also matter.

### Solved practice

1. **Which SEM signal is usually most sensitive to surface topography?**  
   Secondary electrons.

2. **Which signal often gives atomic-number contrast between phases?**  
   Backscattered electrons, subject to topography and channeling effects.

3. **A specimen feature is $5\,\mathrm{\mu m}$ and the displayed width is $25\,\mathrm{mm}$. Find magnification.**  
   $25\,\mathrm{mm}=25{,}000\,\mathrm{\mu m}$; $M=\frac{25{,}000}{5}=5000\times$.

4. **Why can higher accelerating voltage worsen spatial localisation in EDS?**  
   It can enlarge the electron interaction volume, so characteristic X-rays may originate from a larger region.

5. **Why might WDS be selected instead of EDS for two overlapping elemental lines?**  
   WDS has higher spectral resolution and can separate lines that EDS may not resolve.

6. **Does a magnification of 100,000× prove a 10 nm feature is resolved?**  
   No. Magnification enlarges the display; actual resolution depends on the probe, interaction, signal and specimen.

### Checkpoint

A polished multiphase alloy is examined by SEM. Choose a detector for (a) surface relief and (b) phase-composition contrast, then select EDS or EPMA/WDS for quantitative composition. Explain the role of accelerating voltage, coating and standards.

---

# MT255 — Instrumental Methods of Analysis

## Lesson 5: Surface analysis — XPS, AFM and STM

### 5.1 Surface chemistry is not the same as bulk composition

Surface-sensitive methods are used when the outermost atomic layers differ from the bulk because of oxidation, segregation, contamination, coatings or treatment. X-ray photoelectron spectroscopy (XPS) irradiates a surface with X-rays and measures the kinetic energy of emitted photoelectrons. The binding energy is obtained from the photon energy, measured kinetic energy and instrument work function:
$E_{B}=h\nu-E_{K}-\varphi$.
Element-specific binding energies and chemical shifts help identify elements and chemical states.

XPS is surface-sensitive because photoelectrons lose energy as they travel through matter. The sampling depth is typically only a few nanometres, depending on kinetic energy and material. Surface contamination, charging and sample transfer can change the measured spectrum. Sputter depth profiling can reveal composition versus depth but may alter chemistry, preferentially sputter elements or mix interfaces.

### 5.2 XPS quantification and chemical-state interpretation

A survey spectrum identifies elements; high-resolution spectra examine selected core levels and chemical states. Peak areas are corrected using relative sensitivity factors to estimate atomic fractions. A simplified expression is
$x_{i}=\frac{\frac{I_{i}}{S_{i}}}{\sum_{j}\left(\frac{I_{j}}{S_{j}}\right)}$,
where $I_{i}$ is a background-corrected peak area and $S_{i}$ is a sensitivity factor. The result is semi-quantitative unless acquisition, background, transmission and matrix effects are controlled.

Chemical shifts arise because local bonding changes the electron binding energy. Peak fitting must use physically defensible line shapes, backgrounds, spin-orbit constraints and charge referencing. Do not assign a chemical state from a small energy difference without considering calibration, charging and known reference behaviour. A survey spectrum establishes which elements are detected; it does not determine their chemical states. For a high-resolution fit, report the background model, line shape, energy reference, fitted component positions, widths and areas, and apply spin-orbit splitting/area constraints where the level requires them. Do not add components solely to improve the residual or invent a fit from a list of peak positions. The common hydrocarbon C 1s reference near $284.8\,\mathrm{eV}$ is conditional: use it only when the adventitious-carbon component is credible and the sample is not differentially charging. For insulating or multiphase surfaces, a single carbon shift may not correct every region. Cross-check every assigned core level against the survey spectrum and reference data; do not fit an element that the survey does not support.

**XPS references:** [NIST X-ray Photoelectron Spectroscopy Database (SRD 20)](https://srdata.nist.gov/xps/DataDef), for binding-energy data, calibration and data-quality fields; and the Caltech Materials & Molecular Research Center [practical guides to XPS charge referencing](https://mmrc.caltech.edu/XPS%20Info/Practical%20Guides%20to%20XPS/XPS%20guide%20charge%20neutralization.pdf) and [curve fitting](https://mmrc.caltech.edu/XPS%20Info/Practical%20Guides%20to%20XPS/XPS%20guide%20%20Curve%20fitting.pdf).

### 5.3 AFM and STM measure surface topography through different interactions

Atomic force microscopy (AFM) uses a sharp tip on a cantilever to measure forces between the tip and surface. The cantilever deflection or oscillation response is converted into a surface-height map. AFM can examine conductive and insulating surfaces and can operate in contact, tapping or non-contact modes. Tip shape, force setpoint, feedback bandwidth, vibration and surface contamination affect the result.

AFM height is not a perfect copy of the surface: a finite-radius or contaminated tip broadens narrow features (tip convolution), while excessive force can deform a soft specimen. Calibrate the vertical and lateral axes with traceable step-height and pitch standards; verify the tip condition before and after a measurement when feature size is critical. Scan size, pixel density, scan rate, feedback gains, setpoint, flattening and filtering all affect the reported roughness. Report the raw or minimally processed image, scan dimensions, pixel spacing, tip/mode, calibration and processing steps. Common roughness statistics include arithmetic mean height $\mathrm{Ra}$ and root-mean-square height $\mathrm{Rq}$; state the evaluation area and filtering convention because values are scale-dependent. For a one-dimensional, leveled profile with corrected heights $z_{i}$, $\mathrm{Ra}=\left(\frac{1}{N}\right)\sum\vert z_{i}-\bar{z}\vert $ and $\mathrm{Rq}=\sqrt{\left(\frac{1}{N}\right)\sum(z_{i}-\bar{z})^{2}}$. If a certified vertical step $h_{\mathrm{std}}$ is measured as $h_{\mathrm{meas}}$, a linear height-axis correction is $C_{z}=\frac{h_{\mathrm{std}}}{h_{\mathrm{meas}}}$; apply it to the measured height deviations before calculating the profile parameters. These are profile parameters under ISO 21920-2; for an areal height map, report the corresponding $\mathrm{Sa}$ and $\mathrm{Sq}$ parameters under ISO 25178-2. Do not compare profile and areal roughness values as if they were identical.

Scanning tunnelling microscopy (STM) measures tunnelling current between a conductive tip and a conductive or semiconducting surface separated by a very small gap. The current depends strongly on tip–sample separation and electronic structure. STM can achieve atomic-scale contrast under suitable conditions, but it is not a general-purpose method for insulating specimens. The image reflects electronic density as well as geometric topography.

In constant-current mode, a feedback loop moves the tip vertically to maintain a set tunnelling current; the recorded z motion is interpreted as apparent topography. In constant-height mode, the tip height is held approximately fixed and current variations are recorded, which is faster but is suitable only for sufficiently flat surfaces. Tunnelling current changes approximately exponentially with tip–sample separation, so vibration, thermal drift, tip condition, bias voltage and current setpoint strongly affect the image. STM requires a stable conductive path and careful electrical isolation; an apparent height feature can also reflect a change in local electronic density of states.

**AFM profile-roughness reference:** [ISO 21920-2:2021](https://www.iso.org/standard/72226.html), for profile surface-texture parameters; use [ISO 25178-2:2021](https://www.iso.org/standard/74591.html) for areal surface-texture parameters.

### 5.4 Method selection, artefacts and sample handling

Choose XPS when the question concerns surface elemental composition or chemical state; AFM when nanoscale topography or roughness is required on conductive or insulating materials; and STM when atomic-scale electronic/topographic information is needed on a suitable conductive surface. These techniques answer different questions and should not be treated as interchangeable.

Electron microscopy and scanning-probe microscopy also have different measurement physics. SEM scans an electron probe and detects emitted/backscattered electrons or X-rays; it is suited to morphology and composition-sensitive contrast but interaction volume, charging and coating affect spatial localisation. TEM forms images and diffraction patterns from transmitted electrons through a thin specimen and can resolve internal nanoscale structure, but samples a small prepared volume. AFM senses tip–surface forces and can map topography on insulating or conducting surfaces without an electron beam; STM measures tunnelling current and requires a suitable conducting surface. Select SEM/TEM for electron-interaction and internal-structure questions, AFM for surface height/force, and STM for local electronic/topographic structure.

Surface preparation is critical. Cleaning can remove contamination but also remove a real oxide or adsorbed layer. Air exposure can rapidly oxidise reactive metals. Mounting adhesives, conductive coatings and sputter cleaning can introduce contaminants or alter the surface. Record sample history, preparation, transfer environment, calibration, analysis area and uncertainty.

### Formula sheet

- XPS binding energy: $E_{B}=h\nu-E_{K}-\varphi$.
- Simplified sensitivity-corrected atomic fraction: $x_{i}=\frac{\frac{I_{i}}{S_{i}}}{\sum_{j}\left(\frac{I_{j}}{S_{j}}\right)}$.
- Survey atomic ratio for a selected pair: $r_{O/\mathrm{Al}}=\frac{x_{O}}{x_{\mathrm{Al}}}$ (a trend indicator, not an oxide stoichiometry by itself).
- AFM: cantilever response is calibrated to infer surface height.
- AFM vertical-axis correction: $C_{z}=\frac{h_{\mathrm{std}}}{h_{\mathrm{meas}}}$.
- Profile arithmetic mean roughness: $\mathrm{Ra}=\left(\frac{1}{N}\right)\sum\vert z_{i}-\bar{z}\vert $.
- Profile root-mean-square roughness: $\mathrm{Rq}=\sqrt{\left(\frac{1}{N}\right)\sum(z_{i}-\bar{z})^{2}}$.
- STM: tunnelling current depends strongly on tip–sample separation and electronic structure.
- Surface sensitivity: photoelectron escape depth limits the XPS sampling depth.

### Worked example 1 — XPS photoelectron binding energy

**Problem.** An XPS instrument uses photons of energy $h\nu=1486.6\,\mathrm{eV}$. A photoelectron is measured with kinetic energy $E_{K}=1200.0\,\mathrm{eV}$, and the work-function term is $\varphi=4.5\,\mathrm{eV}$. Calculate binding energy.

**Solution.**

$E_{B}=h\nu-E_{K}-\varphi$.

$E_{B}=1486.6-1200.0-4.5=282.1\,\mathrm{eV}$.

The result is referenced to the stated energy calibration and work-function convention. Chemical-state assignment requires comparison with appropriate reference data and charging correction.

### Worked example 2 — Sensitivity-corrected atomic fractions

**Problem.** Two elements A and B have corrected peak areas $I_{A}=600$ and $I_{B}=400$, with sensitivity factors $S_{A}=2.0$ and $S_{B}=1.0$. Estimate their normalised atomic fractions.

**Solution.**

Corrected signals are $\frac{I_{A}}{S_{A}}=\frac{600}{2}=300$ and $\frac{I_{B}}{S_{B}}=\frac{400}{1}=400$.

Total corrected signal is $700$.

$x_{A}=\frac{300}{700}=0.429$ and $x_{B}=\frac{400}{700}=0.571$.

Thus the estimated surface composition is $42.9\,\mathrm{at.\%}\,\mathrm{A}$ and $57.1\,\mathrm{at.\%}B$ for this two-element illustration. A real quantification includes all detected elements and validated sensitivity factors.

### Solved practice

1. **XPS uses a photon energy of $1000\,\mathrm{eV}$, kinetic energy $700\,\mathrm{eV}$ and work function $4\,\mathrm{eV}$. Find binding energy.**  
   $E_{B}=1000-700-4=296\,\mathrm{eV}$.

2. **Why is XPS surface-sensitive?**  
   Photoelectrons lose energy through inelastic scattering; only electrons escaping from a shallow depth contribute to sharp photoelectron peaks.

3. **Which method can measure topography on an insulating polished surface: AFM or STM?**  
   AFM; STM requires a suitable conductive or semiconducting surface.

4. **An AFM vertical step standard has certified height $h_{\mathrm{std}}=100.0\,\mathrm{nm}$ and is measured as $h_{\mathrm{meas}}=98.0\,\mathrm{nm}$. A leveled one-dimensional profile, measured relative to its mean plane before correction, has eight equally spaced heights $z_{i}=[-1.0,0.0,1.0,2.0,1.0,0.0,-1.0,-2.0]\,\mathrm{nm}$. Assuming a linear vertical scale and negligible calibration uncertainty, calculate the correction factor, uncorrected $\mathrm{Ra}$ and $\mathrm{Rq}$, and corrected $\mathrm{Ra}$ and $\mathrm{Rq}$. State two remaining measurement limitations.**  
   The vertical correction factor is $C_{z}=\frac{h_{\mathrm{std}}}{h_{\mathrm{meas}}}=\frac{100.0}{98.0}=1.0204$. The profile mean is $\bar{z}=0$. Thus $\mathrm{Ra}=\left(\frac{1}{8}\right)(1+0+1+2+1+0+1+2)=1.000\,\mathrm{nm}$; $\mathrm{Rq}=\sqrt{\left(\frac{1}{8}\right)(1+0+1+4+1+0+1+4)}=\sqrt{1.5}=1.225\,\mathrm{nm}$. Correcting the height scale gives $\mathrm{Ra}_{\mathrm{corr}}=C_{z}\mathrm{Ra}=1.020\,\mathrm{nm}$ and $\mathrm{Rq}_{\mathrm{corr}}=C_{z}\mathrm{Rq}=1.250\,\mathrm{nm}$. This does not remove tip convolution or force-induced specimen deformation; filtering/evaluation length and lateral calibration must also be reported. These are line-profile $\frac{\mathrm{Ra}}{\mathrm{Rq}}$ values, not areal $\frac{\mathrm{Sa}}{\mathrm{Sq}}$ values.

5. **Why can sputter cleaning change an XPS chemical-state result?**  
   Ion bombardment can reduce oxides, preferentially remove elements, create defects or mix layers.

6. **Use the synthetic MT255-P5 XPS survey data. The cleaned surface has $66\,\mathrm{at.\%}\,\mathrm{Al}$, $24\,\mathrm{at.\%}O$ and $10\,\mathrm{at.\%}\,\mathrm{C}$; the oxidised surface has $48\,\mathrm{at.\%}\,\mathrm{Al}$, $45\,\mathrm{at.\%}O$ and $7\,\mathrm{at.\%}\,\mathrm{C}$. The corresponding high-resolution peak-position cues are Al 2p $74.2\,\mathrm{eV}$, O 1s $531.0\,\mathrm{eV}$ and C 1s $284.8\,\mathrm{eV}$. Calculate $\frac{O}{\mathrm{Al}}$ for both surfaces and the multiplicative increase. State whether the oxidised surface can be called stoichiometric $\mathrm{Al}_{2}O_{3}$ from these data, whether a Fe 2p component is justified, and what additional information is needed for a defensible high-resolution fit.**  
   Cleaned surface: $r_{O/\mathrm{Al}}=\frac{24}{66}=0.364$. Oxidised surface: $r_{O/\mathrm{Al}}=\frac{45}{48}=0.9375\approx0.938$. The ratio increases by $\frac{0.9375}{0.3636}\approx2.58$ times. This supports an oxygen-enrichment trend, but the survey ratio is not the $\frac{O}{\mathrm{Al}}=\frac{3}{2}=1.50$ stoichiometry of pure $\mathrm{Al}_{2}O_{3}$; do not claim a single stoichiometric phase from it. The C 1s peak is consistent with the carbon detected in both surveys, while no Fe is present in either survey, so an Fe 2p fit component is not justified. The three supplied binding-energy cues are not spectra and cannot determine component areas or oxidation-state fractions. A defensible fit requires the raw high-resolution spectra, energy calibration/charge-reference justification, background model, line shape, FWHM, physically constrained components and reference data. Treat C 1s at $284.8\,\mathrm{eV}$ as a conditional charge reference, not an automatic correction for differential charging.

### Checkpoint

A heat-treated alloy has a suspected surface oxide and nanoscale roughness. Select an appropriate method for chemical state, elemental surface composition and topography. Explain sample-transfer risks and one artefact that could mislead each measurement.

---

# MT256 — Measurements and Control

## Lesson 5: Feedback control — dynamic response and controller action

### 5.1 Open-loop and closed-loop control

An open-loop system applies a control action without measuring the resulting process output. It is simple but cannot automatically correct disturbances or model error. A closed-loop system measures the process variable, compares it with a setpoint and uses the error to determine a control action. The sensor, transmitter, controller and final control element form a feedback loop.

Define the setpoint $r(t)$, measured process variable $y_{m}(t)$, error $e(t)=r(t)-y_{m}(t)$ and manipulated variable $u(t)$. The controller changes $u$ to reduce error. In a furnace, the process variable may be temperature and the manipulated variable may be fuel flow or electrical power. A measurement bias can make the controller regulate the wrong temperature even when the control algorithm is functioning correctly.

### 5.2 First-order process and sensor response

Many simple process and sensor responses can be approximated by a first-order model:
$\tau\left(\frac{d y}{d t}\right)+y=Ku$,
where $\tau$ is the time constant and $K$ is steady-state gain. For a step input from zero to $u_{0}$, the response is
$y(t)=K u_{0}\left[1-\exp\left(-\frac{t}{\tau}\right)\right]$.
After one time constant, the response reaches approximately 63.2% of its final change. After about five time constants, it is close to 99.3% of the final value.

A time constant is not the same as a pure transport delay. A thermocouple sheath, furnace wall and molten bath may each contribute dynamics. Combining slow elements can make the loop sluggish and may increase overshoot if the controller is tuned aggressively. Identify the dominant time scales before selecting controller settings.

### 5.3 Proportional, integral and derivative action

A proportional controller changes output in proportion to current error:
$u_{P}=K_{P}e$.
Increasing proportional gain generally speeds response and reduces steady-state error, but excessive gain can cause oscillation or instability. Integral action accumulates error over time and can remove steady-state offset, but it can also cause overshoot and wind-up when the actuator saturates.

Derivative action responds to the rate of change of error and can add damping in some systems. It is sensitive to measurement noise, so practical controllers often filter the derivative term. A PID controller combines proportional, integral and derivative actions, but not every process needs all three. Controller structure and tuning must match the process dynamics and actuator constraints.

### 5.4 Stability, saturation and safe instrumentation

A stable feedback loop returns toward its operating point after a sufficiently small disturbance. Poor tuning, excessive delay, sensor noise, incorrect controller action or actuator saturation can cause oscillation or failure to reach the setpoint. An integral controller can continue accumulating error while the actuator is saturated; anti-windup logic limits this effect.

The final control element may be a valve, motor drive, heater or power controller. Its range, fail position, response and nonlinear characteristics matter. Alarms, interlocks and emergency shutdowns are separate protection functions; they must not be treated as ordinary PID control. A control diagram should identify sensor, transmitter, controller, actuator, process, disturbance and independent safety boundary.

Manual control relies on an operator observing the process and adjusting the manipulated variable through a hand station or regulator. Automatic control uses a controller to compare the measured process variable with its setpoint and adjust the final element continuously. A manual/automatic transfer should avoid a sudden output jump (bumpless transfer) and should make the active mode clear to the operator. A regulator is the controller function that maintains a variable near its setpoint; its architecture may be pneumatic, electronic or digital.

A servomechanism is a closed-loop system that controls a mechanical position, speed or torque using feedback from a position/velocity sensor. A typical position servo contains a command, comparator, controller/drive, motor and encoder/resolver feedback. Its performance depends on gain, damping, inertia, friction, backlash, actuator limits and sensor resolution. Servomechanisms are relevant to valve actuators, positioning tables and drive systems; they are not synonymous with every process PID loop.

### Formula sheet

- Control error: $e(t)=r(t)-y_{m}(t)$.
- First-order model: $\tau\left(\frac{d y}{d t}\right)+y=K u$.
- Step response: $y(t)=K u_{0}\left[1-\exp\left(-\frac{t}{\tau}\right)\right]$.
- One time constant: $y(\tau)=0.632K u_{0}$.
- Proportional action: $u_{P}=K_{\mathrm{Pe}}$.
- Integral action: $u_{I}=K_{I}\int e(t)d t$.
- Derivative action: $u_{D}=K_{D}\left(\frac{d e}{d t}\right)$ (often filtered in practice).

### Worked example 1 — First-order sensor response after one time constant

**Problem.** A temperature sensor has a first-order time constant of $\tau=20\,\mathrm{s}$. A step change in the measured environment produces a final sensor change of $100\,{}^{\circ}\mathrm{C}$. Estimate the sensor change after $20\,\mathrm{s}$.

**Solution.**

At $t=\tau$,
$y(\tau)=100[1-\exp(-1)]$.

Since $\exp(-1)=0.3679$,
$y(\tau)=100(0.6321)=63.2\,{}^{\circ}\mathrm{C}$.

The sensor has completed about 63.2% of the total change after one time constant. This model excludes additional transport delay and higher-order dynamics.

### Worked example 2 — Proportional controller output change

**Problem.** A proportional temperature controller has gain $K_{P}=2.0\%\ \text{output per}\ {}^{\circ}\mathrm{C}$. The setpoint is $750\,{}^{\circ}\mathrm{C}$ and the measured temperature is $745\,{}^{\circ}\mathrm{C}$. Find the proportional output change relative to the zero-error condition.

**Solution.**

Error is $e=750-745=5\,{}^{\circ}\mathrm{C}$.

$\Delta u_{P}=K_{\mathrm{Pe}}=2.0\times5=10\%$.

The controller output increases by 10 percentage points for the stated positive error and direct-action convention. The actual actuator output is limited by its configured minimum and maximum.

### Solved practice

1. **A setpoint is $900\,{}^{\circ}\mathrm{C}$ and the measured temperature is $890\,{}^{\circ}\mathrm{C}$. Find control error.**  
   $e=900-890=10\,{}^{\circ}\mathrm{C}$.

2. **What fraction of a first-order step change is completed after one time constant?**  
   $1-e^{-1}\approx0.632$, or 63.2%.

3. **A first-order sensor has $\tau=5\,\mathrm{s}$. Approximately how long does it take to reach 99% of a step change?**  
   About five time constants: $25\,\mathrm{s}$ (approximately 99.3%).

4. **Which controller action can remove steady-state offset for a constant disturbance?**  
   Integral action, provided the loop is stable and the actuator is not persistently saturated.

5. **Why can excessive derivative gain be problematic on a noisy temperature signal?**  
   Derivative action amplifies rapid signal changes, including measurement noise, and can cause erratic actuator movement.

6. **What is integral wind-up?**  
   It occurs when the integral term continues accumulating error while the actuator is saturated, often causing delayed recovery and overshoot.

### Checkpoint

Draw a closed-loop furnace-temperature controller and label setpoint, measured variable, error, controller, manipulated variable, process and disturbance. Explain how a slow sensor, excessive proportional gain and actuator saturation can each affect the response.

---

## Tranche 5 numerical and dimensional audit

- MT251 steady diffusion: $J=1.6\times10^{-8}\,\mathrm{kg}\,\mathrm{m}^{-2}\,\mathrm{s}^{-1}$; diffusion length $0.60\,\mathrm{mm}$.
- MT252 ternary tie triangle: $f_{\alpha}=0.2857$, $f_{\beta}=0.2857$, $f_{\gamma}=0.4286$; component balances close.
- MT253 copper leach: $17.0\,\mathrm{kg}$ Cu in solution at $1.70\,\mathrm{g}\,\mathrm{L}^{-1}$; electrowinning estimate $2.25\,\mathrm{kg}\,\mathrm{Cu}$.
- MT254 SEM: magnification $5000\times$; 20 kV electron wavelength $0.0859\,\text{Å}$.
- MT255 XPS: binding energy $282.1\,\mathrm{eV}$; sensitivity-corrected composition $42.9\,\mathrm{at.\%}\,\mathrm{A}$, $57.1\,\mathrm{at.\%}B$.
- MT256 first-order response after one time constant $63.2\,{}^{\circ}\mathrm{C}$; proportional output change $10\ \text{percentage points}$.

