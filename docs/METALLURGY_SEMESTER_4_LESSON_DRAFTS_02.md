# Metallurgy Semester 4 — authored lesson samples, tranche 2

**Status:** Draft teaching content for academic review.  
**Companion documents:** `METALLURGY_SEMESTER_4_CURRICULUM_DRAFT.md` and `METALLURGY_SEMESTER_4_LESSON_DRAFTS.md`.  
**Scope:** Lesson 2 for each of MT251–MT256. Each lesson contains four teaching sections, two worked examples, six solved practice items and a checkpoint. Numerical values are illustrative, not NITK laboratory data.

---

# MT251 — Transport Phenomena
## Lesson 2: Momentum transport and laminar Newtonian flow

### 2.1 Momentum moves through a fluid by bulk motion and molecular action

Momentum transport describes how motion is transferred within a fluid and across boundaries. In a flowing melt, bulk motion carries momentum from one region to another, while viscous action transfers momentum between adjacent layers moving at different velocities. The velocity field is therefore central to fluid mechanics.

A **Newtonian fluid** obeys a linear relation between shear stress and the velocity gradient. For simple shear, $\tau_{\mathrm{xy}}=\mu\left(\frac{d u_{x}}{d y}\right)$, where $\mu$ is dynamic viscosity. Viscosity has SI unit Pa s. A larger viscosity means a larger shear stress is required to maintain the same velocity gradient. Non-Newtonian fluids do not follow this simple proportionality over the full range of shear rates; their apparent viscosity can depend on shear rate or time.

The momentum equation is the local conservation law for fluid motion. For an incompressible Newtonian fluid with constant viscosity, it can be written $\rho\frac{D\mathbf{u}}{D t}=-\nabla p+\mu\nabla^{2}\mathbf{u}+\rho\mathbf{g}$; the terms represent inertia, pressure force, viscous diffusion and body force. This is the Navier–Stokes equation in a common simplified form. It must be paired with continuity and boundary conditions. A full vector equation is not needed for every problem, but learners should recognise that Hagen–Poiseuille flow is a special solution under steady, fully developed, laminar, incompressible pipe-flow assumptions.

Two classic laminar geometries are useful beyond circular pipes. In Couette flow, one plate moves relative to another and the velocity profile is linear when pressure gradient is negligible. In plane Poiseuille flow, pressure drives flow between stationary parallel plates and the profile is parabolic; an inclined film also has a gravity component along the plane. For a particle moving slowly relative to a viscous fluid at particle Reynolds number much less than one, Stokes' drag is $F_{D}=3\pi\mu d_{p}u_{\mathrm{rel}}$; do not use it when inertia or turbulence is important.

Flow over a flat plate or submerged body creates a boundary layer in which velocity changes from zero at the wall to the external-flow value. For a smooth flat plate with zero pressure gradient and laminar boundary layer, the average skin-friction coefficient over length $L$ is approximately $C_{f},L=\frac{1.328}{\sqrt{\mathrm{Re}_{L}}}$, where $\mathrm{Re}_{L}=\frac{\rho U\infty L}{\mu}$. The corresponding one-side skin-friction drag estimate is $D_{f}=\left(\frac{1}{2}\right)\rho U\infty^{2}AC_{f},L$. This correlation is not valid after transition or for strong pressure gradients, roughness and complex bodies; bluff-body pressure drag may dominate.

The no-slip boundary condition states that a viscous fluid in contact with a stationary solid surface has zero fluid velocity relative to that surface. This condition is a continuum model supported by a large body of experimental evidence for ordinary engineering flows. It produces a velocity gradient near the wall, and that gradient is the origin of wall shear stress.

### 2.2 Deriving the laminar pipe-flow profile

Consider steady, fully developed, incompressible, laminar flow of a Newtonian fluid through a straight circular pipe. Fully developed means the axial velocity profile no longer changes along the pipe. The axial pressure gradient balances viscous resistance. Applying the cylindrical momentum balance with no slip at the wall gives a parabolic velocity profile:

$u(r)=\left(\frac{\Delta P}{4\mu L}\right)(R^{2}-r^{2})$

where $R$ is pipe radius, $L$ is pipe length and $\Delta P$ is the pressure drop. The centreline velocity is twice the cross-sectional mean velocity. Integrating the profile over the pipe area gives the Hagen–Poiseuille relation:

$Q=\frac{\pi R^{4}\Delta P}{8\mu L}$

The fourth-power dependence on radius is important: a small change in pipe radius can cause a large change in flow rate at fixed pressure drop. This equation applies only under its assumptions. It should not be used for turbulent flow, developing flow, non-Newtonian fluids, significant compressibility or a pipe with major fittings without additional modelling.

### 2.3 Reynolds number and model selection

The Reynolds number compares inertial and viscous effects:

$\mathrm{Re}=\frac{\rho u D}{\mu}$

For fully developed flow in a smooth circular pipe, laminar flow is usually associated with $\mathrm{Re}$ below approximately 2300, transition occupies a range above this, and turbulent flow is commonly observed above approximately 4000. These are engineering guidelines, not universal sharp boundaries. Inlet disturbances, roughness, vibration and geometry can shift transition behaviour.

Do not select the laminar equation simply because the problem gives viscosity. First calculate $\mathrm{Re}$ using a consistent characteristic velocity and length. For non-circular ducts, hydraulic diameter is often used as a characteristic length in introductory correlations, but the exact friction-factor relation depends on geometry.

### 2.4 Pressure, shear and mechanical-energy interpretation

Pressure decreases along a real flowing pipe because mechanical energy is dissipated by viscous action. In fully developed laminar pipe flow, the wall shear stress is related to the pressure gradient by $\tau_{w}=\Delta P\frac{D}{4L}$. This provides a direct connection between a measurable pressure drop and the momentum transferred to the wall.

A pump must supply enough pressure rise or head to overcome distributed and local losses while meeting the required flow. A pipe-flow calculation is therefore a component of an equipment balance, not an isolated formula exercise. State whether the pressure difference is static pressure, total pressure or a measured differential pressure.

### Formula sheet

