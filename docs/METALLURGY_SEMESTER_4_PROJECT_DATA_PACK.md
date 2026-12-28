# Metallurgy Semester 4 — synthetic project data pack

**Status:** Internal project-data draft. Tables explicitly labelled synthetic are illustrative teaching data, not NITK laboratory measurements, certified reference values or plant data. External reference-derived and CALPHAD model data are separately attributed and must retain their evidence class.  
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

For the stated one-dimensional error-function solution, use `C0=0.20 wt% C`, `Cs=1.00 wt% C`, `D=1.0×10⁻¹¹ m² s⁻¹` and `t=3600 s`. The rounded values below are generated from `C(x,t)=C0+(Cs−C0)erfc[x/(2√(Dt))]`.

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


**Instructor validation — reference results, not part of the student handout:** solving the three component balances for the stated tie-triangle vertices gives:

| Bulk point | f_α | f_β | f_γ | Sum |
|---|---:|---:|---:|---:|
| B1 | 0.30 | 0.40 | 0.30 | 1.00 |
| B2 | 0.50 | 0.25 | 0.25 | 1.00 |
| B3 | 0.20 | 0.30 | 0.50 | 1.00 |

Each row reproduces the supplied A, B and C bulk mole fractions to the stated precision. Keep this validation table separate from the student-facing data. The isopleth's local liquidus minimum is a feature of the hypothetical vertical section; it is not, by itself, proof of a ternary invariant reaction.

**Synthetic vertical isopleth dataset (fixed B:C = 1:1):** the composition path varies A while B and C remain equal. These transition observations are hypothetical teaching data for plotting a vertical section; they are not a real ternary alloy assessment.

| Mole fraction x_A | Mole fraction x_B | Mole fraction x_C | Liquidus arrest (°C) | Solidus arrest (°C) |
| ---: | ---: | ---: | ---: | ---: |
| 0.20 | 0.40 | 0.40 | 1040 | 880 |
| 0.35 | 0.325 | 0.325 | 980 | 820 |
| 0.50 | 0.25 | 0.25 | 930 | 790 |
| 0.65 | 0.175 | 0.175 | 900 | 770 |
| 0.80 | 0.10 | 0.10 | 920 | 800 |

**Illustrative ternary invariant reaction:** at the hypothetical invariant point, use `L → α + β + γ`. Four phases coexist, so for a condensed ternary system at fixed pressure `F = C - P + 1 = 3 - 4 + 1 = 0`. The temperature and phase compositions are invariant for the selected equilibrium; the example is schematic and must not be attributed to a named alloy.

### MT252-P2 — Cu–Ni isomorphous solidification: reference-derived worked tie lines

