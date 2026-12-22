import type { TopicSource } from "../../mt203/types";

/**
 * MT203 — Topic 3: Polymerization Techniques
 * Source: Module 1 §2.3 + supplement (melt polycondensation). 24 questions.
 */
const T3: TopicSource = {
  id: "t3",
  module: "m1",
  title: "Polymerization Techniques",
  subtitle: "Topic 3 · bulk, solution, suspension, emulsion, melt polycondensation",
  subs: [
    { id: "T3.1", title: "Technique ≠ mechanism" },
    { id: "T3.2", title: "Bulk & solution polymerization" },
    { id: "T3.3", title: "Suspension vs emulsion" },
    { id: "T3.4", title: "Melt polycondensation" },
  ],
  questions: [
    {
      id: "t3-01",
      type: "recall",
      diff: 1,
      text: "In suspension polymerization the initiator is:",
      options: [
        { label: "a", text: "Water-soluble" },
        { label: "b", text: "Insoluble in both" },
        { label: "c", text: "Monomer-soluble" },
        { label: "d", text: "There is no initiator" }
      ],
      answer: "c",
      why: "Suspension polymerization disperses **monomer droplets** in water; the initiator dissolves in the monomer droplet, where polymerization occurs. This is the fastest way to tell suspension from emulsion.",
      distractors: {
        a: "A water-soluble initiator is characteristic of conventional emulsion polymerization, not suspension polymerization.",
        b: "The initiator is normally dissolved in the monomer phase; it is not generally insoluble in both phases.",
        d: "A radical initiator is used to start the polymerization; suspension is not an initiator-free process.",
      },
      concept: "suspension: I ∈ monomer · emulsion: I ∈ water",
      tags: ["confused"],
    },
    {
      id: "t3-02",
      type: "concept",
      diff: 2,
      text: "Styrene is polymerized by free radicals at the same temperature and initiator level, first in bulk and then as a 30 wt% solution in carbon tetrachloride, a solvent with a large chain-transfer constant. The solution product has a much lower molecular weight than dilution of the monomer alone would predict. Which explanation fits?",
      options: [
        {
          label: "a",
          text: "Growing radicals abstract chlorine from the solvent, ending those chains and starting fresh ones, so the average chain becomes shorter.",
        },
        {
          label: "b",
          text: "Solvent molecules copolymerize into the backbone and cap each chain early, so the isolated polymer ends up with a shorter average length.",
        },
        {
          label: "c",
          text: "Lower monomer concentration shortens chains because kinetic chain length falls in proportion to [M], with no transfer reaction involved in the effect.",
        },
        {
          label: "d",
          text: "The solvent speeds up propagation by solvating the radical, so chains grow faster and reach termination sooner than they do in bulk.",
        }
      ],
      answer: "a",
      why: "Carbon tetrachloride has a large chain-transfer constant, so a growing radical takes a chlorine atom from it, which terminates that chain and creates a new radical that starts another. More chains share the same monomer, so the average chain length drops beyond what dilution alone gives.",
      distractors: {
        b: "Carbon tetrachloride does not copolymerize into the backbone; it acts as a transfer agent that ends chains, so capping by incorporation is not the mechanism.",
        c: "Dilution does lower kinetic chain length, but the stem says the drop is much larger than dilution predicts, so a transfer reaction must be involved.",
        d: "Faster propagation would lengthen chains, since kinetic chain length is the ratio of propagation to termination rate; it cannot explain a lower molecular weight.",
      },
      concept: "transfer to solvent: lower MW, better thermal control",
      tags: ["confused"],
      misconceptions: {
        b: {
          tag: "solvent-copolymerizes-into-chain",
          kind: "conceptual",
        },
        c: {
          tag: "dilution-only-explains-mw",
          kind: "conceptual",
        },
        d: {
          tag: "faster-propagation-shortens-chains",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t3-03",
      type: "match",
      diff: 1,
      text: "Match each technique with its defining feature.",
      tableRows: [
        ["1", "Bulk", "", "(i) monomer droplets in water; beads product"],
        ["2", "Solution", "", "(ii) monomer + initiator only; purest product"],
        ["3", "Suspension", "", "(iii) micelles; water-soluble initiator; latex"],
        ["4", "Emulsion", "", "(iv) solvent controls viscosity; MW may drop"],
      ],
      options: [
        { label: "a", text: "1-i, 2-ii, 3-iii, 4-iv" },
        { label: "b", text: "1-ii, 2-iii, 3-i, 4-iv" },
        { label: "c", text: "1-iv, 2-i, 3-ii, 4-iii" },
        { label: "d", text: "1-ii, 2-iv, 3-i, 4-iii" }
      ],
      answer: "d",
      why: "Bulk uses monomer with initiator and no continuous solvent; solution dissolves monomer and initiator in solvent; suspension uses monomer droplets in water and typically yields beads; emulsion uses surfactant-stabilized particles and typically yields latex.",
      distractors: {
        a: "This assigns the suspension droplet feature to bulk and the bulk formulation to suspension; the emulsion/solution pair is also reversed.",
        b: "Bulk is correctly paired, but solution and suspension are mismatched, and emulsion is not the solvent-control route.",
        c: "The suspension and bulk features are mismatched, while the emulsion feature is correctly described.",
      },
      tags: ["revision"],
    },
    {
      id: "t3-04",
      type: "compare",
      diff: 2,
      text: "Suspension vs emulsion polymerization — which statement is correct?",
      options: [
        { label: "a", text: "Both use the same droplet size and initiator location; only the reactor temperature distinguishes the two processes." },
        { label: "b", text: "Suspension has larger monomer droplets and a monomer-soluble initiator; emulsion uses micelles and water-soluble initiator." },
        { label: "c", text: "Suspension uses micelles and a water-soluble initiator; emulsion uses larger droplets and a monomer-soluble initiator." },
        { label: "d", text: "Emulsion forms large droplets without micelles, while suspension nucleates submicron particles inside surfactant micelles." }
      ],
      answer: "b",
      why: "Every listed difference is a genuine discriminator: **micelles** and **water-soluble initiator** (emulsion) vs **plain droplets** and **monomer-soluble initiator** (suspension).",
      distractors: {
        a: "Temperature alone does not distinguish the processes; the dispersed-phase structure and initiator location are the key differences.",
        d: "This reverses the defining morphologies: suspension uses larger monomer droplets, while emulsion polymerization involves much smaller particles and micellar nucleation.",
        c: "Emulsion uses micelles/particles and a water-soluble initiator; suspension uses larger droplets and a monomer-soluble initiator.",
      },
      concept: "the suspension/emulsion contrast is heavily examined",
      tags: ["confused"],
    },
    {
      id: "t3-05",
      type: "concept",
      diff: 3,
      text: "Why can emulsion polymerization achieve high rate *and* high molecular weight simultaneously, unlike bulk polymerization?",
      options: [
        { label: "a", text: "Surfactant increases activation energy, slowing propagation while making each individual polymer chain much longer." },
        { label: "b", text: "Emulsion is simply bulk polymerization diluted with water, so rate and molecular weight follow the same trade-off." },
        { label: "c", text: "Particles compartmentalize radicals: many particles react simultaneously, while limited termination lets chains grow long." },
        { label: "d", text: "Water removes reaction heat and permits more initiator, which alone explains both high rate and high molecular weight." }
      ],
      answer: "c",
      why: "Under suitable recipe and particle conditions, **compartmentalization** allows many particles to polymerize in parallel while the average number of radicals per particle remains low. This can reduce the frequency of bimolecular termination within a particle, allowing a high overall rate together with relatively long chains. The advantage depends on particle nucleation, surfactant, initiator and operating conditions; it is not unconditional.",
      distractors: {
        a: "Increasing activation energy would slow propagation; it does not explain the characteristic combination of high rate and high chain molecular weight.",
        b: "Emulsion polymerization is not simply bulk polymerization diluted with water; particle compartmentalization changes radical kinetics.",
        d: "Heat removal is an important process advantage, but it alone does not explain the simultaneous high rate and high molecular weight.",
      },
      concept: "compartmentalization effect",
      tags: ["confused"],
    },
    {
      id: "t3-06",
      type: "recall",
      diff: 1,
      text: "Which polymerization technique is commonly used to produce PET and nylon 6,6 by condensation polymerization?",
      options: [
        { label: "a", text: "Emulsion polymerization" },
        { label: "b", text: "Melt polycondensation" },
        { label: "c", text: "Suspension polymerization" },
        { label: "d", text: "Solution polymerization" }
      ],
      answer: "b",
      why: "**Melt polycondensation** is a common route for these condensation polymers: the reacting material is processed in the melt, and small-molecule by-products are removed to drive chain growth. The question asks for the technique, not a claim that it is the only industrial route.",
      tags: ["revision"],
    },
    {
      id: "t3-07",
      type: "concept",
      diff: 3,
      text: "Why is reduced pressure (often high vacuum) useful in the late stages of melt polycondensation?",
      options: [
        { label: "a", text: "Removing water and other condensates shifts the equilibrium toward further condensation and allows higher molecular weight." },
        { label: "b", text: "Vacuum mainly prevents initiator oxidation, which is the rate-limiting step in late-stage polyesterification under inert gas." },
        { label: "c", text: "Vacuum lowers the polymer's melting point so chain ends can approach one another without needing additional reaction time." },
        { label: "d", text: "Vacuum raises the monomer concentration by drawing extra monomer into the reactor, accelerating the final condensation stage." }
      ],
      answer: "a",
      why: "Condensation is an equilibrium: retained water or another condensate can drive the reverse reaction. Reduced pressure helps remove these volatile by-products, shifting the equilibrium toward further polymer formation and higher degree of polymerization. The pressure used depends on the polymer system and equipment.",
      concept: "Le Chatelier: remove condensate → high conversion",
      tags: ["confused"],
    },
    {
      id: "t3-08",
      type: "statement",
      diff: 2,
      text: "Which statements about bulk (mass) polymerization are correct?",
      statements: [
        {
          num: 1,
          text: "Bulk polymerization of styrene gives a product with little contamination, because no solvent, suspending agent or emulsifier has to be removed afterwards.",
        },
        {
          num: 2,
          text: "As conversion rises in bulk polymerization the viscosity rises, which makes heat removal easier because slower diffusion lowers the rate of reaction.",
        },
        {
          num: 3,
          text: "The gel effect slows bulk polymerization at high conversion, because the viscous medium makes propagation of radicals diffusion-limited.",
        },
        {
          num: 4,
          text: "Cast PMMA sheet is made by bulk polymerization of methyl methacrylate between glass plates, with a staged temperature programme to manage the exotherm.",
        }
      ],
      options: [
        {
          label: "a",
          text: "1 and 4 only",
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
          text: "1 and 3 only",
        }
      ],
      answer: "a",
      why: "Statements 1 and 4 are true: bulk polymerization adds nothing besides monomer and initiator, and cast acrylic sheet is made this way with staged heating. Statement 2 is false because rising viscosity makes heat removal harder. Statement 3 is false because the gel effect speeds the reaction up.",
      distractors: {
        b: "Accepts statement 2, but rising viscosity traps heat and makes removal harder, which is why runaway is the main risk of bulk polymerization.",
        c: "Omits true statement 1 and accepts false statements 2 and 3, confusing the gel effect with a slowdown and viscosity with easier cooling.",
        d: "Accepts false statement 3, since the gel effect speeds the rate up as termination slows, and omits true statement 4 about cast PMMA sheet.",
      },
      tags: ["revision"],
      misconceptions: {
        b: {
          tag: "viscosity-eases-heat-removal",
          kind: "conceptual",
        },
        c: {
          tag: "gel-effect-slows-reaction",
          kind: "conceptual",
        },
        d: {
          tag: "gel-effect-slows-reaction",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t3-09",
      type: "apply",
      diff: 3,
      text: "PVC must be produced as clean, porous beads for downstream compounding. Which process?",
      options: [
        { label: "a", text: "Emulsion polymerization" },
        { label: "b", text: "Bulk polymerization" },
        { label: "c", text: "Solution polymerization" },
        { label: "d", text: "Suspension polymerization" }
      ],
      answer: "d",
      why: "**Suspension polymerization** produces discrete PVC resin grains from dispersed vinyl-chloride droplets. The resulting porous particles are suitable for downstream compounding, including plasticizer uptake. The exact commercial share varies by source and product mix, so no percentage is asserted here.",
      distractors: {
        a: "Emulsion gives a fine latex that must be coagulated — used only for paste/plastisol grades.",
      },
      concept: "suspension → beads (PVC, PS)",
      tags: ["revision"],
    },
    {
      id: "t3-10",
      type: "recall",
      diff: 1,
      text: "In the classical micellar model of emulsion polymerization, particle nucleation occurs:",
      options: [
        { label: "a", text: "In monomer droplets, as in suspension" },
        { label: "b", text: "On the reactor wall" },
        { label: "c", text: "Inside surfactant micelles" },
        { label: "d", text: "In the aqueous phase only" }
      ],
      answer: "c",
      why: "Above the critical micelle concentration (CMC), surfactant forms micelles. Monomer partitions into these micelles, and radicals generated in the aqueous phase can enter them and initiate particle formation in the classical micellar-nucleation model.",
      tags: ["revision"],
    },
    {
      id: "t3-11",
      type: "numerical",
      diff: 3,
      text: "Poly(ethylene terephthalate) is made by melt polycondensation of a stoichiometric (equimolar) mixture. The target is $M_n = 19{,}200$ g/mol, and the average mass of one monomer residue (structural unit) in PET is 96 g/mol. Using the Carothers equation, what percentage of the original end groups may still be unreacted? Give the answer to two significant figures.",
      options: [
        {
          label: "a",
          text: "$0.50\\%$",
        },
        {
          label: "b",
          text: "$0.25\\%$",
        },
        {
          label: "c",
          text: "$0.32\\%$",
        },
        {
          label: "d",
          text: "$0.094\\%$",
        }
      ],
      answer: "a",
      why: "$X_n = 19200/96 = 200$ residues. From $X_n = 1/(1-p)$, the unreacted fraction is $1-p = 1/200 = 0.005$, so 0.50% of the end groups remain, and the conversion is 99.5%. Such a small residue explains why condensate removal dominates melt-polycondensation design.",
      distractors: {
        b: "This comes from dividing by 48 g/mol, counting the two residues of a repeat unit twice, which doubles $X_n$ to 400 and halves the unreacted fraction.",
        c: "This divides $M_n$ by 62 g/mol, the mass of ethylene glycol, instead of the 96 g/mol residue mass, giving $X_n \\approx 310$ and too small a value.",
        d: "This divides $M_n$ by 18 g/mol, the mass of the water or condensate lost, which wrongly treats the condensate as the repeating unit and gives $X_n \\approx 1067$.",
      },
      concept: "$p = 1 - 1/DP_n$",
      tags: ["numeric", "formula"],
      misconceptions: {
        b: {
          tag: "double-counted-residues",
          kind: "mathematical",
        },
        c: {
          tag: "used-glycol-mass-as-unit",
          kind: "mathematical",
        },
        d: {
          tag: "used-condensate-mass-as-unit",
          kind: "mathematical",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t3-12",
      type: "concept",
      diff: 2,
      text: "What is solid-state polymerization (SSP) and why is it used for PET bottle grade?",
      options: [
        { label: "a", text: "Grinding finished polymer increases its surface area for sale but leaves chain length and end-group chemistry unchanged." },
        { label: "b", text: "PET is polymerized inside a solid catalyst lattice that supplies repeating sites for each new chain segment." },
        { label: "c", text: "A purification wash removes residual monomer and ends all condensation reactions before the pellets are dried." },
        { label: "d", text: "Dry PET chips are heated below Tm under vacuum or inert gas so end groups keep reacting and volatiles are removed." }
      ],
      answer: "d",
      why: "Above $T_g$, below $T_m$, chain ends still diffuse and react. SSP raises intrinsic viscosity to bottle grade while avoiding the melt's extreme viscosity and degradation at > 280 °C.",
      concept: "SSP: below Tm, above Tg",
      tags: ["revision"],
    },
    {
      id: "t3-13",
      type: "compare",
      diff: 2,
      text: "Which combination correctly pairs a technique with its principal industrial product?",
      options: [
        { label: "a", text: "Bulk → nylon fibres; suspension → epoxy resin; emulsion → rigid PVC profiles as the main product of each technique." },
        { label: "b", text: "Bulk → PET bottles; suspension → LDPE film; emulsion → large PVC pipe produced directly from the reaction vessel." },
        { label: "c", text: "Bulk → LDPE film; suspension → PS beads; emulsion → a stable aqueous polymer latex for coating or adhesive use." },
        { label: "d", text: "Bulk, suspension and emulsion all produce identical polymer products; only the vessel size determines the commercial application." }
      ],
      answer: "c",
      why: "LDPE is made by high-pressure **bulk/mass** polymerization; PS and PVC as **suspension** beads; SBR as an **emulsion** latex; PET by **melt polycondensation** — all correct.",
      distractors: {
        a: "Nylon fibres are commonly made by melt polycondensation followed by fibre spinning; epoxy resin is not the defining suspension product, and rigid PVC profiles are shaped after resin production.",
        b: "PET is made by melt polycondensation, LDPE by high-pressure chain-growth routes, and PVC pipe is formed by extrusion rather than directly in the polymerization vessel.",
        d: "The techniques create different polymerization environments and product forms; vessel size alone does not determine the product.",
      },
      tags: ["revision"],
    },
    {
      id: "t3-14",
      type: "assertreason",
      diff: 3,
      assertion: "Under comparable conditions, emulsion polymerization can produce higher molecular weight per chain than suspension polymerization.",
      reason: "Radical compartmentalization in emulsion particles can suppress bimolecular termination within individual particles.",
      options: [
        { label: "a", text: "Both A and R are true, but R is NOT the correct explanation of A" },
        { label: "b", text: "Both A and R are true, and R is the correct explanation of A" },
        { label: "c", text: "A is false, R is true" },
        { label: "d", text: "A is true, R is false" }
      ],
      answer: "b",
      why: "In emulsion polymerization, compartmentalization often limits the probability that two radicals occupy the same particle at the same time. This reduces termination relative to propagation and can allow longer chains. The comparison is conditional on the monomer, recipe and operating conditions, rather than a universal rule.",
      tags: ["confused"],
    },
    {
      id: "t3-15",
      type: "concept",
      diff: 2,
      text: "Why is melt polycondensation described as 'the fifth technique' rather than a separate mechanism?",
      options: [
        { label: "a", text: "It relies on a unique catalyst mechanism not used in other step-growth polymerization processes." },
        { label: "b", text: "Melt polycondensation is step-growth chemistry run without solvent; the melt is the medium, not a new mechanism." },
        { label: "c", text: "It combines all four classical techniques in one reactor, so each monomer passes through every process environment." },
        { label: "d", text: "It is a ring-opening mechanism because cyclic monomers open, regardless of whether the process uses a melt." }
      ],
      answer: "b",
      why: "Bulk/solution/suspension/emulsion/melt are **techniques** — how the reaction is run. The chemistry (step-growth polycondensation here) is chosen separately. Melt = no solvent, condensate removed by heat and vacuum.",
      concept: "technique vs mechanism — always separate them",
      tags: ["confused"],
    },
    {
      id: "t3-16",
      type: "recall",
      diff: 1,
      text: "Product form from suspension polymerization is:",
      options: [
        { label: "a", text: "Beads or pearls" },
        { label: "b", text: "Continuous film" },
        { label: "c", text: "Fibres" },
        { label: "d", text: "Fine latex particles" }
      ],
      answer: "a",
      why: "Each monomer droplet polymerizes into a solid particle → **beads/pearls** (PVC, PS). Latex is the emulsion product.",
      tags: ["revision"],
    },
    {
      id: "t3-17",
      type: "apply",
      diff: 4,
      text: "A process must produce a polymer with a narrow molecular-weight distribution and avoid solvent residues, at modest scale. Which route is the best fit?",
      options: [
        { label: "a", text: "Emulsion polymerization with surfactant; compartmentalization raises rate but does not by itself guarantee the narrowest MWD." },
        { label: "b", text: "Solution polymerization with chain-transfer agent; transfer limits chain length but usually broadens the molecular-weight distribution." },
        { label: "c", text: "Bulk free-radical polymerization with high initiator loading; many chains start, and termination broadens the distribution." },
        { label: "d", text: "Living anionic polymerization with impurities and termination suppressed, allowing chains to grow at similar rates without solvent residue." }
      ],
      answer: "d",
      why: "Living anionic polymerization can produce a narrow molecular-weight distribution when initiation is rapid and uniform and impurities/termination are rigorously suppressed. A bulk process avoids solvent residues, although heat removal, viscosity and monomer compatibility still constrain practical operation. A specific PDI is not guaranteed for every formulation.",
      distractors: {
        a: "Emulsion adds surfactant residues and broadens particle/chain distributions.",
        b: "A chain-transfer agent deliberately *broadens* and lowers MW.",
      },
      concept: "living polymerization = narrowest distribution",
      tags: ["revision"],
    },
    {
      id: "t3-18",
      type: "graph",
      diff: 3,
      text: "Conversion-vs-time curves show: Curve A reaches 80% conversion in 1 h with a violent exotherm spike near 60%; Curve B reaches 80% smoothly over 4 h with a modest temperature rise. Identify the techniques.",
      tableRows: [
        ["t (h)", "0.25", "0.5", "1", "2", "4"],
        ["Curve A: X", "15%", "45%", "80%", "92%", "96%"],
        ["Curve B: X", "8%", "18%", "35%", "58%", "80%"],
      ],
      options: [
        { label: "a", text: "A is solution polymerization with a large exotherm; B is bulk polymerization with no solvent to moderate heat release." },
        { label: "b", text: "A is suspension with excellent heat removal; B is bulk with the smoother profile expected from an uncooled viscous mass." },
        { label: "c", text: "A is bulk polymerization with poor heat removal and a gel-effect spike; B is solution or suspension with better heat control." },
        { label: "d", text: "Both are emulsion polymerization, with the temperature spike in A caused by an increase in surfactant concentration only." }
      ],
      answer: "c",
      why: "Curve A's fast, exotherm-prone profile is the **bulk** signature (poor heat removal, gel-effect spike). Curve B's moderated, steady profile matches solvent/droplet heat control (solution or suspension).",
      distractors: {
        a: "Reversed — solution's dilution *slows* the reaction relative to bulk.",
      },
      concept: "heat-removal signature of each technique",
      tags: ["confused"],
    },
    {
      id: "t3-19",
      type: "statement",
      diff: 2,
      text: "Which statements about choosing a polymerization technique for vinyl monomers are correct?",
      statements: [
        {
          num: 1,
          text: "The choice among bulk, solution, suspension and emulsion polymerization is driven by heat removal, product form, separation needs and cost, while the radical mechanism stays the same.",
        },
        {
          num: 2,
          text: "Commercial PVC is mostly produced by suspension polymerization of vinyl chloride droplets in water stabilized by a protective colloid.",
        },
        {
          num: 3,
          text: "Emulsion polymerization is run with surfactant above its critical micelle concentration, so micelles can host the early polymerization.",
        },
        {
          num: 4,
          text: "The same monomer made by bulk and by emulsion polymerization can end up with different molecular weight distributions, because radical compartmentalization changes termination.",
        }
      ],
      options: [
        {
          label: "a",
          text: "1, 2 and 3",
        },
        {
          label: "b",
          text: "1, 2, 3 and 4",
        },
        {
          label: "c",
          text: "2 and 3",
        },
        {
          label: "d",
          text: "1 and 2",
        }
      ],
      answer: "b",
      why: "All four statements are correct. Technique is a process-engineering choice while the chemistry stays free-radical, PVC is mostly suspension-made, and emulsion systems need micelles. Compartmentalization of radicals in particles changes termination, so the technique can shift molecular weight distribution.",
      distractors: {
        a: "Rejects true statement 4; the process environment, through radical compartmentalization and heat and mass transfer, can change the molecular weight distribution.",
        c: "Rejects true statements 1 and 4, wrongly treating technique as part of the chemical mechanism and as having no effect on distribution.",
        d: "Rejects true statements 3 and 4, forgetting that micelles above the critical micelle concentration are the locus of emulsion polymerization.",
      },
      tags: ["confused"],
      misconceptions: {
        a: {
          tag: "technique-cannot-change-mwd",
          kind: "conceptual",
        },
        c: {
          tag: "technique-is-the-mechanism",
          kind: "conceptual",
        },
        d: {
          tag: "micelles-not-needed-in-emulsion",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t3-20",
      type: "higher",
      diff: 4,
      text: "A reactor produces polystyrene as 0.5 μm aqueous dispersion particles using potassium persulfate initiator and sodium lauryl sulfate surfactant. The process is:",
      options: [
        { label: "a", text: "Dispersion polymerization: soluble polymer precipitates in an alcohol-rich medium to form particles without an aqueous micellar locus." },
        { label: "b", text: "Precipitation polymerization in bulk: the polymer forms as solid particles without water, surfactant or a water-soluble initiator." },
        { label: "c", text: "Suspension polymerization: monomer droplets are stabilized mechanically and polymerized mainly with an oil-soluble initiator in each droplet." },
        { label: "d", text: "Emulsion polymerization: aqueous radicals enter surfactant-stabilized micelles or particles, producing submicrometre polymer particles." }
      ],
      answer: "d",
      why: "Three signatures: **persulfate** (water-soluble) initiator, **surfactant** present, and particles **below 1 µm** — all hallmarks of emulsion polymerization. Suspensions have larger droplets (30–300 µm), no micelles, and monomer-soluble initiators.",
      concept: "diagnose technique from initiator solubility + particle size",
      tags: ["confused"],
    },
        {
      "id": "t3-21",
      "type": "recall",
      "diff": 2,
      "text": "In high-viscosity melt polycondensation, which equipment is particularly useful for creating a thin melt film and a short diffusion path for removing water or another condensate under vacuum?",
      "options": [
        {
              "label": "a",
              "text": "A wiped-film or thin-film evaporator"
        },
        {
              "label": "b",
              "text": "A deep, completely filled stirred vessel with no exposed melt surface"
        },
        {
              "label": "c",
              "text": "A cooling conveyor operated at atmospheric pressure after the reaction is complete"
        },
        {
              "label": "d",
              "text": "A pelletiser after the melt has already been solidified"
        }
      ],
      "answer": "a",
      "why": "A wiped-film or thin-film evaporator spreads the viscous melt over a large exposed area, shortening the path for condensate diffusion and improving removal under reduced pressure.",
      "distractors": {
        "d": "Pelletising shapes the polymer after reaction and does not create a short diffusion path for condensate in the melt.",
        "b": "A deep, completely filled vessel has a lower melt surface-area-to-volume ratio and a longer removal path.",
        "c": "Cooling after reaction cannot remove condensate from the viscous reacting melt to drive polycondensation forward."
      },
      "concept": "mass transfer in melt polycondensation",
      "tags": [
        "reviewed"
      ]
    },
    {
      id: "t3-22",
      type: "compare",
      diff: 3,
      text: "Chain transfer agent vs initiator: their roles in a radical process are:",
      options: [
        { label: "a", text: "Both mainly start new chains, so increasing either one raises rate and molecular weight together." },
        { label: "b", text: "Initiators create radicals; transfer agents move a radical to another molecule and limit chain length." },
        { label: "c", text: "Transfer agents initiate chains, while initiators primarily transfer the active site to control molecular weight." },
        { label: "d", text: "Both generate radicals that stop the process completely once they react with a growing chain." }
      ],
      answer: "b",
      why: "An initiator generates radicals and sets the radical-generation rate. A chain-transfer agent transfers radical activity to another molecule, limiting the length of the original chain and potentially starting another chain. It commonly lowers molecular weight; its effect on the overall rate depends on the transfer chemistry and reaction conditions, so “molecular weight only” is too absolute.",
      tags: ["revision"],
    },

    {
      id: "t3-23",
      type: "concept",
      diff: 2,
      text: "After solution polymerization, which pair of routes does the lecture give for isolating the polymer, and what difficulty does it identify?",
      options: [
        { label: "a", text: "Solvent evaporation or precipitation in a non-solvent; final solvent traces are difficult to remove." },
        { label: "b", text: "Filtration or water washing; protective-colloid residues are the main separation difficulty." },
        { label: "c", text: "Centrifugation or bead screening; controlling monomer-droplet size is the main difficulty." },
        { label: "d", text: "Melt extrusion or pelletizing; preventing micelle formation is the main separation difficulty." }
      ],
      answer: "a",
      why: "The source pp.22–23 gives solvent evaporation and precipitation in a non-solvent as the two isolation routes. It specifically notes that removing the final traces of solvent is difficult.",
      distractors: {
        b: "Water washing and protective-colloid removal are not the two solution-polymer isolation routes listed.",
        c: "Monomer-droplet size is associated with dispersion processes, not these solution isolation routes.",
        d: "Melt extrusion and micelle formation do not describe the stated solution-polymer separation methods."
      },
      concept: "Solution-polymer isolation: evaporation or precipitation; residual solvent removal is difficult",
      tags: ["reviewed", "revision"],
      qsLevel: 2,
      sub: "T3.2",
      misconceptions: {
        b: { tag: "confused-with-suspension", kind: "conceptual" },
        c: { tag: "confused-with-dispersion", kind: "conceptual" },
        d: { tag: "confused-with-melt-or-emulsion", kind: "conceptual" }
      },
      qsScore: 95,
    },
    {
      id: "t3-24",
      type: "match",
      diff: 2,
      text: "Match each surfactant class with an example listed in the lecture.",
      tableRows: [
        ["1", "Anionic", "", "(i) Alkyl amine hydrochlorides"],
        ["2", "Cationic", "", "(ii) Alkyl glycosides"],
        ["3", "Non-ionic", "", "(iii) Alkali salts of fatty acids"]
      ],
      options: [
        { label: "a", text: "1–i, 2–ii, 3–iii" },
        { label: "b", text: "1–iii, 2–ii, 3–i" },
        { label: "c", text: "1–iii, 2–i, 3–ii" },
        { label: "d", text: "1–ii, 2–iii, 3–i" }
      ],
      answer: "c",
      why: "The p.28 slide lists alkali salts of fatty acids as anionic, alkyl amine hydrochlorides as cationic, and alkyl glycosides as non-ionic examples. It also states that surfactants lower monomer–water interfacial tension.",
      distractors: {
        a: "This assigns the cationic example to anionic and reverses the non-ionic example.",
        b: "This correctly identifies anionic surfactants but swaps the cationic and non-ionic examples.",
        d: "This cycles the three listed examples into the wrong surfactant classes.",
      },
      concept: "Lecture examples of anionic, cationic and non-ionic surfactants",
      tags: ["reviewed", "revision"],
      qsLevel: 2,
      sub: "T3.3",
      misconceptions: {
        a: { tag: "class-example-cycle", kind: "conceptual" },
        b: { tag: "cationic-nonionic-swap", kind: "conceptual" },
        d: { tag: "class-example-cycle", kind: "conceptual" }
      },
      qsScore: 93,
    },
  ],
};

export default T3;