- Newtonian shear: $\tau=\mu\left(\frac{d u}{d y}\right)$.
- Reynolds number: $\mathrm{Re}=\frac{\rho u D}{\mu}$.
- Hagen–Poiseuille: $Q=\frac{\pi R^{4}\Delta P}{8\mu L}$.
- Mean velocity: $\bar{u}=\frac{Q}{\pi R^{2}}$.
- Fully developed laminar pipe wall shear: $\tau_{w}=\Delta P\frac{D}{4L}$.
- Navier–Stokes (incompressible, constant-μ Newtonian): $\frac{\rho D\mathbf{u}}{D t}=-\nabla p+\mu\nabla^{2}\mathbf{u}+\rho\mathbf{g}$.
- Stokes drag on a sphere ($\mathrm{Re}_{p}\ll1$): $F_{D}=3\pi\mu d_{p}u_{\mathrm{rel}}$.

### Worked example 1 — Shear stress in a Newtonian liquid

**Problem.** A Newtonian liquid has dynamic viscosity $\mu=0.80\,\mathrm{Pa}\,\mathrm{s}$. In a local simple-shear region, the velocity changes by $0.10\,\mathrm{m}\,\mathrm{s}^{-1}$ across a distance of $2.0\,\mathrm{mm}$. Estimate the shear stress.

**Solution.** The velocity gradient is $\frac{d u}{d y}=\frac{0.10}{0.0020}=50\,\mathrm{s}^{-1}$. Therefore:

$\tau=\mu\left(\frac{d u}{d y}\right)=0.80\times50=40\,\mathrm{Pa}$.

The units are $(P as)(\mathrm{s}^{-1})=P a$. This estimate assumes a Newtonian response and a locally linear velocity profile.

### Worked example 2 — Laminar pressure drop in a small tube

**Problem.** A liquid with density $1260\,\mathrm{kg}\,\mathrm{m}^{-3}$ and viscosity $0.80\,\mathrm{Pa}\,\mathrm{s}$ flows at mean velocity $0.010\,\mathrm{m}\,\mathrm{s}^{-1}$ through a straight tube of diameter $0.010\,\mathrm{m}$ and length $1.0\,\mathrm{m}$. Check the flow regime and estimate the pressure drop if the flow is fully developed and laminar.

**Solution.**

1. Reynolds number: $\mathrm{Re}=\frac{\rho u D}{\mu}=\frac{(1260)(0.010)(0.010)}{0.80}=0.158$. The flow is strongly laminar.
2. For laminar pipe flow, $\Delta P=\frac{32\mu u L}{D^{2}}$.
3. $\Delta P=\frac{32(0.80)(0.010)(1.0)}{(0.010)^{2}}=2560\,\mathrm{Pa}=2.56\,\mathrm{kPa}$.

**Check.** The low Reynolds number is consistent with the laminar assumption. The result excludes entrance losses and fittings.

### Solved practice

1. **A Newtonian liquid has $\mu=0.5\,\mathrm{Pa}\,\mathrm{s}$ and velocity gradient $20\,\mathrm{s}^{-1}$. Find shear stress.**  
   $\tau=0.5\times20=10\,\mathrm{Pa}$.

2. **A pipe carries a fluid with $\rho=1000\,\mathrm{kg}\,\mathrm{m}^{-3}$, $u=0.2\,\mathrm{m}\,\mathrm{s}^{-1}$, $D=0.01\,\mathrm{m}$, $\mu=0.001\,\mathrm{Pa}\,\mathrm{s}$. Find Re.**  
   $\mathrm{Re}=1000\times0.2\times\frac{0.01}{0.001}=2000$, near the usual laminar-to-transition boundary; use care with the regime assumption.

3. **For a fixed pressure drop, what happens to laminar flow rate if pipe radius doubles?**  
   Since $Q\propto R^{4}$, flow rate increases by $2^{4}=16$.

4. **A fully developed laminar pipe has $\Delta P=5.0\,\mathrm{kPa}$, $D=0.020\,\mathrm{m}$ and $L=2.0\,\mathrm{m}$. Find wall shear stress.**  
   $\tau_{w}=\Delta P\frac{D}{4L}=5000\times\frac{0.020}{8}=12.5\,\mathrm{Pa}$.

5. **Why is no-slip important in pipe-flow derivation?**  
   It supplies the wall boundary condition $u(R)=0$, which fixes the integration constant and produces the parabolic profile.

6. **A sphere of diameter $100\,\mathrm{\mu m}$ moves at $1.0\times10^{-3}\,\mathrm{m}\,\mathrm{s}^{-1}$ through a fluid with $\mu=1.0\times10^{-3}\,\mathrm{Pa}\,\mathrm{s}$ and $\rho=1000\,\mathrm{kg}\,\mathrm{m}^{-3}$. Estimate Stokes drag and check particle Reynolds number.**  
   $F_{D}=3\pi\mu d_{p}u_{\mathrm{rel}}=9.42\times10^{-10}\,\mathrm{N}$; $\mathrm{Re}_{p}=\rho u_{\mathrm{rel}}\frac{d_{p}}{\mu}=0.10$, so the creeping-flow condition is plausible.

### Checkpoint

A pipe-flow problem gives a pressure drop, diameter and fluid viscosity. List the assumptions you must verify before using Hagen–Poiseuille, and explain why Reynolds number is checked first.

---

# MT252 — Phase Diagrams
## Lesson 2: Binary isomorphous systems and the lever rule

### 2.1 The liquidus, solidus and phase fields

An isomorphous binary system has complete liquid and solid solubility over the composition range. Its equilibrium diagram contains a liquid field above the liquidus, a single solid-solution field below the solidus, and a two-phase $L + \alpha$ region between them. The liquidus is the temperature at which the first solid forms on cooling; the solidus is the temperature at which the last liquid disappears.

A binary system containing an intermediate compound has a different topology. A line compound $\mathrm{A}_m\mathrm{B}_n$ is often drawn as a near-vertical phase boundary at its stoichiometric composition; a phase with a finite homogeneity range occupies a narrow composition interval. If the compound melts without changing composition, melting is congruent and a liquidus maximum may occur at the compound composition. If it decomposes into another solid plus liquid on heating, the melting is incongruent and is associated with a peritectic relation. An intermediate compound can divide a binary diagram into two subsidiary composition ranges, each with its own invariant reactions. Do not treat every intermediate phase as a pure line compound.

