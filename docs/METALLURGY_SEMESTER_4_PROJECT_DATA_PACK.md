# Metallurgy Semester 4 — synthetic project data pack

**Status:** Internal teaching-data draft. All values below are synthetic and must not be represented as NITK laboratory measurements, certified reference values or plant data.  
**Companion:** `METALLURGY_SEMESTER_4_ASSESSMENT_AND_PROJECT_BRIEFS.md`.  
**Use:** Attach the relevant dataset to its named project when that project is implemented. Where a project requires a real phase diagram, database, instrument trace, micrograph or spectrum, this pack provides a reproducible teaching surrogate or explicitly leaves the real reference as a review gate.

## MT251 — Transport Phenomena

### MT251-P1 — Pipe-flow pressure-loss experiment

Use the water properties and geometry in the project brief. Add these synthetic differential-pressure observations:

| Mean velocity (m s⁻¹) | Reynolds number (approx.) | Synthetic measured ΔP (Pa) |
| ---: | ---: | ---: |
| 0.10 | 1,198 | 45 |
| 0.25 | 2,995 | 250 |
| 0.50 | 5,990 | 760 |
| 1.00 | 11,980 | 2,550 |

The second point is deliberately near the laminar–transition boundary; do not force a fully laminar or fully turbulent correlation without discussing uncertainty. The measurements include small illustrative entrance/tap effects.

### MT251-P4 — Casting cooling-curve analysis

Use the stated 2.0 kg casting and thermal properties. Synthetic thermocouple readings:

| Time (s) | Temperature (°C) |
| ---: | ---: |
| 0 | 1550 |
| 10 | 1510 |
| 20 | 1470 |
| 30 | 1430 |
| 40 | 1405 |
| 50 | 1400 |
| 60 | 1398 |
| 70 | 1365 |
| 80 | 1325 |
| 90 | 1285 |

Treat the 40–60 s interval as an illustrative solidification arrest, not an experimentally identified phase boundary. Use interpolation only where justified.

### MT251-P5 — Diffusion-profile fitting

For the stated one-dimensional error-function solution, use (C_0=0.20) wt% C, (C_s=1.00) wt% C, (D=1.0\times10^{-11}\,\mathrm{m^2\,s^{-1}}) and (t=3600\,\mathrm{s}). The following rounded values are generated from (C(x,t)=C_0+(C_s-C_0)\operatorname{erfc}[x/(2\sqrt{Dt})]):

| Depth (mm) | Carbon (wt%) |
| ---: | ---: |
| 0.0 | 1.0000 |
| 0.2 | 0.5648 |
| 0.4 | 0.3088 |
| 0.6 | 0.2203 |
| 0.8 | 0.2023 |
| 1.0 | 0.2002 |

Fit the effective D and report sensitivity to rounding and surface-concentration uncertainty.

## MT252 — Phase Diagrams

### MT252-P1 — Construct a binary diagram from thermal data

Use a **hypothetical symmetric binary eutectic system**, not a named commercial alloy. Synthetic transition observations:

| Bulk B (wt%) | Liquidus arrest (°C) | Eutectic arrest (°C) | Repeatability (°C, 1σ) |
| ---: | ---: | ---: | ---: |
| 10 | 780 | 600 | 3 |
| 30 | 690 | 600 | 3 |
| 50 | 600 | 600 | 3 |
| 70 | 690 | 600 | 3 |
| 90 | 780 | 600 | 3 |

These five points are a deliberately idealised teaching construction. Learners should draw a provisional diagram and identify the invariant point; they must not claim the coordinates describe a real alloy.

### MT252-P5 — Ternary isothermal-section analysis

Use mole fractions in the order (A, B, C). Synthetic three-phase tie-triangle vertices:

| Phase | (x_A) | (x_B) | (x_C) |
| --- | ---: | ---: | ---: |
| α | 0.70 | 0.20 | 0.10 |
| β | 0.20 | 0.60 | 0.20 |
| γ | 0.10 | 0.10 | 0.80 |

Use these bulk compositions to solve the phase fractions and check closure:

| Bulk point | (x_A) | (x_B) | (x_C) |
| --- | ---: | ---: | ---: |
| B1 | 0.320 | 0.330 | 0.350 |
| B2 | 0.425 | 0.275 | 0.300 |
| B3 | 0.250 | 0.270 | 0.480 |

