import type { TopicSource } from "../../mt203/types";

/**
 * MT203 — Topic 4: Molecular Weight & Distribution
 * Source: Module 1 §3 + supplement. 32 questions, numerically heavy.
 */
const T4: TopicSource = {
  id: "t4",
  module: "m1",
  title: "Molecular Weight & Distribution",
  subtitle: "Topic 4 · Mn, Mw, Mz, PDI, Carothers, and how each technique sees MW",
  subs: [
    { id: "T4.1", title: "Why polymer MW is an average" },
    { id: "T4.2", title: "Mn, Mw, Mz, Mv and PDI" },
    { id: "T4.3", title: "Techniques: osmometry, scattering, viscometry, GPC" },
    { id: "T4.4", title: "Carothers & stoichiometric imbalance" },
    { id: "T4.5", title: "Sensitivity of each average" },
  ],
  questions: [
    {
      id: "t4-01",
      type: "concept",
      diff: 2,
      text: "A GPC trace of a polystyrene sample made by free-radical polymerization shows a broad peak rather than a single sharp line. A student suspects a faulty instrument because one polymer should have one molecular weight. Which statement best explains the broad peak?",
      options: [
        {
          label: "a",
          text: "The column calibration drifted during the run, which smears one true molecular weight into a broad peak on the chromatogram.",
        },
        {
          label: "b",
          text: "Residual monomer and solvent in the sample add a second population of chains of equal length that broadens the peak.",
        },
        {
          label: "c",
          text: "Chains of identical length still elute at different times because their coil shapes differ, so the spread reflects branching rather than length.",
        },
        {
          label: "d",
          text: "Initiation, growth and termination are random events, so chains of many lengths form and the sample is described by averages.",
        }
      ],
      answer: "d",
      why: "Radical initiation, propagation and termination happen at random for each chain, so a sample contains chains of many different lengths. A broad GPC peak is therefore the real molecular weight distribution, and Mn, Mw and Mz describe it.",
      concept: "MWD: Mn < Mv < Mw < Mz",
      tags: ["revision"],
      distractors: {
        a: "Calibration drift shifts retention times but does not create breadth; the broad peak reflects a real distribution of chain lengths in the sample.",
        b: "Residual monomer and solvent are small molecules that elute as separate late peaks; they are not chains of equal length and do not broaden the polymer peak.",
        c: "GPC separates by hydrodynamic volume, which for a given polymer tracks chain length; the spread is mainly due to different chain lengths, not shape.",
      },
      misconceptions: {
        a: {
          tag: "blames-instrument-calibration",
          kind: "observation",
        },
        b: {
          tag: "impurities-cause-broad-peak",
          kind: "observation",
        },
        c: {
          tag: "spread-from-coil-shape-not-length",
          kind: "conceptual",
        },
      },
      qsLevel: 2,
      rev: 2,
    },
    {
      id: "t4-02",
      type: "numerical",
      diff: 3,
      text: "A PS sample contains 1 chain of MW 20,000 g/mol and 3 chains of MW 10,000 g/mol. Its $M_n$, $M_w$ and PDI are:",
      options: [
        { label: "a", text: "Mn = 14,000; Mw = 12,500; PDI = 0.89" },
        { label: "b", text: "Mn = 12,500; Mw = 14,000; PDI = 1.12" },
        { label: "c", text: "Mn = 12,500; Mw = 16,000; PDI = 1.28" },
        { label: "d", text: "Mn = 15,000; Mw = 15,000; PDI = 1.00" }
      ],
      answer: "b",
      why: "$M_n = \\frac{1(20000)+3(10000)}{4} = \\frac{50000}{4} = \\mathbf{12{,}500}$. $M_w = \\frac{1(20000)^2+3(10000)^2}{1(20000)+3(10000)} = \\frac{7\\times10^8}{5\\times10^4} = \\mathbf{14{,}000}$. PDI $= 14000/12500 = \\mathbf{1.12}$.",
      distractors: {
        a: "Mn and Mw swapped — Mn is the number-average (linear in Mi), Mw is weight-weighted.",
        c: "Mw would be 16,000 only if the heavy chain counted twice.",
      },
      concept: "$M_n=\\sum N_iM_i/\\sum N_i$ · $M_w=\\sum N_iM_i^2/\\sum N_iM_i$",
      tags: ["numeric", "formula"],
    },
    {
      id: "t4-03",
      type: "recall",
      diff: 1,
      text: "Which average molecular weight is obtained from membrane osmometry?",
      options: [
        { label: "a", text: "Mz (z average)" },
        { label: "b", text: "Mv (viscosity average)" },
        { label: "c", text: "Mw (weight average)" },
        { label: "d", text: "Mn (number average)" }
      ],
      answer: "d",
      why: "Osmometry measures a **colligative** property (number of particles) → $M_n$. Light scattering → $M_w$; ultracentrifugation (equilibrium) → $M_z$; viscometry → $M_v$.",
      tags: ["revision"],
    },
    {
      id: "t4-04",
      type: "match",
      diff: 2,
      text: "Match each technique with the average it yields.",
      tableRows: [
        ["1", "Membrane osmometry", "", "(i) Mw"],
        ["2", "Light scattering (Zimm)", "", "(i) Mw"],
        ["3", "Ultracentrifugation (sedimentation equilibrium; local curvature analysis)", "", "(ii) Mz"],
        ["4", "Solution viscometry", "", "(iv) Mv"],
      ],
      options: [
        { label: "a", text: "1-i, 2-iii, 3-iv, 4-ii" },
        { label: "b", text: "1-iii, 2-ii, 3-i, 4-iv" },
        { label: "c", text: "1-iii, 2-i, 3-ii, 4-iv" },
        { label: "d", text: "1-iv, 2-iii, 3-ii, 4-i" }
      ],
      answer: "c",
      why: "Membrane osmometry is colligative and gives Mn. Static light scattering (Zimm analysis) gives Mw. In sedimentation equilibrium, the local concentration-profile slope gives a local weight-average value, while curvature relative to the slope gives the local z-average moment; the question specifies the latter analysis. Solution viscometry gives viscosity-average Mv.",
      tags: ["revision"],
    },
    {
      id: "t4-05",
      type: "concept",
      diff: 3,
      text: "A supplier reports a polydispersity index of exactly 1.00 for a polymer sample, calculated as $M_w/M_n$ from GPC. Which conclusion does this value support?",
      options: [
        {
          label: "a",
          text: "All chains in the sample have the same molar mass, an ideal that real synthetic polymers only approach.",
        },
        {
          label: "b",
          text: "The polymer was made by step-growth near full conversion, where the Flory distribution narrows toward one.",
        },
        {
          label: "c",
          text: "The number-average molar mass equals the monomer molar mass, so the sample is unreacted monomer.",
        },
        {
          label: "d",
          text: "The two averages came from the same instrument, so their ratio cancels to one whatever the distribution.",
        }
      ],
      answer: "a",
      why: "PDI = Mw/Mn equals 1 only when every chain has the same molar mass, which is a monodisperse sample. Living anionic polymerization comes closest, with PDI near 1.02 to 1.1, while step-growth at high conversion gives about 2.",
      concept: "PDI = 1 ideal · ≈1.05 living · 2 step-growth · ≫2 branched/radical",
      tags: ["confused"],
      distractors: {
        b: "Step-growth at high conversion follows the Flory most-probable distribution, which gives a PDI of about 2, not 1.",
        c: "PDI compares two averages and says nothing about whether polymerization occurred; unreacted monomer would still give Mn equal to the monomer mass only by coincidence.",
        d: "Mw and Mn weight the same distribution differently, so their ratio exceeds one for a distribution whichever instrument is used to measure them.",
      },
      misconceptions: {
        b: {
          tag: "step-growth-gives-pdi-one",
          kind: "conceptual",
        },
        c: {
          tag: "pdi-means-monomer-mass",
          kind: "conceptual",
        },
        d: {
          tag: "ratio-cancels-same-instrument",
          kind: "conceptual",
        },
      },
      qsLevel: 2,
      rev: 2,
    },
    {
      id: "t4-06",
      type: "numerical",
      diff: 4,
      text: "A stoichiometric step-growth polyesterification (average residue mass 100 g/mol) is stopped at extent of reaction $p = 0.98$. Assuming the Flory most-probable distribution, estimate $M_w$ to the nearest 100 g/mol.",
      options: [
        {
          label: "a",
          text: "$495{,}000$ g/mol",
        },
        {
          label: "b",
          text: "$2{,}500$ g/mol",
        },
        {
          label: "c",
          text: "$5{,}000$ g/mol",
        },
        {
          label: "d",
          text: "$9{,}900$ g/mol",
        }
      ],
      answer: "d",
      why: "$X_n = 1/(1-p) = 50$, so $M_n = 5000$ g/mol. For the most-probable distribution $M_w/M_n = 1+p = 1.98$, giving $M_w = 5000 \\times 1.98 = 9900$ g/mol. Equivalently $X_w = (1+p)/(1-p) = 99$ residues.",
      distractors: {
        a: "This multiplies $M_n$ by $X_w = (1+p)/(1-p) = 99$ as if that were the PDI, mixing up the degree of polymerization with the dispersity.",
        b: "This divides $M_n$ by 2, inverting the PDI of about 2 so that $M_w$ ends up below $M_n$, which cannot happen for any distribution.",
        c: "This reports $M_n = 100/(1-p)$ and forgets to multiply by the PDI of $1+p$, so it gives the number average, not the weight average.",
      },
      concept: "Flory most-probable distribution: PDI → 2",
      tags: ["confused"],
      misconceptions: {
        a: {
          tag: "pdi-taken-as-xw-formula",
          kind: "mathematical",
        },
        b: {
          tag: "inverted-pdi",
          kind: "mathematical",
        },
        c: {
          tag: "reported-mn-instead-of-mw",
          kind: "mathematical",
        },
      },
      qsLevel: 4,
      rev: 2,
    },
    {
      id: "t4-07",
      type: "apply",
      diff: 3,
      text: "Two polymer samples are characterized by membrane osmometry (giving $M_n$) and light scattering (giving $M_w$). Sample X gives $M_n = 40{,}000$ and $M_w = 160{,}000$ g/mol; sample Y gives $M_n = 50{,}000$ and $M_w = 55{,}000$ g/mol. Which conclusion is justified?",
      options: [
        {
          label: "a",
          text: "The two samples are equally broad, because the methods probe different properties and the ratio of their results carries no information about breadth.",
        },
        {
          label: "b",
          text: "Sample X is contaminated, because a fourfold gap between Mw and Mn points to an error in one of its two measurements.",
        },
        {
          label: "c",
          text: "Sample Y is monodisperse, because an Mw within ten percent of Mn means its chains share one single length.",
        },
        {
          label: "d",
          text: "Sample X is far broader, with Mw/Mn = 4 against 1.1 for Y, and neither pair of values is inconsistent.",
        }
      ],
      answer: "d",
      why: "The ratio Mw/Mn is the dispersity: 160,000/40,000 = 4 for X and 55,000/50,000 = 1.1 for Y. Because Mw is always at least Mn, a ratio of 4 is not an error but a broad distribution, while Y is narrow though not strictly monodisperse.",
      distractors: {
        a: "Both averages come from the same underlying distribution, so their ratio is a direct measure of breadth, and 4 versus 1.1 shows different breadth.",
        b: "Mw is greater than Mn for any real distribution, and a ratio of 4 is common for radical or branched polymers, so no error is implied.",
        c: "A ratio of 1.1 shows a narrow distribution, but monodisperse needs a ratio of exactly 1, so Y still contains chains of different lengths.",
      },
      concept: "PDI = Mw/Mn = breadth of MWD",
      tags: ["revision"],
      misconceptions: {
        a: {
          tag: "ratio-gives-no-breadth-information",
          kind: "conceptual",
        },
        b: {
          tag: "large-pdi-means-measurement-error",
          kind: "observation",
        },
        c: {
          tag: "narrow-means-monodisperse",
          kind: "conceptual",
        },
      },
      qsLevel: 4,
      rev: 2,
    },
    {
      id: "t4-08",
      type: "concept",
      diff: 3,
      text: "Mn is far more sensitive than Mw to a trace of low-molecular-weight material. Why?",
      options: [
        { label: "a", text: "Low-molecular-weight species scatter more light per gram, so they dominate light-scattering measurements of Mw." },
        { label: "b", text: "Both averages respond identically to a small-molecule impurity because each uses the same weighting of chain number and mass." },
        { label: "c", text: "Mn counts each molecule equally, so many small molecules can shift the number average even when they contribute little mass." },
        { label: "d", text: "Mw ignores short chains completely by definition, so adding any low-mass material has no effect on the weight average." }
      ],
      answer: "c",
      why: "$M_n$ weights each *chain* equally: 1 wt% of M = 500 chains in an Mn = 50,000 polymer nearly **halves** Mn (→ ~25,000). $M_w$ weights by mass², so the same 1 wt% changes Mw by < 1% (50,000 → 49,505).",
      concept: "colligative averages see numbers; scattering sees mass",
      tags: ["confused", "numeric"],
    },
    {
      id: "t4-09",
      type: "numerical",
      diff: 4,
      text: "A polymer with $M_n = 30{,}000$ g/mol is blended with 5 wt% of an oligomer of molar mass 1,000 g/mol (the other 95 wt% is the polymer). Using $1/M_n = \\sum w_i/M_i$, estimate the number-average molar mass of the blend to the nearest 100 g/mol.",
      options: [
        {
          label: "a",
          text: "$28{,}600$ g/mol",
        },
        {
          label: "b",
          text: "$12{,}200$ g/mol",
        },
        {
          label: "c",
          text: "$31{,}600$ g/mol",
        },
        {
          label: "d",
          text: "$15{,}500$ g/mol",
        }
      ],
      answer: "b",
      why: "$1/M_n = 0.95/30000 + 0.05/1000 = 3.17\\times10^{-5} + 5.0\\times10^{-5} = 8.17\\times10^{-5}$ mol/g, so $M_n \\approx 12{,}245$, or 12,200 g/mol. The small oligomer mass fraction supplies many molecules, so $M_n$ falls by more than half.",
      distractors: {
        a: "This is the weight average $0.95\\times30000+0.05\\times1000$, which weights by mass and hides the large number of small oligomer molecules.",
        c: "This keeps only the polymer term, $1/(0.95/30000)$, and drops the oligomer term, so the blend looks slightly heavier than the polymer itself.",
        d: "This takes the plain arithmetic mean of 30,000 and 1,000, ignoring the weight fractions, so it is unrelated to the weight-fraction formula.",
      },
      concept: "$1/M_n = \\sum w_i/M_i$",
      tags: ["numeric", "formula", "confused"],
      misconceptions: {
        a: {
          tag: "weight-average-instead-of-number-average",
          kind: "mathematical",
        },
        c: {
          tag: "dropped-oligomer-term",
          kind: "mathematical",
        },
        d: {
          tag: "unweighted-arithmetic-mean",
          kind: "mathematical",
        },
      },
      qsLevel: 4,
      rev: 2,
    },
    {
      id: "t4-10",
      type: "recall",
      diff: 1,
      text: "PDI (polydispersity index) is defined as:",
      options: [
        { label: "a", text: "Mw / Mn" },
        { label: "b", text: "Mz / Mw" },
        { label: "c", text: "Mv / Mn" },
        { label: "d", text: "Mn / Mw" }
      ],
      answer: "a",
      why: "$\\text{PDI} = M_w/M_n \\ge 1$ always (equals 1 only for monodisperse). The older symbol $\\bar{X}_w/\\bar{X}_n$ is equivalent.",
      tags: ["revision"],
    },
    {
      id: "t4-11",
      type: "numerical",
      diff: 3,
      text: "Nylon-6,6 has a repeat unit of molar mass 226 g/mol, made of two monomer residues of 113 g/mol each. A sample has $M_n = 33{,}900$ g/mol. Find $X_n$, the number-average degree of polymerization counted in monomer residues (as used in the Carothers equation), to the nearest whole number.",
      options: [
        {
          label: "a",
          text: "300",
        },
        {
          label: "b",
          text: "150",
        },
        {
          label: "c",
          text: "600",
        },
        {
          label: "d",
          text: "1,883",
        }
      ],
      answer: "a",
      why: "Counting monomer residues, $X_n = M_n/113 = 33900/113 = 300$. Dividing by the full repeat-unit mass of 226 would give 150 repeat units, a different count, so the residue mass must be used for the Carothers equation.",
      distractors: {
        b: "This divides by the whole repeat-unit mass of 226 g/mol, which counts repeat units (150), not monomer residues, so it is half the residue count.",
        c: "This divides by 113 g/mol and then doubles for two residues per repeat unit, double counting because 113 g/mol is already the mass of one residue.",
        d: "This divides by 18 g/mol, the mass of the water released, which confuses the condensate with the repeating unit and overstates the chain length.",
      },
      concept: "$DP = M_n / M_{repeat}$",
      tags: ["numeric", "formula"],
      misconceptions: {
        b: {
          tag: "counted-repeat-units-not-residues",
          kind: "mathematical",
        },
        c: {
          tag: "double-counted-residues",
          kind: "mathematical",
        },
        d: {
          tag: "divided-by-water-mass",
          kind: "mathematical",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t4-12",
      type: "graph",
      diff: 3,
      text: "Three GPC/SEC traces are described only by their relative peak widths at half-height: A is narrow and symmetric, B is broader with a low-MW tail, and C is broad and bimodal. Can their PDI values be ranked uniquely from this information?",
      tableRows: [
        ["Peak", "A", "B", "C"],
        ["Relative width at half-height", "narrow", "medium", "very broad"],
      ],
      options: [
        { label: "a", text: "PDI: A < B < C" },
        { label: "b", text: "PDI: A = B = C" },
        { label: "c", text: "PDI: C < B < A" },
        { label: "d", text: "Cannot be inferred from peak shape" }
      ],
      answer: "d",
      why: "No. PDI is $M_w/M_n$ and depends on the full molecular-weight distribution, not just the visual peak width or width at half-height. Different distributions can have similar peak widths but different moments; a bimodal trace also does not determine the PDI without quantitative distribution data.",
      concept: "SEC: elution volume ↔ MW; width ↔ PDI",
      tags: ["confused"],
    },
    {
      id: "t4-13",
      type: "compare",
      diff: 2,
      text: "A polydisperse polymer has $M_n = 40{,}000$ and $M_w = 100{,}000$ g/mol. Its viscosity-average molar mass $M_v$ is obtained in a solvent with Mark–Houwink exponent $a = 0.7$. Where is $M_v$ most likely to lie?",
      options: [
        {
          label: "a",
          text: "Above 100,000, because viscosity responds most strongly to the short chains and so weights them most heavily in the average.",
        },
        {
          label: "b",
          text: "At 40,000, because intrinsic viscosity counts each chain once, in the same way that a colligative property does for Mn.",
        },
        {
          label: "c",
          text: "Between 40,000 and 100,000 and nearer the upper value, because a = 0.7 weights long chains almost like Mw does.",
        },
        {
          label: "d",
          text: "Exactly at 70,000, because Mv is the plain arithmetic mean of Mn and Mw for the sample, whatever the exponent.",
        }
      ],
      answer: "c",
      why: "$M_v = (\\sum w_i M_i^a)^{1/a}$ is a weight-based power average. With $a=0.7$, close to 1, it lies between Mn and Mw and is usually nearer Mw, while only Mz exceeds Mw.",
      distractors: {
        a: "Short chains contribute less to viscosity, not more; Mv sits below Mw for a < 1, and only Mz lies above Mw.",
        b: "Counting each chain once gives Mn, a colligative average; viscosity depends on chain size through $[\\eta] = KM^a$, so Mv is larger than Mn.",
        d: "Mv comes from the power-law average of $[\\eta] = KM^a$, not from the arithmetic mean of Mn and Mw, so it is not fixed at the midpoint.",
      },
      tags: ["confused"],
      misconceptions: {
        a: {
          tag: "viscosity-favours-short-chains",
          kind: "conceptual",
        },
        b: {
          tag: "mv-equals-mn",
          kind: "conceptual",
        },
        d: {
          tag: "mv-arithmetic-mean-of-mn-mw",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t4-14",
      type: "numerical",
      diff: 4,
      text: "A polymer–solvent pair has Mark–Houwink constants $K = 2.0\\times10^{-4}$ dL/g and $a = 0.70$ (with $M$ in g/mol). The measured intrinsic viscosity is $[\\eta] = 0.80$ dL/g. Find the viscosity-average molar mass $M_v$ to two significant figures.",
      options: [
        {
          label: "a",
          text: "$1.4\\times10^{5}$ g/mol",
        },
        {
          label: "b",
          text: "$4.0\\times10^{3}$ g/mol",
        },
        {
          label: "c",
          text: "$3.3\\times10^{2}$ g/mol",
        },
        {
          label: "d",
          text: "$1.6\\times10^{7}$ g/mol",
        }
      ],
      answer: "a",
      why: "From $[\\eta] = KM_v^a$, $M_v = ([\\eta]/K)^{1/a} = (0.80/2.0\\times10^{-4})^{1/0.70} = 4000^{1.43} \\approx 1.4\\times10^{5}$ g/mol. The exponent $1/a$ must be applied to the whole ratio.",
      distractors: {
        b: "This stops at $[\\eta]/K = 4000$ and never raises the ratio to the power $1/a$, so it skips the final step of the Mark–Houwink inversion.",
        c: "This raises the ratio to the power $a$ instead of $1/a$, giving $4000^{0.7} \\approx 330$, which is far too small for a polymer.",
        d: "This uses the theta-solvent exponent $a = 0.5$ and squares the ratio, rather than the stated $a = 0.70$, so it overshoots by a factor of about 100.",
      },
      concept: "$[\\eta]=KM^a$ → $M=([\\eta]/K)^{1/a}$",
      tags: ["numeric", "formula"],
      misconceptions: {
        b: {
          tag: "omitted-power-one-over-a",
          kind: "mathematical",
        },
        c: {
          tag: "used-a-instead-of-one-over-a",
          kind: "mathematical",
        },
        d: {
          tag: "used-theta-exponent",
          kind: "mathematical",
        },
      },
      qsLevel: 4,
      rev: 2,
    },
    {
      id: "t4-15",
      type: "concept",
      diff: 2,
      text: "A polystyrene sample has $[\\eta] = 1.0$ dL/g in toluene, a good solvent, but only 0.4 dL/g in cyclohexane at its theta temperature. Both readings are used to calculate $M_v$, and both must give the same molar mass for this one sample. Why do the Mark–Houwink constants have to differ between the two solvents?",
      options: [
        {
          label: "a",
          text: "Cyclohexane degrades the chains during the measurement, so the sample really has a lower molar mass in that solvent.",
        },
        {
          label: "b",
          text: "Coils expand to different extents in each solvent, so equal-mass chains give different [η] and K and a are calibrated per solvent.",
        },
        {
          label: "c",
          text: "Intrinsic viscosity depends on solvent density, so each solvent needs a density correction instead of its own constants.",
        },
        {
          label: "d",
          text: "Good solvents link chains together through solvation, which raises the true molar mass of the sample when it is in toluene.",
        }
      ],
      answer: "b",
      why: "In a good solvent the coil swells, giving a larger hydrodynamic volume and higher [η] than in a theta solvent for the same chain. K and a (about 0.5 in theta, up to about 0.8 in good solvents) therefore have to be calibrated for each solvent and temperature.",
      concept: "theta solvent: unperturbed coil, a = 0.5",
      tags: ["confused"],
      distractors: {
        a: "The molar mass of the sample does not change between solvents; a lower [η] in cyclohexane reflects a smaller unperturbed coil, not chain scission.",
        c: "Solvent density enters only through concentration units, which are already accounted for; the constants differ because coil size depends on polymer–solvent interaction.",
        d: "Solvation does not bond chains together; dissolving a polymer in a good solvent expands individual coils and leaves its covalent molar mass unchanged.",
      },
      misconceptions: {
        a: {
          tag: "solvent-degrades-chains",
          kind: "observation",
        },
        c: {
          tag: "density-correction-instead-of-constants",
          kind: "conceptual",
        },
        d: {
          tag: "solvation-increases-true-mass",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t4-16",
      type: "statement",
      diff: 3,
      text: "Which statements about molecular weight averages are correct?",
      statements: [
        {
          num: 1,
          text: "For a polydisperse sample the averages follow Mn ≤ Mw ≤ Mz, and they coincide only for a monodisperse sample.",
        },
        {
          num: 2,
          text: "Mn is more sensitive to the high-molecular-weight tail of a distribution than Mz is.",
        },
        {
          num: 3,
          text: "For melt strength and other entanglement-sensitive properties the high-molecular-weight portion of the distribution can dominate, so Mn alone may miss it.",
        },
        {
          num: 4,
          text: "Membrane osmometry measures a colligative property that counts molecules, so it reports Mn.",
        }
      ],
      options: [
        {
          label: "a",
          text: "1, 2 and 3",
        },
        {
          label: "b",
          text: "2 and 4",
        },
        {
          label: "c",
          text: "1, 2, 3 and 4",
        },
        {
          label: "d",
          text: "1, 3 and 4",
        }
      ],
      answer: "d",
      why: "Statements 1, 3 and 4 are true. Higher averages weight heavier chains more, entanglement properties follow the long-chain tail, and osmometry counts molecules and gives Mn. Statement 2 is reversed, since Mn is dominated by the many short chains while Mz is the average most affected by the tail.",
      distractors: {
        a: "Accepts false statement 2, which reverses the sensitivities, and omits true statement 4 on osmometry giving the number average.",
        b: "Accepts false statement 2 and omits true statements 1 and 3, so only one statement in this combination is correct.",
        c: "Adds false statement 2; Mn is pulled down by short chains, so it is less sensitive to the heavy tail than Mz.",
      },
      tags: ["confused"],
      misconceptions: {
        a: {
          tag: "mn-sensitive-to-high-tail",
          kind: "conceptual",
        },
        b: {
          tag: "mn-sensitive-to-high-tail",
          kind: "conceptual",
        },
        c: {
          tag: "mn-sensitive-to-high-tail",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t4-17",
      type: "recall",
      diff: 1,
      text: "For a step-growth polymerization at high conversion, the most-probable distribution gives:",
      options: [
        { label: "a", text: "PDI → 2" },
        { label: "b", text: "PDI → 4" },
        { label: "c", text: "PDI → 1" },
        { label: "d", text: "PDI → 0" }
      ],
      answer: "a",
      why: "The **Flory most-probable distribution** (equal reactivity, random coupling) has the limiting value $M_w/M_n = 2$ — the theoretical floor for step-growth without fractionation.",
      tags: ["revision"],
    },
    {
      id: "t4-18",
      type: "numerical",
      diff: 3,
      text: "A polyester sample has $M_w = 240{,}000$ g/mol and a polydispersity index of 4.0. The repeat unit has molar mass 200 g/mol. Find the number-average degree of polymerization $DP_n$ to the nearest whole number.",
      options: [
        {
          label: "a",
          text: "4,800",
        },
        {
          label: "b",
          text: "1,200",
        },
        {
          label: "c",
          text: "300",
        },
        {
          label: "d",
          text: "600",
        }
      ],
      answer: "c",
      why: "$M_n = M_w/\\text{PDI} = 240000/4.0 = 60000$ g/mol. Then $DP_n = M_n/200 = 300$. Dividing $M_w$ by the repeat mass would give $DP_w = 1200$ instead.",
      distractors: {
        a: "This multiplies the weight-average degree of polymerization 1,200 by the PDI of 4.0, when the PDI should be divided to move from Mw to Mn.",
        b: "This is $M_w/200 = 1200$, the weight-average degree of polymerization, because the conversion from $M_w$ to $M_n$ was skipped.",
        d: "This divides $M_w$ by 2 instead of by the PDI of 4.0, borrowing the PDI of 2 typical of step-growth before dividing by the repeat mass.",
      },
      concept: "$DP_n = M_n/M_{repeat}$; PDI is the same for DP and M",
      tags: ["numeric", "formula"],
      misconceptions: {
        a: {
          tag: "multiplied-by-pdi",
          kind: "mathematical",
        },
        b: {
          tag: "reported-dpw-instead-of-dpn",
          kind: "mathematical",
        },
        d: {
          tag: "assumed-pdi-of-two",
          kind: "mathematical",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t4-19",
      type: "apply",
      diff: 3,
      text: "A fibre must have maximum tensile strength and minimal brittleness. Which MW strategy?",
      options: [
        { label: "a", text: "Use low-MW monodisperse oligomers so chains can slide freely, eliminating brittle fracture under tensile load." },
        { label: "b", text: "Use very high Mw for entanglement and tie chains, while controlling orientation and defects to limit brittleness." },
        { label: "c", text: "Ignore molecular weight because fibre strength depends only on drawing speed and is unaffected by chain entanglement." },
        { label: "d", text: "Minimize Mn to make chains mobile, since short oligomers carry more tensile load than long entangled chains." }
      ],
      answer: "b",
      why: "Tensile strength rises with chain length (more entanglements transfer load) until a plateau — but very low Mn fractions act as defects. Industrial fibres target high Mw with controlled, narrow-enough MWD.",
      distractors: {
        d: "Low Mn gives waxy, weak material with no entanglement network.",
      },
      concept: "entanglement plateau governs mechanical usefulness",
      tags: ["revision"],
    },
    {
      id: "t4-20",
      type: "assertreason",
      diff: 3,
      assertion: "Light scattering gives a higher average MW than osmometry for the same sample.",
      reason: "Light scattering intensity is weighted by the square of chain mass, so heavy chains dominate; osmometry counts particles equally.",
      options: [
        { label: "a", text: "Both A and R are true, and R is the correct explanation of A" },
        { label: "b", text: "A is true, R is false" },
        { label: "c", text: "A is false, R is true" },
        { label: "d", text: "Both A and R are true, but R is NOT the correct explanation of A" }
      ],
      answer: "a",
      why: "The weightings are exactly as R describes — scattering ∝ mass² vs colligative ∝ count — which mathematically guarantees $M_w \\ge M_n$ (a Cauchy–Schwarz inequality on the distribution).",
      concept: "the averaging weight defines the average",
      tags: ["confused"],
    },
    {
      id: "t4-21",
      type: "numerical",
      diff: 4,
      text: "Two monodisperse fractions (each PDI = 1) of Mn = 20,000 (5 g) and Mn = 80,000 (5 g) are blended. The blend's Mn and Mw are:",
      options: [
        { label: "a", text: "Mn = 25,000; Mw = 80,000" },
        { label: "b", text: "Mn = 32,000; Mw = 50,000" },
        { label: "c", text: "Mn = 40,000; Mw = 32,000" },
        { label: "d", text: "Mn = 50,000; Mw = 50,000" }
      ],
      answer: "b",
      why: "The two fractions have equal **mass fractions**, so $M_n = 1/(0.5/20000 + 0.5/80000) = 1/(3.125\\times10^{-5}) = \\mathbf{32{,}000}$. The weight average is the mass-weighted arithmetic mean: $M_w = 0.5(20000)+0.5(80000) = \\mathbf{50{,}000}$.",
      distractors: {
        a: "This assigns the blend number-average to the larger fraction rather than weighting chain counts by mass fraction.",
        c: "This swaps the calculated number-average and weight-average values.",
        d: "50,000 is the simple arithmetic mean — valid only for mass-weighted Mw of equal masses, not Mn.",
      },
      concept: "$1/M_n=\\sum w_i/M_i$ · $M_w=\\sum w_iM_i$",
      tags: ["numeric", "formula"],
    },
    {
      id: "t4-22",
      type: "concept",
      diff: 2,
      text: "What does a GPC/SEC instrument actually measure, and how is MW obtained?",
      options: [
        { label: "a", text: "SEC separates chains by hydrodynamic volume; calibration with standards then gives a relative molecular weight." },
        { label: "b", text: "It weighs polymer as it exits the column, so no calibration or reference standards are needed to assign molecular weight." },
        { label: "c", text: "It measures osmotic pressure between a polymer solution and pure solvent, then calculates molecular weight from that." },
        { label: "d", text: "It counts individual polymer particles electronically as they pass through a detector, giving a direct molecule count." }
      ],
      answer: "a",
      why: "SEC separates molecules by hydrodynamic volume (effective coil size). A conventional calibration curve made with narrow-distribution standards converts elution volume into a relative or standard-equivalent molecular weight. Coupling SEC to multi-angle light scattering can provide an absolute molar-mass estimate; a viscometer supplies hydrodynamic information and can support universal calibration or branching analysis.",
      concept: "SEC = relative technique (Mark–Houwink correction needed)",
      tags: ["confused"],
    },
    {
      id: "t4-23",
      type: "recall",
      diff: 1,
      text: "In viscometry, reduced viscosity ηsp/c is extrapolated to zero concentration to obtain:",
      options: [
        { label: "a", text: "A rate constant, inferred from the slope of viscosity against concentration during the dilute-solution measurement." },
        { label: "b", text: "Crystallinity, estimated from the mass fraction of ordered domains in the polymer specimen after cooling." },
        { label: "c", text: "Number-average molecular weight, obtained by counting chains rather than measuring their hydrodynamic volume." },
        { label: "d", text: "Intrinsic viscosity [η], the limiting reduced viscosity as concentration approaches zero in a specified solvent and temperature." }
      ],
      answer: "d",
      why: "$\\eta_{sp}/c$ vs $c$ → intercept at $c\\to0$ = **intrinsic viscosity** [η], then $[\\eta]=KM_v^a$ gives $M_v$.",
      tags: ["revision"],
    },
    {
      id: "t4-24",
      type: "higher",
      diff: 4,
      text: "A rubber is made by cross-linking chains of Mn = 200,000. Before cross-linking, which average best predicts the number of chain ends per gram (relevant for end-group analyses and cross-link density)?",
      options: [
        { label: "a", text: "Mz, the z-average, is best because its weighting emphasizes the largest chains and therefore counts their ends most accurately." },
        { label: "b", text: "Mw is best because weighting by chain mass determines the number of chain ends present in a fixed mass of sample." },
        { label: "c", text: "Mn is best because chain count per gram scales with 1/Mn; for linear chains, each molecule has two ends." },
        { label: "d", text: "No average is relevant; the number of chain ends per gram is independent of the length of the polymer chains." }
      ],
      answer: "c",
      why: "For linear chains with two ends each, the amount of chain ends per gram is $2/M_n$ mol of ends per gram (or $2N_A/M_n$ individual ends per gram). The number of chains per unit mass is governed by $M_n$, so short chains contribute disproportionately many ends.",
      concept: "any per-chain quantity is governed by Mn",
      tags: ["confused"],
    },
    {
      id: "t4-25",
      type: "compare",
      diff: 2,
      text: "GPC vs osmometry for routine MW determination — which pairing is correct?",
      options: [
        { label: "a", text: "Osmometry gives the entire molecular-weight distribution; GPC measures a single absolute molecular weight directly." },
        { label: "b", text: "Both methods measure absolute molecular weight directly without calibration, standards or assumptions about solution behaviour." },
        { label: "c", text: "GPC rapidly gives a calibrated relative distribution and its averages; osmometry mainly gives the number-average MW." },
        { label: "d", text: "GPC measures only Mz, while osmometry provides the complete molecular-weight distribution and every average." }
      ],
      answer: "c",
      why: "SEC's advantage is the **full chromatogram** (all averages, PDI, bimodality) in one run; its limitation is calibration-relative MW. Osmometry is **absolute** for Mn but single-point and limited by membrane solute retention.",
      tags: ["revision"],
    },
    {
      id: "t4-26",
      type: "numerical",
      diff: 3,
      text: "In a free-radical polymerization the kinetic chain length is $\\nu = 400$ and chain transfer is negligible. Termination occurs by combination in 70% of events and by disproportionation in 30%. Find $\\overline{DP}_n$ to the nearest whole number.",
      options: [
        {
          label: "a",
          text: "800",
        },
        {
          label: "b",
          text: "400",
        },
        {
          label: "c",
          text: "615",
        },
        {
          label: "d",
          text: "560",
        }
      ],
      answer: "c",
      why: "Each termination event consumes two kinetic chains, or $2\\nu = 800$ propagation steps. Combination gives one dead chain, disproportionation gives two, so there are $0.7(1)+0.3(2)=1.3$ chains per event, and $\\overline{DP}_n = 800/1.3 \\approx 615$.",
      distractors: {
        a: "This assumes pure combination, $2\\nu$, so it ignores the 30% of events that disproportionate and produce two chains each from the same monomer.",
        b: "This assumes pure disproportionation, where $\\overline{DP}_n = \\nu$, and ignores the 70% of events that join two chains together by combination.",
        d: "This multiplies $2\\nu$ by the combination fraction 0.7, which discards disproportionation as if it made no chains rather than two chains per event.",
      },
      concept: "$\\overline{DP}=2\\nu$ (combination), $\\nu$ (disproportionation)",
      tags: ["numeric", "formula"],
      misconceptions: {
        a: {
          tag: "all-combination-assumed",
          kind: "mathematical",
        },
        b: {
          tag: "all-disproportionation-assumed",
          kind: "mathematical",
        },
        d: {
          tag: "weighted-only-by-combination-fraction",
          kind: "mathematical",
        },
      },
      qsLevel: 4,
      rev: 2,
    },
    {
      id: "t4-27",
      type: "graph",
      diff: 3,
      text: "A cumulative weight-fraction curve rises steeply then plateaus; the 50% point is called:",
      options: [
        { label: "a", text: "M_n — number-average molecular weight, based on the number of chains." },
        { label: "b", text: "M_50 — weight-median molecular weight; half the mass lies on either side." },
        { label: "c", text: "M_p — most-probable molecular weight at the peak of the distribution." },
        { label: "d", text: "M_w — weight-average molecular weight, weighted by each chain's mass." }
      ],
      answer: "b",
      why: "The 50% point on a cumulative weight-fraction curve is the weight-median molecular weight, M_50: half the sample mass lies below it and half above it. M_p is the mode of the differential distribution, while M_n and M_w are different averages.",
      tags: ["confused"],
    },
    {
      id: "t4-28",
      type: "statement",
      diff: 2,
      text: "Which statements about the Carothers equation for step-growth polymerization are correct?",
      statements: [
        {
          num: 1,
          text: "For a stoichiometric mixture, $X_n = 1/(1-p)$ gives $X_n = 50$ at $p = 0.99$.",
        },
        {
          num: 2,
          text: "For a stoichiometric mixture, raising the conversion from 0.98 to 0.99 doubles $X_n$ from 50 to 100.",
        },
        {
          num: 3,
          text: "With a stoichiometric ratio $r<1$, the limiting $X_n$ as $p \\to 1$ is $(1+r)/(1-r)$.",
        },
        {
          num: 4,
          text: "The equation links $X_n$ to conversion of functional groups and does not apply to chain-growth polymerization, where long chains form at low conversion.",
        }
      ],
      options: [
        {
          label: "a",
          text: "2, 3 and 4",
        },
        {
          label: "b",
          text: "1, 2 and 3",
        },
        {
          label: "c",
          text: "1 and 4 only",
        },
        {
          label: "d",
          text: "2 and 3 only",
        }
      ],
      answer: "a",
      why: "Statements 2, 3 and 4 are correct: 0.98 gives 50 and 0.99 gives 100, imbalance caps the chain length at (1+r)/(1−r), and chain growth forms long chains early. Statement 1 is false because $1/(1-0.99) = 100$, not 50.",
      distractors: {
        b: "Accepts false statement 1, since 1/(1−0.99) is 100, and omits true statement 4 about the equation not covering chain-growth kinetics.",
        c: "Accepts false statement 1 and omits true statements 2 and 3 about doubling at 99% conversion and the imbalance limit.",
        d: "Omits true statement 4, wrongly treating Carothers' equation as valid for chain-growth polymerization, where high polymer forms at low conversion.",
      },
      tags: ["confused"],
      misconceptions: {
        b: {
          tag: "miscalculated-xn-at-p-099",
          kind: "mathematical",
        },
        c: {
          tag: "miscalculated-xn-at-p-099",
          kind: "mathematical",
        },
        d: {
          tag: "carothers-applies-to-chain-growth",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t4-29",
      type: "apply",
      diff: 4,
      text: "Gel-permeation chromatography of a branched PE sample gives a lower MW than light scattering. The best explanation:",
      options: [
        { label: "a", text: "A lower SEC result proves the light-scattering detector failed and that the branching structure is irrelevant." },
        { label: "b", text: "Branched coils are more compact; a linear-chain calibration therefore assigns them an artificially low apparent MW." },
        { label: "c", text: "Light scattering overestimates every branched polymer because the optical detector responds to branch points, not mass." },
        { label: "d", text: "Branching lowers the actual molecular weight because each branch removes repeat units from the polymer backbone." }
      ],
      answer: "b",
      why: "SEC separates by **hydrodynamic volume**. A branched coil is more compact than a linear coil of the same molar mass, so a linear-chain calibration can assign it an artificially low apparent MW. Multi-angle light scattering can estimate absolute molar mass when concentration and optical inputs (including $dn/dc$) are correctly supplied; the two methods therefore need not agree for branched chains.",
      distractors: {
        a: "A lower SEC value is not proof of detector failure; SEC calibration reports hydrodynamic-volume-equivalent mass.",
        c: "Light scattering responds to molar mass through scattering intensity; it does not simply count branch points, and accuracy depends on correct optical inputs.",
        d: "Branching changes chain conformation and hydrodynamic size; it does not remove repeat units or automatically lower the true molar mass.",
      },
      concept: "SEC calibration reports apparent MW when chain architecture differs from standards",
      tags: ["confused"],
    },
    {
      id: "t4-30",
      type: "numerical",
      diff: 4,
      text: "A polymer sample: 60 mol% chains of MW 10,000 and 40 mol% of MW 40,000. Mn and Mw are:",
      options: [
        { label: "a", text: "Mn = 25,000; Mw = 25,000" },
        { label: "b", text: "Mn = 22,000; Mw = 31,800" },
        { label: "c", text: "Mn = 31,800; Mw = 22,000" },
        { label: "d", text: "Mn = 22,000; Mw = 22,000" }
      ],
      answer: "b",
      why: "$M_n = 0.6(10{,}000)+0.4(40{,}000) = 6{,}000+16{,}000 = \\mathbf{22{,}000}$. $M_w = \\frac{\\sum N_iM_i^2}{\\sum N_iM_i} = \\frac{0.6(10^8)+0.4(1.6\\times10^9)}{22{,}000} = \\frac{7.0\\times10^8}{22{,}000} \\approx \\mathbf{31{,}800}$.",
      distractors: {
        c: "Mn and Mw are swapped - the number-average is the simple mole-fraction mean.",
        a: "25,000 is the unweighted arithmetic mean, valid for neither average here.",
        d: "Mw = Mn would require monodisperse chains.",
      },
      concept: "convert number→weight fractions before computing Mw",
      tags: ["numeric", "formula"],
    },

    {
      id: "t4-31",
      type: "recall",
      diff: 2,
      text: "On the lecture's p.48 molecular-weight chart, which two methods are listed under ultracentrifugation?",
      options: [
        { label: "a", text: "Membrane osmometry and vapour-phase osmometry" },
        { label: "b", text: "Relative viscosity and intrinsic viscosity" },
        { label: "c", text: "Light scattering and gel-permeation chromatography" },
        { label: "d", text: "Sedimentation velocity and sedimentation equilibrium" }
      ],
      answer: "d",
      why: "The p.48 chart lists sedimentation velocity and sedimentation equilibrium as the two ultracentrifugation methods. This item asks what the lecture chart lists, without resolving its separate method-to-average inconsistencies.",
      distractors: {
        a: "Both osmometry methods appear under the chart's colligative-method branch, not under ultracentrifugation.",
        b: "These are dilute-solution viscosity measurements, not the ultracentrifugation methods listed in the lecture chart.",
        c: "These are separate methods listed under the weight-average branch, not ultracentrifugation submethods."
      },
      concept: "Ultracentrifugation methods named on the source p.48 chart",
      tags: ["reviewed", "revision"],
      qsLevel: 2,
      sub: "T4.3",
      misconceptions: {
        a: { tag: "confused-with-colligative-methods", kind: "conceptual" },
        b: { tag: "confused-with-viscometry", kind: "conceptual" },
        c: { tag: "confused-with-other-weight-average-methods", kind: "conceptual" }
      },
      qsScore: 92,
    },
    {
      "id": "t4-32",
      "type": "match",
      "diff": 2,
      "text": "Match each method with the branch or colligative measurement printed in the lecture's p.48 molecular-weight chart.",
      "tableRows": [
        [
          "1",
          "End-group analysis",
          "",
          "(i) listed under number-average molecular weight"
        ],
        [
          "2",
          "Cryoscopy",
          "",
          "(ii) depression in freezing point"
        ],
        [
          "3",
          "Ebulliometry",
          "",
          "(iii) elevation in boiling point"
        ],
        [
          "4",
          "Osmometry",
          "",
          "(iv) vapour-phase and membrane osmometry"
        ]
      ],
      "options": [
        {
          "label": "a",
          "text": "1–i, 2–ii, 3–iii, 4–iv"
        },
        {
          "label": "b",
          "text": "1–iv, 2–ii, 3–iii, 4–i"
        },
        {
          "label": "c",
          "text": "1–i, 2–iii, 3–ii, 4–iv"
        },
        {
          "label": "d",
          "text": "1–ii, 2–i, 3–iv, 4–iii"
        }
      ],
      "answer": "a",
      "why": "The p.48 chart places end-group analysis under number-average molecular weight. It identifies cryoscopy with freezing-point depression, ebulliometry with boiling-point elevation, and osmometry with vapour-phase and membrane osmometry. The same chart also lists GPC under both number-average and weight-average branches; this question reproduces the printed colligative labels without resolving that duplicated GPC placement.",
      "distractors": {
        "b": "This assigns osmometry to the end-group branch and places end-group analysis under the osmometry examples.",
        "c": "This exchanges the freezing-point and boiling-point methods while retaining the other two labels.",
        "d": "This assigns freezing-point depression to end-group analysis and moves osmometry into the wrong branch."
      },
      "concept": "Number-average branch and colligative molecular-weight methods shown on source p.48",
      "tags": [
        "reviewed",
        "revision"
      ],
      "qsLevel": 2,
      "sub": "T4.3",
      "misconceptions": {
        "b": {
          "tag": "misassigned-end-group-and-osmometry",
          "kind": "conceptual"
        },
        "c": {
          "tag": "swapped-cryoscopy-and-ebulliometry",
          "kind": "conceptual"
        },
        "d": {
          "tag": "misassigned-colligative-methods",
          "kind": "conceptual"
        }
      },
      "qsScore": 92
    }
  ],
};

export default T4;