At a temperature inside the two-phase field, draw a horizontal tie line. Its intersections with the liquidus and solidus give the equilibrium compositions of liquid and solid, respectively. These endpoint compositions are not generally equal to the overall alloy composition. The overall composition determines the relative amounts of phases through the lever rule.

### 2.2 Read a cooling path in the correct order

For an alloy cooled slowly enough to remain near equilibrium, begin above the liquidus: the alloy is entirely liquid. At the liquidus, the first solid solution appears. As cooling continues through the two-phase field, the solid fraction increases and the liquid composition moves along the liquidus; the solid composition changes along the solidus. At the solidus, the last liquid disappears and the alloy becomes a single solid solution.

This path is a sequence of equilibrium states. In a real casting, the temperature field is not spatially uniform and diffusion may not keep pace with the moving solid–liquid interface. The final material can therefore show segregation and a microstructure that differs from the equilibrium prediction.

### 2.3 Lever rule as a mass balance

The lever rule is a phase-fraction balance. In an $\alpha + L$ region, let the overall composition be $C_0$, the solid composition be $C_\alpha$, and the liquid composition be $C_L$, all on the same composition basis. The phase fractions satisfy:

$f_\alpha + f_L = 1$

$C_0 = f_\alpha C_\alpha + f_L C_L$

Solving these two equations gives $f_\alpha =\frac{C_L-C_0}{C_L-C_\alpha }$ and $f_L=\frac{C_0-C_\alpha }{C_L-C_\alpha }$. The fraction opposite a phase endpoint uses the opposite segment of the tie line. This is the same mass-balance logic as a two-stream mixing problem.

### 2.4 Coring and homogenisation

In an equilibrium solidification path, each increment of solid forms with the composition specified by the solidus. If solid-state diffusion is too slow to equalise composition within the solid, earlier-formed regions and later-formed regions retain different solute contents. This is **coring** or microsegregation.

Homogenisation heat treatment allows diffusion to reduce these composition gradients. The required time depends strongly on temperature and diffusivity, and excessive temperature can cause incipient melting or grain growth. A phase diagram helps identify phase stability limits, while diffusion kinetics determine whether a proposed homogenisation schedule is feasible.

A miscibility gap is another departure from complete solid solubility: a single solid solution separates into two phases of different compositions below the critical temperature. The binodal gives equilibrium coexistence compositions; the spinodal marks the limit of local stability. The common-tangent construction determines the equilibrium pair of compositions, while the free-energy curvature distinguishes metastable from spinodally unstable states. Cu–Ni is an important example of why the temperature range matters: it is usually treated as isomorphous over its solidification range, but thermodynamic assessments predict a low-temperature FCC miscibility gap. The critical temperature depends on the assessment and database; do not generalise complete solid solubility to all temperatures.

### Formula sheet

- Lever rule: $f_\alpha =\frac{C_L-C_0}{C_L-C_\alpha }$.
- Lever rule: $f_L=\frac{C_0-C_\alpha }{C_L-C_\alpha }$.
- Phase-fraction closure: $f_\alpha +f_L=1$.

### Worked example 1 — Phase fractions in an isomorphous alloy

**Problem.** At a particular temperature, a binary alloy lies in the $\alpha + L$ region. The overall composition is $C_0=35\,\mathrm{wt\%}\,\mathrm{B}$; tie-line endpoints are $C_\alpha =25\,\mathrm{wt\%}\,\mathrm{B}$ and $C_L=55\,\mathrm{wt\%}\,\mathrm{B}$. Find the equilibrium mass fractions.

**Solution.**

$f_\alpha =\frac{55-35}{55-25}=\frac{20}{30}=0.667$.

$f_L=\frac{35-25}{55-25}=\frac{10}{30}=0.333$.

The fractions sum to one. On a 30 kg basis, this corresponds to 20 kg solid and 10 kg liquid.

### Worked example 2 — Composition balance check

**Problem.** A 100 kg alloy contains 40 kg of α phase and 60 kg of liquid. Their compositions are 20 wt% B and 50 wt% B, respectively. Find the overall composition.

**Solution.**

B in α: $40\times 0.20=8\,\mathrm{kg}$.  
B in liquid: $60\times 0.50=30\,\mathrm{kg}$.  
Total B: $38\,\mathrm{kg}$ in 100 kg alloy.

Therefore $C_0=38\,\mathrm{wt\%}\,\mathrm{B}$. The calculation checks the lever rule from the phase amounts rather than the tie-line distances.

### Solved practice

1. **For $C_0=30$, $C_\alpha =10$, $C_L=50\,\mathrm{wt\%}\,\mathrm{B}$, find $f_\alpha$.**  
   $f_\alpha =\frac{50-30}{50-10}=0.50$.

2. **For the same alloy, find $f_L$.**  
   $f_L=\frac{30-10}{50-10}=0.50$.

3. **If $f_\alpha =0.75$ and total mass is 80 kg, find α mass.**  
   $m_\alpha =0.75\times 80=60\,\mathrm{kg}$.

4. **An alloy is above its liquidus. What phases are present in an equilibrium isomorphous diagram?**  
   Liquid only.

5. **What does the solidus mark during equilibrium cooling?**  
   The temperature at which the last liquid disappears; below it the alloy is fully solid α.

6. **Why can coring persist after solidification?**  
   Solid-state diffusion may be too slow during cooling to homogenise the composition between early- and late-formed solid.

### Checkpoint

A student uses the overall alloy composition as the composition of both coexisting phases inside an $\alpha + L$ field. Explain the error and describe how a tie line corrects it.

---

# MT253 — Principles of Extractive Metallurgy
## Lesson 2: Liberation, size reduction and physical beneficiation

### 2.1 Why liberation precedes separation

An ore is a composite of valuable minerals and gangue. Physical separation is effective only when valuable mineral particles are sufficiently liberated from gangue. If a particle contains both phases, it may report to the wrong product even if the minerals have different densities, magnetic responses or surface chemistry.