Cu–Ni is a real isomorphous system with complete liquid/solid-solution miscibility. The Iowa State University MAT E 2150 lecture notes, *Phase Equilibria 2* (PDF page 65; the slide adapts the familiar Callister–Rethwisch teaching diagram), show a 35 wt% Ni equilibrium-cooling schematic. At cooling state c, the tie-line endpoints are liquid 32 wt% Ni and α 46 wt% Ni; at state d they are liquid 24 wt% Ni and α 43 wt% Ni. Source: [Iowa State lecture notes, Cu–Ni cooling sequence](https://faculty.sites.iastate.edu/tec/files/inline-files/L16%20-%20Phase%20Equilibria%202.pdf#page=65).

**Evidence boundary:** these are approximate, reference-derived teaching coordinates from a schematic lecture example, not raw experimental measurements or a newly assessed phase diagram. The source does not state the temperatures of states c and d. Do not invent temperatures, fit phase boundaries from these two tie lines, or present the data as a quantitative experimental evaluation. DoITPoMS's [Cu–Ni phase diagram](https://www.doitpoms.ac.uk/miclib/phase_diagrams.php?id=11) is useful for a teaching illustration only. Its own [disclaimer](https://www.doitpoms.ac.uk/miclib/terms.php) explicitly says its phase diagrams are educational resources and not primary scientific data. Do not use it as the quantitative experimental benchmark.

The ordinary lever rule applied to the wt% Ni endpoints gives **mass fractions**, not molar phase fractions:

| Cooling state | Bulk alloy (wt% Ni) | Liquid (wt% Ni) | α solid (wt% Ni) | Mass fraction α | Mass fraction liquid | Molar fraction α | Molar fraction liquid |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| c | 35 | 32 | 46 | 0.2143 | 0.7857 | 0.2162 | 0.7838 |
| d | 35 | 24 | 43 | 0.5789 | 0.4211 | 0.5827 | 0.4173 |

For state c, `f_alpha,m = (35-32)/(46-32) = 3/14`; for state d, `f_alpha,m = (35-24)/(43-24) = 11/19`. In each case `f_L,m = 1 - f_alpha,m`, and the mass-basis balance reproduces 35 wt% Ni.

Convert a phase composition from mass fraction `w_Ni` to mole fraction using `x_Ni = (w_Ni/M_Ni) / [(w_Ni/M_Ni) + (1-w_Ni)/M_Cu]`, with `M_Ni = 58.6934 g mol⁻¹` and `M_Cu = 63.546 g mol⁻¹`. Convert mass phase fractions to molar phase fractions with `y_alpha = (f_alpha,m/Mbar_alpha) / [(f_alpha,m/Mbar_alpha) + (f_L,m/Mbar_L)]`, where `Mbar_phi = (1-x_Ni,phi) M_Cu + x_Ni,phi M_Ni`.
The mole-basis results in the table are calculated from these expressions. Do not label the wt%-basis lever-rule values as molar fractions.

Bulk-composition conversion for the project alloys:

| Bulk composition | 20 wt% Ni | 35 wt% Ni | 40 wt% Ni | 60 wt% Ni |
| --- | ---: | ---: | ---: | ---: |
| Mole fraction x_Ni | 0.2130 | 0.3683 | 0.4192 | 0.6189 |

The 20, 40 and 60 wt% Ni experimental boundaries must be extracted from the primary sources identified below (Ananthasivan et al. 2009 and/or the experimental points in Turchanin et al. 2007). Record the temperature, whether each composition is wt% or mole fraction, the phase-boundary endpoint, the original figure/table, and the reported measurement or digitisation uncertainty. Do not substitute DoITPoMS or the Iowa State teaching schematic for primary experimental data.

### MT252-P2/P6 — Primary experimental phase-boundary sources and source-quality controls

The quantitative comparison must use traceable experimental literature, not a teaching diagram.

The 2009 Ananthasivan et al. paper provides useful provenance for the older experimental record: it identifies Feest and Doherty (1971), Schürmann and Schulz (1971), and Predel and Mohs (1971) as prior solidus/liquidus studies. It notes that Feest and Doherty had only a small number of phase-boundary points above 1573 K, and explains that the an Mey assessment used these three studies while discarding earlier measurements with larger undercooling-related uncertainty. This supports using the 2009 full-range spot-technique study as the primary benchmark once its numerical table/figure is obtained; it does not supply the missing numerical values in the accessible abstract. An independent provenance check is available in L. A. Dreval’, M. A. Turchanin and P. G. Agraval, “Thermodynamic assessment of the Cu–Fe–Ni system,” *Journal of Alloys and Compounds* 587 (2014), 533–543, DOI [10.1016/j.jallcom.2013.10.223](https://doi.org/10.1016/j.jallcom.2013.10.223). Its Cu–Ni section explicitly identifies the Ananthasivan et al. (2009) liquidus/solidus results as experimental data not incorporated in the three compared binary assessments, including an Mey (1992). Its Figure 2 plots those experimental symbols against the assessed Cu–Ni curves. This confirms that the 2009 dataset is an out-of-assessment experimental benchmark for the pinned an Mey model, rather than data already fitted into it. The available ResearchGate figure preview is low resolution; use the original paper/table or figure for numerical extraction.

1. **Primary full-range experimental benchmark:** K. Ananthasivan, S. Balakrishnan, I. Kaliappan, S. Anthonysamy, R. Pankajavalli and P. R. Vasudeva Rao, “Determination of solidus and liquidus in the system Cu–Ni by the spot technique,” *Journal of Alloys and Compounds* 468 (2009), 275–279, DOI [10.1016/j.jallcom.2007.12.075](https://doi.org/10.1016/j.jallcom.2007.12.075). The paper reports experimental solidus/liquidus measurements across the full composition range, with some Ni-rich solidus values also checked by DTA; the authors state a temperature-measurement uncertainty of ±2 K. The publisher abstract and method are accessible. The ResearchGate record explicitly reports that no full text is available there and directs readers to request it from the authors; the ScienceDirect record exposes only the abstract and selected section snippets. The full numerical data table was therefore not available in this review. Obtain the paper's tables/figures before claiming numerical agreement or extracting 20/40/60 wt% Ni values.
2. **Published compilation of experimental and calculated data:** M. A. Turchanin, P. G. Agraval and A. R. Abdulov, “Phase equilibria and thermodynamics of binary copper systems with 3d-metals. VI. Copper–nickel system,” *Powder Metallurgy and Metal Ceramics* 46 (2007), 467–477, DOI [10.1007/s11106-007-0073-x](https://doi.org/10.1007/s11106-007-0073-x). Figure 1 plots experimental liquidus/solidus points from four earlier sources [2–5] with calculated curves; Figure 2 enlarges the Cu-rich region. The full article text is accessible through a secondary mirror. A low-resolution ResearchGate preview of the Cu-rich figure segment is available at [the figure record](https://www.researchgate.net/figure/Experimental-and-calculated-liquidus-and-solidus-lines-of-the-Cu-Ni-phase-here-and_fig2_226984993); it spans only x_Ni≈0–0.30 and marks four source series [2–5] separately from the calculated solid lines. It can potentially support a carefully bounded check near 20 wt% Ni (x_Ni≈0.213), but it cannot cover 40 or 60 wt% Ni and is not high-resolution enough for defensible numerical digitisation with uncertainty. Obtain the original figure/PDF and trace the selected experimental series to its cited source before extracting values. The article states that the cited experimental studies used quenched-sample X-ray microanalysis and/or thermal analysis, and discusses a roughly 30 K difference in solidus values between older and newer sources. Preserve the distinction between plotted experimental symbols and calculated solid lines, and trace each plotted series back to its cited original study where possible.
3. **Teaching-only material:** the Iowa State 35 wt% Ni cooling example above is a worked schematic, not raw experimental data. DoITPoMS is also explicitly educational and disclaims use as a primary scientific source. Both may support teaching explanations, but neither should be the quantitative validation dataset.
4. **Excluded until corrected:** M. Rukmangathan and G. Vijayan, “Determination of solidus and liquidus in the binary system of copper-nickel,” *Journal of Manufacturing Engineering* 2008, Table 2, contains an internally impossible row at nominal 20.58 wt% Ni: reported solidus 1494 K exceeds reported liquidus 1454 K. The same table reports carbon in several alloys, reaching 0.2072 wt% at nominal 45.29 wt% Ni. Do not silently swap the temperatures or use this table as a clean benchmark; obtain an author correction or independently resolve the source data first. This 2008 paper is distinct from the 2009 Ananthasivan et al. article above.
5. **ORCHID literature-index contamination:** the released `literature/systems/CU-NI.json` includes six records (five phase-transition and one partial-enthalpy record) associated with DOI `10.1007/s11106-007-0013-9`. Publisher/index records identify that DOI as Turchanin et al., “V. Copper-cobalt system,” not the Cu–Ni “VI. Copper-nickel system.” The correct Cu–Ni paper is DOI `10.1007/s11106-007-0073-x`. Do not use those misattributed CU-NI literature records as Cu–Ni phase-boundary evidence unless their source mapping is corrected. This is separate from the pinned `CuNi-92Mey-LB.tdb` assessment and its published model diagram.

**Current evidence gap:** the 2009 primary article's numerical table and/or a digitizable full-range experimental figure must be obtained. Until then, the ORCHID output remains a model-to-model comparison only; the 20/40/60 wt% experimental boundary values are not yet established.

### MT252-P6 — Version-pinned Cu–Ni CALPHAD model reference

A version-pinned, openly attributed Cu–Ni assessment and its published calculated phase-boundary data are now available. This closes the database-discovery and checksum gates, and supplies a model cross-check; it does **not** replace an independently executed reproduction or an experimental comparison.

- **TDB assessment file:** [`CuNi-92Mey-LB.tdb`, ORCHID `v2026.10` tag](https://github.com/orchid-calphad/orchid-project.org/blob/v2026.10/data/databases/sgte-binary/CuNi-92Mey-LB.tdb).
- **TDB SHA-256:** `7e52adda858e302168ae26b5abfe17f4726ccbfaaff0880abcad5b38e3f559e1`; the tagged file header identifies S. an Mey (1992).
- **DOI metadata note:** the published JSON's `original_source` field retains the an Mey (1992) citation but has a null DOI; the publisher record verifies DOI `10.1016/0364-5916(92)90022-p`.
- **Published model output:** [ORCHID-Diagrams `v2026.10.1` JSON](https://github.com/orchid-calphad/orchid-data/blob/v2026.10.1/phase-diagrams/sgte/CuNi-92Mey-LB.json).
- **Calculation engine recorded in the JSON:** pycalphad 0.11.2; status `ok`; temperature extent 300–2500 K; the stable labels are FCC_A1, LIQUID and FCC_A1+LIQUID. The file declares BCC_A2, FCC_A1, HCP_A3 and LIQUID in the candidate phase registry.
- **Attribution/licence:** ORCHID's `v2026.10.1` [LICENSES.md](https://github.com/orchid-calphad/orchid-data/blob/v2026.10.1/LICENSES.md) and [NOTICE.md](https://github.com/orchid-calphad/orchid-data/blob/v2026.10.1/NOTICE.md) identify the SGTE binary collection as CC BY 4.0 and require citation of both B. Hallstedt (2025) and the original assessment. Cite S. an Mey, “Thermodynamic re-evaluation of the Cu–Ni system,” *CALPHAD* 16 (1992), 255–260, DOI [10.1016/0364-5916(92)90022-p](https://doi.org/10.1016/0364-5916(92)90022-p), and B. Hallstedt, “The SGTE collection of binary datasets,” *CALPHAD* 89 (2025), 102833, DOI [10.1016/j.calphad.2025.102833](https://doi.org/10.1016/j.calphad.2025.102833). Cite ORCHID-Diagrams v2026.10.1, DOI [10.5281/zenodo.24909113](https://doi.org/10.5281/zenodo.24909113), and the umbrella dataset, DOI [10.5281/zenodo.24909111](https://doi.org/10.5281/zenodo.24909111).

The following liquidus/solidus temperatures were interpolated from the two phase-boundary arrays in that pinned JSON. The TDB composition variable is mole fraction x_Ni; bulk wt% values were converted using the atomic masses in the TDB header (Ni 58.69 and Cu 63.546 g mol⁻¹) before interpolation. Temperatures are reported in °C after converting the stored kelvin values.

| Bulk composition | x_Ni | Model liquidus (°C) | Model solidus (°C) |
| --- | ---: | ---: | ---: |
| 20 wt% Ni | 0.213023 | 1200.50 | 1164.08 |
| 35 wt% Ni | 0.368294 | 1266.94 | 1216.71 |
| 40 wt% Ni | 0.419221 | 1285.43 | 1233.87 |
| 60 wt% Ni | 0.618918 | 1347.07 | 1305.74 |

**Interpolation and cross-check:** linear interpolation of the JSON's liquid and FCC_A1 boundary arrays as functions of x_Ni, independently for the liquidus and solidus branches; no fit was made to the lecture-note tie-line examples. The JSON stores the same boundary traversal from opposite ends in two region entries. Interpolating both traversals independently agrees to within 0.0033 °C in liquidus temperature; the solidus interpolation is identical at the stored precision at the four listed compositions. The coarse 0.01-composition/10 K phase grid also shows FCC_A1 below, FCC_A1+LIQUID within, and LIQUID above the boundary interval at sampled x_Ni≈0.21, 0.42 and 0.62. These are internal consistency checks on the published file, not independent equilibrium calculations.

**Pinned calculation protocol:** the matching ORCHID project source tag `v2026.10` includes [`compute_binary_diagrams.py`](https://github.com/orchid-calphad/orchid-project.org/blob/v2026.10/tools/compute_binary_diagrams.py), which uses pycalphad `BinaryStrategy`, the TDB's parsed phase list, `X_NI = (0, 1, 0.02)`, `T = (300, 2500, 10 K)`, `P = 101325 Pa` and `N = 1`. The companion [`add_phase_grid.py`](https://github.com/orchid-calphad/orchid-project.org/blob/v2026.10/tools/add_phase_grid.py) builds the published stable-phase grid with `x_step = 0.01`, `T_step = 10 K`, the same pressure and `N`. The scripts rely on pycalphad's default numerical solver settings; no additional solver tolerances are declared in these source files. The JSON metadata alone does not expose pressure, but the pinned generator source does.

The published JSON is an existing pycalphad-derived model result, not an independent run performed for this project. A project reproduction should execute the pinned source protocol (or a clearly documented equivalent), record any deviations and verify the result independently.

**Use and limitations:** treat these temperatures as CALPHAD model predictions, not measured values. Compare them with separately extracted primary experimental values from Ananthasivan et al. (2009) and/or the experimental points in Turchanin et al. (2007), and report the difference, composition basis, reported measurement/digitisation uncertainty, database/phase-selection sensitivity and any assumptions. DoITPoMS remains a teaching visual only. The synthetic eutectic and ternary datasets elsewhere in this pack remain hypothetical and must never be described as Cu–Ni data.

## MT253 — Principles of Extractive Metallurgy

### MT253-P3 — Copper matte smelting and converting balance

Use the following fully specified, deliberately idealised teaching balance. It is a synthetic elemental balance, not a plant operating model or a claim about a particular smelter.

**Feed inventory** (1000 kg total):

| Feed component | Mass (kg) |
| --- | ---: |
| Cu | 250.0 |
| Fe | 250.0 |
| S | 300.0 |
| Inert gangue | 200.0 |
| **Total** | **1000.0** |

**Partition and reaction assumptions**

- 95% of feed Cu reports to matte; the remaining 5% is carried to slag as a Cu-equivalent entrained loss. No Cu is oxidised in this first-pass balance.
- 90% of feed Fe is oxidised to FeO; the remaining Fe reports to matte.
- 95% of feed S is oxidised to SO₂; the remaining S reports to matte.
- All generated FeO reacts with added silica according to `2FeO + SiO₂ → Fe₂SiO₄`. Add only the stoichiometric silica required by this reaction.
- All inert gangue reports to slag. No other flux, moisture, volatile, recycle or dust stream is included.
- Supply oxygen in dry air. For the simplified gas balance, use `N₂/O₂ = 3.76` on a molar basis; nitrogen leaves with the SO₂ as an inert off-gas carrier.
- Use `M(Fe)=55.845`, `M(S)=32.065`, `M(O)=15.999`, `M(Si)=28.085` and `M(N)=14.007 kg kmol⁻¹`. Retain unrounded values during calculation.

**Instructor validation — reference results, not part of the student handout (rounded for reporting)**

| Quantity | Result |
| --- | ---: |
| Cu to matte | 237.50 kg |
| Cu-equivalent loss to slag | 12.50 kg |
| Fe oxidised | 225.00 kg |
| Fe remaining in matte | 25.00 kg |
| FeO formed | 289.46 kg |
| S oxidised | 285.00 kg |
| S remaining in matte | 15.00 kg |
| SO₂ formed | 569.40 kg |
| Stoichiometric SiO₂ flux | 121.04 kg |
| O₂ required for Fe and S oxidation | 348.86 kg |
| N₂ entering with dry air (`3.76 mol N₂/mol O₂`) | 1148.41 kg |
| Matte stream (Cu + unoxidised Fe + unoxidised S) | 277.50 kg |
| Slag stream (Fe₂SiO₄ + gangue + Cu-equivalent loss) | 623.00 kg |
| Off-gas stream (SO₂ + N₂) | 1717.81 kg |

**Closure check:** inputs = 1000.00 kg feed + 121.04 kg SiO₂ + 348.86 kg O₂ + 1148.41 kg N₂ = **2618.31 kg**. Outputs = 277.50 kg matte + 623.00 kg slag + 569.40 kg SO₂ + 1148.41 kg N₂ = **2618.31 kg** (rounding difference below 0.01 kg). The element balances close under the stated assumptions.

The Cu-equivalent slag loss is 12.50 kg, or 5.00% of feed Cu. It is an imposed partition, not a mineralogical prediction. The model deliberately omits Cu-bearing mineral speciation, Fe/S mineral associations, dust/recycle, minor elements, slag non-ideality and furnace kinetics. Do not use it for plant design or emissions permitting.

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

For this starter dataset, use Gaussian breadth subtraction `βs=√(βo²−βi²)`, then convert the corrected breadth to radians before applying Scherrer. This is a model assumption, not a universal line-profile correction.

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

Synthetic high-resolution peak positions from the same analysed surface regions: Al 2p = 74.2 eV; O 1s = 531.0 eV; C 1s = 284.8 eV. These elements are all present in the corresponding XPS survey table. Treat assignments as candidates requiring charge referencing, background selection and chemical-state fitting; the values are synthetic peak-position cues, not reference spectra.

**MT255-P5 XPS consistency and fitting guardrails (synthetic case):** The survey rows each sum to 100 at.%: cleaned `66+24+10=100`; oxidised `48+45+7=100`. The supplied high-resolution cues (`Al 2p 74.2 eV`, `O 1s 531.0 eV`, `C 1s 284.8 eV`) refer only to elements present in both survey rows. No Fe is reported, so do not add an Fe 2p component. The survey `O/Al` ratios are 0.364 (cleaned) and 0.938 (oxidised), a 2.58-fold increase; this is an oxygen-enrichment trend, not proof of stoichiometric `Al₂O₃` (`O/Al=1.50`). These are peak-position cues only, not full high-resolution spectra or a fitted component model. Do not infer oxidation-state fractions, FWHM, peak areas, satellite structure or a unique oxide/hydroxide species from them. Any fit must document energy calibration and charge-reference choice, background, line shape, FWHM, component constraints and reference data. The C 1s value at 284.8 eV may be used as an adventitious-hydrocarbon reference only when justified; it is not an automatic correction for differential charging. See the NIST XPS Database and Caltech practical XPS fitting/charge-referencing guides.

### MT255-P6 — Multi-material reverse-engineering case set

All cues below are **synthetic teaching evidence**. They are deliberately sufficient to practise method selection and evidence integration, but they do not identify a unique commercial grade or certify product performance.

| Case | Synthetic evidence cue | Suitable primary methods | Required limitation statement |
|---|---|---|---|
| M1 — Unknown metallic component | A bulk digest is supplied with a validated AAS calibration; the student must convert solution concentration back to the original mass basis. A powder pattern contains several candidate reflections, and a polished cross-section is available for imaging. | AAS for bulk element concentration; XRD for crystalline phases; SEM/BSE and EDS for morphology/compositional contrast; XPS only if surface oxidation/chemical state is part of the question. | AAS result depends on complete digestion and matrix control; EDS is local and semi-quantitative unless standards/method are validated; a few XRD peaks do not prove grade or phase purity. |
| P2 — Polymer housing or coating | The supplied FTIR bands include a broad N–H region and strong amide I/II candidates; the thermal trace includes an illustrative thermal event and a later mass-loss interval; do not assign a glass-transition temperature without a clearly resolved, calibrated baseline step. | FTIR for polymer-family evidence; DSC for thermal transitions; TGA for mass-loss/stability. | These cues support a polyamide-family candidate but do not uniquely identify nylon grade, additives or processing history. |
| C3 — Oxide ceramic component | Synthetic XRD reflections are consistent with an alumina/zirconia phase mixture; SEM/EDS maps show Al, Zr and O in different regions. | XRD for crystalline phase identification; SEM/BSE and EDS for morphology and elemental distribution; EPMA/WDS if quantitative microanalysis or line overlap requires it. | EDS elemental composition alone cannot distinguish zirconia polymorphs or establish crystal structure; use diffraction and reference data. |
| C4 — Fibre-reinforced composite | A polished cross-section shows fibres embedded in a polymer matrix; FTIR has candidate matrix bands; TGA leaves a substantial non-volatile residue. | SEM for fibre architecture, interfaces and defects; FTIR for matrix-family evidence; TGA for mass fractions only when residue chemistry and atmosphere are understood. | TGA residue is not automatically fibre volume fraction; distinguish glass/mineral reinforcement, char, fillers and inorganic ash. Sampling must cover representative fibre/matrix regions. |
| B5 — Ti-alloy biomedical component | The component is described as a Ti-based implant material. Synthetic XPS survey/high-resolution cues indicate a Ti/O-rich passive surface with adventitious carbon; an AFM map is supplied for nanoscale roughness. | Bulk alloy assay by validated elemental method; XRD for phases where required; XPS for surface chemistry; AFM for topography/roughness; SEM for surface defects and morphology. | Surface oxide chemistry and roughness do not establish biocompatibility, corrosion performance or clinical suitability. Those claims require separately validated tests and applicable standards. |

### M1 — Unknown metallic component: numerical evidence

**AAS calibration for chromium** (absorbance is dimensionless; concentration is in mg L⁻¹):

| Standard concentration (mg L⁻¹) | Absorbance |
| ---: | ---: |
| 0 | 0.003 |
| 5 | 0.065 |
| 10 | 0.128 |
| 15 | 0.190 |
| 20 | 0.253 |

The least-squares line is approximately `A=0.0125c+0.0028`. The unknown digest aliquot gives `A=0.253`. The original alloy sample mass is `0.500 g`; it is digested and made to `100.0 mL`. A `10.0 mL` aliquot is diluted to `50.0 mL`. Calculate the chromium concentration in the diluted aliquot, undo the dilution, and report the original mass fraction. Under the stated assumptions, the rounded result is about `2.00 wt% Cr` (`20,000 mg kg⁻¹`). Assume complete digestion and no analyte loss only for this synthetic exercise.

**XRD and local EDS cues:** using Cu Kα radiation (`λ=1.5406 Å`), candidate powder peaks occur at `2θ=44.7°, 65.0° and 82.3°`; these are consistent with a BCC α-Fe-type phase but do not establish a unique alloy grade. Synthetic SEM/EDS point results (normalised mass%, not certified values) are:

| Region | Fe (mass%) | Cr (mass%) | Mn (mass%) |
|---|---:|---:|---:|
| Matrix-rich point | 94.5 | 3.5 | 2.0 |
| Cr-enriched point | 91.0 | 7.0 | 2.0 |

The local EDS values need not equal the bulk AAS result because the methods sample different volumes and the synthetic points represent local regions.

### P2 — Polymer housing or coating: numerical evidence

**FTIR candidate bands** (cm⁻¹): 3290 (N–H stretch), 2930 (C–H stretch), 1635 (amide I candidate), 1535 (amide II candidate) and 1260 (amide III candidate). Treat the combined pattern as polyamide-family evidence, not a unique grade identification.

**Thermal programme:** nitrogen atmosphere, heating rate `10 °C min⁻¹`. The DSC trace has a broad endothermic feature with onset near `214 °C` and maximum near `222 °C`; a glass-transition baseline step is not resolved in this synthetic trace, so do not report a Tg. TGA mass remaining is:

| Temperature (°C) | 25 | 150 | 250 | 350 | 450 | 600 |
|---|---:|---:|---:|---:|---:|---:|
| Mass remaining (%) | 100 | 99 | 97 | 82 | 24 | 8 |

### C3 — Oxide ceramic component: numerical evidence

Synthetic Cu Kα powder peaks (2θ, degrees) include `25.6, 35.1, 37.8, 43.3, 52.6, 57.5 and 66.5` (candidate α-Al₂O₃ reflections) and `28.2, 31.5, 34.2 and 50.2` (candidate monoclinic-ZrO₂ reflections). Treat these as indexing candidates; quantitative phase fractions require an appropriate full-pattern method and reference data.

Synthetic EDS region summaries (normalised atomic%, with oxygen quantification treated cautiously):

| Region | Al (at.%) | Zr (at.%) | O (at.%) |
|---|---:|---:|---:|
| Alumina-rich region | 45 | 15 | 40 |
| Zirconia-rich region | 27 | 25 | 48 |

EDS supports elemental partitioning but cannot alone determine zirconia polymorph or prove crystal structure.

### C4 — Fibre-reinforced composite: numerical evidence

A synthetic segmentation summary (not an attached micrograph) reports 20 measured fibre cross-sections, mean apparent diameter `7.5 μm`, range `6.8–8.2 μm`, and segmented area fractions of 54% fibre, 43% matrix and 3% void. A two-dimensional area fraction estimates volume fraction only under representative stereological sampling and suitable section orientation.

Candidate matrix FTIR bands are `1725, 1240 and 1030 cm⁻¹` (carbonyl and C–O/C–O–C candidates). In separate synthetic TGA runs, the residue at `700 °C` is 61% under nitrogen and 56% after an air run. Do not equate either residue directly with fibre volume fraction: char, fillers, glass/mineral reinforcement and oxidation atmosphere affect the result.

### B5 — Ti-alloy biomedical component: numerical evidence

Synthetic XPS survey composition (atomic%):

| Element | Ti | O | C | Al | V |
|---|---:|---:|---:|---:|---:|
| Surface atomic fraction (at.%) | 22 | 50 | 20 | 5 | 3 |

Candidate high-resolution Ti 2p features occur near `458.5 eV` (oxidised Ti⁴⁺-like state) and `454.0 eV` (metallic Ti-like state). Confirm charge referencing, background and fitting constraints before assigning chemical states.

Synthetic AFM summary: scan area `5 μm × 5 μm`, image grid `512 × 512 pixels`, `Ra=8.5 nm` and `Rq=11.2 nm` for one region; a second region gives `Ra=10.7 nm` and `Rq=14.0 nm`. These values describe the supplied synthetic summary only and do not establish implant performance.

**Image-asset boundary:** this data pack contains numerical summaries and text cues only; it does not include actual SEM, AFM or other micrograph/height-map files. Do not present the summaries as images or assign image-interpretation marks until licensed/original image assets, meaningful alt text and an accessible text/table alternative are supplied.

For every case, learners must record the exact question, specimen location and preparation, instrument conditions, calibration/reference source, uncertainty, artefacts, and whether the result is screening evidence or confirmation. Do not invent reference spectra, phase cards, certified values or clinical claims. Where a real reference is needed, cite its source and version in the report.

## MT256 — Measurements and Control

### MT256-P1 — Temperature-sensor calibration data

All readings below are synthetic. The reference thermometer is assumed traceable over 50–200 °C; the indication readings are three repeats on increasing and decreasing temperature runs.

| Reference (°C) | Increasing run readings (°C) | Decreasing run readings (°C) |
| ---: | --- | --- |
| 50 | 50.7, 50.8, 50.7 | 50.5, 50.6, 50.5 |
| 100 | 100.8, 100.9, 100.8 | 100.6, 100.7, 100.6 |
| 150 | 151.1, 151.2, 151.1 | 150.8, 150.9, 150.8 |
| 200 | 201.4, 201.5, 201.4 | 201.1, 201.2, 201.1 |

Calculate the increasing-run calibration by ordinary least squares, inspect residuals, estimate repeatability from the within-level readings and estimate hysteresis from the difference between increasing/decreasing run means at each reference point. Do not combine hysteresis with repeatability as if they were the same error source.

**Instructor validation — reference results, not part of the student handout:** the increasing-run means are 50.733, 100.833, 151.133 and 201.433 °C. Ordinary least squares gives approximately `T_indicated=1.0048 T_reference+0.4333 °C`. The residuals at the four reference points are +0.06, −0.08, −0.02 and +0.04 °C. The within-level sample standard deviation is approximately 0.0577 °C at each level for these triplicates. The increasing-minus-decreasing mean differences are 0.20, 0.20, 0.30 and 0.30 °C; the maximum observed hysteresis is 0.30 °C. These are calculations from the synthetic table, not a claim of traceable instrument performance.

**High-temperature Type K extension (published reference plus synthetic measurement):** use a Type K thermocouple with `0 °C` reference junction. NIST Monograph 175, Table 7.3.3, gives `E_ref=41.2756 mV` and local `S=38.981 μV °C⁻¹` at `1000 °C`. For this exercise, the synthetic measured emf is `41.2000 mV`.

- Local emf deviation: `ΔE=41.2000−41.2756=−0.0756 mV=−75.6 μV`.
- Local temperature estimate: `ΔT≈ΔE/S=−75.6/38.981=−1.94 °C`, giving approximately `998.1 °C`. Use the NIST inverse reference function for the exact conversion.
- ASTM E230/E230M-23a Table 1 lists Type K/Type N initial standard tolerance over `0–1260 °C` as the greater of `±2.2 °C` or `±0.75 %` of temperature; at `1000 °C` this is `±7.5 °C`. The special tolerance is the greater of `±1.1 °C` or `±0.4 %`, which is `±4.0 °C` at `1000 °C`.
- The `1.94 °C` local deviation is inside both initial tolerance bands, but this does **not** certify a used probe. The table tolerances apply to new, essentially homogeneous wire under the stated conditions; use can change thermoelectric behaviour. Check the actual wire grade, size, sheath/construction, Table 6 recommended upper-temperature limit, reference-junction compensation and the individual probe's calibration certificate. Do not infer in-service accuracy from the initial-wire tolerance.


### MT256-P2 — Pressure measurement arrangement

Design case: water line at 80 °C; nominal gauge pressure 250 kPa; expected operating range 0–500 kPa; occasional pulsation; pipe internal diameter 50 mm; transmitter available range 0–600 kPa; pressure tap locations are 10D downstream of a bend and 5D upstream of a control valve. Discuss whether the location is suitable, the need for impulse-line damping and the calibration range. Do not specify a safety rating without the process hazard data.

### MT256-P3 — Compare flow-measurement methods

Use water with `ρ=1000 kg m⁻³` in a 0.10 m pipe:

| Method | Geometry / coefficient | Differential pressure |
| --- | --- | ---: |
| Venturi | throat diameter 0.050 m; (C_d=0.98) | 8.0 kPa |
| Orifice | (eta=0.50); (C_d=0.62) | 20.0 kPa |
| Pitot-static | local velocity measurement | 500 Pa |

For Venturi/orifice, state the incompressible, steady-flow and installation assumptions. For Pitot, use `u=√(2ΔP/ρ)` for the ideal estimate and discuss coefficient/calibration effects.

**Instructor validation — reference results, not part of the student handout:** with `D₁=0.10 m`, `D₂=0.050 m`, `β=0.50` and `ρ=1000 kg m⁻³`, the Venturi estimate is `Q≈7.949 L s⁻¹`; the orifice estimate is `Q≈7.952 L s⁻¹`. The ideal Pitot estimate is `u=1.000 m s⁻¹`, corresponding to `Q≈7.854 L s⁻¹` over the 0.10 m pipe area. The three estimates are consistent to about 1.3%; real Pitot coefficients, velocity profile and installation corrections must be considered before treating them as equivalent measurements.


**Quantity-meter totaliser:** a positive-displacement meter/totaliser produces 100 calibrated pulses per litre. During a 60.0 s interval, the counter records 125,000 pulses. Calculate the accumulated volume and average volumetric flow; state that pulse factor and meter calibration must be valid for the fluid and operating range.

### MT256-P4 — Strain-gauge/load-cell calibration

Use a 10 kN load cell with 5 V excitation and nominal full-scale output 3 mV V⁻¹. Synthetic readings:

| Applied load (kN) | Increasing output (mV) | Decreasing output (mV) |
| ---: | ---: | ---: |
| 0 | 0.01 | 0.00 |
| 2 | 3.02 | 3.01 |
| 4 | 6.00 | 6.01 |
| 6 | 9.03 | 9.02 |
| 8 | 12.02 | 12.01 |
| 10 | 15.01 | 15.00 |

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

### MT256-P6 — Second-order response, sensor selection and fault isolation

**Second-order unit-step response (synthetic):** use damping ratio `ζ=0.50`, natural frequency `ω_n=10 rad s⁻¹`, unit steady-state gain and zero initial conditions. The damped natural frequency is `ω_d=ω_n√(1-ζ²)=8.660 rad s⁻¹`; theoretical percent overshoot is approximately 16.3%; the 2% settling-time estimate is `4/(ζω_n)=0.80 s`.

| Time (s) | Normalised output |
| ---: | ---: |
| 0.000 | 0.0000 |
| 0.100 | 0.3403 |
| 0.200 | 0.8494 |
| 0.300 | 1.1244 |
| 0.363 | 1.1630 |
| 0.400 | 1.1531 |
| 0.500 | 1.0746 |
| 0.600 | 1.0023 |
| 0.800 | 0.9790 |
| 1.000 | 1.0022 |
| 1.200 | 1.0026 |
| 1.500 | 0.9994 |
| 2.000 | 1.0000 |

These are generated model values, not measurements. Use them to fit/check a second-order model and discuss sampling resolution around the peak and settling band.

**Acceleration and humidity sensor-selection scenarios (synthetic design prompts):**

| Measurand | Operating question | Candidate method | Main limitation to address |
|---|---|---|---|
| Machine vibration acceleration | Dynamic vibration over a specified frequency band | Piezoelectric accelerometer | Requires suitable mounting, charge conditioning and calibration; not a static-acceleration sensor |
| Tilt/static acceleration | Low-frequency or gravity-referenced acceleration | Capacitive MEMS accelerometer | Bias, cross-axis sensitivity, temperature drift and orientation calibration |
| Process-gas relative humidity | Continuous humidity trend in a conditioned gas sample | Capacitive or resistive humidity sensor | Temperature compensation, contamination, condensation and upper operating-temperature limit |
| Reference humidity | Verification of a process sensor | Chilled-mirror dew-point instrument or calibrated psychrometer | Sampling/conditioning and reference-temperature control |

**P&ID fault-isolation case (synthetic):** a furnace loop uses a thermowell RTD, a temperature transmitter configured for 0–800 °C and a control-room indication. A calibrated portable reference reads 750 °C; the local transmitter display reads 748 °C; measured loop current is 18.96 mA; the control-room display reads 704 °C; and the heater output is near its upper limit. For a linear 4–20 mA, 0–800 °C range, 18.96 mA corresponds to 748 °C. The evidence therefore points first to signal scaling/analog-input configuration or display conversion downstream of the transmitter, not immediate RTD replacement. Trace the P&ID, verify the loop current and configured range using approved test equipment, inspect the controller's PV scaling and document the safe corrective/proof test. The high-high trip remains an independent protection function and must not be bypassed.

**Software evidence:** the MATLAB response script is provided in Lesson 6. The LabVIEW assignment requires a VI with a simulated or approved DAQ input, calibration scaling, display/trend, timestamped logging and out-of-range indication. If the institution cannot provide licensed MATLAB/LabVIEW access, record the unmet course outcome and obtain formal approval for an alternative; do not claim tool equivalence by assumption.

## Data-pack readiness

- The datasets above close several gaps identified in the cold-solve audit.
- MT252-P2 and MT252-P6 still require a cited Cu–Ni reference diagram or a versioned permitted thermodynamic database and experimental comparison table.
- Any image-based project must include a licensed/created image, meaningful alt text and a tabular/text alternative. Synthetic descriptions do not count as actual micrographs.
- Physical experiments require local SOPs, risk assessment, calibrated apparatus and instructor supervision. These synthetic datasets support analytical exercises only.
