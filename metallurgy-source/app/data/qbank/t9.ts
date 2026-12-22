import type { TopicSource } from "../../mt203/types";

/**
 * MT203 — Topic 9: Polymer Blends, Composites & Degradation
 * Source: Module 2 §6–7. 35 questions.
 */
const T9: TopicSource = {
  id: "t9",
  module: "m2",
  title: "Blends, Composites & Degradation",
  subtitle: "Topic 9 · mixing rules, compatibilization and how polymers fail",
  subs: [
    { id: "T9.1", title: "Blend miscibility and thermodynamics" },
    { id: "T9.2", title: "Mixing rules and compatibilization" },
    { id: "T9.3", title: "Rubber toughening" },
    { id: "T9.4", title: "Reinforcement and composites" },
    { id: "T9.5", title: "Polymer modification" },
    { id: "T9.6", title: "Degradation and stabilization" },
    { id: "T9.7", title: "Biodegradable and sustainable polymers" },
  ],
  questions: [
    {
      id: "t9-01",
      type: "recall",
      diff: 1,
      text: "For a homogeneous polymer blend at a given composition to be locally stable against small composition fluctuations, the Gibbs free energy of mixing must satisfy:",
      options: [
        { label: "a", text: "$\\Delta S_{mix} = 0$" },
        { label: "b", text: "$\\Delta G_{mix} > 0$" },
        { label: "c", text: "$\\Delta G_{mix} < 0$ and $\\partial^2\\Delta G/\\partial\\phi^2 > 0$" },
        { label: "d", text: "$\\Delta H_{mix} = 0$ only" }
      ],
      answer: "c",
      why: "A negative $\\Delta G_{mix}$ makes mixing favourable relative to the unmixed state, while positive curvature ($\\partial^2\\Delta G/\\partial\\phi^2>0$) indicates local stability against small composition fluctuations. This curvature condition is local; global single-phase miscibility requires the free-energy curve to remain below the phase-separated common-tangent construction over the relevant composition range.",
      concept: "$\\Delta G = \\Delta H - T\\Delta S$ + curvature condition",
      tags: ["revision"],
    },
    {
      id: "t9-02",
      type: "concept",
      diff: 3,
      text: "A mixture of two small-molecule liquids with a slightly positive heat of mixing dissolves to a single phase, yet two polymers with the same slightly positive heat of mixing per unit volume separate into two phases. Which explanation is correct?",
      options: [
        {
          label: "a",
          text: "The two polymers have identical solubility parameters, so nothing favours mixing and the chains stay in separate phases.",
        },
        {
          label: "b",
          text: "Polymers gain a larger entropy on mixing than small molecules, but their high viscosity stops the chains diffusing, so demixing is purely kinetic.",
        },
        {
          label: "c",
          text: "Each chain counts as one molecule, so the entropy of mixing per unit volume falls as 1/N and the small positive ΔH outweighs TΔS.",
        },
        {
          label: "d",
          text: "Polymer melts are already cross-linked into networks, so chains cannot interpenetrate and the free energy of mixing becomes irrelevant.",
        }
      ],
      answer: "c",
      why: "The combinatorial entropy of mixing per unit volume scales roughly as 1/N for chains of N segments, so it becomes tiny for polymers. The same small positive ΔH that small molecules tolerate then exceeds TΔS, giving ΔG greater than zero and phase separation.",
      concept: "Flory–Huggins: χ must be very small for polymer miscibility",
      tags: ["confused"],
      distractors: {
        a: "Identical solubility parameters would make the enthalpy of mixing close to zero and favour miscibility, so this reverses the logic and cannot explain demixing.",
        b: "This confuses thermodynamics with kinetics: the entropy gain per unit volume is actually smaller for long chains, and viscosity only slows demixing, it does not cause it.",
        d: "Thermoplastic melts are not networks; chains can interdiffuse, and the stem is about thermodynamic immiscibility, which still depends on ΔG of mixing.",
      },
      misconceptions: {
        a: {
          tag: "identical-solubility-parameter-immiscible",
          kind: "conceptual",
        },
        b: {
          tag: "kinetic-versus-thermodynamic-demixing",
          kind: "conceptual",
        },
        d: {
          tag: "polymers-always-crosslinked",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t9-03",
      type: "concept",
      diff: 3,
      text: "A researcher wants to prepare a single-phase (miscible) polymer blend by melt mixing. Which pair is most likely to succeed?",
      options: [
        {
          label: "a",
          text: "Poly(vinyl phenol) with PMMA, because phenolic O–H groups hydrogen-bond to ester C=O groups and make the mixing enthalpy negative.",
        },
        {
          label: "b",
          text: "Polyethylene with a polyamide, because the amide groups disperse through the hydrocarbon and lower the enthalpy of mixing.",
        },
        {
          label: "c",
          text: "Two polymers with very different solubility parameters, because a large mismatch raises the entropy of mixing and drives interdiffusion.",
        },
        {
          label: "d",
          text: "Two fully cured cross-linked networks, because covalent bonds in each let the chains interpenetrate at the molecular level.",
        }
      ],
      answer: "a",
      why: "Specific interactions such as hydrogen bonding between a donor and an acceptor can make the enthalpy of mixing negative, which beats the very small entropy gain of mixing long chains. Poly(vinyl phenol) and PMMA is the classic example of this.",
      concept: "miscibility usually needs attractive specific interactions",
      tags: ["confused"],
      distractors: {
        b: "A non-polar polyolefin and a polar polyamide have strongly unlike cohesive energies and no favourable specific interaction, so they stay immiscible despite the polar groups.",
        c: "A large solubility parameter mismatch gives a large positive enthalpy of mixing, and the mixing entropy of polymers is tiny, so this pair phase-separates.",
        d: "Cross-linked networks cannot diffuse into each other at all, so molecular-level mixing is blocked and no single-phase blend can form from them.",
      },
      misconceptions: {
        b: {
          tag: "polar-nonpolar-miscible",
          kind: "conceptual",
        },
        c: {
          tag: "solubility-mismatch-raises-entropy",
          kind: "conceptual",
        },
        d: {
          tag: "crosslinked-networks-interdiffuse",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t9-04",
      type: "numerical",
      diff: 3,
      text: "A blend is 70 wt% PE ($\\rho = 0.92$ g/cm³) and 30 wt% PS ($\\rho = 1.05$ g/cm³). Using $1/\\rho = \\sum w_i/\\rho_i$, the blend density is:",
      options: [
        { label: "a", text: "1.02 g/cm³" },
        { label: "b", text: "0.96 g/cm³" },
        { label: "c", text: "0.99 g/cm³" },
        { label: "d", text: "0.90 g/cm³" }
      ],
      answer: "b",
      why: "$\\dfrac{1}{\\rho} = \\dfrac{0.70}{0.92} + \\dfrac{0.30}{1.05} = 0.7609 + 0.2857 = 1.0466$ → $\\rho = \\mathbf{0.956} \\approx 0.96$ g/cm³.",
      distractors: {
        a: "1.02 is the arithmetic (volume-ignoring) mean — the density rule is reciprocal.",
      },
      concept: "$1/\\rho_{blend} = \\sum w_i/\\rho_i$",
      tags: ["numeric", "formula"],
    },
    {
      id: "t9-05",
      type: "numerical",
      diff: 3,
      text: "A composite contains continuous, aligned glass fibres (E = 70 GPa) at 35 vol% in a polyamide matrix (E = 2.0 GPa), with perfect bonding. Using the parallel (Voigt) rule, estimate the modulus measured along the fibres, to the nearest 0.1 GPa.",
      options: [
        {
          label: "a",
          text: "25.8 GPa",
        },
        {
          label: "b",
          text: "46.2 GPa",
        },
        {
          label: "c",
          text: "3.0 GPa",
        },
        {
          label: "d",
          text: "36.0 GPa",
        }
      ],
      answer: "a",
      why: "Along the fibres both phases strain equally, so E = φf·Ef + φm·Em = 0.35(70) + 0.65(2.0) = 24.5 + 1.3 = 25.8 GPa. The stiff fibres dominate in proportion to their volume fraction.",
      distractors: {
        b: "46.2 GPa comes from swapping the fractions, using 0.65 for the fibres and 0.35 for the matrix, which overstates the fibre contribution badly.",
        c: "3.0 GPa is the series (Reuss) result 1/(0.35/70 + 0.65/2.0), valid for loading perpendicular to the fibres, not along them.",
        d: "36.0 GPa is the simple average of the two moduli, (70 + 2.0)/2, which ignores that the fibres only occupy 35 percent of the volume.",
      },
      concept: "Voigt (parallel): $E = \\sum\\phi_iE_i$",
      tags: ["numeric", "formula"],
      misconceptions: {
        b: {
          tag: "swapped-volume-fractions",
          kind: "mathematical",
        },
        c: {
          tag: "reuss-used-for-axial-loading",
          kind: "mathematical",
        },
        d: {
          tag: "unweighted-average-modulus",
          kind: "mathematical",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t9-06",
      type: "concept",
      diff: 3,
      text: "A PP/polyamide-6 blend has coarse polyamide droplets, weak adhesion across the interface and brittle fracture. Adding a few percent of maleic-anhydride-grafted PP gives a fine morphology and much higher toughness. What does the additive do?",
      options: [
        {
          label: "a",
          text: "It dissolves in the polyamide phase and raises its glass transition temperature, which stiffens the droplets so they resist cracking.",
        },
        {
          label: "b",
          text: "It nucleates crystallisation in both phases and raises the blend melting point, so the stronger crystals carry the load.",
        },
        {
          label: "c",
          text: "It cross-links the chains inside each phase into one continuous network, which removes the interface from the blend.",
        },
        {
          label: "d",
          text: "Its PP part sits in the PP phase and its anhydride bonds to polyamide ends, lowering interfacial tension and transferring stress.",
        }
      ],
      answer: "d",
      why: "The graft copolymer is a compatibiliser, a polymeric surfactant. Its PP part entangles with the PP matrix and its anhydride reacts with polyamide end groups, so it lowers interfacial tension, stabilises small droplets and transmits stress across the boundary.",
      concept: "block/graft copolymer = polymeric surfactant",
      tags: ["confused"],
      distractors: {
        a: "The additive is meant to sit at the interface, not dissolve in one phase; Tg changes in one phase would not fix the weak adhesion.",
        b: "Compatibilisers do not work as nucleating agents, and melting point is set by the crystal structure of each polymer, not by an interfacial additive.",
        c: "Bulk cross-linking inside each phase would not remove the interface and would harm processing; the effect comes from localised reaction at the boundary.",
      },
      misconceptions: {
        a: {
          tag: "compatibiliser-dissolves-in-one-phase",
          kind: "conceptual",
        },
        b: {
          tag: "compatibiliser-as-nucleating-agent",
          kind: "conceptual",
        },
        c: {
          tag: "compatibiliser-bulk-crosslinking",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t9-07",
      type: "recall",
      diff: 2,
      text: "In a notched impact test, general-purpose polystyrene fails by one crack at low energy, while HIPS containing about 10 wt% polybutadiene particles absorbs far more energy and shows stress-whitening. What is the main reason?",
      options: [
        {
          label: "a",
          text: "The rubber dissolves in the PS and lowers its Tg, so the glassy matrix behaves like a soft rubbery plastic at room temperature.",
        },
        {
          label: "b",
          text: "The rubber raises the crystallinity of the atactic PS, so the tougher crystalline regions blunt the advancing crack.",
        },
        {
          label: "c",
          text: "The rubber forms a cross-linked network through the matrix that the crack cannot cut, so the sample stays intact.",
        },
        {
          label: "d",
          text: "The rubber particles concentrate stress and start many crazes and shear bands in the PS, spreading energy absorption widely.",
        }
      ],
      answer: "d",
      why: "Phase-separated rubber particles act as stress concentrators. They initiate many small crazes and shear bands throughout the PS, which absorb far more energy than one running crack, and the crazes scatter light to give stress-whitening.",
      concept: "rubber toughening: multiple crazing/shear yielding",
      tags: ["revision"],
      distractors: {
        a: "HIPS rubber stays as a separate phase; if it dissolved and plasticised the PS, modulus and Tg would drop, and no stress-whitening would appear.",
        b: "Atactic polystyrene is amorphous and rubber particles do not make it crystalline; the toughening comes from craze and shear-band formation, not crystals.",
        c: "The rubber is a dispersed particle phase, not a continuous network; its grafting is at the particle surface to bond with PS, not a matrix-wide network.",
      },
      misconceptions: {
        a: {
          tag: "rubber-dissolves-and-plasticises",
          kind: "conceptual",
        },
        b: {
          tag: "rubber-raises-crystallinity",
          kind: "conceptual",
        },
        c: {
          tag: "rubber-forms-continuous-network",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t9-08",
      type: "match",
      diff: 2,
      text: "Match each degradation route with its cause.",
      tableRows: [
        ["1", "Thermal", "", "(i) heat-induced bond breakdown or elimination (e.g. PVC dehydrochlorination: HCl loss and polyene formation)"],
        ["2", "Photo-oxidative", "", "(ii) UV + O₂ via radical chain reactions"],
        ["3", "Hydrolytic", "", "(iii) water attack on ester/amide bonds"],
        ["4", "Mechanical", "", "(iv) repeated stressing/abrasion during processing"],
      ],
      options: [
        { label: "a", text: "1-i, 2-ii, 3-iii, 4-iv" },
        { label: "b", text: "1-iii, 2-iv, 3-i, 4-ii" },
        { label: "c", text: "1-i, 2-ii, 3-iv, 4-iii" },
        { label: "d", text: "1-ii, 2-i, 3-iv, 4-iii" }
      ],
      answer: "a",
      why: "Thermal degradation includes heat-induced bond breakdown and elimination reactions. In PVC, the characteristic early process is dehydrochlorination: HCl is eliminated and conjugated polyene sequences form; it should not be described simply as ordinary backbone chain scission. Photo-oxidative degradation involves UV and oxygen-driven radical reactions; hydrolysis attacks susceptible ester/amide bonds; mechanical degradation arises from repeated stress or abrasion.",
      tags: ["revision"],
    },
    {
      id: "t9-09",
      type: "statement",
      diff: 3,
      text: "Four statements about the photo-oxidation of polymers exposed to sunlight are given. Which combination contains only the correct statements?",
      statements: [
        {
          num: 1,
          text: "The Norrish type I and type II reactions describe how excited carbonyl (C=O) groups cleave chains after absorbing UV light.",
        },
        {
          num: 2,
          text: "Photo-oxidation follows a radical chain mechanism in which peroxyl radicals and hydroperoxides propagate the damage.",
        },
        {
          num: 3,
          text: "UV absorbers screen the light while HALS trap radicals, so both types of additive slow photo-oxidation by different routes.",
        },
        {
          num: 4,
          text: "Polyethylene has no C=O groups in its ideal structure, so it is photo-stable outdoors without added stabiliser.",
        }
      ],
      options: [
        {
          label: "a",
          text: "1 and 4",
        },
        {
          label: "b",
          text: "2 and 3",
        },
        {
          label: "c",
          text: "1, 2 and 3",
        },
        {
          label: "d",
          text: "2, 3 and 4",
        }
      ],
      answer: "c",
      why: "Statements 1 to 3 describe carbonyl photochemistry, the radical chain and the two additive routes correctly. Statement 4 is false because real polyethylene contains trace carbonyls and catalyst residues that absorb UV and start the chain reaction.",
      distractors: {
        a: "Accepts statement 4 and rejects 2 and 3; it assumes an ideal chemical structure applies to commercial polyethylene and ignores the radical chain and stabilisers.",
        b: "Rejects the true statement 1; the Norrish reactions are exactly the carbonyl photochemistry that initiates degradation, so leaving it out is a mistake.",
        d: "Accepts the false statement 4 along with 2 and 3, falling for the idea that a saturated hydrocarbon without ideal chromophores cannot photo-oxidise.",
      },
      concept: "chromophore (C=O) + O₂ → radical photo-oxidation",
      tags: ["confused"],
      misconceptions: {
        a: {
          tag: "ideal-structure-ignores-impurity-chromophores",
          kind: "conceptual",
        },
        b: {
          tag: "norrish-reactions-not-linked-to-carbonyl",
          kind: "conceptual",
        },
        d: {
          tag: "saturated-polyolefin-photostable",
          kind: "conceptual",
        },
      },
      qsLevel: 4,
      rev: 2,
    },
    {
      id: "t9-10",
      type: "compare",
      diff: 3,
      text: "During melt processing a polyolefin forms peroxyl radicals and a growing pool of hydroperoxides. A formulator adds a hindered phenol and a phosphite. Which description of their roles is correct?",
      options: [
        {
          label: "a",
          text: "The phosphite donates hydrogen to peroxyl radicals, while the hindered phenol decomposes hydroperoxides into alcohols without producing radicals.",
        },
        {
          label: "b",
          text: "The hindered phenol donates hydrogen to peroxyl radicals and stops propagation, while the phosphite reduces hydroperoxides to stable alcohols.",
        },
        {
          label: "c",
          text: "Both additives absorb UV photons and release the energy as heat, so together they screen the light before radicals can form.",
        },
        {
          label: "d",
          text: "The hindered phenol lowers melt viscosity as a processing aid, while the phosphite cross-links the chains to repair scission damage.",
        }
      ],
      answer: "b",
      why: "A hindered phenol is a primary antioxidant that scavenges peroxyl radicals by hydrogen donation. A phosphite is a secondary antioxidant that converts hydroperoxides into non-radical alcohols, removing the source of new radicals, so the two act in synergy.",
      concept: "primary = radical trap · secondary = peroxide decomposer",
      tags: ["confused"],
      distractors: {
        a: "This swaps the roles: phenols are the radical scavengers, and phosphites are the non-radical peroxide decomposers, so the assignment is exactly reversed.",
        c: "UV screening is the job of UV absorbers, not of antioxidants; these additives act on thermal and oxidative chain reactions during processing and service.",
        d: "Neither additive is a processing lubricant or a cross-linker; antioxidants interrupt the oxidation chain rather than modify viscosity or rebuild broken chains.",
      },
      misconceptions: {
        a: {
          tag: "primary-secondary-roles-swapped",
          kind: "conceptual",
        },
        c: {
          tag: "antioxidant-confused-with-uv-absorber",
          kind: "conceptual",
        },
        d: {
          tag: "antioxidant-as-processing-aid",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t9-11",
      type: "concept",
      diff: 3,
      text: "Unstabilised rigid PVC extruded at 190 °C turns yellow-brown and releases an acidic gas that corrodes the die. Adding a calcium/zinc stearate package fixes this. Which explanation is correct?",
      options: [
        {
          label: "a",
          text: "Residual vinyl chloride monomer repolymerises on heating and darkens the polymer, and the stearate acts as a lubricant that lowers the die temperature.",
        },
        {
          label: "b",
          text: "Random C–C backbone scission releases chlorine gas and coloured fragments, and the stabiliser works by absorbing the UV light in the extruder.",
        },
        {
          label: "c",
          text: "Plasticiser migrating out of the PVC turns it brown and corrodes the die, and the soap restores flexibility by replacing the lost plasticiser.",
        },
        {
          label: "d",
          text: "Labile allylic or tertiary chlorines eliminate HCl to form coloured polyene sequences; the HCl speeds further loss and the soap scavenges it.",
        }
      ],
      answer: "d",
      why: "PVC loses HCl from labile chlorine sites, leaving conjugated polyenes that absorb visible light and cause discolouration. The HCl catalyses further elimination, so metal soaps scavenge it and can also replace labile chlorines, interrupting the zip-like degradation.",
      concept: "HCl autocatalysis ⇒ PVC needs thermal stabilizers",
      tags: ["confused"],
      distractors: {
        a: "The acidic gas is HCl from the polymer itself, not monomer; stearate does act as lubricant but its stabilising role is chemical, not cooling the die.",
        b: "The main pathway is dehydrochlorination, not random backbone scission, and heat stabilisers act chemically on HCl, not as UV absorbers in the extruder.",
        c: "Rigid PVC contains little or no plasticiser, so plasticiser loss cannot explain the HCl and colour change, and metal soaps are not plasticiser substitutes.",
      },
      misconceptions: {
        a: {
          tag: "residual-monomer-causes-degradation",
          kind: "conceptual",
        },
        b: {
          tag: "backbone-scission-instead-of-dehydrochlorination",
          kind: "conceptual",
        },
        c: {
          tag: "plasticiser-loss-explains-discolouration",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t9-12",
      type: "recall",
      diff: 1,
      text: "A polypropylene film outdoors lasts much longer with a small loading of HALS than expected from its UV absorption, which is almost nil. What explains the efficiency of HALS?",
      options: [
        {
          label: "a",
          text: "The amine oxidises to a nitroxyl radical that traps alkyl radicals and is regenerated, so one molecule stops many chains.",
        },
        {
          label: "b",
          text: "It absorbs UV strongly and converts the energy to heat, and it is consumed slowly because the energy dissipation is efficient.",
        },
        {
          label: "c",
          text: "It decomposes hydroperoxides into alcohols without forming radicals, and each molecule is used up by one hydroperoxide.",
        },
        {
          label: "d",
          text: "It plasticises the surface layer so cracks close up again, and it migrates to fill voids as the polymer weathers.",
        }
      ],
      answer: "a",
      why: "HALS are radical scavengers rather than UV screens. The hindered amine is oxidised to a nitroxyl radical that traps alkyl radicals, and the cycle regenerates the active species, so a small loading protects the polymer for a long time.",
      concept: "HALS = regenerative radical trap · UV absorber = dissipates light",
      tags: ["confused"],
      distractors: {
        b: "Absorbing UV and releasing heat describes a UV absorber such as a benzophenone; HALS absorb almost no UV, which is why the stem stresses minimal UV absorption.",
        c: "Destroying hydroperoxides is the role of secondary antioxidants such as phosphites, which are consumed stoichiometrically, unlike regenerating HALS.",
        d: "HALS are not plasticisers and do not heal cracks; their benefit is chemical radical trapping, not a physical softening or migration into voids.",
      },
      misconceptions: {
        b: {
          tag: "hals-confused-with-uv-absorber",
          kind: "conceptual",
        },
        c: {
          tag: "hals-confused-with-secondary-antioxidant",
          kind: "conceptual",
        },
        d: {
          tag: "hals-as-plasticiser",
          kind: "conceptual",
        },
      },
      qsLevel: 2,
      rev: 2,
    },
    {
      id: "t9-13",
      type: "apply",
      diff: 4,
      text: "An outdoor rigid-PVC window profile must survive extrusion heat and years of sunlight. Which additive package best addresses both thermal degradation and UV exposure?",
      options: [
        {
            label: "a",
            text: "A Ca/Zn heat stabilizer plus processing lubricant, but no absorber/HALS component for long-term exposure to sunlight.",
        },
        {
            label: "b",
            text: "A UV absorber/HALS package and lubricant, but no heat stabilizer to reduce dehydrochlorination during hot extrusion.",
        },
        {
            label: "c",
            text: "TiO₂ pigment, impact modifier and plasticizer, but no dedicated package for both thermal and UV degradation.",
        },
        {
            label: "d",
            text: "A compatible thermal stabilizer, UV absorber/HALS package and processing lubricant selected for the PVC formulation.",
        }
      ],
      answer: "d",
      why: "The formulation faces two distinct threats: heat-induced PVC dehydrochlorination during processing and photo-oxidation under sunlight. A compatible thermal stabilizer and UV package address both; lubricants support processing.",
      concept: "Build additive packages around the degradation mechanisms the product must resist.",
      tags: [
        "revision"
      ],
      distractors: {
        a: "This addresses processing heat but leaves the outdoor UV threat unaddressed.",
        b: "This addresses sunlight but leaves PVC vulnerable during hot processing.",
        c: "Pigment and impact modification can help other properties but do not replace both stabilizer systems.",
      },
    },
    {
      id: "t9-14",
      type: "concept",
      diff: 2,
      text: "Which pair contains hydrolysable ester linkages and can undergo hydrolytic chain scission under suitable conditions?",
      options: [
        {
            label: "a",
            text: "PLA and PET (both contain ester bonds)",
        },
        {
            label: "b",
            text: "PTFE",
        },
        {
            label: "c",
            text: "PE and PP (only C–C bonds)",
        },
        {
            label: "d",
            text: "PS and PMMA",
        }
      ],
      answer: "a",
      why: "**Ester linkages** can undergo hydrolysis, especially under acidic, alkaline or enzymatic conditions. PLA is designed for hydrolytic/biological breakdown under suitable conditions; PET also contains ester bonds but is generally much more hydrolysis-resistant. C–C backbone polymers such as PE, PP and PS do not undergo backbone hydrolysis.",
      concept: "hydrolysable groups: ester, amide, carbonate, urethane",
      tags: ["revision"],
    },
    {
      id: "t9-15",
      type: "statement",
      diff: 2,
      text: "Four statements about fillers and reinforcements in thermoplastics are given. Which combination contains only the correct statements?",
      statements: [
        {
          num: 1,
          text: "Calcium carbonate and talc are inexpensive fillers that reduce cost and often raise stiffness.",
        },
        {
          num: 2,
          text: "Glass fibre raises both the modulus and the heat deflection temperature of the matrix substantially.",
        },
        {
          num: 3,
          text: "Untreated glass fibres bond strongly to a non-polar polyolefin, so a silane coupling agent adds little to composite strength.",
        },
        {
          num: 4,
          text: "Rigid mineral fillers generally raise the modulus of the polymer matrix but often reduce its elongation at break.",
        }
      ],
      options: [
        {
          label: "a",
          text: "1 and 3",
        },
        {
          label: "b",
          text: "1, 2 and 4",
        },
        {
          label: "c",
          text: "2, 3 and 4",
        },
        {
          label: "d",
          text: "1, 2 and 3",
        }
      ],
      answer: "b",
      why: "Statements 1, 2 and 4 are correct: mineral fillers cut cost and raise stiffness at the expense of ductility, and glass fibre lifts modulus and HDT. Statement 3 is false because hydrophilic glass adheres poorly to non-polar polyolefins, so coupling agents are needed.",
      distractors: {
        a: "Accepts false statement 3 and rejects 2 and 4; it believes glass bonds to polyolefins unaided and misses that fibres and rigid fillers raise modulus.",
        c: "Accepts false statement 3 and drops true statement 1, ignoring that cheap mineral fillers lower cost while stiffening the compound.",
        d: "Accepts false statement 3 in place of true statement 4, overlooking the poor adhesion of hydrophilic glass to non-polar matrices without a coupling agent.",
      },
      tags: ["confused"],
      misconceptions: {
        a: {
          tag: "glass-bonds-to-polyolefin-unaided",
          kind: "conceptual",
        },
        c: {
          tag: "cheap-fillers-do-not-stiffen",
          kind: "conceptual",
        },
        d: {
          tag: "coupling-agent-unnecessary",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t9-16",
      type: "numerical",
      diff: 4,
      text: "A unidirectional carbon-fibre/epoxy ply has 30 vol% fibres (E = 230 GPa) in an epoxy matrix (E = 3.5 GPa), with perfect bonding. Using the parallel (Voigt) rule for loading along the fibres, estimate the axial modulus to the nearest 1 GPa.",
      options: [
        {
          label: "a",
          text: "162 GPa",
        },
        {
          label: "b",
          text: "5 GPa",
        },
        {
          label: "c",
          text: "71 GPa",
        },
        {
          label: "d",
          text: "117 GPa",
        }
      ],
      answer: "c",
      why: "Along the fibres the two phases strain equally, so E = Vf·Ef + Vm·Em = 0.30(230) + 0.70(3.5) = 69 + 2.45 = 71.45, which rounds to 71 GPa. The stiff fibres carry most of the load in proportion to their volume fraction.",
      distractors: {
        a: "162 GPa swaps the fractions, giving 0.70 to the fibres and 0.30 to the matrix, which exaggerates the fibre contribution to the modulus.",
        b: "5 GPa is the series (Reuss) value 1/(0.30/230 + 0.70/3.5), which applies to loading across the fibres and is far too low for axial loading.",
        d: "117 GPa is the plain average (230 + 3.5)/2, which ignores that the fibres fill only 30 percent of the volume and so overstates the stiffness.",
      },
      concept: "axial: Voigt bound · transverse: Reuss bound",
      tags: ["numeric", "formula"],
      misconceptions: {
        a: {
          tag: "swapped-volume-fractions",
          kind: "mathematical",
        },
        b: {
          tag: "reuss-used-for-axial-loading",
          kind: "mathematical",
        },
        d: {
          tag: "unweighted-average-modulus",
          kind: "mathematical",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t9-17",
      type: "assertreason",
      diff: 3,
      assertion: "Adding 30% glass fibre to nylon increases its heat-deflection temperature.",
      reason: "Glass fibres are much stiffer than the matrix and bear a large share of the load, so the composite resists deflection to higher temperature.",
      options: [
        { label: "a", text: "A is false, R is true" },
        { label: "b", text: "Both A and R are true, but R is NOT the correct explanation of A" },
        { label: "c", text: "Both A and R are true, and R is the correct explanation of A" },
        { label: "d", text: "A is true, R is false" }
      ],
      answer: "c",
      why: "HDT is a **stiffness-under-load** test. Stiff fibres raise the composite modulus (Voigt bound), so the bar deflects less at a given temperature — the direct mechanism behind the higher HDT.",
      concept: "HDT ∝ composite stiffness",
      tags: ["revision"],
    },
    {
      id: "t9-18",
      type: "recall",
      diff: 1,
      text: "Which of these polymers is designed to be biodegradable under suitable industrial composting or controlled biodegradation conditions?",
      options: [
        {
            label: "a",
            text: "Polyethylene",
        },
        {
            label: "b",
            text: "Polystyrene",
        },
        {
            label: "c",
            text: "Poly(vinyl chloride)",
        },
        {
            label: "d",
            text: "Poly(lactic acid) (PLA)",
        }
      ],
      answer: "d",
      why: "**PLA** has a hydrolysable **ester backbone** and can be biodegraded under suitable industrial composting or controlled conditions. It does not necessarily break down rapidly in ordinary soil, freshwater or marine environments; PE, PS and PVC are generally persistent in those conditions.",
      tags: ["revision"],
    },
    {
      id: "t9-19",
      type: "sequence",
      diff: 3,
      text: "Order the stages of microbial biodegradation of a polymer: (1) bio-fragmentation into oligomers (2) biodeterioration at the surface (3) mineralization to CO₂/H₂O/biomass (4) assimilation into the microbial cell",
      options: [
        { label: "a", text: "2 → 1 → 4 → 3" },
        { label: "b", text: "4 → 1 → 2 → 3" },
        { label: "c", text: "2 → 4 → 1 → 3" },
        { label: "d", text: "1 → 2 → 3 → 4" }
      ],
      answer: "a",
      why: "**Biodeterioration** (surface colonization/attack) → **biofragmentation** (depolymerization to oligomers/monomers) → **assimilation** (uptake into cells) → **mineralization** (CO₂, H₂O, biomass).",
      tags: ["revision"],
    },
    {
      id: "t9-20",
      type: "concept",
      diff: 3,
      text: "A polyolefin film containing a few percent of finely dispersed starch (a hydrophilic polymer) breaks into small flakes after several months in damp soil, whereas the pure film stays intact. Which explanation of the faster physical disintegration is correct?",
      options: [
        {
          label: "a",
          text: "The starch domains release radicals that cross-link the polyolefin, so the film hardens and then cracks into flakes in the soil.",
        },
        {
          label: "b",
          text: "The starch domains absorb water and swell, creating internal stress and channels that let microbes in and fragment the matrix.",
        },
        {
          label: "c",
          text: "Water dissolves the polyolefin chains through the starch domains, so the whole film is mineralised to carbon dioxide within months.",
        },
        {
          label: "d",
          text: "The starch raises the crystallinity of the polyolefin, so the stiffer film cannot follow soil movement and snaps into flakes.",
        }
      ],
      answer: "b",
      why: "A water-absorbing dispersed phase swells in moist soil, building internal stress and opening pathways that fragment the hydrophobic matrix and expose more surface. This is physical disintegration; it does not show that the polyolefin itself has been biodegraded.",
      concept: "degradation design: create hydrolysable/internal-stress pathways",
      tags: ["confused"],
      distractors: {
        a: "Starch is not a radical source and does not cross-link polyolefin chains; the fragmentation comes from water swelling the hydrophilic phase, not from hardening.",
        c: "Fragmentation is not the same as biodegradation: polyolefin chains are not dissolved by water, and persistent fragments can remain long after the film breaks up.",
        d: "A minor hydrophilic phase does not raise polyolefin crystallinity in a way that explains flaking; the mechanism is swelling stress and microbial access.",
      },
      misconceptions: {
        a: {
          tag: "hydrophilic-phase-crosslinks-matrix",
          kind: "conceptual",
        },
        c: {
          tag: "fragmentation-equals-biodegradation",
          kind: "conceptual",
        },
        d: {
          tag: "filler-raises-crystallinity-embrittles",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t9-21",
      type: "concept",
      diff: 2,
      text: "Polymers A and B of equal chain length mix to a single phase when each has N = 100 segments, with a fixed interaction parameter χ at the blending temperature. A student prepares the same chemical pair with N = 1000 segments each at that temperature. Which statement is correct?",
      options: [
        {
          label: "a",
          text: "The pair remains miscible, because χ is set by the chemistry of the unlike segments and chain length does not matter.",
        },
        {
          label: "b",
          text: "The critical χ falls roughly as 1/N, about 2/N for equal chains, so the pair may now demix at the same χ.",
        },
        {
          label: "c",
          text: "The critical χ rises with chain length because longer chains gain more mixing entropy, so the blend mixes even more readily.",
        },
        {
          label: "d",
          text: "Miscibility needs χ to exceed a large positive value, so the longer chains mix once the segments attract each other strongly.",
        }
      ],
      answer: "b",
      why: "In Flory-Huggins theory the critical value for equal chains is χc = 2/N, which is 0.02 at N = 100 and 0.002 at N = 1000. The combinatorial entropy of mixing falls as chains lengthen, so the same χ may now exceed χc and cause demixing.",
      concept: "$\\chi_c \\propto 1/N$",
      tags: ["confused"],
      distractors: {
        a: "χ is a segment-level parameter, but the miscibility threshold depends on N; ignoring it overlooks that long chains gain much less mixing entropy.",
        c: "This reverses the trend: entropy of mixing per unit volume falls with chain length, so the critical χ gets smaller, not larger.",
        d: "A large positive χ means unlike segments repel and favour phase separation; miscibility needs χ below the critical value, near zero or negative.",
      },
      misconceptions: {
        a: {
          tag: "chain-length-irrelevant-to-miscibility",
          kind: "conceptual",
        },
        c: {
          tag: "longer-chains-more-mixing-entropy",
          kind: "conceptual",
        },
        d: {
          tag: "chi-sign-misread",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t9-22",
      type: "apply",
      diff: 3,
      text: "A rigid PVC drainage pipe for a tropical climate must be opaque, tough against impact, thermally stable during extrusion and weather-resistant under strong sunlight. Which additive package is the most sensible?",
      options: [
        {
          label: "a",
          text: "Untreated anatase TiO₂ for opacity, dioctyl phthalate plasticiser for toughness and a UV absorber in place of a heat stabiliser.",
        },
        {
          label: "b",
          text: "Chopped glass fibre for toughness, dicumyl peroxide to cross-link the PVC and a radical scavenger instead of a heat stabiliser.",
        },
        {
          label: "c",
          text: "Surface-treated rutile TiO₂ for opacity and UV screening, an acrylic or CPE impact modifier, plus a heat stabiliser and lubricant.",
        },
        {
          label: "d",
          text: "Heavy loading of calcium carbonate for opacity and toughness, a hindered phenol antioxidant and no stabiliser for HCl release.",
        }
      ],
      answer: "c",
      why: "Treated rutile TiO₂ gives opacity and screens UV, an impact modifier such as CPE or ACR toughens rigid PVC, and a heat stabiliser with lubricant protects against dehydrochlorination during extrusion. Each requirement is met by a specific additive.",
      concept: "formulation = base resin + threat-matched additives",
      tags: ["revision"],
      distractors: {
        a: "Anatase is photoactive and promotes chalking, a plasticiser makes the pipe soft rather than rigid, and UV absorbers do not control dehydrochlorination in the extruder.",
        b: "Glass fibre stiffens rather than toughens, peroxide cross-linking is not a route for PVC, and a radical scavenger does not neutralise HCl during processing.",
        d: "Calcium carbonate does not give good opacity or impact toughness at high loading, and without an HCl stabiliser the PVC would discolour and corrode the die.",
      },
      misconceptions: {
        a: {
          tag: "anatase-and-plasticiser-for-rigid-pvc",
          kind: "conceptual",
        },
        b: {
          tag: "glass-fibre-toughens-pvc",
          kind: "conceptual",
        },
        d: {
          tag: "antioxidant-replaces-pvc-heat-stabiliser",
          kind: "conceptual",
        },
      },
      qsLevel: 4,
      rev: 2,
    },
    {
      id: "t9-23",
      type: "compare",
      diff: 2,
      text: "Two polyethylene samples were aged outdoors. Sample X became tacky and brittle and now dissolves faster in hot xylene. Sample Y became stiff and hard and now only swells in hot xylene as an insoluble gel. Which pairing of process and sample is correct?",
      options: [
        {
          label: "a",
          text: "X underwent cross-linking, which shortens the chains, and Y underwent chain scission, which builds the insoluble network.",
        },
        {
          label: "b",
          text: "X underwent chain scission, giving lower molecular weight and embrittlement, and Y underwent cross-linking, giving a network gel.",
        },
        {
          label: "c",
          text: "Both samples underwent scission; Y differs because its shorter chains crystallise more and therefore resist the hot solvent.",
        },
        {
          label: "d",
          text: "Neither sample changed its covalent backbone; X lost plasticiser and Y absorbed moisture, which explains the two behaviours.",
        }
      ],
      answer: "b",
      why: "Chain scission lowers molecular weight, so the polymer becomes weak, brittle, tacky and more soluble. Cross-linking joins chains into a network, which stiffens the material and leaves it swollen but insoluble. Both can occur together, with one dominating.",
      concept: "two competing degradation outcomes",
      tags: ["confused"],
      distractors: {
        a: "This swaps the two processes: scission is what shortens chains and raises solubility, while cross-linking builds the network that gives an insoluble gel.",
        c: "Shorter chains dissolve more easily, not less, and a swollen insoluble gel is the signature of a covalent network rather than of extra crystallinity.",
        d: "Polyethylene contains no plasticiser to lose and absorbs almost no water, so these cannot explain a change in solubility; covalent chain changes must occur.",
      },
      misconceptions: {
        a: {
          tag: "scission-crosslinking-swapped",
          kind: "conceptual",
        },
        c: {
          tag: "short-chains-less-soluble",
          kind: "conceptual",
        },
        d: {
          tag: "physical-aging-not-chemical",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t9-24",
      type: "higher",
      diff: 4,
      text: "A bottler replaces a monolayer PET bottle with a PET/EVOH/PET multilayer bottle to extend the shelf life of an oxygen-sensitive juice. Which statement gives the functional reason for this structure?",
      options: [
        {
          label: "a",
          text: "EVOH is a cheaper and clearer resin that replaces most of the PET wall, giving the same barrier at lower material cost.",
        },
        {
          label: "b",
          text: "PET is too weak to hold the bottle shape, so the EVOH core supplies the hoop strength and the PET skins add gloss.",
        },
        {
          label: "c",
          text: "EVOH is hydrophilic, so it takes up water from the juice and its oxygen barrier improves as the bottle ages.",
        },
        {
          label: "d",
          text: "A thin EVOH core gives a much better oxygen barrier than PET, and the PET skins keep moisture away from the EVOH.",
        }
      ],
      answer: "d",
      why: "PET gives strength and clarity, while a thin EVOH layer is an excellent oxygen barrier when dry. Its barrier worsens as it takes up moisture, so the outer PET layers shield it from water, with tie layers helping adhesion where needed.",
      concept: "multilayer = function per layer, not just cost",
      tags: ["confused"],
      distractors: {
        a: "EVOH is not a cheap bulk replacement; it is used as a thin specialty layer because the barrier is the reason, not material cost or clarity.",
        b: "PET supplies the strength and clarity of the bottle; EVOH is a thin barrier layer and does not carry the structural load.",
        c: "EVOH barrier performance gets worse as it absorbs moisture, which is exactly why it is sandwiched between PET layers rather than exposed to the juice.",
      },
      misconceptions: {
        a: {
          tag: "evoh-cheap-bulk-substitute",
          kind: "conceptual",
        },
        b: {
          tag: "evoh-structural-core",
          kind: "conceptual",
        },
        c: {
          tag: "evoh-barrier-improves-with-moisture",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t9-25",
      type: "apply",
      diff: 3,
      text: "A film producer raises the vinyl-acetate (VA) content of an ethylene-vinyl acetate copolymer from 5 wt% to 30 wt% while keeping the same molecular weight. Which change in the film is expected?",
      options: [
        {
          label: "a",
          text: "Crystallinity and stiffness increase because the polar acetate groups pack into tighter lamellae alongside the ethylene units.",
        },
        {
          label: "b",
          text: "The copolymer cross-links through its acetate groups on heating and becomes a thermoset that no longer flows in the melt.",
        },
        {
          label: "c",
          text: "Crystallinity falls because bulky acetate groups disrupt polyethylene packing, so the film is softer and more flexible.",
        },
        {
          label: "d",
          text: "The softening point rises because the acetate groups hinder chain rotation, making the film harder to bend at room temperature.",
        }
      ],
      answer: "c",
      why: "Acetate side groups are bulky and interrupt the regular packing of polyethylene segments, so crystallinity falls as VA content rises. The copolymer therefore shifts from semi-rigid, polyethylene-like behaviour toward a softer, more flexible rubbery material.",
      distractors: {
        a: "Side groups on the chain disturb crystal packing rather than aiding it, so crystallinity and stiffness fall with more vinyl acetate, not rise.",
        b: "Raising the comonomer ratio changes composition, not covalent bridging; EVA remains a linear thermoplastic that melts and reprocesses until a separate cross-linking step is applied.",
        d: "Bulky side groups do reduce chain mobility locally, but the loss of crystalline regions dominates, so the bulk film gets softer rather than harder.",
      },
      concept: "Copolymer composition is a polymer-modification variable.",
      tags: ["revision"],
      misconceptions: {
        a: {
          tag: "side-groups-increase-crystallinity",
          kind: "conceptual",
        },
        b: {
          tag: "copolymerisation-causes-crosslinking",
          kind: "conceptual",
        },
        d: {
          tag: "bulky-groups-always-stiffen",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t9-26",
      type: "compare",
      diff: 3,
      text: "Chemist A melt-mixes polystyrene with polybutadiene in an extruder. Chemist B polymerises styrene in a solution containing dissolved polybutadiene so that polystyrene chains grow from sites on the rubber backbone. Which description of the products is correct?",
      options: [
        {
          label: "a",
          text: "A made a physical blend with no covalent link; B made a graft copolymer with PS side chains bonded to the rubber backbone.",
        },
        {
          label: "b",
          text: "A made a graft copolymer with PS side chains on the rubber backbone; B made a physical blend with no covalent link between components.",
        },
        {
          label: "c",
          text: "Both made graft copolymers, because intimate mixing of two chains creates covalent bonds across the interface during extrusion.",
        },
        {
          label: "d",
          text: "A made a block copolymer joined end to end by shear, and B made a blend because styrene merely swells the rubber phase.",
        }
      ],
      answer: "a",
      why: "Melt mixing combines separate chains without bonding them, which is a physical blend. Growing styrene from sites on the rubber backbone attaches polystyrene side chains covalently, which is grafting, and such graft copolymers can compatibilise the phases.",
      distractors: {
        b: "This swaps the two routes: mixing in the extruder gives a blend, while growing chains from the rubber backbone is the covalent grafting route.",
        c: "Simple mixing, even if intimate, does not form covalent bonds between chains; only a chemical reaction at the backbone creates the grafts.",
        d: "Shear does not join chains end to end into blocks, and growth of styrene from backbone sites is grafting rather than simple swelling.",
      },
      concept: "Grafting changes chain architecture; blending combines polymer phases.",
      tags: ["confused"],
      misconceptions: {
        b: {
          tag: "grafting-blending-swapped",
          kind: "conceptual",
        },
        c: {
          tag: "mixing-forms-covalent-bonds",
          kind: "conceptual",
        },
        d: {
          tag: "shear-makes-block-copolymer",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t9-27",
      type: "apply",
      diff: 4,
      text: "A designer chooses cross-linked polyethylene (PEX) rather than ordinary PE for a hot-water pipe that must resist creep and solvent swelling. Which trade-off should the designer expect from the cross-linking?",
      options: [
        {
          label: "a",
          text: "Covalent bridges raise the molecular weight but leave the pipe fully remeltable, so scrap is reprocessed by ordinary extrusion.",
        },
        {
          label: "b",
          text: "Better creep, heat and solvent resistance from the covalent network, but the pipe loses ordinary thermoplastic remelt reprocessability.",
        },
        {
          label: "c",
          text: "Entanglements are replaced by weaker secondary bonds, which lowers creep resistance but improves the clarity of the pipe wall.",
        },
        {
          label: "d",
          text: "Solvent resistance improves, but the pipe turns glassy and brittle at room temperature because cross-links raise its Tg far above service.",
        }
      ],
      answer: "b",
      why: "Cross-linking forms permanent covalent bridges between chains, which resist creep and swelling and raise the usable temperature. The same network cannot flow in the melt, so the material loses the ordinary thermoplastic route of remelting and reshaping.",
      distractors: {
        a: "A covalent network does not remelt into a flowing liquid; the bridges hold the chains in place, so scrap cannot be reprocessed by simple extrusion.",
        c: "Cross-links are covalent and stronger than entanglements, so creep resistance improves rather than falls, and clarity is not what the process delivers.",
        d: "Light cross-linking of polyethylene leaves the Tg far below room temperature; the material stays tough and flexible, so brittleness at ambient is wrong.",
      },
      concept: "Cross-link density trades reprocessability for network stability.",
      tags: ["confused"],
      misconceptions: {
        a: {
          tag: "crosslinked-polymer-still-remeltable",
          kind: "conceptual",
        },
        c: {
          tag: "crosslinks-weaker-than-entanglements",
          kind: "conceptual",
        },
        d: {
          tag: "crosslinking-makes-glassy-at-room-temperature",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t9-28",
      type: "apply",
      diff: 3,
      text: "A plant has two waste streams: scrap from a remouldable thermoplastic and offcuts of a fully cured thermoset. Which recovery plan best matches how each material behaves on heating?",
      options: [
        {
          label: "a",
          text: "Remelt both streams repeatedly in an extruder, because both consist of long polymer chains that soften on heating.",
        },
        {
          label: "b",
          text: "Mechanically remelt the thermoset and chemically depolymerise the thermoplastic, since the cured network flows when it is hot.",
        },
        {
          label: "c",
          text: "Dissolve the thermoset in a hot solvent to recover linear chains, and chemically break down the thermoplastic since it cannot melt.",
        },
        {
          label: "d",
          text: "Remelt and reprocess the thermoplastic; grind the thermoset for filler or break its network down chemically, e.g. by glycolysis.",
        }
      ],
      answer: "d",
      why: "A thermoplastic softens and flows when heated, so mechanical remelting works. A cured thermoset has a permanent covalent network that does not melt, so it is ground into filler or broken down chemically, for instance by glycolysis or solvolysis.",
      distractors: {
        a: "Having long chains is not enough; the thermoset chains are bridged by covalent bonds, so it degrades on heating instead of flowing like the thermoplastic.",
        b: "This swaps the routes: the thermoplastic is the one that remelts easily, and the cured thermoset is the one that needs grinding or chemical treatment.",
        c: "A cured network swells but does not dissolve into linear chains, and the thermoplastic can simply be remelted, so both halves of this plan fail.",
      },
      concept: "Thermoplastic mechanical recycling vs thermoset recovery.",
      tags: ["revision"],
      misconceptions: {
        a: {
          tag: "thermoset-remelts-like-thermoplastic",
          kind: "conceptual",
        },
        b: {
          tag: "recycling-routes-swapped",
          kind: "conceptual",
        },
        c: {
          tag: "thermoset-dissolves-to-linear-chains",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      "id": "t9-29",
      "type": "match",
      "diff": 2,
      "text": "Match each matrix-based composite abbreviation with the matrix material identified in the lecture.",
      "tableRows": [
        [
          "1",
          "Composite",
          "",
          "(i) two or more chemically distinct, insoluble phases with a recognizable interface"
        ],
        [
          "2",
          "MMC",
          "",
          "(ii) metal matrix"
        ],
        [
          "3",
          "CMC",
          "",
          "(iii) ceramic matrix"
        ],
        [
          "4",
          "PMC / OMC",
          "",
          "(iv) polymer or organic matrix"
        ]
      ],
      "options": [
        {
          "label": "a",
          "text": "1–ii, 2–i, 3–iii, 4–iv"
        },
        {
          "label": "b",
          "text": "1–i, 2–iii, 3–ii, 4–iv"
        },
        {
          "label": "c",
          "text": "1–iv, 2–ii, 3–i, 4–iii"
        },
        {
          "label": "d",
          "text": "1–i, 2–ii, 3–iii, 4–iv"
        }
      ],
      "answer": "d",
      "why": "The lecture defines a composite as two or more chemically distinct, insoluble phases with a recognizable interface. It classifies composites by matrix as metal-matrix (MMC), ceramic-matrix (CMC) and polymer-matrix (PMC), also called organic-matrix composites (OMC).",
      "distractors": {
        "a": "This assigns the metal matrix to the composite definition and reverses the ceramic and polymer matrix classes.",
        "b": "This assigns the composite definition correctly but swaps the metal and ceramic matrix abbreviations.",
        "c": "This assigns the polymer matrix to the composite definition and misplaces the other three matches."
      },
      "concept": "Composite definition and matrix-based classification of MMC, CMC and PMC/OMC",
      "tags": [
        "reviewed",
        "revision"
      ],
      "qsLevel": 2,
      "sub": "T9.4",
      "misconceptions": {
        "a": {
          "tag": "misassigned-composite-definition",
          "kind": "conceptual"
        },
        "b": {
          "tag": "swapped-metal-and-ceramic-matrix",
          "kind": "conceptual"
        },
        "c": {
          "tag": "misidentified-polymer-matrix",
          "kind": "conceptual"
        }
      },
      "qsScore": 94
    },
    {
      "id": "t9-30",
      "type": "concept",
      "diff": 3,
      "text": "For a fibre-reinforced polymer composite intended to carry tensile load along one direction, which design choice follows the lecture's guidance?",
      "options": [
        {
          "label": "a",
          "text": "Use long, high-aspect-ratio fibres, a suitable fibre amount, a strong interface and alignment parallel to the applied load."
        },
        {
          "label": "b",
          "text": "Use short, low-aspect-ratio fibres, a weak interface and orientation perpendicular to the applied load."
        },
        {
          "label": "c",
          "text": "Use long fibres with a weak interface so the matrix prevents load transfer into the reinforcement."
        },
        {
          "label": "d",
          "text": "Use large-diameter fibres with random orientation so surface imperfections carry more of the applied load."
        }
      ],
      "answer": "a",
      "why": "The lecture identifies length, diameter, orientation, amount, constituent properties, bonding and manufacturing method as design factors. A large aspect ratio improves strength, long fibres reduce the relative influence of their ends, and long fibres parallel to the applied load give the greatest strength in the stated direction.",
      "distractors": {
        "b": "Short fibres and perpendicular alignment do not follow the source's stated preference for long, load-parallel reinforcement.",
        "c": "A weak interface obstructs the transfer of load from the matrix into the reinforcing fibres.",
        "d": "The slide links smaller fibre diameter with fewer surface flaws and identifies parallel orientation as the strongest direction."
      },
      "concept": "FRP design factors: aspect ratio, fibre length, interface and orientation",
      "tags": [
        "reviewed",
        "revision"
      ],
      "qsLevel": 3,
      "sub": "T9.4",
      "misconceptions": {
        "b": {
          "tag": "reversed-fibre-length-and-orientation",
          "kind": "conceptual"
        },
        "c": {
          "tag": "misunderstood-load-transfer",
          "kind": "conceptual"
        },
        "d": {
          "tag": "misread-diameter-and-orientation-effects",
          "kind": "conceptual"
        }
      },
      "qsScore": 93
    },
    {
      "id": "t9-31",
      "type": "concept",
      "diff": 2,
      "text": "Which statement matches the lecture's description of polymer degradation and the term aging?",
      "options": [
        {
          "label": "a",
          "text": "It is a change in molecular weight caused by heat during processing, while tensile strength, colour and shape remain unchanged."
        },
        {
          "label": "b",
          "text": "It is a reversible change in specimen shape during loading that disappears when the applied force is removed after unloading."
        },
        {
          "label": "c",
          "text": "It is a change in properties such as tensile strength, colour or shape under environmental factors; these changes are termed aging."
        },
        {
          "label": "d",
          "text": "It is a change limited to biological breakdown and is generally beneficial during ordinary product service and storage."
        }
      ],
      "answer": "c",
      "why": "The lecture defines degradation as a change in properties such as tensile strength, colour and shape under environmental factors including heat, light and chemicals. It states that these property changes are often termed aging; they are usually undesirable, although biodegradation or deliberate molecular-weight reduction can be desirable.",
      "distractors": {
        "a": "The source definition includes several product properties and environmental factors, not molecular weight during processing alone.",
        "b": "This describes recoverable mechanical deformation, rather than the environmental property changes called aging.",
        "d": "The lecture includes cracking and chemical disintegration as undesirable forms, alongside selected desirable degradation."
      },
      "concept": "Definition of polymer degradation and the lecture's use of aging",
      "tags": [
        "reviewed",
        "revision"
      ],
      "qsLevel": 2,
      "sub": "T9.6",
      "misconceptions": {
        "a": {
          "tag": "narrowed-degradation-to-molecular-weight",
          "kind": "conceptual"
        },
        "b": {
          "tag": "confused-with-elastic-deformation",
          "kind": "conceptual"
        },
        "d": {
          "tag": "confused-degradation-with-biodegradation-only",
          "kind": "conceptual"
        }
      },
      "qsScore": 92
    },
    {
      "id": "t9-32",
      "type": "graph",
      "diff": 3,
      "text": "The lecture's degradation graph plots molecular weight, strength and mass against time. Which sequence matches the order in which the three plotted quantities decline?",
      "options": [
        {
          "label": "a",
          "text": "Strength decreases first, followed by molecular weight, and mass declines after both."
        },
        {
          "label": "b",
          "text": "Molecular weight decreases first, strength decreases next, and mass declines last."
        },
        {
          "label": "c",
          "text": "Mass decreases first, strength decreases next, and molecular weight declines after both."
        },
        {
          "label": "d",
          "text": "Molecular weight and mass decrease together before the strength curve begins to fall."
        }
      ],
      "answer": "b",
      "why": "On the p.208 graph, the molecular-weight curve falls first, the strength curve follows, and the mass curve declines last. This is a reading of the source's qualitative plot, not a universal kinetic law for every polymer.",
      "distractors": {
        "a": "The plotted molecular-weight curve begins to fall before the strength curve in the lecture figure.",
        "c": "The mass curve is the last of the three curves to show its major decline in the source graph.",
        "d": "The graph shows separated declines rather than molecular weight and mass falling together."
      },
      "concept": "Qualitative order of molecular-weight, strength and mass decline in the source graph",
      "tags": [
        "reviewed",
        "revision"
      ],
      "qsLevel": 3,
      "sub": "T9.6",
      "misconceptions": {
        "a": {
          "tag": "reversed-molecular-weight-and-strength-order",
          "kind": "observation"
        },
        "c": {
          "tag": "misread-mass-curve-position",
          "kind": "observation"
        },
        "d": {
          "tag": "merged-distinct-curve-onsets",
          "kind": "observation"
        }
      },
      "qsScore": 94
    },
    {
      "id": "t9-33",
      "type": "match",
      "diff": 2,
      "text": "Match the four degradation categories with the examples printed under each heading on the lecture slide.",
      "tableRows": [
        [
          "1",
          "Photoinduced",
          "",
          "(i) depolymerization"
        ],
        [
          "2",
          "Thermal",
          "",
          "(ii) microorganisms"
        ],
        [
          "3",
          "Chemical",
          "",
          "(iii) light, UV, gamma and IR"
        ],
        [
          "4",
          "Biological",
          "",
          "(iv) pyrolysis, hydrogenation, grafting, ozonolysis and oxidation"
        ]
      ],
      "options": [
        {
          "label": "a",
          "text": "1–iv, 2–iii, 3–i, 4–ii"
        },
        {
          "label": "b",
          "text": "1–ii, 2–iv, 3–iii, 4–i"
        },
        {
          "label": "c",
          "text": "1–iii, 2–iv, 3–ii, 4–i"
        },
        {
          "label": "d",
          "text": "1–iii, 2–ii, 3–iv, 4–i"
        }
      ],
      "answer": "c",
      "why": "The p.209 slide lists photoinduced degradation with light, UV, gamma and IR; thermal degradation with pyrolysis, hydrogenation, grafting, ozonolysis and oxidation; chemical degradation with depolymerization; and biological degradation with microorganisms. The categories and examples here reproduce the slide as printed.",
      "distractors": {
        "a": "This places the chemical and biological examples under the wrong source headings and misassigns photoinduced degradation.",
        "b": "This assigns depolymerization to photoinduced degradation and places the radiation examples under chemical degradation.",
        "d": "This assigns the thermal examples to chemical degradation and the chemical example to the thermal heading."
      },
      "concept": "Source-listed examples for photoinduced, thermal, chemical and biological degradation",
      "tags": [
        "reviewed",
        "revision"
      ],
      "qsLevel": 2,
      "sub": "T9.6",
      "misconceptions": {
        "a": {
          "tag": "swapped-chemical-and-biological-examples",
          "kind": "observation"
        },
        "b": {
          "tag": "misassigned-photoinduced-examples",
          "kind": "observation"
        },
        "d": {
          "tag": "swapped-thermal-and-chemical-examples",
          "kind": "observation"
        }
      },
      "qsScore": 93
    },
    {
      "id": "t9-34",
      "type": "concept",
      "diff": 3,
      "text": "Which statement correctly combines the biodegradation mechanisms and the relative hydrolysis susceptibility order shown in the lecture?",
      "options": [
        {
          "label": "a",
          "text": "The slide lists enzymatic degradation and hydrolysis; the printed order is anhydride > ester > carbonate, with homogeneous and heterogeneous degradation also named."
        },
        {
          "label": "b",
          "text": "The slide lists oxidation and photolysis; the printed order is carbonate > ester > anhydride, with surface-limited degradation named."
        },
        {
          "label": "c",
          "text": "The slide lists chain scission and cross-linking; the printed order is ester > carbonate > anhydride, with thermal and chemical degradation named."
        },
        {
          "label": "d",
          "text": "The slide lists microbial growth; the printed order is anhydride > carbonate > ester, with homogeneous degradation excluded."
        }
      ],
      "answer": "a",
      "why": "Page 210 lists enzymatic degradation and hydrolysis. It states that hydrolysis depends on main-chain structure and prints the order anhydride > ester > carbonate; it also names homogeneous and heterogeneous degradation and notes the importance for biomedical applications.",
      "distractors": {
        "b": "Oxidation and photolysis are not the two mechanisms listed on the biodegradation slide, and the order is reversed.",
        "c": "The listed mechanism pair is enzymatic degradation and hydrolysis, not the stated chain-scission/cross-linking pair.",
        "d": "The source names both homogeneous and heterogeneous degradation and does not restrict the mechanism to microbial growth."
      },
      "concept": "Biodegradation mechanisms and the source's hydrolysis susceptibility order",
      "tags": [
        "reviewed",
        "revision"
      ],
      "qsLevel": 3,
      "sub": "T9.7",
      "misconceptions": {
        "b": {
          "tag": "confused-with-photo-thermal-degradation",
          "kind": "conceptual"
        },
        "c": {
          "tag": "confused-with-general-degradation-mechanisms",
          "kind": "conceptual"
        },
        "d": {
          "tag": "omitted-enzymatic-and-hydrolysis-modes",
          "kind": "conceptual"
        }
      },
      "qsScore": 92
    },
    {
      "id": "t9-35",
      "type": "concept",
      "diff": 2,
      "text": "Which statement accurately describes the recycling routes and the 1988 SPI coding system as presented in the lecture?",
      "options": [
        {
          "label": "a",
          "text": "The SPI system is a mandatory process standard prescribing chemical depolymerization for every polymer container and specifying its recycling route."
        },
        {
          "label": "b",
          "text": "The 1988 SPI code is voluntary; the slide lists incineration of combustible polymers, recycling by remoulding, blending or depolymerization, and innovative reuse."
        },
        {
          "label": "c",
          "text": "The SPI codes identify mechanical-strength grades for polymer products and replace the need to identify the resin family during sorting."
        },
        {
          "label": "d",
          "text": "The lecture lists remoulding as a chemical route and depolymerization as a mechanical remelting operation, with innovative reuse outside that route."
        }
      ],
      "answer": "b",
      "why": "The slide attributes a voluntary plastic-container coding system to the Society of the Plastics Industry in 1988. It separately lists incineration of combustible polymers, recycling by remoulding, blending or depolymerization, and finding innovative uses for used polymers. The code-3 wording differs between the source table and following chart, so this item does not rely on that disputed label.",
      "distractors": {
        "a": "The source calls the SPI system voluntary and does not describe it as a mandatory processing standard.",
        "c": "The table identifies plastic types by resin code rather than assigning mechanical-strength grades.",
        "d": "The slide groups remoulding, blending and depolymerization under recycling rather than placing them in separate processing categories."
      },
      "concept": "1988 voluntary SPI resin coding and the lecture's listed recycling routes",
      "tags": [
        "reviewed",
        "revision"
      ],
      "qsLevel": 2,
      "sub": "T9.7",
      "misconceptions": {
        "a": {
          "tag": "misread-voluntary-coding-as-mandatory",
          "kind": "conceptual"
        },
        "c": {
          "tag": "confused-resin-identification-with-property-grading",
          "kind": "conceptual"
        },
        "d": {
          "tag": "reversed-recycling-route-classification",
          "kind": "conceptual"
        }
      },
      "qsScore": 92
    },
  ],
};

export default T9;