Comminution reduces particle size by crushing and grinding. Crushing generally handles coarser size reduction; grinding produces finer particles and exposes mineral boundaries. The target size is not “as fine as possible”: overgrinding consumes energy, creates slimes and can impair downstream separation. A good flowsheet balances liberation, energy and separation efficiency.

### 2.2 Size classification and particle distributions

A particle-size distribution describes the fraction of material finer or coarser than a stated size. Screening separates particles using apertures; classification uses fluid motion and particle settling behaviour. Report whether a size is a mass-based percentile such as $d_{80}$, the size below which 80% of the sample mass passes.

The same nominal mean size can conceal very different distributions. A broad distribution may affect packing, filtration and flotation differently from a narrow distribution. Sampling and dispersion methods must be stated because agglomeration and non-representative sampling can distort measured size.

### 2.3 Physical separation methods

Gravity concentration exploits density differences and particle settling behaviour. Magnetic separation exploits differences in magnetic susceptibility. Electrostatic separation exploits differences in electrical conductivity or charge response. Froth flotation exploits differences in surface wettability: hydrophobic particles attach to bubbles and report to froth, while hydrophilic particles tend to remain in the pulp.

Each method has operating variables and limitations. Gravity separation depends on particle size, shape, density contrast and fluid regime. Magnetic separation depends on field strength and mineral response. Flotation depends on liberation, reagent chemistry, pH, bubble size, air rate and hydrodynamics. No method is universally effective for all ores.

### 2.4 Evaluate a beneficiation stage quantitatively

A simple separation has a feed, concentrate and tailings. Close both total mass and valuable-component balances. Calculate concentrate grade, tailings grade and valuable-component recovery. A concentration ratio (feed mass divided by concentrate mass) describes mass reduction, while enrichment ratio (concentrate grade divided by feed grade) describes grade improvement. Neither replaces recovery.

A process can increase grade while losing valuable mineral to tailings. Therefore, process evaluation should report grade and recovery together and, where possible, energy and water use. For complex ores, a single-stage calculation is only a starting point; a practical flowsheet may require multiple grinding and separation stages.

### Formula sheet

- Concentration ratio: $\mathrm{CR}=\frac{m_{\mathrm{feed}}}{m_{\mathrm{concentrate}}}$.
- Enrichment ratio: $\mathrm{ER}=\frac{g_{\mathrm{concentrate}}}{g_{\mathrm{feed}}}$.
- Recovery: $R=\frac{m_{\mathrm{concentrate}}g_{\mathrm{concentrate}}}{m_{\mathrm{feed}}g_{\mathrm{feed}}}\times100\%$.
- Overall mass balance: $m_{\mathrm{feed}}=m_{\mathrm{concentrate}}+m_{\mathrm{tailings}}$ (two-product, no-loss model).

### Worked example 1 — Grade, recovery and tailings

**Problem.** A dry ore feed of $100\,\mathrm{t}$ contains $1.5\,\mathrm{wt\%}\,\mathrm{Cu}$. It produces $3.0\,\mathrm{t}$ concentrate grading $30\,\mathrm{wt\%}\,\mathrm{Cu}$. Calculate copper recovery and tailings grade.

**Solution.**

1. Copper in feed: $100\times0.015=1.50\,\mathrm{t}$.
2. Copper in concentrate: $3.0\times0.30=0.90\,\mathrm{t}$.
3. Recovery: $\frac{0.90}{1.50}\times100=60.0\%$.
4. Tailings mass: $100-3=97\,\mathrm{t}$.
5. Copper in tailings: $1.50-0.90=0.60\,\mathrm{t}$.
6. Tailings grade: $\frac{0.60}{97}\times100=0.619\,\mathrm{wt\%}\,\mathrm{Cu}$.

The copper balance closes. The concentrate is rich, but 40% of the feed copper is lost to tailings in this example.

### Worked example 2 — Concentration and enrichment ratios

**Problem.** Using the same feed and concentrate, calculate concentration ratio and enrichment ratio.

**Solution.**

$\mathrm{CR}=\frac{100}{3.0}=33.3$. One tonne of concentrate is produced from approximately 33.3 tonnes of feed.

$\mathrm{ER}=\frac{30}{1.5}=20$. The concentrate grade is twenty times the feed grade.

These ratios describe different things: CR measures mass reduction; ER measures grade improvement.

### Solved practice

1. **A 200 t feed yields 10 t concentrate. Find CR.**  
   $\mathrm{CR}=\frac{200}{10}=20$.

2. **Feed grade is 2 wt% and concentrate grade is 40 wt%. Find ER.**  
   $\mathrm{ER}=\frac{40}{2}=20$.

3. **A 50 t feed contains 2 t valuable mineral. Find feed grade.**  
   $\frac{2}{50}\times100=4\,\mathrm{wt\%}$.

4. **A 50 t feed at 4 wt% valuable mineral produces concentrate containing 1.5 t valuable mineral. Find recovery.**  
   Feed inventory is 2.0 t; recovery is $\frac{1.5}{2.0}\times100=75\%$.

5. **Name one reason overgrinding can reduce beneficiation performance.**  
   It can create slimes, increase energy demand and impair separation selectivity or bubble-particle attachment.

6. **Why is liberation not equivalent to metal extraction?**  
   Liberation separates mineral grains physically; chemical extraction converts the valuable compound into a recoverable metal or intermediate.

### Checkpoint

A plant improves concentrate grade but recovery falls. Give two possible physical explanations and identify the data needed to decide whether the change is beneficial.

---

# MT254 — X-ray Diffraction & Electron Microscopy
## Lesson 2: X-ray production, Bragg diffraction and powder geometry

### 2.1 How an X-ray tube produces radiation

In a conventional X-ray tube, electrons emitted from a cathode are accelerated through a potential difference and strike a metal target. Their deceleration produces a continuous bremsstrahlung spectrum; inner-shell ionisation followed by electronic transitions produces characteristic lines such as Kα and Kβ. The tube voltage controls the maximum photon energy, while target material influences characteristic wavelengths.