The expected phase fractions are not supplied in the student-facing dataset; derive them from the component balances.

### MT252-P2 and P6 — Actual Cu–Ni / CALPHAD reference data gate

Do not substitute the hypothetical eutectic table above for Cu–Ni. These projects still require a cited Cu–Ni phase diagram or a permitted thermodynamic database plus the exact version, phase selection and composition basis. Archive the selected tie-line/transition coordinates and source metadata with the project before assigning it.

## MT253 — Principles of Extractive Metallurgy

### MT253-P3 — Copper matte smelting and converting balance

For a simplified first-pass teaching balance, add the following explicit partition assumptions to the feed stated in the brief:

- 95% of feed Cu reports to matte.
- 90% of feed Fe is oxidised and reports to slag as FeO.
- 95% of feed S is oxidised and leaves as SO₂.
- The unconverted remainder of Fe and S is retained in the matte/residual stream for this simplified balance.
- Use atomic/molar masses from the course reference sheet; include oxygen supplied by air. Do not claim the simplified partition is a plant operating model.

### MT253-P4 — Copper hydrometallurgical route

Add the following synthetic pregnant-leach-solution impurity assays before purification: Fe = 0.50 g L⁻¹, Zn = 0.10 g L⁻¹, and suspended solids = 0.20 g L⁻¹. Treat the Cu mass balance as stated in the brief. The purification task is to identify a suitable separation concept and state what additional pH/redox/kinetic data would be needed to design it.

### MT253-P5 — Zinc route comparison

Use this synthetic comparison table for the two route alternatives. Values are per tonne of feed unless otherwise stated:

| Parameter | Roast–leach–electrowin | Roast–reduction |
| --- | ---: | ---: |
| Overall Zn recovery | 92% | 88% |
| Specific energy (GJ t⁻¹ feed) | 11 | 15 |
| Acid/reagent consumption (t t⁻¹ feed) | 0.12 | 0.03 |
| SO₂ capture efficiency | 99% | 99% |
| Residue requiring management (kg t⁻¹ feed) | 180 | 120 |

These values are fictional screening inputs only. The recommendation must identify how changing the system boundary or energy source could change the ranking.

### MT253-P6 — Nickel route and sustainability screening

Use these hypothetical feed assays and screening factors:

| Parameter | Sulfide concentrate | Laterite ore |
| --- | ---: | ---: |
| Ni (wt%) | 1.80 | 1.50 |
| Fe (wt%) | 25.0 | 25.0 |
| S (wt%) | 30.0 | 0.20 |
| MgO (wt%) | 1.0 | 20.0 |
| SiO₂ (wt%) | 8.0 | 35.0 |
| Moisture (wt%) | 5.0 | 25.0 |
| Selected route for screening | Concentration + smelting/refining | HPAL + downstream recovery |
| Stage recoveries | 90%, then 95% | 92%, then 95% |
| Energy (GJ t⁻¹ feed) | 18 | 24 |
| Process water (m³ t⁻¹ feed) | 1.5 | 3.0 |
| Main reagent intensity (t t⁻¹ feed) | 0.10 | 0.35 acid |

These factors are deliberately simplified. The project must state that real route selection depends on mineralogy, impurity deportment, geotechnical/operating conditions and residue management, not grade alone.

## MT254 — X-ray Diffraction & Electron Microscopy

### MT254-P1 — Index an unknown powder pattern

Synthetic Cu Kα pattern for a candidate FCC aluminium-like cubic phase, with (lambda=1.5406\) Å:

| Reflection candidate | 2θ (°) | Relative intensity (a.u.) |
| --- | ---: | ---: |
| 111 | 38.469 | 100 |
| 200 | 44.716 | 47 |
| 220 | 65.090 | 22 |
| 311 | 78.220 | 24 |
| 222 | 82.427 | 8 |

The intensities are illustrative. Use systematic absences and consistency across multiple peaks; do not infer phase purity from this one pattern.

### MT254-P2 — Lattice parameter and peak-position uncertainty

Use the four indexed FCC peaks below. Wavelength is 1.5406 Å.

