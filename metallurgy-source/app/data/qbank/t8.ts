import type { TopicSource } from "../../mt203/types";

/**
 * MT203 — Topic 8: Industrial Polymers
 * Source: Module 2 §1–4. 32 questions.
 */
const T8: TopicSource = {
  id: "t8",
  module: "m2",
  title: "Industrial Polymers",
  subtitle: "Topic 8 · commodity plastics, engineering plastics, rubbers and their selection",
  subs: [
    { id: "T8.1", title: "Polyolefins (PE, PP)" },
    { id: "T8.2", title: "Vinyl & styrenic polymers (PVC, PS, ABS)" },
    { id: "T8.3", title: "Engineering plastics (PA, PET, PC, POM, PMMA, PTFE)" },
    { id: "T8.4", title: "Thermosets & rubbers (PF, UF, epoxy, SBR, EPDM)" },
    { id: "T8.5", title: "Application-driven selection" },
    { id: "T8.6", title: "Monomer–polymer identification and polymer origin" },
  ],
  questions: [
    {
      id: "t8-01",
      type: "recall",
      diff: 1,
      text: "A plant makes film-grade LDPE by compressing ethylene to about 200 MPa at roughly 200 °C with a trace of oxygen or organic peroxide as initiator. Which description of the polymerization route fits this process?",
      options: [
        {
          label: "a",
          text: "Ziegler–Natta coordination polymerization at low pressure, producing nearly linear chains with very few branches",
        },
        {
          label: "b",
          text: "Anionic living polymerization with an alkyllithium initiator, producing chains with a very narrow molar-mass distribution",
        },
        {
          label: "c",
          text: "Melt polycondensation of two bifunctional monomers, releasing a small molecule such as water at each step",
        },
        {
          label: "d",
          text: "Free-radical chain polymerization at very high pressure, where chain transfer to polymer creates long and short branches",
        }
      ],
      answer: "d",
      why: "The oxygen or peroxide initiator generates free radicals, and the 150–300 MPa pressure is the signature of the LDPE process. Radical transfer to existing chains produces long and short branches, which lower crystallinity and density. Linear HDPE needs low-pressure coordination catalysts instead.",
      tags: ["revision"],
      distractors: {
        a: "This is the HDPE route using low-pressure coordination catalysts, which gives linear chains; it does not use peroxide initiators or 200 MPa pressure.",
        b: "Living anionic routes suit styrene and dienes, not ethylene, and they need no oxygen or peroxide; they would not give branched chains.",
        c: "Polycondensation makes polyesters and polyamides from two functional monomers; ethylene has no functional groups, and no small-molecule by-product forms here.",
      },
      misconceptions: {
        a: {
          tag: "confuses-ldpe-with-hdpe-route",
          kind: "conceptual",
        },
        b: {
          tag: "anionic-living-for-ethylene",
          kind: "conceptual",
        },
        c: {
          tag: "step-growth-for-polyethylene",
          kind: "conceptual",
        },
      },
      qsLevel: 2,
      rev: 2,
    },
    {
      id: "t8-02",
      type: "concept",
      diff: 2,
      text: "A polypropylene food box has a thin integral hinge that survives thousands of open-close cycles without fracture. Which feature of the material and hinge design best explains this repeated flexing?",
      options: [
        {
          label: "a",
          text: "Good flex-fatigue resistance of semicrystalline PP, plus a thin hinge where chains align across the bend",
        },
        {
          label: "b",
          text: "A permanent thermoset network that holds the chains still, so no strain builds up during each bending cycle",
        },
        {
          label: "c",
          text: "A glass-transition temperature above room temperature, so the glassy hinge bends elastically without yielding",
        },
        {
          label: "d",
          text: "A very high modulus that stops local strain forming in the hinge, so its thickness barely affects fatigue life",
        }
      ],
      answer: "a",
      why: "PP is a thermoplastic with good flex-fatigue resistance, and a thin hinge lets bending strain stay low. Flexing and flow during moulding orient chains across the hinge, which strengthens it against crack growth. Geometry and moulding conditions still matter.",
      tags: [
        "reviewed"
      ],
      distractors: {
        b: "PP is a thermoplastic with no permanent cross-links; a thermoset network would restrict chain motion and make the hinge crack rather than flex.",
        c: "PP has a Tg below room temperature, roughly minus 10 °C; a glassy, brittle hinge would crack on repeated bending rather than survive.",
        d: "A hinge always bends locally whatever the modulus, so strain still develops; thin geometry and chain orientation, not stiffness, give long fatigue life.",
      },
      concept: "living hinges and flex fatigue",
      misconceptions: {
        b: {
          tag: "pp-as-thermoset",
          kind: "conceptual",
        },
        c: {
          tag: "tg-above-service-temperature",
          kind: "conceptual",
        },
        d: {
          tag: "modulus-prevents-strain",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t8-03",
      type: "recall",
      diff: 1,
      text: "The largest single application of PVC is in:",
      options: [
        { label: "a", text: "food packaging film" },
        { label: "b", text: "tyres" },
        { label: "c", text: "rigid pipes, profiles and window frames, plus plasticized cable insulation" },
        { label: "d", text: "textile fibres" }
      ],
      answer: "c",
      why: "**Rigid, unplasticized PVC** dominates pipes, profiles and window frames; with plasticizer it becomes flexible **cable insulation**, hoses and flooring. PVC's chlorine content also gives it inherent flame resistance.",
      tags: ["revision"],
    },
    {
      id: "t8-04",
      type: "compare",
      diff: 2,
      text: "Which sequence lists the three styrenic materials from most brittle to toughest?",
      options: [
        {
            label: "a",
            text: "All are equally brittle",
        },
        {
            label: "b",
            text: "ABS → HIPS → GPPS",
        },
        {
            label: "c",
            text: "HIPS → GPPS → ABS",
        },
        {
            label: "d",
            text: "GPPS → HIPS → ABS",
        }
      ],
      answer: "d",
      why: "GPPS is generally the most brittle because it lacks a rubber toughening phase. HIPS incorporates rubber particles that absorb impact energy. ABS retains a rubber phase and adds acrylonitrile, which can improve stiffness, heat and chemical resistance. This is a typical qualitative ranking; exact HIPS-versus-ABS toughness depends on grade, rubber content and test conditions.",
      concept: "PS → HIPS → ABS = escalating toughness",
      tags: ["revision"],
    },
    {
      id: "t8-05",
      type: "concept",
      diff: 2,
      text: "Which three monomer components give ABS (acrylonitrile–butadiene–styrene) its name?",
      options: [
        {
            label: "a",
            text: "Acrylamide, butadiene and styrene",
        },
        {
            label: "b",
            text: "Acrylonitrile, styrene and methyl methacrylate",
        },
        {
            label: "c",
            text: "Acrylonitrile, butadiene and styrene",
        },
        {
            label: "d",
            text: "Acrylonitrile, butadiene and ethylene",
        }
      ],
      answer: "c",
      why: "ABS is named from its three monomer components: acrylonitrile, butadiene and styrene. Acrylonitrile contributes chemical resistance, butadiene provides rubber toughening, and styrene supports processability and rigidity.",
      tags: [
        "reviewed"
      ],
      distractors: {
        d: "Ethylene replaces styrene and does not give the ABS terpolymer composition.",
        a: "Acrylamide replaces acrylonitrile; it is not the monomer trio represented by ABS.",
        b: "Methyl methacrylate belongs to acrylic polymer chemistry, not the butadiene-containing ABS monomer set.",
      },
      concept: "ABS composition and component roles",
    },
    {
      id: "t8-06",
      type: "apply",
      diff: 3,
      text: "A transparent, impact-resistant window for a machine guard is required. Best choice:",
      options: [
        {
            label: "a",
            text: "Untreated PMMA",
        },
        {
            label: "b",
            text: "HDPE",
        },
        {
            label: "c",
            text: "Polycarbonate (PC)",
        },
        {
            label: "d",
            text: "GPPS",
        }
      ],
      answer: "c",
      why: "**Polycarbonate** combines high optical clarity with outstanding impact resistance, making it a common choice for machine guards, safety goggles and helmet visors. PMMA is often clearer but is much more brittle.",
      distractors: {
        d: "GPPS is clear but extremely brittle — it shatters.",
        a: "PMMA has excellent optics but poor impact resistance.",
      },
      concept: "transparency + toughness → PC",
      tags: ["revision"],
    },
    {
      id: "t8-07",
      type: "recall",
      diff: 1,
      text: "Which polymer is famously used as a non-stick coating and is therefore processed by sintering or paste extrusion rather than conventional melt-flow processing?",
      options: [
        {
            label: "a",
            text: "Polytetrafluoroethylene (PTFE)",
        },
        {
            label: "b",
            text: "Polyethylene",
        },
        {
            label: "c",
            text: "Polystyrene",
        },
        {
            label: "d",
            text: "Nylon 6",
        }
      ],
      answer: "a",
      why: "**PTFE** does melt near 327 °C, but its melt viscosity is so high that it does not flow like ordinary thermoplastics. It is therefore consolidated by **compression sintering** or formed into tape by **paste extrusion** rather than conventional melt extrusion.",
      concept: "PTFE melts but its melt viscosity prevents conventional melt-flow processing",
      tags: ["revision"],
    },
    {
      id: "t8-08",
      type: "concept",
      diff: 3,
      text: "A nylon 6,6 gear is machined from dry stock and fits its housing perfectly. After several weeks in humid air it is slightly larger and noticeably less stiff. Which explanation fits these observations?",
      options: [
        {
          label: "a",
          text: "Water enters the crystals and links chains into larger ordered regions, so crystallinity rises and the gear grows",
        },
        {
          label: "b",
          text: "Water hydrogen-bonds to amide groups and plasticises the amorphous phase, lowering Tg and stiffness as the part swells",
        },
        {
          label: "c",
          text: "Water rapidly hydrolyses the amide bonds at room temperature, and the shorter chains then occupy more volume",
        },
        {
          label: "d",
          text: "Absorbed water sits in voids without interacting with the chains, so the change comes from simple thermal expansion of dry nylon",
        }
      ],
      answer: "b",
      why: "Nylon amide groups hydrogen-bond with water, which competes with the chain–chain bonds and acts as a plasticiser in the amorphous regions. This lowers Tg and stiffness and swells the part, so nylon parts are dried before moulding and conditioned before use.",
      concept: "amide H-bonding: strength + moisture sensitivity (two edges of one sword)",
      tags: ["confused"],
      distractors: {
        a: "Extra crystallinity would stiffen the part, the opposite of the observed loss of stiffness; water enters amorphous regions and does not build crystals.",
        c: "Hydrolysis of amides needs high temperature or strong acid and acts slowly; it does not explain the quick swelling and softening seen at room temperature.",
        d: "Water in nylon bonds strongly to the amide groups; treating it as inert filler ignores the plasticising effect and the large change in stiffness.",
      },
      misconceptions: {
        a: {
          tag: "water-raises-crystallinity",
          kind: "conceptual",
        },
        c: {
          tag: "immediate-hydrolysis-at-room-temperature",
          kind: "conceptual",
        },
        d: {
          tag: "water-inert-in-polymer",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t8-09",
      type: "match",
      diff: 2,
      text: "Match each polymer with its classic application.",
      tableRows: [
        ["1", "PMMA", "", "(i) non-stick cookware coating"],
        ["2", "PTFE", "", "(ii) optical lenses, aircraft canopies, signs"],
        ["3", "POM (acetal)", "", "(iii) precision gears, low-friction parts"],
        ["4", "PC", "", "(iv) safety goggles, helmet visors"],
      ],
      options: [
        { label: "a", text: "1-ii, 2-i, 3-iv, 4-iii" },
        { label: "b", text: "1-ii, 2-i, 3-iii, 4-iv" },
        { label: "c", text: "1-i, 2-ii, 3-iv, 4-iii" },
        { label: "d", text: "1-iv, 2-iii, 3-i, 4-ii" }
      ],
      answer: "b",
      why: "PMMA → optical/glazing; PTFE → non-stick; POM → precision low-friction parts (its crystallinity gives high stiffness and lubricity); PC → impact-resistant transparent parts.",
      tags: ["revision"],
    },
    {
      id: "t8-10",
      type: "concept",
      diff: 2,
      text: "Resin and hardener from two tubes of epoxy adhesive are squeezed together and mixed. The paste warms slightly, hardens within an hour with no solvent smell or weight loss, and the cured layer stays solid on heating. What chemistry explains the cure?",
      options: [
        {
          label: "a",
          text: "Solvent in the resin evaporates into the air, leaving a thermoplastic film that hardens as chains pack together",
        },
        {
          label: "b",
          text: "Epoxide rings open and add to the N–H groups of an amine hardener, building a covalent network with no by-product",
        },
        {
          label: "c",
          text: "Oxygen from the air reacts with double bonds in the resin, as in drying oils, so the layer cures from the outside in",
        },
        {
          label: "d",
          text: "The hardener makes the resin crystallise as it cools from a melt, and the solid melts again when reheated",
        }
      ],
      answer: "b",
      why: "Epoxide rings are opened by active hydrogens on the amine, and each amine can link several resin molecules. The result is a three-dimensional thermoset network formed by addition, so no small molecule is lost and the cured layer stays solid on heating.",
      tags: ["revision"],
      distractors: {
        a: "Solvent loss would show as weight loss and a solvent smell, and the film would stay thermoplastic and soften on heating, unlike this adhesive.",
        c: "Air oxidation cures drying oils and alkyd paints; a two-tube epoxy cures inside a thick joint where air cannot reach, so oxygen is not the cause.",
        d: "Cooling and crystallisation give a reversible thermoplastic solid; the cured epoxy does not melt, so its hardening is an irreversible chemical cross-linking.",
      },
      misconceptions: {
        a: {
          tag: "solvent-evaporation-cure",
          kind: "observation",
        },
        c: {
          tag: "oxidative-cure-of-epoxy",
          kind: "conceptual",
        },
        d: {
          tag: "cooling-solidification-of-thermoset",
          kind: "conceptual",
        },
      },
      qsLevel: 2,
      rev: 2,
    },
    {
      id: "t8-11",
      type: "compare",
      diff: 3,
      text: "Two phenol–formaldehyde prepolymers are supplied. Sample X was made with an acid catalyst and a formaldehyde-to-phenol ratio below 1; sample Y with a base catalyst and a ratio above 1. Which statement about curing them is correct?",
      options: [
        {
          label: "a",
          text: "X is a resol that cures on heating by itself through its methylol groups, whereas Y is a novolac needing hexamine",
        },
        {
          label: "b",
          text: "Both are already thermosets, because both contain phenol rings joined by methylene bridges into a network",
        },
        {
          label: "c",
          text: "Both need hexamine to cure, because formaldehyde-rich resins have no reactive methylol groups on the chains",
        },
        {
          label: "d",
          text: "X is a novolac, a thermoplastic needing hexamine to cross-link, whereas Y is a resol that cures on heating alone",
        }
      ],
      answer: "d",
      why: "Acid catalysis with excess phenol gives a novolac: linear methylene-linked chains with no methylol groups, which stay thermoplastic until hexamine supplies cross-links. Base catalysis with excess formaldehyde gives a resol, whose methylol groups condense on heating, so Y is self-curing.",
      concept: "novolac + hexamine · resol self-curing",
      tags: ["confused"],
      distractors: {
        a: "This swaps the two resins: acid catalyst with excess phenol gives novolac, which lacks methylol groups, so X needs hexamine and Y cures alone.",
        b: "Both prepolymers are low-molar-mass and still fusible; a network forms only at the cure step, so neither is a thermoset as supplied.",
        c: "Resols are rich in formaldehyde-derived methylol groups, which condense on heating, so only the phenol-rich novolac needs a hexamine hardener.",
      },
      misconceptions: {
        a: {
          tag: "novolac-resol-swapped",
          kind: "conceptual",
        },
        b: {
          tag: "prepolymer-already-crosslinked",
          kind: "conceptual",
        },
        c: {
          tag: "resol-needs-hardener",
          kind: "conceptual",
        },
      },
      qsLevel: 4,
      rev: 2,
    },
    {
      id: "t8-12",
      type: "statement",
      diff: 2,
      text: "Which statements about silicone polymers such as polydimethylsiloxane are correct?",
      statements: [
        {
          num: 1,
          text: "In polydimethylsiloxane the backbone alternates silicon and oxygen atoms, with methyl groups attached to silicon.",
        },
        {
          num: 2,
          text: "The flexible Si–O backbone lets silicone rubbers stay rubbery at temperatures where hydrocarbon rubbers stiffen.",
        },
        {
          num: 3,
          text: "Strong Si–O bonds give silicones good thermal stability, so they are used for high-temperature gaskets and sealants.",
        },
        {
          num: 4,
          text: "Silicone surfaces are strongly polar and water-attracting, which is why silicones swell and dissolve in water.",
        }
      ],
      options: [
        {
          label: "a",
          text: "1 and 3",
        },
        {
          label: "b",
          text: "2, 3 and 4",
        },
        {
          label: "c",
          text: "1, 2 and 3",
        },
        {
          label: "d",
          text: "1, 2, 3 and 4",
        }
      ],
      answer: "c",
      why: "Statements 1 to 3 are correct: the chain alternates Si and O, the flexible Si–O backbone keeps silicones rubbery at low temperature, and strong Si–O bonds give thermal stability. Statement 4 is false because methyl-covered silicone surfaces are non-polar and water-repellent.",
      distractors: {
        a: "This omits statement 2; silicone elastomers stay flexible at low temperature because the Si–O backbone rotates easily, so statement 2 is true.",
        b: "This drops statement 1 and accepts statement 4; the backbone does alternate Si and O, and silicone surfaces are hydrophobic, not water-attracting.",
        d: "This accepts statement 4; methyl groups make silicone surfaces non-polar, so water beads up and the polymer neither swells nor dissolves in water.",
      },
      tags: ["confused"],
      misconceptions: {
        a: {
          tag: "rejects-low-temperature-flexibility",
          kind: "conceptual",
        },
        b: {
          tag: "silicone-is-hydrophilic",
          kind: "conceptual",
        },
        d: {
          tag: "silicone-dissolves-in-water",
          kind: "conceptual",
        },
      },
      qsLevel: 2,
      rev: 2,
    },
    {
      id: "t8-13",
      type: "recall",
      diff: 1,
      text: "The precursor polymer for most carbon fibre is:",
      options: [
        {
            label: "a",
            text: "Cellulose",
        },
        {
            label: "b",
            text: "Polyethylene",
        },
        {
            label: "c",
            text: "PTFE",
        },
        {
            label: "d",
            text: "Polyacrylonitrile (PAN)",
        }
      ],
      answer: "d",
      why: "**PAN** fibres are stabilized (oxidative) then carbonized at high temperature; the oriented ladder structure converts to strong graphitic carbon fibre. Pitch is the secondary precursor.",
      tags: ["revision"],
    },
    {
      id: "t8-14",
      type: "apply",
      diff: 4,
      text: "Among the listed candidates, which is the most defensible choice for a semi-rigid automotive fuel line that must limit swelling and hydrocarbon permeation from petrol?",
      options: [
        {
            label: "a",
            text: "Unmodified LDPE, because low density reliably predicts hydrocarbon sorption and barrier performance.",
        },
        {
            label: "b",
            text: "Plasticised PVC, because flexibility alone ensures low petrol swelling and low fuel permeation throughout service.",
        },
        {
            label: "c",
            text: "A qualified fuel-line grade of polyamide 11 or 12, selected for the specific fuel blend and service conditions.",
        },
        {
            label: "d",
            text: "Natural rubber, because its unsaturated hydrocarbon backbone is resistant to prolonged petrol exposure.",
        }
      ],
      answer: "c",
      why: "Fuel-line grades of PA11/PA12 are used where hydrocarbon resistance and low permeation are needed, but the final choice must be validated for the fuel blend, temperature, pressure and applicable specification.",
      concept: "fuel-line material selection",
      tags: [
        "reviewed"
      ],
      distractors: {
        b: "Plasticiser can be extracted by some fuels, and flexibility alone does not guarantee low hydrocarbon permeation.",
        d: "Natural rubber can swell in hydrocarbon fuels; non-polarity alone does not ensure fuel resistance.",
        a: "Density alone is not a reliable predictor of sorption and permeation for the finished fuel-line grade.",
      },
    },
    {
      id: "t8-15",
      type: "compare",
      diff: 2,
      text: "A snack pouch needs a core layer that blocks oxygen when dry and an outer layer that blocks water vapour. Which choice of layers matches the barrier behaviour of the polymers?",
      options: [
        {
          label: "a",
          text: "EVOH as the oxygen-barrier core, since its polar hydroxyls pack tightly, with PE outside as non-polar moisture barrier",
        },
        {
          label: "b",
          text: "A single thick PE layer, since its high crystallinity gives the best resistance to both oxygen and water vapour together",
        },
        {
          label: "c",
          text: "EVOH on the outside too, since a strong oxygen barrier in dry air gives equal resistance in humid air as well",
        },
        {
          label: "d",
          text: "PE as the oxygen-barrier core, since non-polar chains are oxygen-tight, and nylon outside to shed water vapour",
        }
      ],
      answer: "a",
      why: "Polar polymers such as EVOH pack tightly through hydrogen bonding and block oxygen when dry, but absorbed water plasticises them. Non-polar PE blocks water vapour yet passes oxygen readily. Placing PE outside protects the EVOH core, so each layer does the job it suits.",
      concept: "polar ⇒ O₂ barrier · non-polar ⇒ moisture barrier",
      tags: ["confused"],
      distractors: {
        b: "PE is a good moisture barrier but a poor oxygen barrier because its non-polar chains allow gas diffusion, so one layer cannot do both jobs.",
        c: "Absorbed moisture plasticises EVOH and sharply reduces its oxygen barrier, so it needs protecting from humidity, not exposing to it on the surface.",
        d: "This reverses the pattern: non-polar PE is poor against oxygen, and polar nylon absorbs water, so it makes a poor moisture barrier.",
      },
      misconceptions: {
        b: {
          tag: "pe-barrier-to-everything",
          kind: "conceptual",
        },
        c: {
          tag: "evoh-unaffected-by-humidity",
          kind: "conceptual",
        },
        d: {
          tag: "polarity-barrier-reversed",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t8-16",
      type: "recall",
      diff: 1,
      text: "SBR, the workhorse tyre rubber, is a copolymer of:",
      options: [
        {
            label: "a",
            text: "Vinyl chloride and acetate",
        },
        {
            label: "b",
            text: "Styrene and butadiene",
        },
        {
            label: "c",
            text: "Phenol and formaldehyde",
        },
        {
            label: "d",
            text: "Ethylene and propylene",
        }
      ],
      answer: "b",
      why: "**S**tyrene–**B**utadiene **R**ubber, made by emulsion copolymerization, largely replaced natural rubber in tyre treads because its properties can be tuned.",
      tags: ["revision"],
    },
    {
      id: "t8-17",
      type: "concept",
      diff: 3,
      text: "Rubber door seals on a car are stretched outdoors in ozone-bearing air. Natural rubber seals crack within months, whereas EPDM seals last for years. Which structural difference best explains this?",
      options: [
        {
          label: "a",
          text: "EPDM has a saturated main chain; its few C=C bonds sit in side groups used for curing, so ozone finds few sites",
        },
        {
          label: "b",
          text: "EPDM chains carry more C=C bonds along the main chain, so ozone attack spreads thinly over very many sites at once",
        },
        {
          label: "c",
          text: "Sulphur cross-link density sets ozone resistance, so a heavily cured natural rubber would last as long as EPDM",
        },
        {
          label: "d",
          text: "EPDM is a chlorinated rubber, and its chlorine atoms form a shield that absorbs ultraviolet light at the surface layer",
        }
      ],
      answer: "a",
      why: "Natural rubber (polyisoprene) has a C=C bond in every repeat unit of its backbone, and ozone cleaves these bonds, so chains break under stress. EPDM has a saturated ethylene–propylene backbone with its diene mostly in pendant groups used for curing, so ozone finds few vulnerable backbone sites.",
      concept: "backbone chemistry and ozone resistance",
      tags: [
        "reviewed",
        "revision"
      ],
      distractors: {
        b: "More backbone C=C bonds would mean more sites for ozone to cleave chains; the true situation is the reverse, with EPDM having a saturated backbone.",
        c: "Sulphur cross-links change network stiffness but do not remove backbone double bonds, so heavily cured natural rubber still cracks in ozone.",
        d: "EPDM contains only carbon and hydrogen; chlorinated rubbers such as neoprene exist, but chlorine is not the source of EPDM weathering resistance.",
      },
      misconceptions: {
        b: {
          tag: "more-unsaturation-is-protective",
          kind: "conceptual",
        },
        c: {
          tag: "crosslinks-control-ozone-resistance",
          kind: "conceptual",
        },
        d: {
          tag: "epdm-contains-chlorine",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t8-18",
      type: "match",
      diff: 1,
      text: "Match each monomer with the polymer it forms.",
      tableRows: [
        ["1", "Vinyl chloride", "", "(i) polypropylene"],
        ["2", "Propylene", "", "(ii) poly(vinyl chloride)"],
        ["3", "Methyl methacrylate", "", "(iii) poly(methyl methacrylate)"],
        ["4", "Terephthalic acid + ethylene glycol", "", "(iv) PET"],
      ],
      options: [
        { label: "a", text: "1-i, 2-ii, 3-iv, 4-iii" },
        { label: "b", text: "1-ii, 2-i, 3-iv, 4-iii" },
        { label: "c", text: "1-iii, 2-iv, 3-i, 4-ii" },
        { label: "d", text: "1-ii, 2-i, 3-iii, 4-iv" }
      ],
      answer: "d",
      why: "VC → PVC; propylene → PP; MMA → PMMA; terephthalic acid + ethylene glycol → PET (a step-growth polyester).",
      tags: ["revision"],
    },
    {
      id: "t8-19",
      type: "apply",
      diff: 3,
      text: "A thin sleeve insulating an electrical connector sees a continuous 200 °C, needs low dielectric loss and chemical inertness, and carries little mechanical load. A fluoropolymer is acceptable. Which polymer is the best choice?",
      options: [
        {
          label: "a",
          text: "Plasticised PVC, since the added plasticiser raises its continuous-use temperature above 200 °C in service",
        },
        {
          label: "b",
          text: "Polypropylene, since its low density gives stable dielectric behaviour at 200 °C under continuous use",
        },
        {
          label: "c",
          text: "General-purpose polystyrene, since its rigid glassy state resists deformation at high temperature",
        },
        {
          label: "d",
          text: "PTFE, since its strong C–F bonds give service above 200 °C, low dielectric loss and inertness",
        }
      ],
      answer: "d",
      why: "PTFE has a continuous service temperature of about 260 °C, very low dielectric loss and outstanding chemical resistance because of its strong C–F bonds and fluorine sheath. The low load removes its weakness of creep, so it suits the connector sleeve.",
      tags: [
        "reviewed",
        "revision"
      ],
      distractors: {
        a: "Plasticiser softens PVC and lowers its heat resistance; PVC insulation is limited to roughly 70 to 105 °C, far below 200 °C.",
        b: "PP melts near 165 °C, so it cannot hold shape at 200 °C; low density has no bearing on high-temperature dielectric stability.",
        c: "General-purpose polystyrene is glassy only below a Tg near 100 °C, so at 200 °C it softens and flows rather than resisting deformation.",
      },
      concept: "high-temperature electrical insulation",
      misconceptions: {
        a: {
          tag: "plasticiser-raises-service-temperature",
          kind: "conceptual",
        },
        b: {
          tag: "low-density-implies-heat-stability",
          kind: "conceptual",
        },
        c: {
          tag: "glassy-polymer-stable-at-any-temperature",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t8-20",
      type: "concept",
      diff: 2,
      text: "A machine guard must be transparent, survive heavy impacts and stay rigid in a workshop that reaches 100 °C near equipment. PMMA is slightly clearer than polycarbonate. Why is PC still the better choice?",
      options: [
        {
          label: "a",
          text: "PC has higher scratch hardness and UV stability than PMMA, so its surface stays clear and unmarked for longer",
        },
        {
          label: "b",
          text: "PC is a thermoset, so its cross-linked network adds toughness and prevents softening when it is warm",
        },
        {
          label: "c",
          text: "PC keeps near-PMMA clarity with far higher impact toughness and a Tg near 150 °C, resisting blows and heat",
        },
        {
          label: "d",
          text: "PC has a lower Tg than PMMA, so it flows on impact and absorbs energy before it cracks or shatters",
        }
      ],
      answer: "c",
      why: "PC combines clarity close to that of PMMA with impact strength many times higher, and its Tg of about 150 °C keeps it rigid at 100 °C. PMMA is clearer, harder to scratch and more UV-stable, but it is brittle, so PC is chosen for this job.",
      tags: ["revision"],
      distractors: {
        a: "PMMA is the harder and more UV-stable material; PC scratches easily and is often hard-coated, so this reverses the real comparison.",
        b: "PC is a linear thermoplastic with no cross-links; it can be melted and injection moulded, and its toughness comes from its chain structure.",
        d: "PC has a higher Tg than PMMA, about 150 °C against roughly 105 °C, so it stays rigid at 100 °C instead of flowing.",
      },
      misconceptions: {
        a: {
          tag: "pc-more-scratch-resistant",
          kind: "observation",
        },
        b: {
          tag: "pc-as-thermoset",
          kind: "conceptual",
        },
        d: {
          tag: "low-tg-gives-toughness",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t8-21",
      type: "recall",
      diff: 1,
      text: "Which polymer is a semi-synthetic material derived from a natural polymer?",
      options: [
        {
            label: "a",
            text: "Cellulose acetate",
        },
        {
            label: "b",
            text: "Polyethylene",
        },
        {
            label: "c",
            text: "Nylon 6,6",
        },
        {
            label: "d",
            text: "Polystyrene",
        }
      ],
      answer: "a",
      why: "**Cellulose acetate** is made by acetylating natural cellulose — a natural backbone with a chemical modification, hence *semi-synthetic*. (Cellophane is regenerated cellulose; rayon is regenerated cellulose fibre.)",
      tags: ["revision"],
    },
    {
      id: "t8-22",
      type: "statement",
      diff: 3,
      text: "Which statements about thermosetting industrial polymers are correct?",
      statements: [
        {
          num: 1,
          text: "Nylon 6,6 and PET are thermosets, because their strong chains resist melting.",
        },
        {
          num: 2,
          text: "Heating a cured epoxy part above its processing temperature softens it to a melt that can be reground and moulded into a new shape.",
        },
        {
          num: 3,
          text: "Because the cross-links are covalent, a cured thermoset chars or decomposes on strong heating instead of melting into a flowing liquid.",
        },
        {
          num: 4,
          text: "Epoxy, phenolic and unsaturated polyester resins start as low-viscosity prepolymers that are cast or moulded and then cured into a network.",
        }
      ],
      options: [
        {
          label: "a",
          text: "1 and 2",
        },
        {
          label: "b",
          text: "3 and 4",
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
      why: "Statement 3 is true: the covalent cross-links stop a cured thermoset melting, so strong heating chars it instead. Statement 4 correctly lists epoxy, phenolic and polyester resins as prepolymers cured into a network. Nylon 6,6 and PET are thermoplastics, and cured thermosets cannot be remelted and remoulded.",
      distractors: {
        a: "This accepts the false statements 1 and 2; nylon 6,6 and PET are thermoplastics, and a cured network does not melt to be reground.",
        c: "This adds statement 2, which is false: cured epoxy has covalent cross-links, so it does not melt into a flowing liquid that can be remoulded.",
        d: "This accepts statements 1 and 2 and rejects statement 4; nylon and PET melt and can be recycled, so they are not thermosets.",
      },
      tags: ["revision"],
      misconceptions: {
        a: {
          tag: "thermoplastics-called-thermosets",
          kind: "conceptual",
        },
        c: {
          tag: "thermoset-can-be-remelted",
          kind: "conceptual",
        },
        d: {
          tag: "rejects-prepolymer-cure-route",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t8-23",
      type: "concept",
      diff: 2,
      text: "An outdoor shop sign made from clear general-purpose polystyrene turns yellow and cracks after two summers, whereas a PMMA sign nearby stays clear. Which reason best explains the difference?",
      options: [
        {
          label: "a",
          text: "PMMA is a thermoset, so its cross-linked network holds together even when UV light breaks individual bonds",
        },
        {
          label: "b",
          text: "PMMA absorbs little near-UV light and forms few coloured products, so it resists yellowing and embrittlement",
        },
        {
          label: "c",
          text: "PS signs are made thinner because the polymer is cheaper, so the chemistry of the two polymers weathers identically",
        },
        {
          label: "d",
          text: "PS has a much higher Tg than PMMA, so it is glassier and cracks while PMMA stays flexible in the cold",
        }
      ],
      answer: "b",
      why: "PS contains aromatic rings that absorb near-UV light and form coloured, chain-breaking products, causing yellowing and embrittlement. PMMA has weakly absorbing ester groups and fewer such chromophores, so it keeps optical clarity outdoors. Stabilisers and grade also matter.",
      concept: "aromatic groups ⇒ UV sensitivity",
      tags: ["revision"],
      distractors: {
        a: "PMMA is a linear thermoplastic with no cross-links; its weathering resistance comes from low UV absorption, not from a network structure.",
        c: "Weathering differences arise from polymer chemistry such as UV-absorbing aromatic rings, so assuming identical chemistry and blaming thickness ignores the real cause of yellowing.",
        d: "PMMA's Tg of about 105 °C is similar to PS at about 100 °C, so Tg does not explain the outdoor ageing difference.",
      },
      misconceptions: {
        a: {
          tag: "pmma-as-thermoset",
          kind: "conceptual",
        },
        c: {
          tag: "weathering-blamed-on-cost-and-thickness",
          kind: "conceptual",
        },
        d: {
          tag: "tg-controls-weathering",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t8-24",
      type: "apply",
      diff: 4,
      text: "A housing must be flame-retardant, dimensionally stable and mouldable at high precision. The best matrix choice is:",
      options: [
        {
            label: "a",
            text: "Glass-filled PBT or PA with a flame-retardant package",
        },
        {
            label: "b",
            text: "Natural rubber",
        },
        {
            label: "c",
            text: "Plasticized PVC",
        },
        {
            label: "d",
            text: "Unfilled LDPE",
        }
      ],
      answer: "a",
      why: "Semi-crystalline engineering polyesters/polyamides give **precision moulding, stiffness and heat resistance**; glass fibre raises modulus/HDT and FR additives (or inherently FR chemistry) meet flammability specs.",
      concept: "engineering plastic + reinforcement + FR",
      tags: ["revision"],
    },
    {
      id: "t8-25",
      type: "compare",
      diff: 3,
      text: "A plant extrudes polyethylene melt through a die at about 200 °C, but a PTFE rod cannot be made this way even when heated well above its crystalline melting point near 327 °C. What is the main reason?",
      options: [
        {
          label: "a",
          text: "PTFE is a thermoset, so cross-links hold it together at its melting point and it chars instead of flowing",
        },
        {
          label: "b",
          text: "PTFE melts at a lower temperature than PE, so it degrades in the barrel before the screw can convey it",
        },
        {
          label: "c",
          text: "The weak C–F bonds of PTFE break as soon as it melts, releasing gas that prevents a continuous melt stream",
        },
        {
          label: "d",
          text: "PTFE has an extremely high melt viscosity, near 10¹⁰ Pa·s, so it barely flows and is sintered instead",
        }
      ],
      answer: "d",
      why: "Above its melting point PTFE becomes a transparent gel with a melt viscosity near 10¹⁰ Pa·s, because its very long, stiff chains barely flow. Conventional melt extrusion fails, so PTFE is shaped by compression sintering of powder or paste extrusion.",
      concept: "processability is governed by melt viscosity, not just Tm",
      tags: ["confused"],
      distractors: {
        a: "PTFE is a linear thermoplastic with no cross-links; it does soften above 327 °C, but its viscosity stays too high for extrusion.",
        b: "PTFE melts near 327 °C, far above PE at about 130 °C, so a lower melting point cannot explain the difficulty.",
        c: "The C–F bond is one of the strongest single bonds in organic chemistry, so PTFE does not decompose on melting; viscosity is the real problem.",
      },
      misconceptions: {
        a: {
          tag: "ptfe-as-thermoset",
          kind: "conceptual",
        },
        b: {
          tag: "ptfe-lower-melting-than-pe",
          kind: "observation",
        },
        c: {
          tag: "weak-cf-bonds",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t8-26",
      type: "recall",
      diff: 1,
      text: "Which property combination makes polyoxymethylene (POM, acetal) especially useful for precision gears and bearings?",
      options: [
        {
            label: "a",
            text: "High gas permeability in selective membranes where molecular diffusion is the design goal.",
        },
        {
            label: "b",
            text: "Optical clarity and low birefringence for precision transparent lenses.",
        },
        {
            label: "c",
            text: "Stiffness, dimensional stability, low friction and useful fatigue/wear performance in moving parts.",
        },
        {
            label: "d",
            text: "Very low modulus and weak wear performance for soft shock-absorbing components.",
        }
      ],
      answer: "c",
      why: "POM is widely used in precision mechanical components because it combines stiffness, dimensional stability, low friction and wear/fatigue performance. Actual performance still depends on grade, load, temperature and lubrication.",
      tags: [
        "reviewed"
      ],
      distractors: {
        b: "Optical clarity is not the primary reason POM is selected for gears and bearings.",
        a: "High gas permeability is unrelated to the common low-friction precision-part use of POM.",
        d: "POM is a relatively stiff engineering thermoplastic, not a soft elastomer selected for low-modulus shock absorption.",
      },
      concept: "engineering applications of POM",
    },
    {
      id: "t8-27",
      type: "higher",
      diff: 4,
      text: "Two rubber-toughened housings, one of HIPS and one of ABS, are tested. The ABS housing is stiffer, resists oils better and softens at a higher temperature, while both resist impact. What does acrylonitrile change in ABS?",
      options: [
        {
          label: "a",
          text: "Its polar nitrile groups raise chemical resistance, heat resistance and stiffness, while the rubber still toughens",
        },
        {
          label: "b",
          text: "It removes the rubber phase, giving a uniform glassy copolymer whose stiffness and heat resistance are higher",
        },
        {
          label: "c",
          text: "It lowers the matrix Tg below room temperature, making the material softer, which gives toughness and easier processing",
        },
        {
          label: "d",
          text: "It matches the refractive index of the rubber and matrix, so the housing is transparent, glossy and stiffer",
        }
      ],
      answer: "a",
      why: "Acrylonitrile units add polar nitrile groups, which raise the Tg of the matrix and improve chemical resistance and stiffness. The polybutadiene-based rubber particles are still present, so ABS keeps its impact toughness. Property gains vary with grade and acrylonitrile content.",
      concept: "copolymer composition tunes the properties of ABS",
      tags: ["revision"],
      distractors: {
        b: "ABS still contains grafted polybutadiene rubber particles; if the rubber were removed the material would be brittle like plain styrene–acrylonitrile.",
        c: "Nitrile groups raise the matrix Tg through polarity, giving better heat resistance; a Tg below room temperature would make ABS soft and weak.",
        d: "Standard ABS is opaque because the rubber and matrix have different refractive indices; transparency is not the reason ABS outperforms HIPS.",
      },
      misconceptions: {
        b: {
          tag: "rubber-phase-removed",
          kind: "conceptual",
        },
        c: {
          tag: "nitrile-lowers-tg",
          kind: "conceptual",
        },
        d: {
          tag: "abs-is-transparent",
          kind: "observation",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t8-28",
      type: "statement",
      diff: 2,
      text: "Which statements about commodity, engineering and high-performance plastics are correct?",
      statements: [
        {
          num: 1,
          text: "Commodity plastics such as PE, PP, PVC and PS are made in small volumes because they are expensive specialty grades.",
        },
        {
          num: 2,
          text: "Engineering plastics such as PC, POM, PA and PBT cost more than commodity plastics but give better mechanical and thermal performance.",
        },
        {
          num: 3,
          text: "PEEK, PTFE and polyimide are commodity plastics used mainly for disposable packaging.",
        },
        {
          num: 4,
          text: "Choosing nylon rather than polystyrene for a gear is a matter of appearance rather than load or temperature capability.",
        }
      ],
      options: [
        {
          label: "a",
          text: "1 and 3",
        },
        {
          label: "b",
          text: "2",
        },
        {
          label: "c",
          text: "3 and 4",
        },
        {
          label: "d",
          text: "1 and 2",
        }
      ],
      answer: "b",
      why: "Only statement 2 is correct: engineering plastics such as PC, POM, PA and PBT cost more than commodity plastics but give better mechanical and thermal performance. Commodity plastics are made in very large volumes, PEEK, PTFE and PI are high-performance polymers, and nylon outperforms PS thermally.",
      tags: ["revision"],
      distractors: {
        a: "This accepts statements 1 and 3, which are false: commodity plastics are cheap high-volume grades, and PEEK or PI are high-performance, not commodity.",
        c: "This accepts statements 3 and 4 and drops 2; PEEK is a costly high-performance polymer, and nylon choice is driven by performance, not appearance.",
        d: "This accepts statement 1, which says commodity plastics are small-volume and expensive; PE, PP, PVC and PS are high-volume and cheap.",
      },
      misconceptions: {
        a: {
          tag: "commodity-plastics-low-volume",
          kind: "conceptual",
        },
        c: {
          tag: "peek-called-commodity",
          kind: "conceptual",
        },
        d: {
          tag: "commodity-plastics-expensive",
          kind: "conceptual",
        },
      },
      qsLevel: 2,
      rev: 2,
    },
    {
      id: "t8-29",
      type: "apply",
      diff: 3,
      text: "A reusable transparent labware container must tolerate repeated steam sterilisation at 121 °C and maintain useful impact resistance. Which candidate is the most defensible first choice, provided the exact grade is rated for repeated autoclave cycles?",
      options: [
        {
            label: "a",
            text: "A high-clarity, autoclave-rated polypropylene grade, selected for repeated 121 °C steam exposure.",
        },
        {
            label: "b",
            text: "Plasticised PVC, because plasticiser makes the polymer more resistant to steam and heat.",
        },
        {
            label: "c",
            text: "General-purpose polystyrene, because its transparency ensures resistance to steam-induced distortion.",
        },
        {
            label: "d",
            text: "PETG, because ease of thermoforming guarantees suitability for repeated autoclave cycles.",
        }
      ],
      answer: "a",
      why: "Autoclave-rated polypropylene grades are commonly used for reusable labware because PP can tolerate 121 °C steam when the grade and design are appropriate. The explicit grade qualification matters; not every PP formulation is suitable for repeated cycles.",
      tags: [
        "reviewed",
        "revision"
      ],
      distractors: {
        c: "Optical clarity does not ensure steam resistance, and general-purpose PS is brittle and unsuitable for repeated autoclaving.",
        b: "Plasticisers do not make PVC the default choice for repeated 121 °C steam cycles.",
        d: "Thermoformability and clarity do not establish hydrothermal stability during repeated autoclaving.",
      },
      concept: "grade-qualified polymer selection for autoclave service",
    },
    {
      id: "t8-30",
      type: "higher",
      diff: 4,
      text: "A disposable lid for a hot takeaway beverage needs low cost, stiffness and enough heat resistance for brief contact near 90–95 °C. Clarity is desirable but secondary. Which option is the most defensible commodity choice?",
      options: [
        {
            label: "a",
            text: "PETG: clear and formable, although clarity alone does not ensure heat performance or lowest cost.",
        },
        {
            label: "b",
            text: "General-purpose PS: clear and cheap, but relatively brittle and prone to distortion in hot service.",
        },
        {
            label: "c",
            text: "LDPE: flexible and economical, but its low stiffness makes hot-lid dimensional control difficult.",
        },
        {
            label: "d",
            text: "A suitable food-contact PP grade: low cost, useful stiffness and resistance to brief contact near 90–95 °C.",
        }
      ],
      answer: "d",
      why: "A suitable polypropylene grade is a common low-cost choice for hot beverage lids because it can retain useful stiffness and heat resistance around this service range. The grade, wall geometry, loading and food-contact requirements still need validation.",
      concept: "thermoplastic selection for hot beverage packaging",
      tags: [
        "reviewed"
      ],
      distractors: {
        b: "General-purpose polystyrene is clear and economical but comparatively brittle and vulnerable to deformation in hot service.",
        c: "Low-density polyethylene is flexible and relatively soft, so it is less suitable when lid stiffness and hot dimensional control matter.",
        a: "PETG clarity does not by itself establish adequate hot-contact performance, and it is not typically the lowest-cost commodity choice.",
      },
    },

    {
      id: "t8-31",
      type: "concept",
      diff: 2,
      text: "Which set of components is labelled in the lecture's “Silicone based TPU” reaction scheme?",
      options: [
        { label: "a", text: "MDI, a PCL–PEC–PDMS macrodiol, 1,4-butanediol and DBTL" },
        { label: "b", text: "A PEO–PPO–PEO diol, PTMC blocks, OCN(CH2)4NCO and H2N(CH2)4NH2" },
        { label: "c", text: "Toluene diisocyanate, ethylene glycol, natural rubber and styrene" },
        { label: "d", text: "H12MDI, PTMG, PDMS and 1,4-butanediol (1,4-BD)" }
      ],
      answer: "d",
      why: "The p.102 scheme labels H12MDI, PTMG, PDMS and 1,4-BD. It also prints THF/DMAC and T-12 beside the reaction arrow; the slide does not give stoichiometric ratios or expand T-12.",
      distractors: {
        a: "These labels belong to the separate one-pot TPU example shown on p.103, not the p.102 silicone-based scheme.",
        b: "These components belong to the two-pot TPU scheme shown on p.101, not the p.102 scheme.",
        c: "These are not the four component labels shown in the p.102 silicone-based TPU scheme.",
      },
      concept: "Silicone-based TPU component labels on source p.102",
      tags: ["reviewed", "revision"],
      qsLevel: 2,
      sub: "T8.4",
      misconceptions: {
        a: { tag: "confused-with-page-103-scheme", kind: "observation" },
        b: { tag: "confused-with-page-101-scheme", kind: "observation" },
        c: { tag: "unrelated-component-set", kind: "conceptual" }
      },
      qsScore: 93,
    },

    {
      id: "t8-32",
      type: "sequence",
      diff: 2,
      text: "Which sequence and preservation action match the lecture's explanation of natural-rubber latex coagulation?",
      options: [
        { label: "a", text: "Ammonia releases hydrogen ions → bacteria rupture the protein membrane → latex particles coagulate → formic acid stabilizes the dispersion." },
        { label: "b", text: "Bacteria attack the protein membrane → lactic acid forms → hydrogen ions neutralize the particle charge and cause coagulation; ammonia solution supplies hydroxide ions that neutralize the hydrogen ions." },
        { label: "c", text: "Sulfur vulcanizes cis-polyisoprene during collection → latex particles become positively charged → ammonia removes cross-links and restores dispersion." },
        { label: "d", text: "Formic acid removes hydrogen ions → particle repulsion increases → latex remains dispersed; ammonia acidifies the latex further." }
      ],
      answer: "b",
      why: "The p.155 slide identifies natural rubber latex as a colloidal dispersion of cis-polyisoprene. Page 157 states that bacteria attack the protein membrane and produce lactic acid; hydrogen ions from the acid cause coagulation. Ammonia solution supplies hydroxide ions that neutralize those hydrogen ions and helps prevent coagulation.",
      distractors: {
        a: "This reverses the roles of ammonia and acid and places membrane attack after neutralization.",
        c: "The source describes colloidal destabilization by lactic acid, not vulcanization during latex collection.",
        d: "The lecture says ammonia neutralizes hydrogen ions; it does not acidify latex or increase coagulation."
      },
      concept: "Natural-rubber latex coagulation and ammonia preservation",
      tags: ["reviewed", "revision"],
      qsLevel: 2,
      sub: "T8.4",
      misconceptions: {
        a: { tag: "reversed-acid-and-ammonia-roles", kind: "conceptual" },
        c: { tag: "confused-latex-coagulation-with-vulcanization", kind: "conceptual" },
        d: { tag: "reversed-hydrogen-ion-neutralization", kind: "conceptual" }
      },
      qsScore: 93,
    },
  ],
};

export default T8;