The minimum wavelength of the bremsstrahlung spectrum follows the Duane–Hunt relation $\lambda_{\mathrm{min}}=\frac{h c}{e V}$. Increasing tube voltage increases the maximum photon energy and decreases the minimum wavelength. It does not change the characteristic line energies of a fixed target, which are set by its electronic energy levels.

### 2.2 Wavelength selection, absorption and fluorescence

Filters and monochromators can suppress unwanted wavelengths and improve spectral purity. A filter is often chosen so that it preferentially absorbs a target's Kβ radiation while transmitting much of Kα. Sample absorption depends on composition, density, thickness and wavelength; fluorescence can add background when the incident photon energy excites characteristic emission from the sample.

Instrument configuration should match the material. Heavy elements can strongly absorb X-rays; some samples fluoresce under common laboratory wavelengths. A high background or distorted peak shape is not automatically a new phase. Consider source spectrum, detector, sample absorption, fluorescence and geometry before interpreting the pattern.

### 2.3 Bragg condition and the powder diffractometer

Constructive interference from parallel lattice planes occurs when the path difference is an integer number of wavelengths:

$n\lambda=2d\sin\theta$

Here $\theta$ is the angle between the incident beam and the diffracting planes. In a common Bragg–Brentano powder diffractometer, the detector is positioned at $2\theta$ relative to the incident beam. The distinction between θ and 2θ must be kept explicit.

A powder contains many crystallites with a range of orientations. For a given plane spacing, some crystallites satisfy the diffraction condition and contribute to a cone of diffracted radiation. The instrument records intensity as a function of 2θ, producing peaks at positions related to interplanar spacings.

Single-crystal X-ray methods preserve orientation information rather than averaging over a powder. In the Laue method, a stationary single crystal is illuminated by a polychromatic beam; different wavelengths satisfy the diffraction condition for different plane families, producing a spot pattern used to determine crystal orientation and symmetry. In the rotating-crystal method, a single crystal is rotated in a monochromatic beam so successive reciprocal-lattice points satisfy the diffraction condition. The Laue method is useful for rapid orientation checks, while rotating-crystal methods provide systematic single-crystal diffraction data. Select powder, Laue or rotating-crystal geometry according to specimen form and the information required.

### 2.4 Instrument geometry and specimen effects

Peak position depends on wavelength, lattice spacing and geometry. A specimen-height error or zero offset can shift peaks; transparency and displacement can affect low-angle measurements. Preferred orientation changes relative intensities because the powder is not a statistically random orientation distribution. Surface roughness, particle size, packing and sample thickness also matter.

A good measurement uses a suitable specimen preparation method, calibration standard, scan range, step size and counting time. Data quality is not just a property of the instrument: it also depends on the specimen and measurement protocol. Record wavelength and geometry before converting peak positions to lattice spacings.

### Formula sheet

- Bragg condition: $n\lambda=2d\sin\theta$.
- Minimum X-ray wavelength: $\lambda_{\mathrm{min}}=\frac{h c}{e V}$.
- Photon energy: $E=\frac{h c}{\lambda}$.
- Powder diffractometer axis: detector angle commonly reported as $2\theta$.

### Worked example 1 — Convert wavelength to photon energy

**Problem.** A characteristic X-ray has wavelength $\lambda=0.15406\,\mathrm{nm}$. Estimate its photon energy in keV. Use $h c\approx1.23984\,\mathrm{keV}\,\mathrm{nm}$.

**Solution.**

$E=\frac{h c}{\lambda}=\frac{1.23984}{0.15406}=8.048\,\mathrm{keV}$.

Thus the photon energy is approximately $8.05\,\mathrm{keV}$. This is an energy per photon; it is not the total energy delivered by the tube.

### Worked example 2 — Calculate the detector angle

**Problem.** A first-order diffraction peak occurs for $\lambda=0.15406\,\mathrm{nm}$ and $d=0.2000\,\mathrm{nm}$. Calculate θ and the plotted 2θ position.

**Solution.**

$\sin\theta=\frac{\lambda}{2d}=\frac{0.15406}{0.4000}=0.38515$.

$\theta\approx22.65^{\circ}$; therefore $2\theta\approx45.30^{\circ}$.

**Check.** Since the diffractometer axis is 2θ, the peak should be read at approximately 45.3°, not 22.7°.

### Solved practice

1. **A photon has $\lambda=0.100\,\mathrm{nm}$. Find energy using $h c=1.23984\,\mathrm{keV}\,\mathrm{nm}$.**  
   $E=\frac{1.23984}{0.100}=12.4\,\mathrm{keV}$.

2. **A Bragg reflection has $d=0.250\,\mathrm{nm}$, $\lambda=0.150\,\mathrm{nm}$, first order. Find θ.**  
   $\sin\theta=\frac{0.150}{2\times0.250}=0.300$; $\theta=17.46^{\circ}$.

3. **For the preceding reflection, find 2θ.**  
   $2\theta=34.9^{\circ}$.

4. **What happens to λ_min when tube voltage increases?**  
   $\lambda_{\mathrm{min}}$ decreases because $\lambda_{\mathrm{min}}=\frac{h c}{e V}$; the maximum photon energy increases.

5. **Why can sample fluorescence increase the XRD background?**  
   The incident beam can excite characteristic X-rays from sample atoms, adding emitted photons to the detected signal.

6. **A pattern has shifted peaks but similar relative intensity. Name two instrumental/specimen causes to investigate before claiming a phase change.**  
   Check zero offset, specimen displacement/height, wavelength calibration and residual stress or composition change; verify with a standard and multiple peaks.

### Checkpoint

Explain how the characteristic wavelength, interplanar spacing and detector angle are connected. Why must the reported angle convention be recorded with an XRD dataset?

---

# MT255 — Instrumental Methods of Analysis
## Lesson 2: Thermal analysis — TGA, DTA and DSC

### 2.1 Thermal analysis measures a response during a programmed temperature history

Thermal analysis examines how a material property changes as temperature or time is controlled. The measured signal depends on the instrument, sample mass, heating rate, atmosphere, crucible, calibration and thermal contact. A thermal event is not automatically a unique chemical identification; multiple processes can produce similar curve features.

