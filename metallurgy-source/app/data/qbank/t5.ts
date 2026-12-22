import type { TopicSource } from "../../mt203/types";

/**
 * MT203 — Topic 5: Polymer Crystallinity
 * Source: Module 3 §2 + Module 1 §4. 20 questions.
 */
const T5: TopicSource = {
  id: "t5",
  module: "m1",
  title: "Polymer Crystallinity",
  subtitle: "Topic 5 · chain regularity, lamellae, spherulites and degree of crystallinity",
  subs: [
    { id: "T5.1", title: "Requirements: regularity, stereochemistry, no defects" },
    { id: "T5.2", title: "Morphology: chain folding, lamellae, spherulites" },
    { id: "T5.3", title: "Measuring crystallinity (density, DSC, XRD)" },
    { id: "T5.4", title: "Crystallinity vs properties" },
  ],
  questions: [
    {
      id: "t5-01",
      type: "recall",
      diff: 1,
      text: "A chemist makes two polypropylene samples of equal molecular weight. Sample X comes from a catalyst that places every methyl group on the same side of the chain; sample Y comes from a radical process that places methyl groups at random. Which prediction about crystallinity is correct?",
      options: [
        {
          label: "a",
          text: "Sample Y crystallizes better, because random methyl positions let neighbouring chains nest densely around the bulky groups.",
        },
        {
          label: "b",
          text: "Sample X crystallizes much better, because its repeating stereochemistry lets neighbouring chains pack into an ordered lattice.",
        },
        {
          label: "c",
          text: "Both crystallize equally well, because crystallinity is set by molecular weight and the two samples have the same chain length.",
        },
        {
          label: "d",
          text: "Neither crystallizes, because polypropylene lacks the polar groups needed to hold neighbouring chains together in a lattice.",
        }
      ],
      answer: "b",
      why: "Crystallization needs chain segments with a regular, repeating geometry so neighbouring chains can pack into a lattice. Same-side methyl placement (isotactic) gives this regularity, whereas random placement (atactic) destroys it, so X crystallizes and Y stays largely amorphous despite equal molecular weight.",
      distractors: {
        a: "Assumes irregularity helps packing; random side-group placement actually prevents a repeating lattice, so the atactic sample Y stays amorphous instead of nesting densely.",
        c: "Treats molecular weight as the controlling variable; at equal length the stereoregularity decides whether chains can pack, so the two samples differ strongly.",
        d: "Believes polarity is needed for a lattice; non-polar polyethylene and isotactic polypropylene crystallize well through regular chain geometry and van der Waals packing.",
      },
      tags: ["revision"],
      misconceptions: {
        a: {
          tag: "random-placement-packs-better",
          kind: "conceptual",
        },
        c: {
          tag: "molecular-weight-sets-crystallinity",
          kind: "conceptual",
        },
        d: {
          tag: "polarity-needed-for-crystallinity",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t5-02",
      type: "numerical",
      diff: 3,
      text: "Amorphous polyethylene has density $\\rho_a = 0.855$ g/cm³ and perfectly crystalline polyethylene has $\\rho_c = 1.000$ g/cm³. A moulded sample has density $\\rho = 0.920$ g/cm³. Estimate its mass-fraction crystallinity to the nearest whole percent.",
      options: [
        {
          label: "a",
          text: "42%",
        },
        {
          label: "b",
          text: "45%",
        },
        {
          label: "c",
          text: "49%",
        },
        {
          label: "d",
          text: "52%",
        }
      ],
      answer: "c",
      why: "Mass-fraction crystallinity is $X_c = \\rho_c(\\rho-\\rho_a)/[\\rho(\\rho_c-\\rho_a)] = 1.000(0.065)/[0.920(0.145)] = 0.487$, which rounds to 49%. The factor $\\rho_c/\\rho$ converts the volume fraction into a mass fraction.",
      distractors: {
        a: "42% comes from putting the amorphous density $\\rho_a$ in the prefactor in place of $\\rho_c$, which weights the crystalline mass incorrectly and underestimates the result.",
        b: "45% is the volume-fraction result $(\\rho-\\rho_a)/(\\rho_c-\\rho_a)$; it omits the $\\rho_c/\\rho$ factor that converts volume fraction to mass fraction.",
        d: "52% comes from dividing by $\\rho_a$ instead of $\\rho$ in the denominator, which wrongly inflates the crystalline mass relative to the total sample mass.",
      },
      concept: "$X_{c, mass} = \\rho_c(\\rho-\\rho_a)/[\\rho(\\rho_c-\\rho_a)]$",
      tags: ["numeric", "formula"],
      misconceptions: {
        a: {
          tag: "wrong-density-in-prefactor",
          kind: "mathematical",
        },
        b: {
          tag: "volume-fraction-for-mass-fraction",
          kind: "mathematical",
        },
        d: {
          tag: "divided-by-amorphous-density",
          kind: "mathematical",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t5-03",
      type: "numerical",
      diff: 3,
      text: "A PET sample is heated in a DSC. The scan shows a cold-crystallization exotherm of $\\Delta H_{cc} = 10$ J/g followed by a melting endotherm of $\\Delta H_m = 46$ J/g. Take $\\Delta H_m^\\circ = 140$ J/g for 100% crystalline PET. Estimate the crystallinity of the sample as it was before the scan, to the nearest whole percent.",
      options: [
        {
          label: "a",
          text: "26%",
        },
        {
          label: "b",
          text: "7%",
        },
        {
          label: "c",
          text: "33%",
        },
        {
          label: "d",
          text: "40%",
        }
      ],
      answer: "a",
      why: "Crystals that formed during the scan (cold crystallization) were not present initially, so their enthalpy is subtracted: $X_c = (46-10)/140 = 0.257$, about 26%. Using the melting enthalpy alone would count crystals created during heating.",
      distractors: {
        b: "7% is $\\Delta H_{cc}/\\Delta H_m^\\circ$, the crystallinity that formed on heating; it uses the wrong enthalpy and ignores the melting endotherm entirely.",
        c: "33% is $\\Delta H_m/\\Delta H_m^\\circ$; it ignores the cold-crystallization exotherm and so counts crystals created during the scan as if they were original.",
        d: "40% adds the cold-crystallization enthalpy to the melting enthalpy instead of subtracting it, which reverses the correction for crystals formed on heating.",
      },
      concept: "$X = \\Delta H_m / \\Delta H_m^\\circ$",
      tags: ["numeric", "formula"],
      misconceptions: {
        b: {
          tag: "used-cold-crystallization-enthalpy-only",
          kind: "mathematical",
        },
        c: {
          tag: "ignored-cold-crystallization",
          kind: "conceptual",
        },
        d: {
          tag: "added-instead-of-subtracted-hcc",
          kind: "mathematical",
        },
      },
      qsLevel: 4,
      rev: 2,
    },
    {
      id: "t5-04",
      type: "concept",
      diff: 2,
      text: "Two polystyrene samples of the same molecular weight and moulding history are compared. Sample A, made by free-radical polymerization, is clear and glassy with only a broad halo in X-ray diffraction. Sample B, made with a metallocene catalyst, is opaque and shows sharp diffraction peaks. What explains the difference?",
      options: [
        {
          label: "a",
          text: "Phenyl side groups are too bulky to sit in a crystal lattice, so B must carry fewer phenyl groups per chain than A.",
        },
        {
          label: "b",
          text: "Sample B was lightly cross-linked, and the covalent junctions pin its chains into a regular crystalline arrangement.",
        },
        {
          label: "c",
          text: "Atactic chains are too flexible to crystallize, whereas isotactic chains are stiff enough to hold a crystal lattice.",
        },
        {
          label: "d",
          text: "B has a regular, repeating stereochemical sequence, so its chains pack into a lattice; A has random phenyl placement, so no lattice forms.",
        }
      ],
      answer: "d",
      why: "Free-radical polystyrene is atactic: phenyl groups sit randomly on either side of the chain, so no repeating geometry exists for packing. The metallocene catalyst gives an isotactic or syndiotactic sequence, which can pack into crystallites that scatter light and give sharp peaks.",
      distractors: {
        a: "Both samples are polystyrene with the same repeat unit; B has equally many phenyl groups, and it is their regular placement, not their number, that permits packing.",
        b: "Cross-linking locks chains into a disordered network and hinders crystallization; the catalyst changes tacticity, not covalent bonding between chains.",
        c: "Flexibility is not the barrier, since flexible polyethylene crystallizes readily; the barrier in atactic polystyrene is its irregular configuration along the chain.",
      },
      concept: "stereoregularity is a prerequisite for crystallinity",
      tags: ["confused"],
      misconceptions: {
        a: {
          tag: "bulky-groups-count-not-placement",
          kind: "conceptual",
        },
        b: {
          tag: "crosslinks-create-crystals",
          kind: "conceptual",
        },
        c: {
          tag: "flexibility-controls-crystallinity",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t5-05",
      type: "compare",
      diff: 2,
      text: "Which set correctly contrasts HDPE with LDPE?",
      options: [
        { label: "a", text: "Both grades are mainly amorphous, so density and crystallinity differ little and melting behaviour is nearly identical." },
        { label: "b", text: "HDPE is a thermoset that cannot be remelted, whereas LDPE is a thermoplastic used only in flexible film." },
        { label: "c", text: "HDPE is more linear and crystalline with higher density/Tm; LDPE has more branching and lower crystallinity." },
        { label: "d", text: "HDPE is highly branched and less crystalline; LDPE is nearly linear and packs densely with a higher melting point." }
      ],
      answer: "c",
      why: "Linear HDPE packs efficiently → **higher crystallinity, density and Tm**. Branches in LDPE disrupt packing → lower on all three.",
      distractors: {
        a: "Both grades are semicrystalline; their branching levels produce a meaningful difference in packing and density.",
        b: "Both HDPE and LDPE are thermoplastics, and LDPE is not limited to film applications.",
        d: "This reverses the structures: HDPE is more linear, while LDPE is more branched."
      },
      concept: "branching ↓ crystallinity ↓ density ↓ Tm",
      tags: ["confused"],
    },
    {
      id: "t5-06",
      type: "statement",
      diff: 2,
      text: "Which of the following statements about spherulites in semi-crystalline polymers are correct?",
      statements: [
        {
          num: 1,
          text: "Spherulites are built from chain-folded lamellae that grow outward from a common nucleation centre.",
        },
        {
          num: 2,
          text: "Viewed between crossed polarizers, a spherulite shows a Maltese-cross extinction pattern.",
        },
        {
          num: 3,
          text: "Raising the number of nucleation sites per unit volume produces larger spherulites in the final solid.",
        },
        {
          num: 4,
          text: "Inside a spherulite the chain axes lie parallel to the radial growth direction of the lamellae.",
        }
      ],
      options: [
        {
          label: "a",
          text: "1, 2 and 3 only",
        },
        {
          label: "b",
          text: "1 and 2 only",
        },
        {
          label: "c",
          text: "2 and 4 only",
        },
        {
          label: "d",
          text: "3 and 4 only",
        }
      ],
      answer: "b",
      why: "Statements 1 and 2 are correct: spherulites are radial arrays of folded lamellae, and their birefringence gives the Maltese cross. Statement 3 is false because more nuclei means impingement sooner and smaller spherulites. Statement 4 is false because chains fold across the thin lamella and lie roughly perpendicular to the radius.",
      distractors: {
        a: "Adds statement 3 to the correct pair; more nuclei share the same volume and meet sooner, so spherulites end up smaller, not larger.",
        c: "Drops true statement 1 and accepts false statement 4; chain axes lie tangential to the radius because the chains fold across thin lamellae that grow radially.",
        d: "Rejects both true statements and accepts both false ones, which reverses the picture: nucleation density shrinks spherulites and chains are perpendicular to the growth direction.",
      },
      tags: ["confused"],
      misconceptions: {
        a: {
          tag: "more-nuclei-bigger-spherulites",
          kind: "conceptual",
        },
        c: {
          tag: "chains-parallel-to-radius",
          kind: "conceptual",
        },
        d: {
          tag: "reversed-spherulite-structure",
          kind: "conceptual",
        },
      },
      qsLevel: 4,
      rev: 2,
    },
    {
      id: "t5-07",
      type: "concept",
      diff: 2,
      text: "Two plaques of the same PET grade (Tg near 75 °C, Tm near 260 °C) are cooled from a 280 °C melt. One is dropped into ice water and comes out clear; the other cools slowly in the mould and comes out cloudy. Which explanation is correct?",
      options: [
        {
          label: "a",
          text: "Ice water chemically degrades the chains of the quenched plaque, so crystallites cannot form, while the slowly cooled plaque stays intact.",
        },
        {
          label: "b",
          text: "The quenched melt passes through the range between Tm and Tg too fast for crystals to grow and freezes as glass; slow cooling allows growth.",
        },
        {
          label: "c",
          text: "Quenching raises the equilibrium melting point above the melt temperature, so crystallization is thermodynamically forbidden in the quenched plaque.",
        },
        {
          label: "d",
          text: "Cooling rate has little influence on crystal content; the clarity difference comes from the two plaques having different molecular weights.",
        }
      ],
      answer: "b",
      why: "Crystallization is kinetically controlled: nucleation and lamellar growth need time at temperatures between Tg and Tm. Rapid quenching takes the melt below Tg before crystals form, locking in the amorphous glass, whereas slow cooling spends long enough in the growth window to form light-scattering crystallites.",
      distractors: {
        a: "Quenching is a purely thermal step and does not break covalent backbone bonds; an annealed quenched plaque would crystallize, showing the chains are intact.",
        c: "Cooling speed changes kinetics, not the equilibrium melting point of the polymer, so crystallization remains thermodynamically allowed below Tm in both plaques.",
        d: "The plaques are the same grade, and cooling rate is exactly what sets the crystal fraction in a given polymer through its effect on nucleation and growth time.",
      },
      concept: "crystallinity = kinetic (cooling rate) outcome",
      tags: ["confused"],
      misconceptions: {
        a: {
          tag: "quenching-degrades-chains",
          kind: "conceptual",
        },
        c: {
          tag: "quench-raises-melting-point",
          kind: "conceptual",
        },
        d: {
          tag: "cooling-rate-irrelevant",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t5-08",
      type: "apply",
      diff: 3,
      text: "A packaging engineer needs a rigid, optically clear container. Which material and processing choice is most appropriate?",
      options: [
        {
          label: "a",
          text: "Slowly cooled HDPE, because ordered crystalline regions are dense and make the container clearer to visible light.",
        },
        {
          label: "b",
          text: "A heavily cross-linked thermoset resin, because a permanent network automatically gives a transparent, haze-free article.",
        },
        {
          label: "c",
          text: "Nylon 6,6 annealed below its melting point, because large spherulites then pass light through without scattering.",
        },
        {
          label: "d",
          text: "Quenched amorphous PET or PMMA, because without crystallites there are few refractive-index boundaries to scatter light.",
        }
      ],
      answer: "d",
      why: "Crystalline regions are denser and have a higher refractive index than the amorphous matrix, and spherulites are comparable to the wavelength of light, so they scatter strongly and cause haze. Transparent articles therefore use amorphous polymers such as PMMA or quenched PET.",
      distractors: {
        a: "Slow cooling of HDPE builds crystallites and spherulites that scatter light, producing a translucent or opaque article rather than a clear one.",
        b: "Cross-linking does not ensure transparency; additives, fillers, voids and phase structure can scatter light, so network formation alone is not a clarity criterion.",
        c: "Annealing increases crystal content and perfection in nylon, and spherulites of this size scatter visible light, so the part becomes more opaque.",
      },
      concept: "crystallinity ↔ opacity",
      tags: ["revision"],
      misconceptions: {
        a: {
          tag: "crystalline-order-means-clarity",
          kind: "conceptual",
        },
        b: {
          tag: "crosslinking-gives-clarity",
          kind: "conceptual",
        },
        c: {
          tag: "annealing-improves-clarity",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t5-09",
      type: "match",
      diff: 2,
      text: "Match each morphology term with its correct description.",
      tableRows: [
        ["1", "Lamella", "", "(i) thin, chain-folded crystalline sheet"],
        ["2", "Spherulite", "", "(ii) spherical aggregate of lamellae growing from a nucleus"],
        ["3", "Tie molecule", "", "(iii) chain segment connecting two lamellae/regions"],
        ["4", "Amorphous halo", "", "(iv) broad XRD feature of disordered regions"],
      ],
      options: [
        { label: "a", text: "1-i, 2-ii, 3-iii, 4-iv" },
        { label: "b", text: "1-ii, 2-i, 3-iv, 4-iii" },
        { label: "c", text: "1-iii, 2-iv, 3-i, 4-ii" },
        { label: "d", text: "1-i, 2-ii, 3-iv, 4-iii" }
      ],
      answer: "a",
      why: "Lamella = folded chain crystal sheet · spherulite = radiating aggregate · tie molecule = inter-lamellar connector · amorphous halo = broad XRD scattering from disordered chains.",
      tags: ["revision"],
    },
    {
      id: "t5-10",
      type: "graph",
      diff: 3,
      text: "A DSC heating scan shows: (i) a small step change in heat capacity at 70 °C, (ii) a broad exotherm at 130 °C, (iii) a large endotherm at 255 °C. A quenched PET sample is being tested. The events are:",
      options: [
        { label: "a", text: "(i) Tg, (ii) cold crystallization, (iii) Tm" },
        { label: "b", text: "(i) cold crystallization, (ii) Tg, (iii) Tm" },
        { label: "c", text: "(i) cross-linking, (ii) melting, (iii) Tg" },
        { label: "d", text: "(i) Tm, (ii) Tg, (iii) decomposition" }
      ],
      answer: "a",
      why: "On heating a **quenched (amorphous)** PET: the step at ~70 °C is **Tg**; the exotherm above Tg is **cold crystallization** (chains gain mobility and crystallize); the ~255 °C endotherm is **Tm**.",
      distractors: {
        d: "Tm never occurs below Tg — the ordering is physically fixed.",
      },
      concept: "DSC events: Tg (step) < cold-cryst (exo) < Tm (endo)",
      tags: ["confused"],
    },
    {
      id: "t5-11",
      type: "concept",
      diff: 3,
      text: "Why does copolymerizing ethylene with a small amount of 1-hexene (LLDPE) lower crystallinity relative to HDPE?",
      options: [
        { label: "a", text: "The 1-hexene branches evaporate during processing and act as a temporary plasticizer rather than altering chain packing." },
        { label: "b", text: "LLDPE retains the same chain regularity as HDPE, so the small comonomer fraction does not change crystallinity." },
        { label: "c", text: "Adding 1-hexene increases chain length without introducing side branches, so crystallinity rises as chains become longer." },
        { label: "d", text: "Short butyl branches interrupt regular polyethylene packing, reducing crystallinity and density relative to HDPE." }
      ],
      answer: "d",
      why: "Comonomer units act as **lattice defects**: the regular chain sequence is interrupted, so thinner, less perfect lamellae form → lower crystallinity and Tm, but better toughness and clarity.",
      concept: "defects (branches/comonomers) ↓ crystallinity",
      tags: ["revision"],
    },
    {
      id: "t5-12",
      type: "recall",
      diff: 1,
      text: "A wide-angle X-ray diffraction scan of a polyethylene film shows sharp peaks near 2θ = 21.5° and 23.9° sitting on a broad hump centred near 19°. How should this pattern be interpreted?",
      options: [
        {
          label: "a",
          text: "The film is fully crystalline, and the broad hump is just background from the sample holder.",
        },
        {
          label: "b",
          text: "The film is wholly amorphous, and the sharp peaks come from residual catalyst particles.",
        },
        {
          label: "c",
          text: "The film is semi-crystalline: sharp peaks come from ordered crystallites, the hump from disordered chains.",
        },
        {
          label: "d",
          text: "The film is a blend of two different polymers, one entirely crystalline and one entirely amorphous.",
        }
      ],
      answer: "c",
      why: "Sharp Bragg peaks arise from the periodic lattice of crystallites, while disordered amorphous chains scatter into a broad halo. Seeing both in one scan shows that ordered and disordered regions coexist in the same polymer, and the area ratio can be used to estimate crystallinity.",
      tags: ["revision"],
      distractors: {
        a: "A fully crystalline sample would show no broad halo; the hump is real scattering from disordered amorphous chains in the film, not holder background.",
        b: "An amorphous polymer gives only a broad halo and no sharp peaks; the sharp peaks at these angles match the polyethylene crystal lattice, not catalyst residue.",
        d: "Both features come from one polymer with two phases; the pattern says nothing about two chemical components, and the peak positions match polyethylene alone.",
      },
      misconceptions: {
        a: {
          tag: "halo-is-background",
          kind: "conceptual",
        },
        b: {
          tag: "sharp-peaks-are-impurities",
          kind: "conceptual",
        },
        d: {
          tag: "two-phases-means-two-polymers",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t5-13",
      type: "concept",
      diff: 3,
      text: "Below the melting temperature, crystalline domains can make a semi-crystalline polymer more resistant to solvent penetration without making it permanently insoluble. They act as:",
      options: [
        { label: "a", text: "Permanent covalent cross-links cannot be broken by heating or ordinary solvents, unlike reversible crystalline domains." },
        { label: "b", text: "Plasticizers increase chain mobility and lower stiffness, but they do not stop the base polymer dissolving in solvents." },
        { label: "c", text: "Physical cross-links: crystalline domains anchor chains but melt reversibly at Tm." },
        { label: "d", text: "Rigid fillers remain insoluble and load-bearing even above the polymer's melting point." }
      ],
      answer: "c",
      why: "Crystalline domains anchor the chains like **physical cross-links** — reversible with temperature (melt atTm), unlike covalent cross-links.",
      concept: "crystallites: thermoreversible physical cross-links",
      tags: ["confused"],
    },
    {
      id: "t5-14",
      type: "apply",
      diff: 4,
      text: "A moulder making a semi-crystalline polypropylene part wants shorter cycle times and a less brittle moulding. Which strategy is most likely to achieve both?",
      options: [
        {
          label: "a",
          text: "Add a plasticizer, which lowers crystallinity and softens the part, so it cools faster and resists impact better.",
        },
        {
          label: "b",
          text: "Add a nucleating agent, which makes many small spherulites that form quickly and usually give a tougher part.",
        },
        {
          label: "c",
          text: "Cool the melt slowly, so a few large spherulites grow and the part solidifies sooner with fewer internal boundaries.",
        },
        {
          label: "d",
          text: "Add a cross-linker, so covalent bonds form in place of crystals and the thermoplastic solidifies faster.",
        }
      ],
      answer: "b",
      why: "A nucleating agent raises the number of nuclei, so crystallization finishes sooner (shorter cycle) and the spherulites that impinge are small. Small spherulites have fewer weak boundaries, so the part is typically tougher. The size of the effect depends on the nucleant, its loading and the processing conditions.",
      concept: "spherulite size ∝ 1/nucleation density; large spherulites = brittle",
      tags: ["confused"],
      distractors: {
        a: "Plasticizers are not a standard way of speeding crystallization; they mainly soften the material and do not guarantee a faster cycle or improved impact performance.",
        c: "Slow cooling lengthens the cycle and grows large spherulites with weak boundaries, which makes the moulding more brittle, the opposite of what is wanted.",
        d: "Cross-linking a thermoplastic changes its processing character and does not shorten the crystallization step; it cannot be undone by remelting, which spoils recycling.",
      },
      misconceptions: {
        a: {
          tag: "plasticizer-speeds-cycle",
          kind: "conceptual",
        },
        c: {
          tag: "large-spherulites-tougher",
          kind: "conceptual",
        },
        d: {
          tag: "crosslinking-speeds-thermoplastic-cycle",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t5-15",
      type: "assertreason",
      diff: 3,
      assertion: "Increasing crystallinity raises a polymer's density.",
      reason: "Crystalline packing places chains closer together than the disordered amorphous arrangement.",
      options: [
        { label: "a", text: "A is true, R is false" },
        { label: "b", text: "Both A and R are true, but R is NOT the correct explanation of A" },
        { label: "c", text: "Both A and R are true, and R is the correct explanation of A" },
        { label: "d", text: "A is false, R is true" }
      ],
      answer: "c",
      why: "Denser packing in crystallites (e.g. PE $\\rho_c = 1.00$ vs $\\rho_a = 0.855$) directly raises the sample density — the same physical fact behind the density method for measuring crystallinity.",
      concept: "$\\rho_c > \\rho_a$",
      tags: ["revision"],
    },
    {
      id: "t5-16",
      type: "statement",
      diff: 3,
      text: "Which of the following statements about semi-crystalline and amorphous polymers are correct?",
      statements: [
        {
          num: 1,
          text: "Isotactic and atactic polystyrene crystallize equally well, since both have the same chemical repeat unit.",
        },
        {
          num: 2,
          text: "Quenching molten PET quickly gives a largely amorphous, clear moulding, while slow cooling gives a cloudy, more crystalline one.",
        },
        {
          num: 3,
          text: "A semi-crystalline polymer shows a melting point but no glass transition, because its amorphous phase is absent below Tm.",
        },
        {
          num: 4,
          text: "The density of a semi-crystalline sample lies between the amorphous and fully crystalline values and rises with crystallinity.",
        }
      ],
      options: [
        {
          label: "a",
          text: "2, 3 and 4 only",
        },
        {
          label: "b",
          text: "1 and 4 only",
        },
        {
          label: "c",
          text: "1, 2 and 3 only",
        },
        {
          label: "d",
          text: "2 and 4 only",
        }
      ],
      answer: "d",
      why: "Statements 2 and 4 are correct: cooling rate controls how much crystallizes in PET, and density interpolates between the amorphous and crystalline limits. Statement 1 is false because tacticity decides crystallizability. Statement 3 is false because the amorphous fraction still shows a Tg in addition to Tm.",
      distractors: {
        a: "Adds statement 3 to the true pair; semi-crystalline polymers keep an amorphous fraction, so they show a glass transition as well as a melting point.",
        b: "Accepts false statement 1 and rejects true statement 2; atactic polystyrene cannot crystallize, and PET crystallinity depends strongly on cooling rate.",
        c: "Accepts false statements 1 and 3 and drops true statement 4; the same repeat unit does not ensure packing, and a Tg is still present.",
      },
      tags: ["revision"],
      misconceptions: {
        a: {
          tag: "semicrystalline-has-no-tg",
          kind: "conceptual",
        },
        b: {
          tag: "tacticity-irrelevant-to-crystallinity",
          kind: "conceptual",
        },
        c: {
          tag: "same-repeat-unit-same-crystallinity",
          kind: "conceptual",
        },
      },
      qsLevel: 4,
      rev: 2,
    },
    {
      id: "t5-17",
      type: "concept",
      diff: 3,
      text: "PET drink bottles are transparent but PET fibres are strong and semi-crystalline. Why the difference?",
      options: [
        { label: "a", text: "Bottles are cross-linked during moulding, while fibres are made from a chemically different grade of PET." },
        { label: "b", text: "Bottles and fibres are made from distinct polymers, one amorphous and one inherently crystalline." },
        { label: "c", text: "Fibres contain no PET; they use a different polyester selected only for its lower density." },
        { label: "d", text: "Rapid quenching leaves bottles largely amorphous and clear; drawing fibres aligns chains and promotes crystallinity." }
      ],
      answer: "d",
      why: "**Same chemistry, different processing**: quench → amorphous (clarity, toughness for bottles); draw → oriented crystallites (high modulus/strength for fibres).",
      concept: "orientation-induced crystallization (draw ratio)",
      tags: ["confused"],
    },
    {
      id: "t5-18",
      type: "sequence",
      diff: 2,
      text: "Order the crystallization process from melt, earliest first: (1) growth of chain-folded lamellae (2) primary nucleation (3) formation of spherulites (4) secondary crystallization / perfection",
      options: [
        { label: "a", text: "2 → 1 → 3 → 4" },
        { label: "b", text: "1 → 2 → 3 → 4" },
        { label: "c", text: "2 → 3 → 1 → 4" },
        { label: "d", text: "3 → 2 → 1 → 4" }
      ],
      answer: "a",
      why: "A stable **nucleus** must form first (**2**); lamellae then grow from it (**1**); radiating stacks create **spherulites** (**3**); further slow **secondary crystallization/perfection** continues after the main growth (**4**).",
      tags: ["revision"],
    },
    {
      id: "t5-19",
      type: "compare",
      diff: 3,
      text: "Electron microscopy of solution-grown polyethylene single crystals shows thin plates about 10 nm thick with the chain axes perpendicular to the plate faces. The polymer has a molecular weight near $10^5$ g/mol, giving a fully extended chain length of roughly 1 µm. Which model do these observations support, and why?",
      options: [
        {
          label: "a",
          text: "Fringed micelle, because each chain should cross the thin plate once and then continue into surrounding amorphous material.",
        },
        {
          label: "b",
          text: "Chain-folded lamella, because a chain far longer than the plate thickness must fold back and forth to remain perpendicular.",
        },
        {
          label: "c",
          text: "Fringed micelle, because the thin plate shows each chain is short and ends at the faces of the crystal.",
        },
        {
          label: "d",
          text: "Neither model, because a chain that long fits in a thin plate only if neighbouring chains are cross-linked.",
        }
      ],
      answer: "b",
      why: "A chain of about 1000 nm cannot span a 10 nm plate once while staying perpendicular to its faces, so it must fold back and forth many times. This is the chain-folded lamella model, which replaced the fringed micelle picture of one chain passing through several separate crystallites.",
      tags: ["confused"],
      distractors: {
        a: "Fringed micelle has chains passing through several small crystallites with amorphous fringes; it does not explain why the chains in a 10 nm plate are far longer than its thickness.",
        c: "The chains are about 100 times longer than the plate thickness, so they are not short; they fold, and the plate faces carry fold loops, not free chain ends.",
        d: "Folding needs no covalent bonding between chains; the single crystals are grown from dilute solution of uncross-linked polymer, where chain folding occurs spontaneously during crystallization.",
      },
      misconceptions: {
        a: {
          tag: "fringed-micelle-explains-single-crystals",
          kind: "conceptual",
        },
        c: {
          tag: "chains-are-short-in-lamellae",
          kind: "conceptual",
        },
        d: {
          tag: "folding-needs-crosslinks",
          kind: "conceptual",
        },
      },
      qsLevel: 4,
      rev: 2,
    },
    {
      id: "t5-20",
      type: "higher",
      diff: 4,
      text: "A plot of tensile modulus against polyethylene crystallinity rises steeply up to about 60% crystallinity and then approaches a plateau. What conclusion is supported by the plotted trend alone?",
      options: [
        {
          label: "a",
          text: "Modulus still rises above 60% crystallinity but by smaller steps; the plot alone does not identify why.",
        },
        {
          label: "b",
          text: "Polyethylene does not crystallize beyond about 60%, so the modulus has no physical route to increase further.",
        },
        {
          label: "c",
          text: "Crystallinity has little effect on modulus; the early increase must come from changes in molecular weight.",
        },
        {
          label: "d",
          text: "The plateau shows modulus becomes independent of morphology, so at high crystallinity backbone chemistry sets stiffness.",
        }
      ],
      answer: "a",
      why: "The graph shows a diminishing incremental increase in modulus at high crystallinity. It cannot by itself say whether tie molecules, lamellar connectivity, orientation or some other feature of morphology causes this, because that would need extra structural evidence, so stating a mechanism goes beyond the data.",
      concept: "modulus–crystallinity trend; a graph alone does not identify the molecular cause of a plateau",
      tags: ["confused"],
      distractors: {
        b: "Treats a plateau in one property as a crystallinity ceiling; the plot shows modulus against crystallinity and says nothing about what crystallinity can be reached.",
        c: "Reads the strong early rise backwards; the plot is modulus against crystallinity, so the steep increase directly shows that crystallinity affects stiffness.",
        d: "Claims a mechanism the plot cannot show; a flattening curve means smaller increments, not independence from morphology, and the data give no backbone-chemistry explanation.",
      },
      misconceptions: {
        b: {
          tag: "plateau-means-crystallinity-limit",
          kind: "conceptual",
        },
        c: {
          tag: "modulus-driven-by-molecular-weight",
          kind: "conceptual",
        },
        d: {
          tag: "plateau-means-no-morphology-effect",
          kind: "conceptual",
        },
      },
      qsLevel: 4,
      rev: 2,
    },
  ],
};

export default T5;
