import type { TopicSource } from "../../mt203/types";

/**
 * MT203 — Topic 1: Fundamentals, Classification & Architecture
 * Source: Module 1 §1, §3, §4 (+ supplement). 34 questions.
 */
const T1: TopicSource = {
  id: "t1",
  module: "m1",
  title: "Fundamentals, Classification & Architecture",
  subtitle: "Topic 1 · what a polymer is, how it is classified, named and shaped",
  subs: [
    { id: "T1.1", title: "Monomers, repeat units, DP, functionality" },
    { id: "T1.2", title: "Classification — the seven axes" },
    { id: "T1.3", title: "Nomenclature & copolymer connectives" },
    { id: "T1.4", title: "Topology, configuration, conformation" },
    { id: "T1.5", title: "Copolymer architectures & thermoplastic elastomers" },
    { id: "T1.6", title: "Historical development of synthetic polymers" },
    { id: "T1.7", title: "Polymer-analogous reactions and modification" },
  ],
  questions: [
    {
      id: "t1-01",
      type: "recall",
      diff: 1,
      text: "A polymer is a macromolecule built by chemically linking many small molecules called:",
      options: [
        { label: "a", text: "monomers" },
        { label: "b", text: "repeat units" },
        { label: "c", text: "oligomers" },
        { label: "d", text: "ions" }
      ],
      answer: "a",
      why: "**Monomers** are the small reactive molecules that link together; the unit left behind in the chain is the *repeat unit*.",
      distractors: {
        b: "A repeat unit is what remains *inside* the chain after polymerization — not the starting molecule.",
        c: "Oligomers are short polymers (a few repeat units), not the building blocks.",
      },
      concept: "poly (many) + meres (parts)",
      tags: ["revision"],
    },
    {
      id: "t1-02",
      type: "concept",
      diff: 2,
      text: "Why is the repeat unit of polyethylene written as $\\text{–CH}_2\\text{–CH}_2\\text{–}$ rather than $\\text{CH}_2{=}\\text{CH}_2$?",
      options: [
        { label: "a", text: "The double bond is only temporarily broken during polymerization." },
        { label: "b", text: "The formula is a convention — the structure is not known exactly." },
        { label: "c", text: "The double bond opens and two backbone single-bonded carbons remain in the chain." },
        { label: "d", text: "Polyethylene actually retains one double bond per repeat unit." }
      ],
      answer: "c",
      why: "Addition polymerization **opens the $\\pi$ bond** of $C{=}C$: each monomer carbon forms a new $\\sigma$ bond to its neighbours, leaving a saturated $\\text{–CH}_2\\text{–CH}_2\\text{–}$ repeat unit.",
      distractors: {
        d: "The product is saturated — no $C{=}C$ remains (that is why PE is chemically inert).",
        a: "Ordinary addition polymerization consumes the alkene π bond to form backbone σ bonds; this option incorrectly treats the double bond as only temporarily opened.",
      },
      concept: "count atoms on the *repeat unit*, not the monomer",
      tags: ["confused"],
    },
    {
      id: "t1-03",
      type: "recall",
      diff: 1,
      text: "A hard, heat-resistant moulded resin was introduced around 1909 by Leo Baekeland. It is made by reacting phenol with formaldehyde and cures into an infusible cross-linked network. Which material is this?",
      options: [
        {
          label: "a",
          text: "Nylon 6,6, the polyamide from hexamethylenediamine and adipic acid, introduced in the 1930s",
        },
        {
          label: "b",
          text: "Celluloid, a plasticised cellulose nitrate made by chemically modifying natural cellulose in the 1860s",
        },
        {
          label: "c",
          text: "Polyethylene, an addition polymer of ethylene first made under high pressure in the 1930s",
        },
        {
          label: "d",
          text: "Bakelite, the phenol–formaldehyde thermoset that Baekeland introduced around 1909",
        }
      ],
      answer: "d",
      why: "The phenol plus formaldehyde condensation resin that cures into a rigid, infusible network is Bakelite, developed by Baekeland around 1909. The stem gives both the monomers and the thermosetting behaviour, so only this option fits both the chemistry and the date.",
      distractors: {
        a: "Nylon 6,6 is a polyamide made from a diamine and a diacid in the 1930s, so both its chemistry and its date fail.",
        b: "Celluloid is semi-synthetic, made by modifying natural cellulose with nitric acid, and has no phenol or formaldehyde in its structure.",
        c: "Polyethylene is a thermoplastic addition polymer of ethylene from the 1930s, not a condensation network from phenol and formaldehyde.",
      },
      tags: ["revision"],
      misconceptions: {
        a: {
          tag: "nylon-date-confusion",
          kind: "observation",
        },
        b: {
          tag: "semi-synthetic-vs-synthetic",
          kind: "conceptual",
        },
        c: {
          tag: "addition-vs-condensation-resin",
          kind: "conceptual",
        },
      },
      qsLevel: 2,
      rev: 2,
    },
    {
      id: "t1-04",
      type: "compare",
      diff: 2,
      text: "Two polypropylene samples have identical repeat-unit chemistry. Sample P has all its methyl groups on the same side of the backbone, while sample Q has them placed at random. Both are cooled slowly from the melt. Which outcome is expected?",
      options: [
        {
          label: "a",
          text: "Sample Q crystallises more, because its irregular methyl placement lets chains interlock into a dense lattice",
        },
        {
          label: "b",
          text: "Sample P can reach appreciable crystallinity, whereas sample Q stays largely amorphous",
        },
        {
          label: "c",
          text: "The two samples reach similar crystallinity, because tacticity is set by repeat-unit chemistry that is identical in both",
        },
        {
          label: "d",
          text: "Neither sample crystallises to a useful extent, because bulky methyl side groups block regular packing in vinyl polymers",
        }
      ],
      answer: "b",
      why: "Sample P is isotactic, so its regular side-group placement lets chains pack into a crystal lattice. Sample Q is atactic, and its irregular placement disrupts packing, so it stays largely amorphous. The actual crystallinity also depends on processing, so this is a tendency.",
      distractors: {
        a: "This reverses the effect of stereoregularity: irregular side-group placement hinders lattice packing, so the atactic sample crystallises less, not more.",
        c: "Identical repeat-unit chemistry does not fix tacticity; configuration differs between P and Q, and it controls how well chains fit a lattice.",
        d: "Isotactic polypropylene is a well-known semicrystalline polymer, so bulky side groups do not prevent crystallisation when their placement is regular.",
      },
      concept: "tacticity = configurational regularity; regularity influences crystallizability",
      tags: ["confused"],
      misconceptions: {
        a: {
          tag: "irregular-chains-crystallise-better",
          kind: "conceptual",
        },
        c: {
          tag: "tacticity-ignored",
          kind: "conceptual",
        },
        d: {
          tag: "bulky-groups-block-crystallinity",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t1-05",
      type: "recall",
      diff: 1,
      text: "Nylon 6,6 gets its name because:",
      options: [
        { label: "a", text: "The diamine contains six carbon atoms, while the diacid contains ten, as in Nylon 6,10." },
        { label: "b", text: "The two numbers give the number of amide groups in each repeat unit." },
        { label: "c", text: "The diamine and the diacid used to make it each contain six carbon atoms." },
        { label: "d", text: "The two numbers specify the degree of polymerization of the finished nylon." }
      ],
      answer: "c",
      why: "The two numbers give the **carbon counts of the two monomers**: hexamethylenediamine has six carbon atoms, and adipic acid also has six. In Nylon 6,10, the diamine has six carbon atoms and the diacid has ten.",
      distractors: {
        a: "That is the monomer carbon-count pattern for Nylon 6,10, not Nylon 6,6.",
        b: "The numbers identify the carbon counts of the monomers, not the number of amide links.",
        d: "They do not specify chain length; a nylon chain contains many repeat units."
      },
      tags: ["revision"],
    },
    {
      id: "t1-06",
      type: "statement",
      diff: 2,
      text: "Which statements about monomers, repeat units and degree of polymerization are correct?",
      statements: [
        {
          num: 1,
          text: "In polystyrene made by addition polymerization, the repeat unit has a different atomic composition from the styrene monomer because a small molecule is lost at each step.",
        },
        {
          num: 2,
          text: "The degree of polymerization of a polymer sample equals the total number of monomer molecules charged into the reactor.",
        },
        {
          num: 3,
          text: "In nylon 6,6 made by condensation, one repeat unit contains fewer atoms than one diamine molecule plus one diacid molecule together.",
        },
        {
          num: 4,
          text: "For a linear homopolymer, the number-average molar mass is approximately the number-average degree of polymerization multiplied by the repeat-unit mass.",
        }
      ],
      options: [
        {
          label: "a",
          text: "1 and 3 only",
        },
        {
          label: "b",
          text: "2 and 4 only",
        },
        {
          label: "c",
          text: "1, 2 and 4 only",
        },
        {
          label: "d",
          text: "3 and 4 only",
        }
      ],
      answer: "d",
      why: "Statement 3 is true because condensation releases water, so the nylon 6,6 repeat unit (226 g/mol) is lighter than diamine plus diacid (262 g/mol). Statement 4 is the definition of DP. Statement 1 is false because addition keeps the monomer atoms, and statement 2 confuses one chain's DP with the reactor feed.",
      distractors: {
        a: "Accepts statement 1, which is false since addition polymerization keeps every monomer atom, and wrongly rejects the true statement 4 about Mn and DP.",
        b: "Accepts false statement 2, which confuses the DP of one chain with the total monomer feed, and rejects true statement 3 on condensation.",
        c: "Accepts false statements 1 and 2 and rejects true statement 3, forgetting that condensation loses a small molecule and addition does not.",
      },
      tags: ["confused"],
      misconceptions: {
        a: {
          tag: "addition-loses-atoms",
          kind: "conceptual",
        },
        b: {
          tag: "dp-equals-monomer-feed",
          kind: "conceptual",
        },
        c: {
          tag: "addition-condensation-mixed-up",
          kind: "conceptual",
        },
      },
      qsLevel: 2,
      rev: 2,
    },
    {
      id: "t1-07",
      type: "numerical",
      diff: 2,
      text: "Polystyrene chains in a sample have a number-average molar mass $M_n = 52{,}000$ g/mol. The repeat unit $\\text{–CH}_2\\text{–CH(C}_6\\text{H}_5\\text{)–}$ has $M_0 = 104$ g/mol. Choose the closest value of the number-average degree of polymerization $DP_n$.",
      options: [
        {
          label: "a",
          text: "1000",
        },
        {
          label: "b",
          text: "500",
        },
        {
          label: "c",
          text: "250",
        },
        {
          label: "d",
          text: "1860",
        }
      ],
      answer: "b",
      why: "$DP_n = M_n / M_0 = 52{,}000 / 104 = 500$ repeat units per chain on average. Each chain therefore contains about five hundred styrene-derived units.",
      distractors: {
        a: "1000 comes from dividing by 52, half the repeat mass, which counts backbone carbon atoms instead of whole repeat units.",
        c: "250 comes from dividing by 208, the mass of two repeat units, so each pair of units was counted as a single unit.",
        d: "1860 comes from dividing by 28, the polyethylene repeat mass, instead of using the 104 g/mol styrene repeat unit given.",
      },
      concept: "$DP = M / M_{repeat}$",
      tags: ["numeric", "formula"],
      misconceptions: {
        a: {
          tag: "counted-backbone-carbons",
          kind: "mathematical",
        },
        c: {
          tag: "used-two-repeat-units-mass",
          kind: "mathematical",
        },
        d: {
          tag: "wrong-repeat-unit-mass",
          kind: "mathematical",
        },
      },
      qsLevel: 2,
      rev: 2,
    },
    {
      id: "t1-08",
      type: "match",
      diff: 1,
      text: "Match each classification basis with its correct set of categories.",
      tableRows: [
        ["1", "Origin", "", "(i) thermoplastic / thermosetting"],
        ["2", "Thermal behaviour", "", "(ii) natural / semi-synthetic / synthetic"],
        ["3", "Morphology (solid-state order)", "", "(iii) linear / branched / cross-linked"],
        ["4", "Molecular topology", "", "(iv) amorphous / (semi)crystalline"],
      ],
      options: [
        { label: "a", text: "1-ii, 2-i, 3-iv, 4-iii" },
        { label: "b", text: "1-i, 2-ii, 3-iii, 4-iv" },
        { label: "c", text: "1-ii, 2-i, 3-iii, 4-iv" },
        { label: "d", text: "1-iv, 2-iii, 3-i, 4-ii" },
      ],
      answer: "a",
      why: "Origin → natural/semi-synthetic/synthetic; thermal behaviour → thermoplastic/thermosetting; morphology → amorphous or (semi)crystalline; topology → linear/branched/cross-linked. These are different classification axes.",
      distractors: {
        c: "This swaps morphology and topology: amorphous/crystalline describes solid-state order, while linear/branched/cross-linked describes chain architecture.",
        b: "This mismatches the origin and thermal-behaviour categories as well as the two structural categories.",
        d: "This assigns each classification basis to an unrelated category set."
      },
      tags: ["revision"],
    },
    {
      id: "t1-09",
      type: "concept",
      diff: 2,
      text: "A film blown from LDPE (density about 0.92 g/cm³) is hazier and more flexible than a film of HDPE (about 0.95 g/cm³), although both are polymers of ethylene. Which structural difference best explains the lower density and crystallinity of LDPE?",
      options: [
        {
          label: "a",
          text: "LDPE chains are lightly cross-linked into a network, which holds neighbouring chains apart in the solid",
        },
        {
          label: "b",
          text: "LDPE has a much higher molar mass, so heavy entanglement keeps chains from aligning into crystals",
        },
        {
          label: "c",
          text: "LDPE chains carry short and long side branches that prevent close parallel packing into a crystal lattice",
        },
        {
          label: "d",
          text: "LDPE has polar groups giving stronger secondary bonding, which locks the chains into a disordered arrangement",
        }
      ],
      answer: "c",
      why: "LDPE made by high-pressure radical polymerization has short and long branches along its backbone. These branches keep chains from lying parallel in a tight lattice, so crystallinity and density fall. HDPE is nearly linear, packs efficiently and reaches roughly 80 percent crystallinity.",
      distractors: {
        a: "LDPE is a thermoplastic that melts and can be reprocessed; branching is not cross-linking, so there is no network holding chains apart.",
        b: "Molar mass alone does not set density; HDPE often has comparable or higher molar mass, and it is the branching that disrupts packing.",
        d: "Polyethylene has only carbon and hydrogen and no polar groups, so stronger secondary bonding does not exist and cannot explain the loose packing.",
      },
      concept: "linear → HDPE (dense) · branched → LDPE (less dense)",
      tags: ["confused"],
      misconceptions: {
        a: {
          tag: "branching-equals-crosslinking",
          kind: "conceptual",
        },
        b: {
          tag: "molar-mass-sets-density",
          kind: "conceptual",
        },
        d: {
          tag: "polar-groups-in-polyethylene",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t1-10",
      type: "concept",
      diff: 2,
      text: "A sample of isotactic polypropylene is to be converted into atactic polypropylene, which means changing its configuration rather than only its conformation. Which treatment could achieve this?",
      options: [
        {
          label: "a",
          text: "A chemical reaction that breaks and re-forms bonds at backbone stereocentres, inverting a share of them",
        },
        {
          label: "b",
          text: "Melting the sample so that segments rotate about backbone C–C bonds into a random coil",
        },
        {
          label: "c",
          text: "Cold-drawing the sample so that chains align and extend along the draw direction",
        },
        {
          label: "d",
          text: "Dissolving the sample in hot solvent so that the coils expand and mix with solvent molecules",
        }
      ],
      answer: "a",
      why: "Configuration, such as tacticity, is fixed by covalent bonding at the stereocentres, so changing it needs a chemical reaction that breaks and re-forms bonds. Melting, drawing and dissolving only change conformation through bond rotation, and the isotactic sequence is preserved.",
      distractors: {
        b: "Melting allows rotation about single bonds, which alters conformation, but the stereocentres keep their arrangement and the chains remain isotactic when cooled.",
        c: "Cold-drawing aligns and extends chains, which is a conformational and orientation change, and the covalent stereochemistry along each chain is untouched.",
        d: "Dissolving separates and expands the coils without breaking covalent bonds, so the tacticity of every chain is the same in solution as in the solid.",
      },
      concept: "configuration ≠ conformation",
      tags: ["confused"],
      misconceptions: {
        b: {
          tag: "heating-changes-configuration",
          kind: "conceptual",
        },
        c: {
          tag: "orientation-equals-configuration",
          kind: "conceptual",
        },
        d: {
          tag: "dissolution-changes-tacticity",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      "id": "t1-11",
      "type": "concept",
      "diff": 3,
      "text": "Which structural explanation best accounts for natural rubber being flexible while gutta-percha is more rigid and crystalline, despite both being polyisoprene?",
      "options": [
        {
            "label": "a",
            "text": "The cis and trans forms have different repeat-unit compositions and molar masses, which alone determine the crystallinity difference."
        },
        {
            "label": "b",
            "text": "The cis geometry introduces kinks that hinder regular packing, whereas straighter trans chains can pack into crystallites."
        },
        {
            "label": "c",
            "text": "Gutta-percha's rigidity is caused by a higher covalent cross-link density, while chain geometry has little effect on packing."
        },
        {
            "label": "d",
            "text": "The cis geometry lets the chain pack in a more regular arrangement, while trans geometry introduces kinks that inhibit crystallization."
        }
      ],
      "answer": "b",
      "why": "Both are polyisoprene. The cis/trans geometry at the double bond changes chain shape and packing: cis chains are more kinked and pack less regularly; trans chains are straighter and more readily crystallize.",
      "distractors": {
        "d": "This reverses the effect of cis/trans geometry on chain packing.",
        "a": "The polymers share the same repeat-unit chemistry; the stereogeometry differs.",
        "c": "Crystallinity follows chain geometry and packing, not a higher cross-link density as stated."
      },
      "concept": "Same repeat-unit chemistry, different cis/trans configuration and chain packing.",
      "tags": [
        "confused"
      ]
    },
    {
      id: "t1-12",
      type: "recall",
      diff: 1,
      text: "In source-based copolymer nomenclature, what does the connective -co- indicate?",
      options: [
        { label: "a", text: "The monomer units follow a random sequence specifically." },
        { label: "b", text: "The monomer units alternate in a regular A–B sequence." },
        { label: "c", text: "The chain contains long blocks of each monomer." },
        { label: "d", text: "The copolymer sequence is unspecified or not stated." }
      ],
      answer: "d",
      why: "The connective **-co-** indicates a copolymer with an unspecified sequence arrangement. More specific connectives identify architectures such as **-ran-** (random) and **-alt-** (alternating); block copolymers are designated with **-block-**.",
      distractors: {
        a: "Random sequence is specified more narrowly by -ran-; -co- alone does not assert randomness.",
        b: "Alternating sequence is designated by -alt-.",
        c: "Block architecture requires a block descriptor; -co- alone does not specify it."
      },
      tags: ["revision"],
    },
    {
      id: "t1-13",
      type: "apply",
      diff: 3,
      text: "A reusable container must be softened by heating, reshaped by melt processing, and solidified by cooling after each use, without a curing reaction. Which polymer class is designed for this repeated processing route?",
      options: [
        { label: "a", text: "Thermoplastic polymer" },
        { label: "b", text: "Fully cured thermosetting polymer" },
        { label: "c", text: "Covalently vulcanized elastomer" },
        { label: "d", text: "Uncured thermosetting resin that forms an irreversible network during its first cure" }
      ],
      answer: "a",
      why: "A **thermoplastic** softens when heated and solidifies on cooling without undergoing an irreversible network-forming cure. This permits repeated melt processing, provided the processing temperature and conditions do not cause significant degradation.",
      distractors: {
        b: "A fully cured thermoset has a permanent covalent network; it does not melt and flow on reheating.",
        c: "Conventional vulcanization creates covalent cross-links that prevent the rubber from being remelted like a thermoplastic.",
        d: "An uncured thermosetting resin can flow during its initial shaping step, but curing creates an irreversible network; it cannot be repeatedly remelted after cure."
      },
      concept: "thermoplastic = melt-reprocessable · cured thermoset = infusible network",
      tags: ["revision"],
    },
    {
      id: "t1-14",
      type: "assertreason",
      diff: 2,
      assertion: "Poly(vinyl alcohol) cannot be made by direct polymerization of its monomer, vinyl alcohol.",
      reason: "Vinyl alcohol tautomerizes to acetaldehyde, so PVA is instead produced by hydrolysis of polyvinyl acetate.",
      options: [
        { label: "a", text: "A is true, R is false" },
        { label: "b", text: "Both A and R are true, and R is the correct explanation of A" },
        { label: "c", text: "Both A and R are true, but R is NOT the correct explanation of A" },
        { label: "d", text: "A is false, R is true" }
      ],
      answer: "b",
      why: "Vinyl alcohol is the enol tautomer of acetaldehyde and readily tautomerizes to the more stable aldehyde. PVA is therefore commonly made by hydrolysing or alcoholysing poly(vinyl acetate), rather than by polymerizing vinyl alcohol directly.",
      distractors: {
        a: "The assertion is true, but the reason is also true and explains why direct vinyl-alcohol polymerization is not the practical route.",
        c: "The reason is not merely related background: tautomerization is the chemical reason vinyl alcohol is not a stable monomer feedstock.",
        d: "The assertion is not false; vinyl alcohol readily tautomerizes to acetaldehyde.",
      },
      concept: "enol–keto tautomerism",
      tags: ["confused"],
    },
    {
      id: "t1-15",
      type: "sequence",
      diff: 2,
      text: "Order these milestones chronologically, earliest first: (1) Ziegler–Natta stereospecific catalysis (2) Bakelite commercialized (3) Staudinger's macromolecular hypothesis (4) Carothers' nylon & step-growth theory (5) Celluloid (Hyatt)",
      options: [
        { label: "a", text: "2 → 5 → 3 → 1 → 4" },
        { label: "b", text: "5 → 2 → 4 → 3 → 1" },
        { label: "c", text: "5 → 2 → 3 → 4 → 1" },
        { label: "d", text: "5 → 3 → 2 → 4 → 1" }
      ],
      answer: "c",
      why: "Celluloid **1868** → Bakelite **1909** → Staudinger's hypothesis **1920s** → Carothers' nylon work **1930s** → Ziegler–Natta **1950s**.",
      distractors: {
        d: "Staudinger (1920s) came after Bakelite (1909), not before.",
        b: "Carothers (1930s) came after Staudinger (1920s).",
      },
      tags: ["revision"],
    },
    {
      id: "t1-16",
      type: "match",
      diff: 2,
      text: "Match each polymer abbreviation with its full name.",
      tableRows: [
        ["1", "POM", "", "(i) polyethylene terephthalate"],
        ["2", "PET", "", "(ii) polyoxymethylene (polyacetal)"],
        ["3", "PMMA", "", "(iii) polytetrafluoroethylene"],
        ["4", "PTFE", "", "(iv) poly(methyl methacrylate)"],
      ],
      options: [
        { label: "a", text: "1-i, 2-ii, 3-iii, 4-iv" },
        { label: "b", text: "1-ii, 2-iv, 3-i, 4-iii" },
        { label: "c", text: "1-ii, 2-i, 3-iv, 4-iii" },
        { label: "d", text: "1-iv, 2-iii, 3-ii, 4-i" }
      ],
      answer: "c",
      why: "POM = polyoxymethylene (polyacetal) · PET = polyethylene terephthalate · PMMA = poly(methyl methacrylate) · PTFE = polytetrafluoroethylene.",
      tags: ["revision"],
    },
    {
      id: "t1-17",
      type: "statement",
      diff: 2,
      text: "Which statements about conventional, lightly cross-linked elastomers (rubbers) are correct?",
      statements: [
        {
          num: 1,
          text: "In service the rubber is held in its rubbery state, at a temperature well above its glass-transition temperature.",
        },
        {
          num: 2,
          text: "Sparse cross-links help prevent permanent chain slippage when the rubber is stretched far.",
        },
        {
          num: 3,
          text: "Recovery after large strain is mainly driven by stretching and relaxing of covalent bond lengths, which is an energy effect.",
        },
        {
          num: 4,
          text: "Raising the cross-link density makes the rubber softer and more extensible.",
        }
      ],
      options: [
        {
          label: "a",
          text: "2, 3 and 4 only",
        },
        {
          label: "b",
          text: "1 and 2 only",
        },
        {
          label: "c",
          text: "1, 3 and 4 only",
        },
        {
          label: "d",
          text: "1, 2 and 3 only",
        }
      ],
      answer: "b",
      why: "Statements 1 and 2 are correct: rubbers work above Tg, and a few junctions stop chains sliding past each other permanently. Statement 3 is false because recovery is mainly entropic, as stretched chains return to more disordered coils. Statement 4 is false because more cross-links make the rubber stiffer and less extensible.",
      distractors: {
        a: "Accepts false statements 3 and 4 and rejects true statement 1, wrongly thinking the elastomer works below its glass transition and recovers by bond energy.",
        c: "Accepts false statements 3 and 4 and rejects true statement 2, ignoring that cross-links stop permanent flow and that recovery is entropy driven.",
        d: "Includes false statement 3 by treating rubber elasticity as bond stretching, when it comes mainly from chains returning to higher-entropy coiled states.",
      },
      tags: ["confused"],
      misconceptions: {
        a: {
          tag: "rubber-below-tg",
          kind: "conceptual",
        },
        c: {
          tag: "crosslinks-soften-rubber",
          kind: "conceptual",
        },
        d: {
          tag: "energy-elasticity-in-rubber",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t1-18",
      type: "concept",
      diff: 3,
      text: "Glycerol (three –OH groups) is heated with phthalic anhydride (two reactive groups) while water is removed. The mixture stays a soluble, flowing liquid for a long time and then abruptly turns into an insoluble gel. What explains this behaviour?",
      options: [
        {
          label: "a",
          text: "Trifunctional glycerol reacts faster than difunctional units, and the faster rate by itself creates the cross-links",
        },
        {
          label: "b",
          text: "The water released by condensation hydrogen-bonds the chains into a gel as its concentration builds up",
        },
        {
          label: "c",
          text: "Trifunctional units give a network from the first bond formed, so the early liquid should already be insoluble",
        },
        {
          label: "d",
          text: "Glycerol acts as a branch point, and conversion eventually reaches the gel point where one connected network forms",
        }
      ],
      answer: "d",
      why: "Each glycerol unit can start three chains, so branched molecules grow as conversion rises. At a critical conversion, the gel point, the branched molecules join into one network spanning the sample, and the mixture suddenly becomes insoluble. Before that point only finite branched molecules exist, which stay soluble.",
      distractors: {
        a: "Network formation comes from multifunctional covalent connectivity, not from a faster rate, and rate only changes how soon the gel point is reached.",
        b: "The released water leaves the reaction and does not glue chains; gelation comes from covalent bonds between branched molecules, not hydrogen bonding.",
        c: "Network formation is not instant, because many finite branched molecules form first, and gelation appears only after enough conversion has occurred.",
      },
      concept: "functionality > 2 enables branching; gelation depends on conversion and stoichiometry",
      tags: ["confused"],
      misconceptions: {
        a: {
          tag: "rate-causes-crosslinking",
          kind: "conceptual",
        },
        b: {
          tag: "condensate-glues-chains",
          kind: "conceptual",
        },
        c: {
          tag: "gelation-at-zero-conversion",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t1-19",
      type: "recall",
      diff: 1,
      text: "For an individual linear polymer chain, degree of polymerization (DP) is the number of:",
      options: [
        { label: "a", text: "monomer molecules in the whole sample" },
        { label: "b", text: "chains in one mole of polymer" },
        { label: "c", text: "repeat units in one polymer chain" },
        { label: "d", text: "functional groups per repeat unit" }
      ],
      answer: "c",
      why: "**DP = repeat units per chain**; $M \\approx DP \\times M_{repeat}$.",
      distractors: {
        a: "The sample contains many chains, each with its own DP; DP is defined per chain.",
        b: "This is not a count of chains in a mole of sample; it counts repeat units along one chain.",
        d: "Functional groups describe chemical functionality, not the chain-length measure DP.",
      },
      tags: ["revision"],
    },
    {
      id: "t1-20",
      type: "compare",
      diff: 2,
      text: "Distinguish a *branched* polymer from a *cross-linked* polymer.",
      options: [
        { label: "a", text: "A branch is a side-chain segment attached to a backbone; cross-links connect chain segments into a network." },
        { label: "b", text: "Branching and cross-linking are both side chains on one molecule; neither connects two separate polymer chains." },
        { label: "c", text: "Branches are intermolecular attractions between chains, while cross-links are weak intramolecular side chains." },
        { label: "d", text: "The terms describe the same architecture; both mean a polymer with more than one linear chain segment." }
      ],
      answer: "a",
      why: "Branching describes side-chain segments attached to a polymer backbone. Cross-linking describes covalent connections between chain segments that build a network. A simple cross-link may join two separate chains, but the defining result is a connected network.",
      distractors: {
        b: "Branching creates covalently attached side-chain segments; cross-linking creates additional covalent connections between chain segments.",
        c: "Branches are covalent parts of the polymer architecture, not intermolecular attractions; cross-links are covalent network connections.",
        d: "Branching and cross-linking are different topologies: a branched molecule can remain soluble, while sufficient cross-linking creates a network.",
      },
      concept: "topology: linear / branched / cross-linked",
      tags: ["confused"],
    },
    {
      id: "t1-21",
      type: "numerical",
      diff: 2,
      text: "Nylon 6,6 has the repeat unit –[NH(CH₂)₆NHCO(CH₂)₄CO]– with $M_0 = 226$ g/mol, which contains one diamine residue and one diacid residue. A sample has $M_n = 33{,}900$ g/mol. Choose the closest value of $DP_n$, counted as the number of whole repeat units per chain.",
      options: [
        {
          label: "a",
          text: "300",
        },
        {
          label: "b",
          text: "75",
        },
        {
          label: "c",
          text: "1500",
        },
        {
          label: "d",
          text: "150",
        }
      ],
      answer: "d",
      why: "$DP_n = M_n / M_0 = 33{,}900 / 226 = 150$ whole repeat units per chain. Each repeat unit holds two monomer residues, so there are about 300 residues, but the question counts whole repeat units.",
      distractors: {
        a: "300 divides by 113, the mass of one monomer residue, and so counts residues instead of whole repeat units of mass 226.",
        b: "75 divides by 452, the mass of two repeat units, so each pair of repeat units was counted as one.",
        c: "1500 results from a decimal slip, dividing by 22.6 instead of 226, which makes the answer ten times too large.",
      },
      concept: "$DP = M_n / M_{repeat}$",
      tags: ["numeric", "formula"],
      misconceptions: {
        a: {
          tag: "counted-residues-not-repeat-units",
          kind: "mathematical",
        },
        b: {
          tag: "doubled-repeat-mass",
          kind: "mathematical",
        },
        c: {
          tag: "decimal-place-slip",
          kind: "mathematical",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t1-22",
      type: "graph",
      diff: 3,
      text: "Tensile strength measured on one polymer at increasing degree of polymerization (DP) is: DP 30 gives 8 MPa; DP 150 gives 30 MPa; DP 500 gives 52 MPa; DP 3000 gives 55 MPa. What do these data show?",
      tableRows: [],
      options: [
        {
          label: "a",
          text: "Strength is proportional to DP throughout the range, since each extra repeat unit adds the same strength",
        },
        {
          label: "b",
          text: "Strength levels off at high DP, so raising DP from 500 to 3000 adds only a small gain",
        },
        {
          label: "c",
          text: "Strength peaks near DP 500 and then falls, which shows that longer chains degrade during testing",
        },
        {
          label: "d",
          text: "Strength becomes constant above DP 500 because the chains are then fully crystalline in the solid",
        }
      ],
      answer: "b",
      why: "Strength rises steeply from DP 30 to 500 (8 to 52 MPa), but the further six-fold increase in DP adds only 3 MPa, about 6 percent. This is a plateau with diminishing returns. The data do not identify the mechanism, so crystallinity or degradation cannot be inferred.",
      distractors: {
        a: "Strength is not proportional to DP: going from DP 500 to 3000 multiplies DP by six but raises strength by only about 6 percent.",
        c: "The measured strength rises slightly from 52 to 55 MPa, so there is no fall, and the data say nothing about degradation during testing.",
        d: "The data contain no crystallinity measurement, and strength is still rising slightly, so full crystallisation cannot be concluded from this table.",
      },
      concept: "property-specific diminishing returns with increasing degree of polymerization",
      tags: ["confused"],
      misconceptions: {
        a: {
          tag: "linear-property-dp-assumed",
          kind: "conceptual",
        },
        c: {
          tag: "strength-falls-at-high-dp",
          kind: "conceptual",
        },
        d: {
          tag: "plateau-implies-full-crystallinity",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t1-23",
      type: "apply",
      diff: 3,
      text: "An engineering component must resist dissolving during repeated solvent exposure; limited swelling is acceptable. Which polymer architecture is most appropriate?",
      options: [
        { label: "a", text: "High-molecular-weight linear thermoplastic" },
        { label: "b", text: "Highly crystalline linear thermoplastic" },
        { label: "c", text: "Covalently cross-linked polymer network" },
        { label: "d", text: "Uncross-linked branched thermoplastic" }
      ],
      answer: "c",
      why: "A covalently cross-linked network cannot dissolve into separate chains because its chains are joined into one macroscopic structure. It may **swell** as solvent enters the network, so the stem correctly allows limited swelling. Uncross-linked thermoplastics can dissolve in suitable solvents.",
      distractors: {
        a: "Low-molecular-weight linear chains are generally easier, not harder, to dissolve once a compatible solvent is present.",
        b: "Without permanent network junctions, compatible solvent molecules can separate and solvate the chains.",
        d: "Branching alone does not create a permanent network; an uncross-linked branched polymer can still dissolve."
      },
      concept: "covalent network → insoluble but potentially swellable",
      tags: ["revision"],
    },
    {
      id: "t1-24",
      type: "match",
      diff: 2,
      text: "Match each polymer example with its most characteristic broad material class.",
      tableRows: [
        ["1", "Polyethylene", "", "(i) thermosetting polymer"],
        ["2", "Bakelite (phenolic resin)", "", "(ii) elastomer"],
        ["3", "Vulcanized natural rubber", "", "(iii) thermoplastic"],
        ["4", "Styrene–butadiene–styrene (SBS)", "", "(iv) thermoplastic elastomer"],
      ],
      options: [
        { label: "a", text: "1-iii, 2-i, 3-ii, 4-iv" },
        { label: "b", text: "1-i, 2-iii, 3-iv, 4-ii" },
        { label: "c", text: "1-ii, 2-i, 3-iii, 4-iv" },
        { label: "d", text: "1-iii, 2-ii, 3-i, 4-iv" }
      ],
      answer: "a",
      why: "Polyethylene is a **thermoplastic**; cured Bakelite is a **thermoset**; vulcanized natural rubber is a covalently cross-linked **elastomer**; and SBS is a **thermoplastic elastomer** whose physical polystyrene domains act as reversible junctions.",
      distractors: {
        b: "This assigns polyethylene to thermoset and vulcanized rubber to thermoplastic elastomer.",
        c: "This incorrectly classifies polyethylene as an elastomer and vulcanized rubber as a thermoplastic.",
        d: "This swaps the classifications of Bakelite and vulcanized natural rubber."
      },
      tags: ["revision"],
    },
    {
      id: "t1-25",
      type: "concept",
      diff: 2,
      text: "Why is a *thermoplastic elastomer* like SBS reprocessable even though it behaves like a vulcanized rubber in service?",
      options: [
        { label: "a", text: "It has chemical cross-links that break at low temperature." },
        { label: "b", text: "It contains no cross-links of any kind — the rubbery behaviour is an illusion." },
        { label: "c", text: "It slowly reverts to a liquid at body temperature." },
        { label: "d", text: "Its cross-links are physical (glassy PS domains) that disassemble on heating." }
      ],
      answer: "d",
      why: "In SBS the hard **polystyrene end-blocks** aggregate into glassy domains that act as *physical* cross-links. Heating above the PS glass-transition temperature softens these domains, allowing the material to flow and be remoulded. No permanent covalent vulcanization is required.",
      distractors: {
        a: "The hard domains are physical junctions; covalent cross-links do not normally dissociate reversibly just by mild heating.",
        b: "The glassy domains are real physical cross-links, which help the material recover after deformation.",
        c: "SBS does not become a liquid at body temperature; its hard domains remain glassy under ordinary service conditions.",
      },
      concept: "TPE: physical, not chemical, cross-links",
      tags: ["confused"],
    },
    {
      id: "t1-26",
      type: "higher",
      diff: 4,
      text: "Poly(vinyl acetate) is saponified to PVA, which is then blended with starch for a biodegradable film. Which pair correctly identifies the chemistry of the two operations?",
      options: [
        { label: "a", text: "Condensation polymerization, followed by a second condensation reaction between PVA and starch." },
        { label: "b", text: "Addition polymerization, followed by copolymerization of PVA with starch." },
        { label: "c", text: "Radical chain scission, followed by covalent graft polymerization of starch onto PVA." },
        { label: "d", text: "Hydrolysis (saponification), followed by physical blending of PVA with starch." }
      ],
      answer: "d",
      why: "Saponification converts acetate ester groups on PVAc into hydroxyl groups by **hydrolysis**. Blending PVA with starch is a physical mixing operation unless a separate chemical reaction is specified.",
      distractors: {
        a: "Neither operation is a new condensation polymerization: the first modifies existing PVAc chains, and the second is stated as blending.",
        b: "The PVAc-to-PVA conversion is not addition polymerization, and blending does not make starch a comonomer.",
        c: "The described conversion is not radical chain scission, and no grafting reaction is specified."
      },
      concept: "polymer-analogous reaction vs polymerization vs physical blending",
      tags: ["confused"],
    },
    {
      "id": "t1-27",
      "type": "recall",
      "diff": 1,
      "text": "A polymer is classified as semi-synthetic when it is produced by:",
      "options": [
        {
            "label": "a",
            "text": "physically blending natural and synthetic polymers without chemically modifying either."
        },
        {
            "label": "b",
            "text": "using a natural polymer without chemically changing its structure."
        },
        {
            "label": "c",
            "text": "chemically modifying a naturally occurring polymer backbone."
        },
        {
            "label": "d",
            "text": "polymerizing synthetic monomers without a natural-polymer precursor."
        }
      ],
      "answer": "c",
      "why": "Semi-synthetic polymers are made by chemically modifying a natural polymer, as in cellulose acetate or cellulose nitrate. A physical blend does not make either component semi-synthetic.",
      "distractors": {
        "b": "That remains a natural polymer in its unmodified form.",
        "d": "That describes a fully synthetic polymer.",
        "a": "That describes a polymer blend rather than a chemically modified natural polymer."
      },
      "tags": [
        "revision"
      ]
    },
    {
      id: "t1-28",
      type: "statement",
      diff: 3,
      text: "Which statements about polymer molecular architecture and stereochemistry are correct?",
      statements: [
        {
          num: 1,
          text: "A star polymer consists of a linear backbone that carries many side chains along its length.",
        },
        {
          num: 2,
          text: "Ideal dendrimers have broad molar-mass distributions because branching occurs at random positions.",
        },
        {
          num: 3,
          text: "Rotation about a backbone C–C single bond changes the conformation of a chain without breaking covalent bonds.",
        },
        {
          num: 4,
          text: "Cis and trans polyisoprene differ in configuration, so converting one into the other needs bond breaking and re-forming.",
        }
      ],
      options: [
        {
          label: "a",
          text: "1, 2 and 3 only",
        },
        {
          label: "b",
          text: "3 and 4 only",
        },
        {
          label: "c",
          text: "1 and 4 only",
        },
        {
          label: "d",
          text: "2, 3 and 4 only",
        }
      ],
      answer: "b",
      why: "Statement 3 is true because conformation changes by rotation about single bonds. Statement 4 is true because cis/trans geometry about the C=C bond is configuration, fixed by bonding. Statement 1 describes a comb polymer, not a star, and statement 2 is false because ideal dendrimers have regular, generation-defined branching and narrow distributions.",
      distractors: {
        a: "Accepts false statements 1 and 2 and rejects true statement 4, mixing up star and comb polymers and the regularity of dendrimers.",
        c: "Accepts false statement 1, which describes a comb rather than a star polymer, and rejects true statement 3 about bond rotation and conformation.",
        d: "Accepts false statement 2, since ideal dendrimers have regular generation-defined branching and a narrow molar-mass distribution, not random branching.",
      },
      concept: "configuration = fixed by bonding · conformation = rotation",
      tags: ["confused"],
      misconceptions: {
        a: {
          tag: "star-comb-mixed-up",
          kind: "conceptual",
        },
        c: {
          tag: "star-comb-mixed-up",
          kind: "conceptual",
        },
        d: {
          tag: "dendrimer-random-branching",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t1-29",
      type: "compare",
      diff: 2,
      text: "Two copolymers of monomers A and B each contain 50 mol% A. Chain segments are: copolymer P, –ABABABABABAB–; copolymer Q, –AABABBBABAABBA–. How are P and Q best described?",
      options: [
        {
          label: "a",
          text: "P is alternating and Q is random; their overall composition is the same but the sequence order differs",
        },
        {
          label: "b",
          text: "P and Q are the same type of copolymer, because both contain equal amounts of A and B",
        },
        {
          label: "c",
          text: "P is a block copolymer and Q is a graft copolymer, because they differ in how A and B are arranged",
        },
        {
          label: "d",
          text: "P is random and Q is alternating, because the irregular chain is the one that follows a fixed rule",
        }
      ],
      answer: "a",
      why: "P follows a strict A–B–A–B order, which defines an alternating copolymer. Q has a statistically irregular order, which defines a random copolymer. Both contain 50 mol% A, so overall composition is identical and only the sequence arrangement distinguishes them.",
      distractors: {
        b: "Equal overall composition does not determine sequence; alternating and random copolymers can have the same A:B ratio but different order along the chain.",
        c: "Block copolymers have long runs of A followed by long runs of B, and graft copolymers have side chains, so neither term matches these sequences.",
        d: "This swaps the labels: the regular ABAB order is the alternating type, and the irregular order is the random type, not the reverse.",
      },
      tags: ["revision"],
      misconceptions: {
        b: {
          tag: "composition-equals-sequence",
          kind: "conceptual",
        },
        c: {
          tag: "block-graft-confused-with-sequence",
          kind: "conceptual",
        },
        d: {
          tag: "labels-swapped",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t1-30",
      type: "numerical",
      diff: 3,
      text: "A binary addition copolymer contains 40 mol% monomer A ($M_A = 100$ g/mol) and 60 mol% monomer B ($M_B = 50$ g/mol). Assuming no small molecule is eliminated during polymerization, the average molar mass per incorporated repeat-unit residue is:",
      options: [
        { label: "a", text: "70 g/mol" },
        { label: "b", text: "65 g/mol" },
        { label: "c", text: "75 g/mol" },
        { label: "d", text: "50 g/mol" }
      ],
      answer: "a",
      why: "For this addition copolymer, the incorporated residues retain the monomer atoms. The composition-weighted average is $M = 0.40(100) + 0.60(50) = 40 + 30 = \\mathbf{70}$ g/mol per incorporated residue.",
      distractors: {
        b: "65 g/mol does not follow from the stated mole fractions and molar masses.",
        c: "75 g/mol is the equal-mole average: 0.50(100) + 0.50(50).",
        d: "50 g/mol is only the molar mass of monomer B and ignores monomer A."
      },
      concept: "$\\overline{M}_{residue} = \\sum x_i M_i$ for addition copolymerization",
      tags: ["numeric", "formula"],
    },
    {
      id: "t1-31",
      type: "concept",
      diff: 2,
      text: "A polyurethane producer currently makes a soft elastomer and wants to reformulate the same chemistry into a rigid foam board. Which formulation change would best raise stiffness?",
      options: [
        {
          label: "a",
          text: "Increase the share of long, flexible polyether soft segments, so chains gain extra mobility",
        },
        {
          label: "b",
          text: "Lower the isocyanate content, so fewer urethane links form between the polymer chains",
        },
        {
          label: "c",
          text: "Add a plasticiser to depress the glass-transition temperature and ease segment motion",
        },
        {
          label: "d",
          text: "Use a shorter-chain polyol of higher functionality, raising cross-link density",
        }
      ],
      answer: "d",
      why: "Polyurethane stiffness is tuned through the polyol and isocyanate choice. Shorter, higher-functionality polyols and more hard-segment content raise cross-link density and restrict chain motion, giving a rigid network. Long flexible segments, plasticiser or fewer links push in the soft, elastomeric direction.",
      concept: "property requirements drive polymer utilization (Module 2 §1)",
      tags: ["revision"],
      distractors: {
        a: "Long flexible polyether segments increase mobility and lower stiffness, so this change would make the product even softer and more elastomeric.",
        b: "Reducing isocyanate content leaves fewer urethane links and a lower hard-segment fraction, so the network becomes looser and softer, not stiffer.",
        c: "A plasticiser lowers Tg and softens the material by increasing free volume, which is the opposite of what a rigid board needs.",
      },
      misconceptions: {
        a: {
          tag: "flexible-segments-stiffen",
          kind: "conceptual",
        },
        b: {
          tag: "fewer-links-stiffer",
          kind: "conceptual",
        },
        c: {
          tag: "plasticiser-stiffens",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t1-32",
      type: "higher",
      diff: 4,
      text: "A cured phenolic part and a polyethylene part are both heated well above their normal service temperatures. The polyethylene part melts and flows, but the phenolic part stays rigid and eventually chars. Which explanation is correct?",
      options: [
        {
          label: "a",
          text: "Phenolic chains have a higher molar mass than polyethylene, and chain length alone stops them flowing",
        },
        {
          label: "b",
          text: "Cured phenolic is a covalent network, so chains cannot slide past one another, and heating degrades it instead",
        },
        {
          label: "c",
          text: "Phenolic cross-links soften reversibly at the glass transition, so the part flows slowly and re-hardens on cooling",
        },
        {
          label: "d",
          text: "Polyethylene is crystalline so it melts, whereas amorphous phenolic is a glass that does not flow when heated",
        }
      ],
      answer: "b",
      why: "Curing turns the phenolic resin into one covalently bonded network. Chains cannot slide past each other, so it does not melt, and strong heating breaks bonds and chars the part. Polyethylene has no covalent links between chains, only weak secondary bonds, so it softens and flows when heated.",
      distractors: {
        a: "Chain length does not explain it, since a thermoplastic of very high molar mass still melts; the missing flow comes from covalent cross-links.",
        c: "Covalent cross-links do not reverse on reheating; a cured thermoset cannot be remelted and re-hardened like a thermoplastic, so it does not flow.",
        d: "Amorphous thermoplastics such as polystyrene do flow above Tg, so being amorphous does not explain the phenolic; cross-links are the reason.",
      },
      concept: "flowable prepolymer → irreversible cure → infusible network",
      tags: ["confused"],
      misconceptions: {
        a: {
          tag: "molar-mass-explains-infusibility",
          kind: "conceptual",
        },
        c: {
          tag: "thermoset-reversible-crosslinks",
          kind: "conceptual",
        },
        d: {
          tag: "amorphous-never-flows",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },

    {
      id: "t1-33",
      type: "concept",
      diff: 2,
      text: "According to the lecture's styrene-butadiene rubber (SBR) example, what happens as styrene content increases?",
      options: [
        { label: "a", text: "Tensile strength decreases, while elongation and abrasion resistance increase." },
        { label: "b", text: "Tensile strength increases, while elongation and abrasion resistance decrease." },
        { label: "c", text: "Tensile strength and elongation increase, while abrasion resistance decreases." },
        { label: "d", text: "Tensile strength decreases, while elongation and abrasion resistance both decrease." }
      ],
      answer: "b",
      why: "The source p.16 slide states that increasing the styrene (plastic) content of SBR increases tensile strength, while elongation and abrasion resistance decrease. This is the lecture's specific SBR trend.",
      distractors: {
        a: "This reverses the direction of all three properties stated on the slide.",
        c: "This gives the wrong direction for elongation as styrene content increases.",
        d: "It gives the wrong direction for tensile strength; the lecture states that tensile strength increases."
      },
      concept: "SBR styrene-content trend: tensile strength rises; elongation and abrasion resistance fall",
      tags: ["reviewed", "revision"],
      qsLevel: 2,
      sub: "T1.5",
      misconceptions: {
        a: { tag: "trend-reversal", kind: "observation" },
        c: { tag: "elongation-trend", kind: "observation" },
        d: { tag: "elongation-trend", kind: "observation" }
      },
      qsScore: 95,
    },
    {
      id: "t1-34",
      type: "match",
      diff: 2,
      text: "According to the lecture's functionality table, match each compound with its printed functionality.",
      tableRows: [
        ["1", "Glycine", "", "(i) Monofunctional"],
        ["2", "Lactic acid", "", "(ii) Bifunctional"],
        ["3", "Malic acid", "", "(iii) Trifunctional"]
      ],
      options: [
        { label: "a", text: "1–ii, 2–iii, 3–i" },
        { label: "b", text: "1–i, 2–ii, 3–iii" },
        { label: "c", text: "1–ii, 2–ii, 3–iii" },
        { label: "d", text: "1–iii, 2–i, 3–ii" }
      ],
      answer: "c",
      why: "The p.50 table counts one amino and one carboxyl group in glycine, one hydroxyl and one carboxyl group in lactic acid, and one hydroxyl plus two carboxyl groups in malic acid.",
      distractors: {
        a: "This assigns three groups to lactic acid and only one group to malic acid.",
        b: "This misses glycine's amino group when counting its reactive functionality.",
        d: "This reverses the functionality classifications shown for these compounds in the lecture table.",
      },
      concept: "Functionality is the number of reactive groups counted in the source table",
      tags: ["reviewed", "revision"],
      qsLevel: 2,
      sub: "T1.1",
      misconceptions: {
        a: { tag: "miscounted-functional-groups", kind: "conceptual" },
        b: { tag: "missed-amino-group", kind: "observation" },
        d: { tag: "reversed-functionality", kind: "conceptual" }
      },
      qsScore: 95,
    },
  ],
};

export default T1;