The experiment begins with a defined programme: initial temperature, final temperature, heating/cooling rate, hold periods and atmosphere. Inert gas may suppress oxidation; air or oxygen may intentionally reveal oxidation or combustion. The atmosphere is part of the experimental condition and must be reported.

### 2.2 Thermogravimetric analysis (TGA)

TGA measures sample mass as a function of temperature or time. A mass decrease can indicate moisture loss, volatilisation, decomposition or reduction; a mass increase can indicate oxidation or gas uptake. The curve does not by itself identify the evolved species. Coupling TGA to mass spectrometry or infrared spectroscopy can help identify evolved gases.

Baseline drift, buoyancy effects, sample geometry and heating rate affect the trace. A derivative thermogravimetric (DTG) curve plots the rate of mass change and can help separate overlapping events. Report mass change relative to the initial sample mass and state the atmosphere and heating rate.

### 2.3 Differential thermal analysis (DTA) and differential scanning calorimetry (DSC)

DTA measures the temperature difference between a sample and a reference during a programmed temperature change. Endothermic and exothermic events produce deviations from the baseline. DSC measures the difference in heat flow supplied to the sample and reference, enabling quantitative estimates of transition enthalpy after appropriate calibration and baseline treatment.

The sign of an endothermic or exothermic peak depends on the instrument convention and plotting software. Never infer peak direction without checking the instrument's sign convention. Peak onset, peak maximum and integrated area answer different questions: onset is often used for transition temperature; the peak maximum is a kinetic/measurement-dependent feature; area can represent enthalpy under a valid calibration.

### 2.4 Experimental design and interpretation limits

Sample mass, pan type, heating rate and atmosphere should be chosen to avoid thermal lag and unwanted reactions. A higher heating rate often shifts observed transition peaks because the sample has less time to respond and kinetic processes become more pronounced. Compare like with like when using reference data.

Modulated DSC can help separate reversing and non-reversing heat-flow contributions; dynamic mechanical thermal analysis (DMTA) measures mechanical response as a function of temperature and frequency. These techniques are complementary, not interchangeable. Use TGA for mass change, DSC for heat-flow/enthalpy, DTA for temperature-difference events and DMTA for viscoelastic mechanical response.

In TGA–MS, evolved gas leaves the thermobalance through a heated transfer line and enters a mass spectrometer, which separates ions by mass-to-charge ratio. The transfer line must be hot enough to limit condensation but must not alter the species being measured. MS fragmentation patterns can overlap, so identify gases using reference spectra, blanks and, where possible, certified gas standards. Check transfer delay and response time before aligning a gas signal with a TGA mass-loss step. TGA–FTIR instead identifies infrared-active evolved species from their absorption bands; water vapour and overlapping bands can complicate assignment.

GC–MS first separates volatile or derivatised compounds in a gas chromatographic column and then records mass spectra for the eluting components. Retention-time standards, internal standards, calibration mixtures, blank runs and validated response factors are needed for quantitative work. A chromatographic peak and a library spectrum support an identification but do not prove it when co-elution or similar fragmentation is possible. For any hyphenated method, document the interface, transfer conditions, calibration of both instruments, blank/background treatment and the limits of the combined measurement. In quantitative GC–MS with an internal standard, use the analyte-to-standard peak-area ratio and a calibration built with the same internal-standard level; this helps correct injection-volume and response drift but does not resolve co-elution or analyte degradation. An isotopically labelled analogue is often the strongest internal standard when available. In TGA–MS, an ion-current trace is evidence for an evolved species only after checking the fragmentation pattern, blanks and transfer delay; peak intensity is not an absolute gas mass unless the gas-path/detector response has been calibrated. A stoichiometric TGA mass-loss calculation can check whether the proposed gas accounts for the observed mass change, but overlapping or secondary reactions must still be considered.

### Formula sheet

- Mass loss percentage: $\%\ \text{loss}\ =\frac{m_{0}-m_{T}}{m_{0}}\times100\%$.
- DSC transition enthalpy: $\Delta H=\frac{\text{integrated heat flow}}{\text{sample mass}}$ after calibration and baseline correction.
- Heating rate: $\beta=\frac{d T}{d t}$.
- GC–MS internal-standard calibration: $R=\frac{A_{A}}{A_{\mathrm{IS}}}=m C_{A}+b_{0}$; $C_{\mathrm{original}}=\frac{\mathrm{DF}(R-b_{0})}{m}$.
- Stoichiometric gas mass for a one-to-one solid decomposition: $m_{\mathrm{gas}},t h=m_{\mathrm{sample}}\left(\frac{M_{\mathrm{gas}}}{M_{\mathrm{solid}}}\right)$.

### Worked example 1 — TGA mass-loss calculation

**Problem.** A sample initially weighs $25.0\,\mathrm{mg}$. At a selected temperature, its mass is $22.0\,\mathrm{mg}$. Calculate the percentage mass loss.

**Solution.**

$\%\ \text{loss}\ =\frac{25.0-22.0}{25.0}\times100=12.0\%$.

The result quantifies mass change. It does not identify whether the lost material was water, a decomposition product or another volatile species.

### Worked example 2 — Specific enthalpy from a DSC event

**Problem.** A calibrated DSC integration gives a transition heat of $1.50\,\mathrm{J}$ for a sample of mass $12.5\,\mathrm{mg}$. Calculate the specific transition enthalpy in J g⁻¹.

**Solution.**

Convert mass: $12.5\,\mathrm{mg}=0.0125\,\mathrm{g}$.

$\Delta H=\frac{1.50}{0.0125}=120\,\mathrm{J}\,\mathrm{g}^{-1}$.

The result assumes the baseline and calibration are valid and that the integrated event is attributable to the transition of interest.

### Solved practice

1. **A sample falls from 40 mg to 34 mg. Find mass loss percentage.**  
   $\frac{40-34}{40}\times100=15\%$.

2. **A TGA curve gains mass in air. Give one plausible explanation.**  
   Oxidation or another gas-uptake reaction can increase sample mass.