| hkl | 2θ (°) | Standard position uncertainty (°) |
| --- | ---: | ---: |
| 111 | 38.469 | 0.020 |
| 200 | 44.716 | 0.020 |
| 220 | 65.090 | 0.030 |
| 311 | 78.220 | 0.030 |

Use the uncertainty to discuss how a zero shift or specimen displacement could create correlated errors across the peak set.

### MT254-P3 — Multiphase XRD identification

Use this synthetic composite peak list for FCC Al-like matrix + diamond-cubic Si-like second phase:

| 2θ (°) | Relative intensity (a.u.) | Candidate reflection |
| ---: | ---: | --- |
| 28.442 | 35 | Si 111 |
| 38.469 | 100 | Al 111 |
| 44.716 | 46 | Al 200 |
| 47.302 | 18 | Si 220 |
| 56.122 | 14 | Si 311 |
| 65.090 | 22 | Al 220 |
| 69.129 | 10 | Si 400 |
| 78.220 | 24 | Al 311 |

Treat these assignments as the synthetic reference answer for the instructor. Student-facing work should receive the peak list without the last column.

### MT254-P4 — Peak broadening and coherent domain size

Use (K=0.90), Cu Kα (lambda=0.15406\) nm and the following widths:

| 2θ (°) | Observed FWHM (°) | Instrument standard FWHM (°) |
| ---: | ---: | ---: |
| 38.469 | 0.20 | 0.10 |
| 44.716 | 0.24 | 0.10 |
| 65.090 | 0.30 | 0.12 |

For this starter dataset, use Gaussian breadth subtraction (eta_s=\sqrt{\beta_o^2-\beta_i^2}), then convert the corrected breadth to radians before applying Scherrer. This is a model assumption, not a universal line-profile correction.

### MT254-P5 — SEM image and microanalysis interpretation

Use these synthetic text alternatives and EDS values if image files are not yet attached:

- **SE description:** a polished matrix with shallow pull-out at a second-phase particle boundary; edge contrast is stronger than the interior.
- **BSE description:** dispersed bright angular particles in a darker continuous matrix; treat the brighter particles as a higher-average-atomic-number candidate, not a confirmed phase.
- **EDS spot A (matrix), at%:** Al 92, Si 6, Mg 2.
- **EDS spot B (bright particle), at%:** Al 70, Fe 20, Si 10.
- **EDS caveat:** values are synthetic and uncorrected; learners must identify matrix/interaction-volume and standardisation limitations. Add licensed/created micrographs and alt text before image-based assignment.

### MT254-P6 — TEM precipitate and diffraction study

Use a synthetic calibrated SAED dataset with camera constant (L\lambda=10\) mm Å:

| Spot/ring radius R (mm) | Derived d-spacing (Å) |
| ---: | ---: |
| 2.50 | 4.00 |
| 3.54 | 2.82 |
| 4.33 | 2.31 |
| 5.00 | 2.00 |

Synthetic image description: bright-field image contains a fine dispersion of approximately 20–80 nm precipitate-like features; a dark-field image formed from one selected diffraction spot illuminates only a subset. Treat size and phase identity as provisional until multiple areas and diffraction conditions are checked.

## MT255 — Instrumental Methods of Analysis

### MT255-P1 — TGA/DSC thermal-event dataset

Use this synthetic trace for a 10 mg polymer sample heated in nitrogen at 10 °C min⁻¹:

| Temperature (°C) | TGA mass (%) | DSC heat flow (mW; endotherm positive) |
| ---: | ---: | ---: |
| 30 | 100.0 | 0.0 |
| 100 | 99.8 | 0.1 |
| 150 | 99.7 | 1.5 |
| 200 | 99.6 | 0.2 |
| 250 | 99.0 | -0.2 |
| 300 | 96.0 | -1.0 |
| 350 | 90.0 | 0.4 |
| 400 | 89.5 | 0.1 |
| 500 | 89.4 | 0.0 |
| 600 | 89.3 | 0.0 |

A baseline-corrected endothermic event area of 0.60 J is supplied for the first event. Use the tabulated mass curve to locate the main decomposition interval; do not infer a unique chemical mechanism from TGA/DSC alone.

### MT255-P3 — FTIR functional-group interpretation