3. **Which technique directly measures mass change: TGA, DTA or DSC?**  
   TGA.

4. **A DSC event integrates to 0.80 J for a 20 mg sample. Find specific enthalpy.**  
   $20\,\mathrm{mg}=0.020\,\mathrm{g}$; $\Delta H=\frac{0.80}{0.020}=40\,\mathrm{J}\,\mathrm{g}^{-1}$.

5. **A GC–MS internal-standard calibration at fixed internal-standard level is $R=\frac{A_{A}}{A_{\mathrm{IS}}}=0.250C_{A}+0.020$, with $C_{A}$ in $\mathrm{mg}\,\mathrm{L}^{-1}$. An unknown sample is diluted by a factor of $4.00$ and gives $R=0.520$. Find the analyte concentration in the diluted solution and in the original sample. State one identity limitation that the internal standard does not solve.**  
   $C_{\mathrm{diluted}}=\frac{R-0.020}{0.250}=\frac{0.520-0.020}{0.250}=2.00\,\mathrm{mg}\,\mathrm{L}^{-1}$. Undo the dilution: $C_{\mathrm{original}}=4.00\times2.00=8.00\,\mathrm{mg}\,\mathrm{L}^{-1}$. The internal standard corrects injection/response variability under the calibrated conditions; it does not prove identity or resolve co-elution with a compound having a similar retention time/fragmentation pattern.

6. **A $20.00\,\mathrm{mg}$ pure $\mathrm{CaCO}_{3}$ sample is heated through its decomposition step: $\mathrm{CaCO}_{3}(s)\to\mathrm{CaO}(s)+\mathrm{CO}_{2}(g)$. TGA records a mass loss of $8.60\,\mathrm{mg}$; the coincident TGA–MS trace has a strong $\frac{m}{z}=44$ signal and a negligible $\frac{m}{z}=18$ signal. Use $M_{\mathrm{CaCO_{3}}}=100.09\,\mathrm{g}\,\mathrm{mol}^{-1}$ and $M_{\mathrm{CO_{2}}}=44.01\,\mathrm{g}\,\mathrm{mol}^{-1}$ to calculate the theoretical CO₂ mass loss, the observed mass-loss percentage and the apparent decomposition fraction. Explain why the $\frac{m}{z}=44$ intensity is not by itself a calibrated CO₂ mass measurement.**  
   For the 1:1 decomposition, $m_{\mathrm{CO_{2}}},t h e o r y=20.00\left(\frac{44.01}{100.09}\right)=8.79\,\mathrm{mg}$. The observed mass-loss percentage is $\frac{8.60}{20.00}\times100=43.0\%$. Assuming the entire observed step is CO₂ loss, the apparent decomposition fraction is $\frac{8.60}{8.79}=0.978=97.8\%$. The coincident $\frac{m}{z}=44$ response supports CO₂ evolution when checked against a reference fragmentation pattern and blank; $\frac{m}{z}=18$ being negligible argues against substantial water release in this step. MS ion current depends on ionisation, fragmentation, transfer efficiency and detector response, so absolute evolved-gas mass requires a calibrated gas-response method.

### Checkpoint

A TGA trace shows a mass loss and a DSC trace shows an endothermic peak over a similar temperature range. Explain what can be inferred and what additional evidence is needed before assigning a chemical reaction.

---

# MT256 — Measurements and Control
## Lesson 2: Pressure and flow measurement

### 2.1 Pressure is force per unit area, but the reference matters

Pressure is normal force per unit area. Absolute pressure is referenced to a vacuum; gauge pressure is referenced to local atmospheric pressure; differential pressure is the difference between two locations. A process instrument must be selected according to which of these quantities is required.

A liquid-column manometer converts pressure difference into a height difference. For a simple manometer with a single manometric fluid and negligible gas-column density, $\Delta P=\rho_{m}gh$. More complex U-tube arrangements require a hydrostatic pressure balance through each fluid column, with signs determined by moving vertically through the connected columns.

Pressure transducers convert pressure into an electrical signal using mechanisms such as strain gauges, capacitive elements or piezoelectric materials. Range, overload capability, static/dynamic response, temperature sensitivity, wetted materials and calibration all matter. A sensor that survives a pressure spike may still be unsuitable for accurate low-pressure measurement.

### 2.2 Differential-pressure flow meters

An orifice plate and a Venturi meter create a pressure difference by changing flow area. For an incompressible fluid, an ideal energy balance and continuity relation connect the pressure difference to flow rate. A discharge coefficient corrects the ideal prediction for real losses and non-ideal velocity profiles.

For a Venturi meter, a common incompressible relation is:

$Q=C_{d}A_{2}\sqrt{\frac{2\Delta P}{\rho(1-\beta^{4})}}$

where $A_{2}$ is the throat area and $\beta=\frac{D_{2}}{D_{1}}$. The equation assumes appropriate tap locations, a single-phase flow and a calibrated coefficient. Compressible gas flow requires additional corrections. Installation effects, swirl and upstream disturbances can produce significant errors.

### 2.3 Pitot tubes and rotameters

A Pitot-static tube compares stagnation pressure and static pressure. For incompressible flow, the difference is dynamic pressure: $\Delta P=\tfrac{1}{2}\rho u^{2}$. Therefore $u=\sqrt{\frac{2\Delta P}{\rho}}$. Alignment with the flow is essential; yaw and turbulence can bias the result.

A rotameter is a variable-area flow meter. Fluid flows upward through a tapered tube and lifts a float until drag, buoyancy and weight balance. The float height indicates flow, but the scale depends on fluid density and viscosity. A rotameter calibrated for one gas or liquid cannot be transferred blindly to another fluid.

Quantity/totalising meters measure the accumulated amount passed over time, not just an instantaneous rate. Positive-displacement meters (for example oval-gear, piston or rotary types) trap and count known fluid volumes; they can handle some viscous liquids but introduce moving parts, pressure loss and pulsation, and require compatible seals. Turbine meters infer flow from rotor speed and can provide pulse outputs for a totaliser; they are sensitive to flow profile, viscosity, bearing condition and installation. A totaliser integrates a rate signal, $V=\int Q(t)d t$, so signal scaling and sampling must be checked as well as the primary meter.

### 2.4 Installation, calibration and uncertainty

Flow meters are affected by straight-run length, pipe diameter, roughness, temperature, density, viscosity, pulsation and multiphase flow. A differential-pressure meter also introduces a permanent pressure loss, which can increase pumping demand. A measurement plan should specify the operating range and acceptable uncertainty before selecting the instrument.

Calibration compares indicated flow with a reference method over the intended operating range. A single calibration point cannot establish linearity or range-wide accuracy. Repeat points, ascending/descending runs and a traceable reference help identify hysteresis, repeatability and bias.

### Formula sheet

- Hydrostatic manometer: $\Delta P=\rho_{m}gh$ (simple single-fluid differential case).
- Pitot-static velocity: $u=\sqrt{\frac{2\Delta P}{\rho}}$.
- Venturi flow: $Q=C_{d}A_{2}\sqrt{\frac{2\Delta P}{\rho(1-\beta^{4})}}$.
- Diameter ratio: $\beta=\frac{D_{2}}{D_{1}}$.
- Totalised volume: $V=\int Q(t)d t$ (or the discrete sum of calibrated flow increments).

### Worked example 1 — Pressure difference from a manometer

**Problem.** A simple differential manometer contains a liquid of density $1000\,\mathrm{kg}\,\mathrm{m}^{-3}$ and shows a level difference of $0.250\,\mathrm{m}$. Estimate the pressure difference, taking $g=9.81\,\mathrm{m}\,\mathrm{s}^{-2}$ and neglecting the density of the gas above the manometer liquid.

**Solution.**

$\Delta P=\rho_{\mathrm{mgh}}=1000\times9.81\times0.250=2452.5\,\mathrm{Pa}$.

Therefore $\Delta P\approx2.45\,\mathrm{kPa}$. This is a differential pressure, not an absolute pressure.

### Worked example 2 — Venturi flow rate

**Problem.** Water of density $1000\,\mathrm{kg}\,\mathrm{m}^{-3}$ flows through a Venturi meter. The throat diameter is $0.050\,\mathrm{m}$, the diameter ratio is $\beta=0.50$, differential pressure is $10.0\,\mathrm{kPa}$, and discharge coefficient is $C_{d}=0.98$. Estimate the volumetric flow rate.

**Solution.**

1. Throat area: $A_{2}=\frac{\pi(0.050)^{2}}{4}=1.963\times10^{-3}\,\mathrm{m}^{2}$.
2. Pressure difference: $\Delta P=10{,}000\,\mathrm{Pa}$.
3. Velocity factor: $\sqrt{\frac{2\Delta P}{\rho(1-\beta^{4})}}=\sqrt{\frac{20{,}000}{1000(1-0.5^{4})}}$.
4. Since $1-\beta^{4}=0.9375$, the factor is $\sqrt{21.333}=4.619\,\mathrm{m}\,\mathrm{s}^{-1}$.
5. Flow rate: $Q=0.98\times1.963\times10^{-3}\times4.619=8.89\times10^{-3}\,\mathrm{m}^{3}\,\mathrm{s}^{-1}$.

**Check.** The result is approximately 8.9 L s⁻¹. It is an estimate under the stated incompressible-flow and coefficient assumptions.

### Solved practice

1. **A manometer fluid has density 800 kg m⁻³ and height difference 0.10 m. Find ΔP.**  
   $\Delta P=800\times9.81\times0.10=785\,\mathrm{Pa}$.

2. **A Pitot-static probe measures $\Delta P=500\,\mathrm{Pa}$ in a fluid of density $1000\,\mathrm{kg}\,\mathrm{m}^{-3}$. Find velocity.**  
   $u=\sqrt{2\times\frac{500}{1000}}=1.00\,\mathrm{m}\,\mathrm{s}^{-1}$.

3. **A Venturi has inlet diameter 0.10 m and throat diameter 0.05 m. Find β.**  
   $\beta=\frac{0.05}{0.10}=0.50$.

4. **Why does an orifice plate generally cause more permanent pressure loss than a Venturi meter?**  
   The abrupt contraction and expansion create stronger separation and irreversible losses; the Venturi's gradual geometry recovers more pressure.

5. **Why must a rotameter be recalibrated or corrected when fluid density changes?**  
   Float force balance and the flow indication depend on fluid density (and viscosity), so the original scale no longer directly represents the new flow.

6. **Name two installation conditions that can bias a differential-pressure flow meter.**  
   Insufficient straight pipe upstream, swirl, disturbed velocity profile, incorrect pressure taps or impulse-line blockage can bias the reading.

### Checkpoint

A flow meter has a good calibration in a laboratory but produces unstable readings after installation in a plant pipe. Identify at least three installation or process factors to investigate before replacing the instrument.

---

## Tranche 2 numerical audit

- MT251: $\mathrm{Re}=0.1575$ (reported 0.158); laminar pressure drop $2.56\,\mathrm{kPa}$; shear stress $40\,\mathrm{Pa}$.
- MT252: lever-rule phase fractions $0.667\alpha$ and $0.333\,\mathrm{L}$; composition balance gives $38\,\mathrm{wt\%}B$.
- MT253: feed Cu $1.50\,\mathrm{t}$, concentrate Cu $0.90\,\mathrm{t}$, recovery $60.0\%$, tailings grade $0.619\,\mathrm{wt\%}\,\mathrm{Cu}$, concentration ratio $33.3$, enrichment ratio $20$.
- MT254: X-ray energy $8.05\,\mathrm{keV}$; Bragg detector angle $2\theta\approx45.3^{\circ}$.
- MT255: TGA mass loss $12.0\%$; DSC specific enthalpy $120\,\mathrm{J}\,\mathrm{g}^{-1}$.
- MT256: manometer pressure difference $2.45\,\mathrm{kPa}$; Venturi flow $8.89\times10^{-3}\,\mathrm{m}^{3}\,\mathrm{s}^{-1}$.

These are arithmetic checks, not independent specialist sign-off. Before publication, validate against the current course syllabus, laboratory procedures, instrument manuals and applicable standards.