Use these synthetic diagnostic bands for an unknown polymer spectrum:

| Wavenumber (cm⁻¹) | Appearance | Candidate interpretation |
| ---: | --- | --- |
| 3300 | broad | N–H stretching |
| 2920 | medium | aliphatic C–H stretching |
| 1635 | strong | amide I region |
| 1540 | strong | amide II region |
| 1240 | medium | C–N / amide III region |
| 1030 | medium | fingerprint-region vibration |

Reference candidates: polyethylene, polypropylene, nylon 6,6 and PET. The complete fingerprint region must be compared; these bands alone support, but do not uniquely prove, a nylon-family assignment.

### MT255-P5 — Surface chemistry and topography comparison

Use these synthetic summary data:

| Surface | XPS Al (at%) | XPS O (at%) | XPS C (at%) | AFM RMS roughness (nm) |
| --- | ---: | ---: | ---: | ---: |
| Cleaned | 66 | 24 | 10 | 4 |
| Oxidised | 48 | 45 | 7 | 18 |

Synthetic high-resolution peak positions: Al 2p = 74.2 eV; O 1s = 531.0 eV; Fe 2p = 710.8 eV. Treat assignments as candidates requiring charge referencing and chemical-state fitting; the table is not a reference spectrum.

## MT256 — Measurements and Control

### MT256-P2 — Pressure measurement arrangement

Design case: water line at 80 °C; nominal gauge pressure 250 kPa; expected operating range 0–500 kPa; occasional pulsation; pipe internal diameter 50 mm; transmitter available range 0–600 kPa; pressure tap locations are 10D downstream of a bend and 5D upstream of a control valve. Discuss whether the location is suitable, the need for impulse-line damping and the calibration range. Do not specify a safety rating without the process hazard data.

### MT256-P3 — Compare flow-measurement methods

Use water with (ho=1000\) kg m⁻³ in a 0.10 m pipe:

| Method | Geometry / coefficient | Differential pressure |
| --- | --- | ---: |
| Venturi | throat diameter 0.050 m; (C_d=0.98) | 12.0 kPa |
| Orifice | (eta=0.50); (C_d=0.62) | 20.0 kPa |
| Pitot-static | local velocity measurement | 500 Pa |

For Venturi/orifice, state the incompressible, steady-flow and installation assumptions. For Pitot, use (u=\sqrt{2\Delta P/\rho}) for the ideal estimate and discuss coefficient/calibration effects.

### MT256-P4 — Strain-gauge/load-cell calibration

Use a 10 kN load cell with 5 V excitation and nominal full-scale output 3 mV V⁻¹. Synthetic readings:

| Applied load (kN) | Increasing output (mV) | Decreasing output (mV) |
| ---: | ---: | ---: |
| 0 | 0.01 | 0.00 |
| 2 | 4.02 | 4.01 |
| 4 | 8.00 | 8.01 |
| 6 | 12.03 | 12.02 |
| 8 | 16.02 | 16.01 |
| 10 | 20.01 | 20.00 |

Correct zero offset before estimating sensitivity, nonlinearity, repeatability and hysteresis.

### MT256-P5 — Furnace-temperature feedback loop

Use a synthetic first-order temperature response to a setpoint step from 25 °C to 100 °C, with (	au=30\) s:

| Time (s) | Measured temperature (°C) |
| ---: | ---: |
| 0 | 25.0 |
| 10 | 46.3 |
| 20 | 61.5 |
| 30 | 72.4 |
| 40 | 80.3 |
| 60 | 89.9 |
| 90 | 96.3 |
| 120 | 98.6 |

Use the heater-output history from the instructor only if process gain is to be estimated. This table alone supports first-order response/settling analysis, not a full controller-tuning claim.

## Data-pack readiness

- The datasets above close several gaps identified in the cold-solve audit.
- MT252-P2 and MT252-P6 still require a cited Cu–Ni reference diagram or a versioned permitted thermodynamic database and experimental comparison table.
- Any image-based project must include a licensed/created image, meaningful alt text and a tabular/text alternative. Synthetic descriptions do not count as actual micrographs.
- Physical experiments require local SOPs, risk assessment, calibrated apparatus and instructor supervision. These synthetic datasets support analytical exercises only.
