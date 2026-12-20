import type { TopicSource } from "../../mt203/types";

/**
 * MT203 — Topic 11: Compounding & Processing
 * Source: Module 4. 46 questions.
 */
const T11: TopicSource = {
  id: "t11",
  module: "m4",
  title: "Compounding & Processing",
  subtitle: "Topic 11 · additives, formulation and the shaping processes",
  subs: [
    { id: "T11.1", title: "Compounding and additives" },
    { id: "T11.2", title: "Material preparation, drying, MFI and shrinkage" },
    { id: "T11.3", title: "Thermoplastic processing" },
    { id: "T11.4", title: "Thermoset and composite processing" },
    { id: "T11.5", title: "Fibre technology" },
    { id: "T11.6", title: "Rubber and elastomer technology" },
    { id: "T11.7", title: "Processing defects and quality control" },
  ],
  questions: [
    {
      id: "t11-01",
      type: "recall",
      diff: 1,
      text: "A plant takes virgin PVC resin powder and blends it in a heated mixer with a heat stabiliser, a plasticiser, calcium carbonate filler and a pigment before it is fed to a pipe extruder. What is this blending step called, and what is its purpose?",
      options: [
        {
          label: "a",
          text: "Polymerisation, because the resin chains are being built up from small monomer units into a higher-molecular-weight material.",
        },
        {
          label: "b",
          text: "Compounding, because additives are intimately mixed into the base polymer to give a processable, serviceable formulation.",
        },
        {
          label: "c",
          text: "Cross-linking, because the added chemicals join neighbouring chains into a network that can no longer be melted again.",
        },
        {
          label: "d",
          text: "Recycling, because previously processed material is reground and fed back into a new production run of the product.",
        }
      ],
      answer: "b",
      why: "The step mixes a base polymer with stabiliser, plasticiser, filler and colorant, usually in a mixer or extruder, so the material can be processed and will perform in service. That is compounding. No new chains are made and no network forms.",
      tags: ["revision"],
      distractors: {
        a: "This confuses compounding with polymerisation; the PVC resin is already polymerised, and blending in additives does not build chains from monomer units.",
        c: "This confuses additives with cross-linkers; the stabiliser, plasticiser, filler and pigment do not bond chains together, and PVC pipe compound stays thermoplastic and meltable.",
        d: "This confuses compounding with recycling; the resin here is virgin material, and the step adds new ingredients rather than reprocessing used product.",
      },
      misconceptions: {
        a: {
          tag: "compounding-confused-with-polymerisation",
          kind: "conceptual",
        },
        c: {
          tag: "additives-treated-as-crosslinkers",
          kind: "conceptual",
        },
        d: {
          tag: "compounding-confused-with-recycling",
          kind: "conceptual",
        },
      },
      qsLevel: 2,
      rev: 2,
    },
    {
      id: "t11-02",
      type: "match",
      diff: 2,
      text: "Match each additive with its function.",
      tableRows: [
        ["1", "Plasticizer", "", "(i) increases flexibility, lowers Tg"],
        ["2", "Lubricant", "", "(ii) reduces friction/melt viscosity, aids release"],
        ["3", "Thermal stabilizer", "", "(iii) prevents degradation during processing (e.g. HCl scavenger for PVC)"],
        ["4", "Coupling agent", "", "(iv) bonds filler to matrix (e.g. silane on glass)"],
      ],
      options: [
        { label: "a", text: "1-i, 2-ii, 3-iv, 4-iii" },
        { label: "b", text: "1-iv, 2-iii, 3-i, 4-ii" },
        { label: "c", text: "1-ii, 2-i, 3-iv, 4-iii" },
        { label: "d", text: "1-i, 2-ii, 3-iii, 4-iv" }
      ],
      answer: "d",
      why: "Plasticizer → flexibility; lubricant → processing/release; thermal stabilizer → degradation protection; coupling agent → filler–matrix adhesion.",
      tags: ["revision"],
    },
    {
      id: "t11-03",
      type: "concept",
      diff: 2,
      text: "Two additives are tested in PVC. Additive X is compatible with the melt and lowers the torque by reducing friction between the polymer chains. Additive Y has limited compatibility, so it migrates to the hot steel barrel and die wall, forms a thin film there and stops the compound sticking. How should X and Y be classified?",
      options: [
        {
          label: "a",
          text: "X is an external lubricant and Y is an internal lubricant, because the more compatible additive is the one that coats the metal surface.",
        },
        {
          label: "b",
          text: "X is an internal lubricant and Y is an external lubricant, because the migrating additive forms a release layer at the metal wall.",
        },
        {
          label: "c",
          text: "Both are internal lubricants, because any additive that lowers torque must be acting between chains inside the melt itself.",
        },
        {
          label: "d",
          text: "Both are plasticisers, because an additive that is compatible with the melt will lower Tg and soften the finished product.",
        }
      ],
      answer: "b",
      why: "An internal lubricant dissolves in the melt and lowers friction between chains, which is additive X. An external lubricant is less compatible and migrates to the polymer-metal interface, giving release and less sticking, which is additive Y. Compatibility is a matter of degree.",
      concept: "internal: chain friction · external: metal release",
      tags: ["confused"],
      distractors: {
        a: "This swaps the roles; the compatible additive works inside the melt as an internal lubricant, while the one that migrates to the metal wall is the external lubricant.",
        c: "This ignores where the effect happens; reduced sticking at the die wall is caused by a migrated surface film, which is external lubrication rather than lowered chain friction.",
        d: "This equates lubricants with plasticisers; an internal lubricant mainly cuts chain friction during processing, whereas a plasticiser is added in larger amounts to lower Tg of the product.",
      },
      misconceptions: {
        a: {
          tag: "internal-external-lubricant-swapped",
          kind: "conceptual",
        },
        c: {
          tag: "all-lubricants-act-inside-melt",
          kind: "conceptual",
        },
        d: {
          tag: "lubricant-equated-with-plasticiser",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t11-04",
      type: "recall",
      diff: 1,
      text: "A moulder must colour 1000 kg of natural polypropylene to a final pigment content of 1.0 wt%. The supplier offers coloured pellets that contain 40 wt% pigment in a PP carrier resin. What are these pellets called, and how much is needed for the batch?",
      options: [
        {
          label: "a",
          text: "A masterbatch; about 25 kg of pellets is let down into 975 kg of natural PP to reach 1.0 wt% pigment overall.",
        },
        {
          label: "b",
          text: "A masterbatch; about 400 kg of pellets is let down into 600 kg of natural PP, taking the 40 wt% as the dilution fraction.",
        },
        {
          label: "c",
          text: "A cross-linker concentrate; about 25 kg of pellets is added so that the chains join into a network during moulding.",
        },
        {
          label: "d",
          text: "A masterbatch; about 2.5 kg of pellets is enough, reading the required ratio of 2.5 wt% as 2.5 kg for this batch.",
        }
      ],
      answer: "a",
      why: "The pellets are a masterbatch, a concentrate in a carrier resin that is diluted into the base polymer at the machine. The batch needs 1000 × 0.010 = 10 kg pigment, and 10 / 0.40 = 25 kg of pellets, mixed with 975 kg of natural PP.",
      tags: ["revision"],
      distractors: {
        b: "This takes the 40 wt% pigment content as the mass fraction of pellets in the batch; 400 kg of pellets would give 160 kg pigment, a 16 wt% loading.",
        c: "This misreads the product; pigment concentrate carried in PP is not a cross-linker, and the 25 kg quantity alone does not make the description correct.",
        d: "This slips on units; the ratio 10 kg divided by 0.40 is 25 kg, and 2.5 is a percentage, so only 2.5 kg would give about 0.1 wt% pigment.",
      },
      misconceptions: {
        b: {
          tag: "pigment-fraction-used-as-dilution-fraction",
          kind: "mathematical",
        },
        c: {
          tag: "masterbatch-confused-with-crosslinker",
          kind: "conceptual",
        },
        d: {
          tag: "percent-read-as-kilograms",
          kind: "mathematical",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t11-05",
      type: "concept",
      diff: 3,
      text: "Two batches of PET pellets are injection moulded into preforms at 280 °C. Batch A comes from a sealed bag, and batch B was left in an open bag in a humid store. The preforms from batch B show silver streaks and are brittle, with a lower measured intrinsic viscosity. What best explains the difference?",
      options: [
        {
          label: "a",
          text: "Water stays in batch B as a plasticiser, so the brittleness comes from excess softening rather than from any damage to the chains.",
        },
        {
          label: "b",
          text: "Moisture promotes cross-linking at melt temperature, so the melt of batch B became too viscous and tore as it filled the mould.",
        },
        {
          label: "c",
          text: "Water mainly dulls the pellet surface, so the streaks are cosmetic and the molecular weight of the moulded part is unchanged.",
        },
        {
          label: "d",
          text: "Water hydrolyses ester links in the melt, cutting chains and lowering molecular weight, with steam streaks on the surface.",
        }
      ],
      answer: "d",
      why: "At 280 °C the absorbed water attacks the ester linkages of PET (hydrolysis), splitting chains and lowering molecular weight. That shows as lower intrinsic viscosity and brittleness. Water vapour in the melt leaves splay or silver streaks, so batch B should be dried.",
      concept: "hygroscopic + hot + hydrolysable bond = MW loss",
      tags: ["confused"],
      distractors: {
        a: "This treats water as a retained plasticiser, but at melt temperature it escapes or reacts, and the low intrinsic viscosity shows that the chains themselves were damaged.",
        b: "This reverses the effect; hydrolysis reduces molecular weight and viscosity, and moisture does not cross-link PET, so the melt would flow more easily rather than tear.",
        c: "This dismisses the streaks as cosmetic; the measured drop in intrinsic viscosity proves that chain length fell, which is why the preforms are brittle.",
      },
      misconceptions: {
        a: {
          tag: "water-acts-as-retained-plasticiser",
          kind: "conceptual",
        },
        b: {
          tag: "moisture-causes-crosslinking",
          kind: "conceptual",
        },
        c: {
          tag: "moisture-defect-only-cosmetic",
          kind: "observation",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t11-06",
      type: "recall",
      diff: 1,
      text: "In the SPI resin-identification code, code 3 denotes:",
      options: [
        { label: "a", text: "PVC" },
        { label: "b", text: "PS" },
        { label: "c", text: "PET" },
        { label: "d", text: "PP" }
      ],
      answer: "a",
      why: "1 PET · 2 HDPE · 3 PVC · 4 LDPE · 5 PP · 6 PS · 7 other. The triangle code is for **sorting in recycling**. ",
      tags: ["revision"],
    },
    {
      id: "t11-07",
      type: "apply",
      diff: 3,
      text: "A recycler wants to separate PET from HDPE using a water sink–float tank. Which outcome is expected at room temperature?",
      options: [
        {
            label: "a",
            text: "PET sinks while HDPE floats; PET is about 1.33 g/cm³ and HDPE is typically around 0.95 g/cm³.",
        },
        {
            label: "b",
            text: "Both float because many common packaging polymers have densities below water, so the materials cannot be separated by this method.",
        },
        {
            label: "c",
            text: "PET floats while HDPE sinks, because the more crystalline PET fraction is assumed to have the lower density in the tank.",
        },
        {
            label: "d",
            text: "Both sink because PET and HDPE are assumed to have densities above water's 1.0 g/cm³ reference value.",
        }
      ],
      answer: "a",
      why: "Typical PET has density around 1.33–1.40 g/cm³ and sinks in water; typical HDPE is around 0.94–0.97 g/cm³ and floats. Actual recycled streams can contain additives or contaminants, so industrial sorting may combine sink–float with other methods.",
      concept: "Density-based sink–float separation; use measured polymer densities rather than a blanket rule about plastics.",
      tags: [
        "revision"
      ],
      distractors: {
        c: "This reverses the typical densities of PET and HDPE.",
        d: "Typical HDPE has density below 1 g/cm³, so it floats in clean water.",
        b: "Some common plastics, including PET and PVC, are denser than water.",
      },
    },
    {
      id: "t11-08",
      type: "sequence",
      diff: 2,
      text: "Order the major stages of an injection-moulding cycle: (1) injection/filling, (2) clamping, (3) cooling and plastication for the next shot, (4) ejection, (5) packing/holding.",
      options: [
        {
            label: "a",
            text: "2 → 1 → 3 → 5 → 4",
        },
        {
            label: "b",
            text: "2 → 5 → 1 → 3 → 4",
        },
        {
            label: "c",
            text: "2 → 1 → 5 → 3 → 4",
        },
        {
            label: "d",
            text: "1 → 2 → 5 → 3 → 4",
        }
      ],
      answer: "c",
      why: "The mould is clamped, the melt fills the cavity, packing/holding compensates for shrinkage, cooling solidifies the part while the next shot is prepared, and the part is then ejected.",
      tags: [
        "revision"
      ],
      distractors: {
        d: "Injection cannot precede closing and clamping the mould.",
        a: "Packing/holding follows filling; it is not delayed until after the cooling/plastication stage in the simplified cycle shown.",
        b: "The cavity must be filled before packing/holding pressure is applied.",
      },
    },
    {
      id: "t11-09",
      type: "recall",
      diff: 1,
      text: "The screw of a single-screw extruder has a deep channel at the hopper end, a middle length over which the channel depth falls steadily, and a shallow constant-depth channel next to the die. In which order do the zones act on the polymer from hopper to die?",
      options: [
        {
          label: "a",
          text: "Metering, feed, then compression, because the shallow channel has to dose the pellets before they can be conveyed and melted.",
        },
        {
          label: "b",
          text: "Compression, feed, then metering, because the pellets have to be squeezed first and are then carried forward in the deep channel.",
        },
        {
          label: "c",
          text: "Feed, compression, then metering, because the pellets are conveyed, then compacted and melted, and finally pumped at a steady rate.",
        },
        {
          label: "d",
          text: "Feed, metering, then compression, because the melt is pumped at a constant rate before it is finally compacted against the die.",
        }
      ],
      answer: "c",
      why: "Pellets enter the deep feed zone and are conveyed forward. The channel then becomes shallower in the compression zone, which compacts and melts them. The shallow constant-depth metering zone pumps the homogeneous melt to the die at a steady rate.",
      tags: ["revision"],
      distractors: {
        a: "This puts the shallow metering channel at the hopper; the deep channel is needed there to take in bulky pellets, and metering belongs next to the die.",
        b: "This begins with compression, but pellets cannot be compressed before they are fed in; the deep feed zone must come first to convey the solids.",
        d: "This places metering before compression, but a constant-depth pumping zone needs fully molten polymer, and that only exists after the compression zone has melted it.",
      },
      misconceptions: {
        a: {
          tag: "metering-zone-placed-first",
          kind: "conceptual",
        },
        b: {
          tag: "compression-before-feed",
          kind: "conceptual",
        },
        d: {
          tag: "metering-before-melting",
          kind: "conceptual",
        },
      },
      qsLevel: 2,
      rev: 2,
    },
    {
      id: "t11-10",
      type: "concept",
      diff: 3,
      text: "Two LDPE blown films are made. Film A is taken up fast with a small bubble, and it tears easily when pulled across the film width. Film B has a bubble inflated to a large diameter while the take-up is kept moderate, and it is tough in both directions. Why does B outperform A?",
      options: [
        {
          label: "a",
          text: "Film A is weak across the width because fast take-up melts the crystals, and a larger bubble restores crystallinity across the film.",
        },
        {
          label: "b",
          text: "In B, take-up plus inflation orients chains in both directions, balancing stiffness, strength and toughness.",
        },
        {
          label: "c",
          text: "Film A tears because it cooled too slowly, and inflating the bubble acts as extra cooling that adds no chain orientation to the film.",
        },
        {
          label: "d",
          text: "Film A is oriented equally in both directions by its take-up, and inflation of the bubble in B would remove that orientation and relax the film.",
        }
      ],
      answer: "b",
      why: "Take-up speed orients chains in the machine direction, so Film A is weak across the width. Inflating the bubble stretches the film in the transverse direction too. The resulting biaxial orientation gives B balanced strength, puncture resistance and toughness.",
      concept: "biaxial orientation → balanced properties",
      tags: ["revision"],
      distractors: {
        a: "This invents melting caused by take-up; drawing aligns chains and does not melt crystals, and the bubble works by adding transverse orientation, not by restoring crystallinity.",
        c: "This treats inflation purely as cooling; the blow-up ratio stretches the film across its width, and that transverse orientation is what fixes the tearing.",
        d: "This claims take-up orients chains in both directions; it orients them only along the machine direction, which is why A tears across its width.",
      },
      misconceptions: {
        a: {
          tag: "drawing-melts-crystals",
          kind: "conceptual",
        },
        c: {
          tag: "bubble-inflation-only-cooling",
          kind: "conceptual",
        },
        d: {
          tag: "takeup-orients-both-directions",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t11-11",
      type: "concept",
      diff: 3,
      text: "A PET preform (Tg about 75 °C) is stretch blow moulded in two trials. In trial 1 it is reheated to about 100 °C, stretched axially and blown radially within seconds, giving a clear, strong bottle. In trial 2 it is held near 160 °C for a long time before blowing, and the bottle comes out hazy. Which explanation is correct?",
      options: [
        {
          label: "a",
          text: "Trial 1 is clear because the wall stays unoriented and amorphous; trial 2 is hazy because stretching at higher temperature adds cross-links that scatter light.",
        },
        {
          label: "b",
          text: "Trial 1 is strong because the preform was melted above Tm before blowing; trial 2 is hazy because the melt cooled too quickly to flow.",
        },
        {
          label: "c",
          text: "Trial 1 is oriented with fine strain-induced crystallites that scatter little light; trial 2 grew large spherulites during the long hold that scatter light.",
        },
        {
          label: "d",
          text: "Crystallinity has no bearing on PET transparency, so the haze in trial 2 is surface damage from the mould rather than internal structure.",
        }
      ],
      answer: "c",
      why: "Stretching just above Tg orients the chains biaxially and forms very small strain-induced crystallites, which strengthen the wall without scattering light. A long hold near 160 °C lets large spherulites grow, which differ in refractive index from the matrix and cause haze.",
      concept: "stretch blow: orientation + strain-induced crystallization",
      tags: ["confused"],
      distractors: {
        a: "This claims the clear bottle is unoriented and that stretching cross-links PET; in fact orientation is what strengthens the wall, and PET does not cross-link.",
        b: "This has the preform melted above Tm, but 100 °C is far below the melting point of PET, and the haze arises from crystal size rather than flow.",
        d: "This denies that crystal size affects light scattering; large spherulites do scatter light, so haze in a semi-crystalline polymer is an internal structural effect.",
      },
      misconceptions: {
        a: {
          tag: "orientation-treated-as-crosslinking",
          kind: "conceptual",
        },
        b: {
          tag: "blow-temperature-confused-with-melting",
          kind: "conceptual",
        },
        d: {
          tag: "crystallinity-irrelevant-to-clarity",
          kind: "conceptual",
        },
      },
      qsLevel: 4,
      rev: 2,
    },
    {
      id: "t11-12",
      type: "compare",
      diff: 2,
      text: "A company must make four items: (i) 6 m lengths of PVC drain pipe, (ii) hollow 1 L HDPE milk bottles, (iii) phenolic thermoset electrical housings from a measured charge, and (iv) flexible PVC floor sheet. Which assignment of processes is correct?",
      options: [
        {
          label: "a",
          text: "(i) blow moulding, (ii) extrusion, (iii) compression moulding, (iv) calendering, since hollow bottles are continuous and pipes are blown.",
        },
        {
          label: "b",
          text: "(i) extrusion, (ii) blow moulding, (iii) compression moulding, (iv) calendering, matching product form to each process.",
        },
        {
          label: "c",
          text: "(i) extrusion, (ii) blow moulding, (iii) calendering, (iv) compression moulding, since a thermoset charge is rolled into sheet.",
        },
        {
          label: "d",
          text: "(i) calendering, (ii) compression moulding, (iii) extrusion, (iv) blow moulding, since rolls make profiles and presses make bottles.",
        }
      ],
      answer: "b",
      why: "Extrusion pushes melt through a die to make continuous profiles such as pipe. Blow moulding inflates a parison to make hollow bottles. Compression moulding presses a thermoset charge in a heated mould, and calendering squeezes polymer between rolls to make sheet or film.",
      tags: ["revision"],
      distractors: {
        a: "This swaps extrusion and blow moulding; a continuous length of pipe comes from a die, while hollow bottles are made by inflating a parison in a mould.",
        c: "This swaps compression moulding and calendering; a measured thermoset charge is pressed and cured in a heated mould, and calendering makes continuous sheet from rolls.",
        d: "This scrambles every process; calendering makes sheet rather than pipe, compression moulding cannot make hollow bottles, and extruders do not press thermoset charges.",
      },
      misconceptions: {
        a: {
          tag: "extrusion-blow-moulding-swapped",
          kind: "conceptual",
        },
        c: {
          tag: "compression-calendering-swapped",
          kind: "conceptual",
        },
        d: {
          tag: "process-product-pairing-scrambled",
          kind: "conceptual",
        },
      },
      qsLevel: 2,
      rev: 2,
    },
    {
      id: "t11-13",
      type: "concept",
      diff: 2,
      text: "Which product brief is best matched to rotational moulding?",
      options: [
        {
            label: "a",
            text: "A thin-walled hollow bottle formed rapidly from a hot parison inside a closed mould.",
        },
        {
            label: "b",
            text: "A high-volume small gear needing tight dimensional tolerances and rapid cycle times.",
        },
        {
            label: "c",
            text: "A long pipe profile with a fixed cross-section produced continuously from a die.",
        },
        {
            label: "d",
            text: "A large hollow tank or kayak made in a heated rotating mould.",
        }
      ],
      answer: "d",
      why: "Rotational moulding distributes polymer powder over the inside of a heated rotating mould and is well suited to large hollow parts with relatively low tooling pressure and long cycle times.",
      tags: [
        "revision"
      ],
      distractors: {
        b: "This favours high-volume injection moulding, which supports tighter detail and faster cycles.",
        c: "This describes extrusion through a profile or pipe die.",
        a: "This describes blow moulding of a parison.",
      },
      concept: "Rotational moulding: large hollow parts, low mould pressure and relatively long cycle times.",
    },
    {
      id: "t11-14",
      type: "concept",
      diff: 3,
      text: "Which combination best describes products made by pultrusion and filament winding?",
      options: [
        {
            label: "a",
            text: "Fibre-reinforced laminate sheets cut from prepreg, with finite panel dimensions and chosen ply orientations.",
        },
        {
            label: "b",
            text: "Short-fibre thermoplastic parts made by injection moulding, with fibre orientation changing through the part.",
        },
        {
            label: "c",
            text: "Unreinforced polymer sheets made by calendering and discrete hollow parts formed by blow moulding.",
        },
        {
            label: "d",
            text: "Continuous fibre-reinforced profiles by pultrusion and hollow, mandrel-wound structures by filament winding.",
        }
      ],
      answer: "d",
      why: "Pultrusion continuously pulls impregnated fibres through a die to make constant-section profiles; filament winding lays continuous resin-wet fibres around a mandrel for pipes, tanks and pressure vessels.",
      tags: [
        "revision"
      ],
      distractors: {
        b: "Injection moulding usually uses dispersed or short fibres and produces finite parts.",
        a: "Prepreg lay-up makes laminates with finite panel geometry; it is not pultrusion or filament winding.",
        c: "Calendering and blow moulding are polymer-shaping processes, but not the two continuous-fibre composite routes described.",
      },
      concept: "Pultrusion: constant-section profiles; filament winding: mandrel-wound hollow structures.",
    },
    {
      id: "t11-15",
      type: "numerical",
      diff: 3,
      text: "Two comparable linear polyethylene grades are tested at 190 °C under a 2.16 kg load. Grade 1 has MFI = 2 g/10 min and Grade 2 has MFI = 20 g/10 min. A thin-walled lid is to be injection moulded. Which statement about the grades is the best interpretation?",
      options: [
        {
          label: "a",
          text: "Grade 2 fills the thin cavity more easily as its melt viscosity is lower, but lower molecular weight probably costs toughness.",
        },
        {
          label: "b",
          text: "Grade 1 fills the thin cavity more easily because its lower MFI means lower melt viscosity, and its higher molecular weight adds toughness.",
        },
        {
          label: "c",
          text: "Grade 2 has the higher molecular weight, so its entangled chains give the toughest lid at the same injection pressure as Grade 1.",
        },
        {
          label: "d",
          text: "MFI is taken at one fixed load and temperature, so it gives no information about melt viscosity or molecular weight of the grade.",
        }
      ],
      answer: "a",
      why: "At the same temperature and load, a higher MFI means that more melt passes through the die, so the apparent melt viscosity is lower. For comparable linear grades this normally reflects shorter chains. Grade 2 therefore fills thin walls readily but is probably less tough.",
      concept: "MFI ↑ ⇔ MW ↓ · viscosity ↓",
      tags: ["confused"],
      distractors: {
        b: "This inverts the scale; a low MFI means the melt barely flows, so Grade 1 has the higher viscosity and would be harder to push into a thin cavity.",
        c: "This links high MFI to high molecular weight; longer chains give a more viscous melt and a lower MFI, so Grade 2 is likely to have shorter chains.",
        d: "This dismisses the test; because the conditions are fixed, MFI is a valid comparative measure of flow, and for comparable grades it tracks viscosity and molecular weight.",
      },
      misconceptions: {
        b: {
          tag: "mfi-scale-inverted",
          kind: "mathematical",
        },
        c: {
          tag: "high-mfi-means-high-molecular-weight",
          kind: "conceptual",
        },
        d: {
          tag: "mfi-considered-uninformative",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t11-16",
      type: "concept",
      diff: 3,
      text: "Identical dimensioned plaques are injection moulded from polypropylene (semi-crystalline) and from polystyrene (amorphous) using the same mould. One plaque shrinks by about 1.8% and the other by about 0.5%. Which plaque shrank more, and why?",
      options: [
        {
          label: "a",
          text: "The PS plaque shrank more, because amorphous chains collapse as they relax while crystalline regions resist any contraction on cooling.",
        },
        {
          label: "b",
          text: "They shrank equally, because both polymers contract by the same thermal amount between the melt temperature and room temperature.",
        },
        {
          label: "c",
          text: "The PP plaque shrank more, because it is cross-linked and the cross-links pull neighbouring chains together as the part cools.",
        },
        {
          label: "d",
          text: "The PP plaque shrank more, because chains crystallise into denser packing, adding to thermal contraction.",
        }
      ],
      answer: "d",
      why: "Every moulded polymer contracts thermally as it cools. A semi-crystalline polymer such as PP also packs chains into dense crystals as it solidifies, which adds a further volume decrease. So PP, at about 1.8%, shrinks more than amorphous PS at about 0.5%.",
      concept: "semi-crystalline: thermal + crystallization shrinkage",
      tags: ["confused"],
      distractors: {
        a: "This reverses the effect; crystalline regions are denser than the melt, and it is their formation that adds shrinkage, not a collapse of amorphous chains.",
        b: "This counts only thermal contraction; it overlooks the extra volume loss when chains crystallise, which is why semi-crystalline grades shrink noticeably more than amorphous ones.",
        c: "This wrongly cross-links PP, which is a thermoplastic; the larger shrinkage comes from crystallisation and not from any network formed between chains.",
      },
      misconceptions: {
        a: {
          tag: "amorphous-shrinks-more",
          kind: "conceptual",
        },
        b: {
          tag: "thermal-contraction-only",
          kind: "conceptual",
        },
        c: {
          tag: "shrinkage-blamed-on-crosslinks",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t11-17",
      type: "statement",
      diff: 3,
      text: "Which statements about common injection moulding defects are correct?",
      statements: [
        {
          num: 1,
          text: "Splay or silver streaks on a moulding often point to moisture or volatiles in the pellets that were not dried out.",
        },
        {
          num: 2,
          text: "A weld line forms where two flow fronts meet, and it is usually stronger than the surrounding material because the fronts fuse well.",
        },
        {
          num: 3,
          text: "Sink marks appear over thick sections, where the core cools and shrinks last and pulls the skin inwards.",
        },
        {
          num: 4,
          text: "A short shot is a part with an incompletely filled cavity, caused for example by too small a shot size or melt that froze early.",
        }
      ],
      options: [
        {
          label: "a",
          text: "2 and 4",
        },
        {
          label: "b",
          text: "1, 2 and 3",
        },
        {
          label: "c",
          text: "1, 3 and 4",
        },
        {
          label: "d",
          text: "1 and 3",
        }
      ],
      answer: "c",
      why: "Statements 1, 3 and 4 are correct diagnostics: moisture gives splay, thick sections give sink marks, and a short shot is incomplete filling. Statement 2 is false because weld lines are usually weaker, since the fronts have cooled and fuse imperfectly where they meet.",
      distractors: {
        a: "This accepts the false statement 2 and rejects true statements 1 and 3; weld lines are usually weak, and splay and sink marks are valid diagnostics.",
        b: "This accepts the false statement 2 and omits the true statement 4, wrongly thinking a short shot means excess material rather than incomplete filling.",
        d: "This correctly rejects statement 2 but omits the true statement 4; a short shot means the cavity was not filled completely, which is a real defect.",
      },
      tags: ["confused"],
      misconceptions: {
        a: {
          tag: "weld-line-thought-strong",
          kind: "conceptual",
        },
        b: {
          tag: "weld-line-thought-strong",
          kind: "conceptual",
        },
        d: {
          tag: "short-shot-not-recognised",
          kind: "conceptual",
        },
      },
      qsLevel: 2,
      rev: 2,
    },
    {
      id: "t11-18",
      type: "assertreason",
      diff: 3,
      assertion: "For the PET grade and process conditions assumed here, preforms are dried to a low moisture level (often around or below 50 ppm) before stretch blow moulding.",
      reason: "Residual moisture hydrolyses the polyester at melt temperature, reducing intrinsic viscosity (molecular weight) and producing splay.",
      options: [
        { label: "a", text: "A is false, R is true" },
        { label: "b", text: "Both A and R are true, and R is the correct explanation of A" },
        { label: "c", text: "Both A and R are true, but R is NOT the correct explanation of A" },
        { label: "d", text: "A is true, R is false" }
      ],
      answer: "b",
      why: "PET ester bonds can undergo hydrolysis at melt-processing temperatures, reducing intrinsic viscosity and molecular weight and contributing to splay. A low moisture target such as about 50 ppm is used for some PET grades and processing specifications, but the exact limit is grade- and process-dependent rather than universal.",
      concept: "hydrolysis is why hygroscopic polyesters must be dried",
      tags: ["revision"],
    },
    {
      id: "t11-19",
      type: "apply",
      diff: 4,
      text: "A plant must make 200,000 single-use, thin-walled (0.3 mm) yoghurt cups per day at minimum cost per cup. The cups are unreinforced, food-contact and made from a thermoplastic. Which process is the most appropriate?",
      options: [
        {
          label: "a",
          text: "Roll-fed thermoforming of extruded PP or PS sheet with multi-cavity tooling, followed by trimming the cups from the web.",
        },
        {
          label: "b",
          text: "Compression moulding of a measured thermoset charge, because every cup needs a heated cavity and a full cure before release.",
        },
        {
          label: "c",
          text: "Hand lay-up of glass-fibre reinforced polyester, because the fibres give the thin cup wall the stiffness that it needs.",
        },
        {
          label: "d",
          text: "Filament winding of resin-wetted fibre onto a mandrel, because it builds hollow shapes of constant cross-section quickly.",
        }
      ],
      answer: "a",
      why: "Roll-fed thermoforming heats extruded thermoplastic sheet, forms many cups at once over multi-cavity tooling, and trims them, giving very high output at low cost for thin packaging. The other routes are slow, labour-intensive, or suited to thermosets and composites.",
      concept: "process choice = product form + volume + cost",
      tags: ["confused"],
      distractors: {
        b: "This suits thermoset parts; the cups are an unreinforced thermoplastic, and a heated cure cycle for every cup would be far too slow for 200,000 per day.",
        c: "This is a low-volume composite method; hand lay-up is labour-intensive, adds fibre that food-contact cups do not need, and cannot reach the required daily output.",
        d: "This is a composite process for pipes, tanks and shafts; winding onto a mandrel does not make open thin-walled cups and is too slow here.",
      },
      misconceptions: {
        b: {
          tag: "thermoset-process-for-thermoplastic-packaging",
          kind: "conceptual",
        },
        c: {
          tag: "composite-process-for-mass-packaging",
          kind: "conceptual",
        },
        d: {
          tag: "filament-winding-for-open-containers",
          kind: "conceptual",
        },
      },
      qsLevel: 4,
      rev: 2,
    },
    {
      id: "t11-20",
      type: "apply",
      diff: 3,
      text: "To make a continuous pipe in a single long run, the process is:",
      options: [
        {
            label: "a",
            text: "Blow moulding",
        },
        {
            label: "b",
            text: "Injection moulding",
        },
        {
            label: "c",
            text: "Rotational moulding",
        },
        {
            label: "d",
            text: "Extrusion with an annular/pipe die",
        }
      ],
      answer: "d",
      why: "**Extrusion** is a continuous process ideally suited to constant-cross-section forms — pipe, profile, sheet, filament, cable coating. Injection moulding is cyclic (discrete parts).",
      tags: ["revision"],
    },
    {
      id: "t11-21",
      type: "compare",
      diff: 2,
      text: "A factory makes (i) 50,000 nylon gears per week of complex shape with a 30 s cycle from thermoplastic pellets, and (ii) large flat panels from sheet moulding compound, a thermoset that cures in the mould. Which process pairing is correct?",
      options: [
        {
          label: "a",
          text: "(i) compression moulding and (ii) injection moulding, because thermoplastics are pressed between heated platens while thermosets are injected as a melt.",
        },
        {
          label: "b",
          text: "(i) injection moulding, with melt forced into a closed mould, and (ii) compression moulding, with a charge cured in a hot press.",
        },
        {
          label: "c",
          text: "Both by compression moulding, because injection moulding cannot fill a cavity of complex shape such as a gear tooth profile.",
        },
        {
          label: "d",
          text: "Both by injection moulding, because thermoset charges cure at room temperature without heat or pressure and so need no press.",
        }
      ],
      answer: "b",
      why: "Injection moulding forces a thermoplastic melt into a closed mould under high pressure and suits fast, precise cycles, as for the gears. Compression moulding presses a measured charge in a heated mould, where the thermoset cures, as for SMC panels.",
      tags: ["revision"],
      distractors: {
        a: "This swaps the process types; thermoplastic pellets are melted and injected for fast cycles, whereas thermoset charges are pressed and cured in a heated mould.",
        c: "This claims injection moulding cannot fill complex shapes, but filling intricate cavities under high pressure with short cycles is exactly what injection moulding does best.",
        d: "This assumes thermosets need no heat or pressure; SMC cures by an irreversible reaction in a heated mould under pressure, which is the basis of compression moulding.",
      },
      misconceptions: {
        a: {
          tag: "injection-compression-assigned-backwards",
          kind: "conceptual",
        },
        c: {
          tag: "injection-cannot-make-complex-shapes",
          kind: "conceptual",
        },
        d: {
          tag: "thermosets-cure-without-heat-or-pressure",
          kind: "conceptual",
        },
      },
      qsLevel: 2,
      rev: 2,
    },
    {
      id: "t11-22",
      type: "concept",
      diff: 3,
      text: "A 2 mm extruded polystyrene sheet is clamped in a frame and heated until it sags and becomes soft. It is then pulled against a cold tray-shaped mould by vacuum, cooled, and the excess web is trimmed off. Which description of this process is correct?",
      options: [
        {
          label: "a",
          text: "Injection moulding, because a molten charge is forced into a closed cavity that gives the tray its shape directly from pellets.",
        },
        {
          label: "b",
          text: "Compression moulding, because a thermoset charge is cured in a closed heated press and then the flash is trimmed away.",
        },
        {
          label: "c",
          text: "Thermoforming, because an existing thermoplastic sheet is softened and drawn onto a mould, making it a secondary shaping step.",
        },
        {
          label: "d",
          text: "Compounding, because additives are intimately mixed into the polymer sheet so that it can take the shape of the tray.",
        }
      ],
      answer: "c",
      why: "The sheet already exists as an extrusion, so it is only reheated until soft, drawn against the mould by vacuum or pressure, cooled and trimmed. That is thermoforming, a secondary forming process used for trays, liners and signs.",
      tags: ["revision"],
      distractors: {
        a: "This describes a different route; injection moulding starts from pellets melted and injected under high pressure, whereas here an already-made solid sheet is only softened.",
        b: "This assumes a thermoset; polystyrene sheet is a thermoplastic that is softened by heat and does not cure, and no closed press with a charge is used.",
        d: "This confuses shaping with mixing; compounding blends additives into a resin before forming and does not draw a softened sheet onto a mould.",
      },
      misconceptions: {
        a: {
          tag: "thermoforming-confused-with-injection",
          kind: "conceptual",
        },
        b: {
          tag: "thermoforming-confused-with-compression-moulding",
          kind: "conceptual",
        },
        d: {
          tag: "thermoforming-confused-with-compounding",
          kind: "conceptual",
        },
      },
      qsLevel: 2,
      rev: 2,
    },
    {
      id: "t11-23",
      type: "statement",
      diff: 2,
      text: "Which statements about fibre spinning and post-treatment are correct?",
      statements: [
        {
          num: 1,
          text: "Melt spinning is the preferred route for polymers that decompose before they melt, such as acrylic, because it avoids the use of solvent.",
        },
        {
          num: 2,
          text: "Dry spinning extrudes a polymer solution into a heated chamber, where the volatile solvent evaporates and leaves a solid filament.",
        },
        {
          num: 3,
          text: "Drawing a spun fibre weakens it along its axis, because pulling the filament moves the chains out of alignment.",
        },
        {
          num: 4,
          text: "Heat setting a drawn fibre stabilises its dimensions and relieves residual stress, so the fibre shrinks less afterwards.",
        }
      ],
      options: [
        {
          label: "a",
          text: "1 and 2",
        },
        {
          label: "b",
          text: "2 and 4",
        },
        {
          label: "c",
          text: "1, 3 and 4",
        },
        {
          label: "d",
          text: "2 and 3",
        }
      ],
      answer: "b",
      why: "Statement 2 is true because dry spinning removes a volatile solvent in a heated chamber. Statement 4 is true because heat setting locks the structure and relieves stress. Statement 1 is false since polymers that degrade before melting need solution spinning, and statement 3 is false because drawing aligns chains and strengthens the fibre.",
      tags: ["revision"],
      distractors: {
        a: "This accepts the false statement 1 and omits the true statement 4; polymers that decompose before melting cannot be melt spun and need a solution route.",
        c: "This accepts false statements 1 and 3 and omits the true statement 2; drawing aligns chains and raises strength, and degrading polymers need solution spinning.",
        d: "This accepts the false statement 3 and omits the true statement 4; drawing raises axial strength through chain orientation, and heat setting does stabilise the fibre.",
      },
      misconceptions: {
        a: {
          tag: "degradable-polymer-melt-spun",
          kind: "conceptual",
        },
        c: {
          tag: "drawing-thought-to-weaken-fibre",
          kind: "conceptual",
        },
        d: {
          tag: "drawing-thought-to-misalign-chains",
          kind: "conceptual",
        },
      },
      qsLevel: 2,
      rev: 2,
    },
    {
      id: "t11-24",
      type: "apply",
      diff: 3,
      text: "A complex phenolic electrical connector has thin ribs and a metal insert. The preheated thermoset charge must flow into a closed, heated cavity around the insert. Which process best fits the requirement?",
      options: [
        {
            label: "a",
            text: "Compression moulding, where the charge is placed directly in the cavity and compressed to fill it.",
        },
        {
            label: "b",
            text: "Thermoplastic injection moulding, where a melt is cooled and remelted on the next production cycle.",
        },
        {
            label: "c",
            text: "Transfer moulding: force a preheated charge from a pot into a closed, heated cavity.",
        },
        {
            label: "d",
            text: "Blow moulding, where a softened parison expands against the wall of a hollow mould.",
        }
      ],
      answer: "c",
      why: "Transfer moulding forces a preheated thermoset charge from a transfer pot into a closed heated cavity, supporting complex features and insert encapsulation. Compression moulding is a plausible alternative for simpler geometries, but the stated charge-transfer requirement identifies transfer moulding.",
      concept: "Transfer moulding is useful for complex thermoset parts with inserts and restricted flow paths.",
      tags: [
        "revision"
      ],
      distractors: {
        a: "Compression moulding places the charge directly in the cavity rather than transferring it from a pot through a sprue.",
        b: "A cured thermoset does not remelt like a thermoplastic during a later cycle.",
        d: "Blow moulding uses an expandable parison to form hollow parts, not a thermoset charge around a metal insert.",
      },
    },
    {
      id: "t11-25",
      type: "concept",
      diff: 3,
      text: "A moulded semi-crystalline polypropylene bracket slowly warps and shrinks in service. Moulders anneal such parts for a few hours at a temperature between Tg and Tm, and the annealed parts then keep their dimensions. What best explains the effect of annealing?",
      options: [
        {
          label: "a",
          text: "Annealing adds chemical cross-links between the chains, so the bracket becomes a thermoset that can no longer creep or shrink.",
        },
        {
          label: "b",
          text: "Annealing lowers crystallinity by quenching the bracket, so softer amorphous regions absorb the stress and the size stops changing.",
        },
        {
          label: "c",
          text: "Annealing melts the bracket completely and re-solidifies it, so the stress is erased and the crystallinity stays exactly as before.",
        },
        {
          label: "d",
          text: "Chains become mobile above Tg, so secondary crystallisation and orientation relaxation release stress before service.",
        }
      ],
      answer: "d",
      why: "Between Tg and Tm the chains are mobile enough to rearrange. Secondary crystallisation raises crystallinity and perfection, and relaxation of the orientation frozen in during filling releases residual stress. The later shrinkage then takes place during annealing instead of in service.",
      concept: "annealing: crystallize further + relax internal stress",
      tags: ["confused"],
      distractors: {
        a: "This invents cross-linking; annealing is purely thermal rearrangement, and the polypropylene remains a thermoplastic that can still be melted and reprocessed afterwards.",
        b: "This reverses the crystallinity change; holding at high temperature allows more crystallisation, whereas quenching would trap amorphous material and leave the stress in place.",
        c: "This describes melting, but annealing is carried out below Tm, so the part does not melt, and crystallinity rises rather than staying the same.",
      },
      misconceptions: {
        a: {
          tag: "annealing-crosslinks-polymer",
          kind: "conceptual",
        },
        b: {
          tag: "annealing-lowers-crystallinity",
          kind: "conceptual",
        },
        c: {
          tag: "annealing-confused-with-remelting",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t11-26",
      type: "higher",
      diff: 4,
      text: "A product needs aligned glass fibres, a constant cross-section and continuous length. Which process best matches all three requirements?",
      options: [
        {
            label: "a",
            text: "Pultrusion pulls continuous reinforced fibres through a heated die to make aligned, constant-section profiles.",
        },
        {
            label: "b",
            text: "Compression moulding presses a fibre-bearing charge inside a closed cavity, producing a finite-length shaped component.",
        },
        {
            label: "c",
            text: "Filament winding lays continuous fibres onto a rotating mandrel to make hollow or closed-section parts such as vessels.",
        },
        {
            label: "d",
            text: "Resin-transfer moulding fills a fibre preform inside a closed mould with resin to produce a discrete composite component.",
        }
      ],
      answer: "a",
      why: "Pultrusion continuously pulls aligned reinforcement through a heated die, making long profiles with a constant cross-section. The other processes can use continuous fibres but generally produce mandrel-wound or mould-defined discrete parts.",
      concept: "Pultrusion produces continuous aligned-fibre profiles with constant cross-section.",
      tags: [
        "confused"
      ],
      distractors: {
        c: "Filament winding is well suited to hollow or closed-section parts such as pressure vessels, not arbitrary constant-section profiles.",
        d: "Resin-transfer moulding uses a closed mould to produce a discrete component.",
        b: "Compression moulding produces finite mouldings rather than an uninterrupted profile of arbitrary length.",
      },
    },
    {
      id: "t11-27",
      type: "apply",
      diff: 3,
      text: "A polymer decomposes at 200 °C, below its melting point of 250 °C, but it dissolves readily in acetone, a volatile solvent that boils at 56 °C. Which fibre-spinning route best fits this polymer?",
      options: [
        {
          label: "a",
          text: "Dry spinning, where the solution is extruded into a heated chamber and the volatile solvent evaporates to leave a solid filament.",
        },
        {
          label: "b",
          text: "Melt spinning, where the polymer is melted and forced through a spinneret, then cooled in air to solidify the filament.",
        },
        {
          label: "c",
          text: "Wet spinning, where the solution is extruded into a liquid bath, which suits polymers dissolved in a solvent that does not evaporate.",
        },
        {
          label: "d",
          text: "Pultrusion, where a bundle of fibres is pulled through a heated die, so that the polymer itself is formed into filaments.",
        }
      ],
      answer: "a",
      why: "Melt spinning is impossible because the polymer degrades before it melts. The polymer dissolves in a volatile solvent, so the solution can be extruded into a warm chamber where the solvent evaporates. This is dry spinning, which fits a volatile solvent.",
      distractors: {
        b: "This ignores the degradation; the polymer decomposes at 200 °C, below its 250 °C melting point, so melt spinning would destroy it before it could be extruded.",
        c: "This is a solution route but suits a non-volatile solvent that is removed in a bath; with a volatile solvent such as acetone, evaporation is the simpler choice.",
        d: "This confuses fibre production with composite manufacture; pultrusion pulls existing reinforcing fibres through a resin die, and it does not spin a polymer into filaments.",
      },
      concept: "Melt if thermally stable; dry if volatile-solvent route; wet if coagulation bath is needed.",
      tags: ["revision"],
      misconceptions: {
        b: {
          tag: "melt-spinning-degrading-polymer",
          kind: "conceptual",
        },
        c: {
          tag: "wet-dry-spinning-solvent-volatility-confused",
          kind: "conceptual",
        },
        d: {
          tag: "pultrusion-confused-with-spinning",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t11-28",
      type: "compare",
      diff: 2,
      text: "After spinning, a nylon yarn goes through three steps. Step X pulls the filaments to about four times their length so the chains line up. Step Y holds the drawn yarn hot under controlled tension to fix its dimensions and relieve stress. Step Z runs the yarn through a false-twist unit to put crimp and bulk into it. Which labelling is correct?",
      options: [
        {
          label: "a",
          text: "X is heat setting, Y is drawing and Z is texturing, because dimensions get fixed before the chains are aligned.",
        },
        {
          label: "b",
          text: "X is texturing, Y is heat setting and Z is drawing, because bulk gets added before the yarn is stretched.",
        },
        {
          label: "c",
          text: "X is drawing, Y is heat setting and Z is texturing, because alignment, stabilisation and bulk are separate jobs.",
        },
        {
          label: "d",
          text: "X, Y and Z are all drawing, because each step stretches the yarn to a different draw ratio.",
        }
      ],
      answer: "c",
      why: "Drawing stretches the filaments and aligns the chains, raising axial strength. Heat setting stabilises the oriented structure and relieves residual stress. Texturing, such as false twisting, adds crimp, bulk and stretch. Each step has its own role.",
      distractors: {
        a: "This swaps drawing and heat setting; stabilising before the chains are aligned would lock in an unoriented structure, and the stretching step is the one that orients them.",
        b: "This misassigns the roles; stretching to four times length is drawing, and texturing is the crimp-forming step, not a stretching or stabilising step.",
        d: "This treats all three as stretching; only drawing stretches to align chains, while heat setting stabilises dimensions and texturing introduces crimp, so the steps do different jobs.",
      },
      concept: "Drawing ≠ heat setting ≠ texturing.",
      tags: ["confused"],
      misconceptions: {
        a: {
          tag: "heat-setting-drawing-swapped",
          kind: "conceptual",
        },
        b: {
          tag: "texturing-drawing-roles-confused",
          kind: "conceptual",
        },
        d: {
          tag: "all-post-spinning-steps-are-drawing",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t11-29",
      type: "concept",
      diff: 2,
      text: "A compounder finds that a fresh bale of natural rubber is so stiff and viscous that the internal mixer cannot disperse carbon black into it. Passing the bale repeatedly through a tight two-roll mill first makes mixing possible. What is the main change this mastication step produces in the rubber?",
      options: [
        {
          label: "a",
          text: "The shear on the mill joins chain ends together into longer chains, which raises molecular weight and gives a tougher stock.",
        },
        {
          label: "b",
          text: "Mechanical shear breaks some long polyisoprene chains, so molecular weight and viscosity fall and fillers can be dispersed.",
        },
        {
          label: "c",
          text: "Frictional heat on the mill starts sulfur cross-linking early, which gives the stock enough body to hold the filler in place.",
        },
        {
          label: "d",
          text: "Working the bale converts cis-polyisoprene into the trans isomer, whose lower crystallinity makes the stock softer and easier to mix.",
        }
      ],
      answer: "b",
      why: "Mastication on a mill works the rubber mechanically so that chain scission occurs. Shorter chains mean lower molecular weight and lower viscosity, so the stock softens and fillers and chemicals can be mixed in. Cross-linking is deliberately delayed until the later curing stage.",
      distractors: {
        a: "This reverses the effect: shear cuts chains rather than joining them, and longer chains would make the stock stiffer and harder to mix, not easier.",
        c: "Cross-linking during mastication would be scorch, a processing fault; vulcanization needs curatives and is intentionally delayed until after shaping and mixing.",
        d: "Mastication is a purely mechanical scission step and does not change the cis configuration of the polyisoprene backbone into the trans isomer.",
      },
      concept: "Mastication: mechanical chain scission → lower MW and viscosity.",
      tags: ["revision"],
      misconceptions: {
        a: {
          tag: "mastication-joins-chains",
          kind: "conceptual",
        },
        c: {
          tag: "mastication-is-vulcanization",
          kind: "conceptual",
        },
        d: {
          tag: "cis-trans-isomerization-by-shear",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t11-30",
      type: "apply",
      diff: 4,
      text: "A compounder wants to cure an elastomer whose backbone is fully saturated, with no C=C double bonds, and a technician suggests the sulfur system that works well for natural rubber. Which response is scientifically sound?",
      options: [
        {
          label: "a",
          text: "Sulfur cross-links through unsaturated sites, so a saturated elastomer usually needs another system, such as a peroxide.",
        },
        {
          label: "b",
          text: "Sulfur cross-links form between chain ends, so the backbone chemistry has little influence and the same system will suit this rubber.",
        },
        {
          label: "c",
          text: "Sulfur should be dropped in favour of an accelerator on its own, because accelerators are the real cross-linking agents.",
        },
        {
          label: "d",
          text: "Peroxides and sulfur build the same kind of cross-link, so switching between them changes only the cure time of the stock.",
        }
      ],
      answer: "a",
      why: "Sulfur vulcanization of diene rubbers works through the double bonds and allylic sites in the chain. A saturated backbone lacks these, so the curative has to be matched to the elastomer, for example a peroxide, metal oxide, amine or resin system.",
      distractors: {
        b: "Sulfur does not link chain ends; it reacts at unsaturated sites along the backbone, so backbone chemistry strongly controls whether a sulfur cure is possible.",
        c: "Accelerators only speed up the sulfur reaction and need a vulcanizing agent to work; they are not cross-linkers that can replace sulfur by themselves.",
        d: "Peroxide cross-links are carbon-carbon bonds while sulfur gives mono-, di- or polysulfidic links, so the networks differ in structure and in properties.",
      },
      concept: "Curative selection is elastomer-specific.",
      tags: ["confused"],
      misconceptions: {
        b: {
          tag: "sulfur-links-chain-ends",
          kind: "conceptual",
        },
        c: {
          tag: "accelerator-as-curative",
          kind: "conceptual",
        },
        d: {
          tag: "all-crosslinks-equivalent",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t11-31",
      type: "compare",
      diff: 3,
      text: "A rubber stock begins to cross-link inside the internal mixer, before it can be shaped, although its final cure time in the press is acceptable. Which change in the compound formulation best targets this scorch problem?",
      options: [
        {
          label: "a",
          text: "Add more activator, because it delays the start of cross-linking and so lengthens the time the stock stays safely processable.",
        },
        {
          label: "b",
          text: "Add more accelerator, because faster cure chemistry lets the stock be shaped before it has time to pre-vulcanize.",
        },
        {
          label: "c",
          text: "Add a retarder, which delays the onset of cross-linking and gives a longer safe processing time before the cure begins.",
        },
        {
          label: "d",
          text: "Add more reinforcing filler, because carbon black reacts with sulfur and removes the curing agent that causes early cross-linking.",
        }
      ],
      answer: "c",
      why: "A retarder is the additive that reduces scorch by delaying premature cross-linking during mixing and shaping. Accelerators and activators work the other way, making the cure start sooner or run more efficiently, so adding them would worsen the premature cure.",
      distractors: {
        a: "An activator makes the accelerator more effective, so adding more shortens the scorch time instead of lengthening it and makes the premature cure worse.",
        b: "More accelerator shortens cure time and scorch time together, so the stock would pre-vulcanize even sooner in the mixer rather than being shaped in time.",
        d: "Reinforcing fillers change stiffness and strength but do not scavenge sulfur to prevent scorch; they are not substitutes for a retarder in the formulation.",
      },
      concept: "Accelerator = faster cure; activator = more effective accelerator; retarder = delayed scorch.",
      tags: ["revision"],
      misconceptions: {
        a: {
          tag: "activator-delays-cure",
          kind: "conceptual",
        },
        b: {
          tag: "accelerator-prevents-scorch",
          kind: "conceptual",
        },
        d: {
          tag: "filler-absorbs-curative",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t11-32",
      type: "apply",
      diff: 3,
      text: "A tyre tread compound needs high abrasion resistance and strength, while a separate low-cost rubber seal compound mainly needs a lower material cost. Which filler plan best matches the roles of fillers in rubber?",
      options: [
        {
          label: "a",
          text: "Use carbon black or silica as the reinforcing filler in the tread, and an extending filler such as calcium carbonate in the cheap seal.",
        },
        {
          label: "b",
          text: "Use calcium carbonate as the extending filler in the tread for strength, and carbon black in the cheap seal to cut its cost.",
        },
        {
          label: "c",
          text: "Use a pigment such as titanium dioxide in the tread for abrasion resistance, and leave the cheap seal compound unfilled.",
        },
        {
          label: "d",
          text: "Use no filler in either compound, because particles weaken the rubber by breaking up the elastomer network between cross-links.",
        }
      ],
      answer: "a",
      why: "Reinforcing fillers such as carbon black and silica improve strength and abrasion resistance, which a tread needs. Extending fillers such as calcium carbonate mainly lower cost and give little reinforcement, so they suit the cost-driven compound. Pigments only provide colour.",
      distractors: {
        b: "This swaps the roles: calcium carbonate is a cheap extender with little reinforcing effect, while carbon black is the costly reinforcing filler for tyres.",
        c: "Pigments give colour, not abrasion resistance, and leaving the seal unfilled raises rather than lowers cost because more of the expensive elastomer is used.",
        d: "Fillers do change rubber properties; reinforcing grades raise strength and wear resistance, and extenders reduce cost, so avoiding fillers ignores both aims.",
      },
      concept: "Reinforcing vs extending fillers.",
      tags: ["revision"],
      misconceptions: {
        b: {
          tag: "swapped-filler-roles",
          kind: "conceptual",
        },
        c: {
          tag: "pigment-as-reinforcement",
          kind: "conceptual",
        },
        d: {
          tag: "fillers-weaken-rubber",
          kind: "conceptual",
        },
      },
      qsLevel: 4,
      rev: 2,
    },
    {
      id: "t11-33",
      type: "concept",
      diff: 3,
      text: "A plant manager asks why quality control tests scorch time and cure rate on every batch, instead of simply choosing the compound that vulcanizes fastest to shorten cycle times. Which reason is correct?",
      options: [
        {
          label: "a",
          text: "A very fast cure helps because the stock cross-links fully inside the mixer, giving the most uniform filler dispersion before shaping.",
        },
        {
          label: "b",
          text: "Scorch time records how much volatile material leaves the stock on heating, which sets how much mould venting the part needs.",
        },
        {
          label: "c",
          text: "Cure rate affects mainly the appearance of the finished part, while scorch time governs the plasticity measured in the mixer.",
        },
        {
          label: "d",
          text: "The stock must stay plastic long enough to be mixed and shaped, then cure at a steady, controlled rate once in the mould.",
        }
      ],
      answer: "d",
      why: "Good processing needs uniform plasticity, a sufficiently long scorch time so the compound can be mixed, extruded and moulded, and a uniform cure rate afterwards. Maximum cure speed would risk premature cross-linking, which makes the stock hard to shape.",
      distractors: {
        a: "Cross-linking inside the mixer is scorch; a cured stock cannot be shaped, so it is a defect rather than a route to better filler dispersion.",
        b: "Scorch time is a rheometer or viscometer measure of the onset of cross-linking, not of volatile loss, so it does not determine mould venting.",
        c: "Cure rate controls how evenly and quickly the network forms, which affects properties and cycle time, and scorch time is the safety margin before cure.",
      },
      concept: "Processability before cure; controlled vulcanization after shaping.",
      tags: ["revision"],
      misconceptions: {
        a: {
          tag: "cure-in-mixer-is-good",
          kind: "conceptual",
        },
        b: {
          tag: "scorch-as-volatile-loss",
          kind: "observation",
        },
        c: {
          tag: "cure-rate-only-appearance",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      "id": "t11-34",
      "type": "concept",
      "diff": 2,
      "text": "According to the lecture, what is the central purpose of polymer processing during fabrication?",
      "options": [
        {
          "label": "a",
          "text": "To chemically modify polymer chains during processing so the finished article has a different composition from the feed."
        },
        {
          "label": "b",
          "text": "To melt and reshape the polymer while deliberately removing crystalline order from films, fibres and moulded products."
        },
        {
          "label": "c",
          "text": "To raise molecular weight during shaping while keeping chain arrangement and crystal orientation fixed."
        },
        {
          "label": "d",
          "text": "To control the spatial arrangement of chains and regulate superstructure such as crystal size, crystallinity and orientation."
        }
      ],
      "answer": "d",
      "why": "The p.174 slide describes polymer processing as structuring: it controls the spatial arrangement of molecular chains during fabrication. It identifies crystal size, crystallinity and orientation as key superstructure variables for the desired product performance.",
      "distractors": {
        "a": "The slide focuses on structuring and chain arrangement, not a required chemical transformation of every chain.",
        "b": "The source gives different desired structures for films, fibres and moulded articles rather than removing crystallinity.",
        "c": "The slide explicitly identifies crystal size, crystallinity and orientation as processing-control variables."
      },
      "concept": "Polymer processing as control of chain arrangement and superstructure",
      "tags": [
        "reviewed",
        "revision"
      ],
      "qsLevel": 2,
      "sub": "T11.3",
      "misconceptions": {
        "a": {
          "tag": "confused-processing-with-chemical-modification",
          "kind": "conceptual"
        },
        "b": {
          "tag": "misunderstood-product-specific-structure",
          "kind": "conceptual"
        },
        "c": {
          "tag": "missed-superstructure-control",
          "kind": "conceptual"
        }
      },
      "qsScore": 92
    },
    {
      "id": "t11-35",
      "type": "concept",
      "diff": 2,
      "text": "Which option correctly matches the lecture's extruder classes with their examples and typical screw specifications?",
      "options": [
        {
          "label": "a",
          "text": "Batch: single/twin/multi-screw; continuous: ram/reciprocating screw; compression ratio 20–22:1 and L/D 1.5–4:1."
        },
        {
          "label": "b",
          "text": "Batch: ram only; continuous: reciprocating-screw only; compression ratio 1:1 and L/D 4–6:1."
        },
        {
          "label": "c",
          "text": "Batch: ram and reciprocating-screw; continuous: single-, twin- and multi-screw; compression ratio 1.5–4:1 and L/D 20–22:1."
        },
        {
          "label": "d",
          "text": "Batch: multi-screw; continuous: ram and single-screw; compression ratio 20–22:1 and L/D 1.5–4:1."
        }
      ],
      "answer": "c",
      "why": "The lecture classifies ram and reciprocating-screw extruders as batch type, and single-, twin- and multi-screw extruders as continuous type. It gives a usual compression ratio of 1.5–4:1 and a usual screw L/D ratio of 20–22:1.",
      "distractors": {
        "a": "This reverses the batch and continuous examples and exchanges the compression-ratio and L/D ranges.",
        "b": "The source lists two batch examples and three continuous screw types, with different specification ranges.",
        "d": "This places the ram extruder in the continuous class and reverses the two screw specifications."
      },
      "concept": "Batch and continuous extruder classification, compression ratio and L/D",
      "tags": [
        "reviewed",
        "revision"
      ],
      "qsLevel": 2,
      "sub": "T11.3",
      "misconceptions": {
        "a": {
          "tag": "reversed-extruder-classification-and-ratios",
          "kind": "conceptual"
        },
        "b": {
          "tag": "incomplete-extruder-classification",
          "kind": "conceptual"
        },
        "d": {
          "tag": "misplaced-ram-extruder-and-specifications",
          "kind": "conceptual"
        }
      },
      "qsScore": 93
    },
    {
      "id": "t11-36",
      "type": "concept",
      "diff": 2,
      "text": "Which set reproduces the screw designs and heating methods listed in the lecture?",
      "options": [
        {
          "label": "a",
          "text": "Screws: general-purpose, PVC, nylon, two-stage/vented and segmented; heating: electric, fluid and steam, with induction, cast-in and band heaters under electric."
        },
        {
          "label": "b",
          "text": "Screws: ram, hydraulic, plunger and reciprocating; heating: infrared, microwave and friction, with ceramic and oil heaters under steam."
        },
        {
          "label": "c",
          "text": "Screws: general-purpose and PVC; heating: electric and steam, with induction and cast-in heaters listed under fluid."
        },
        {
          "label": "d",
          "text": "Screws: single-flight, twin-flight and multi-flight designs; heating: gas, water and oil, with mica and ceramic listed as screw materials."
        }
      ],
      "answer": "a",
      "why": "The p.183 slide lists general-purpose, PVC, nylon, two-stage/vented and segmented screws. Page 184 lists electric, fluid and steam heating; electric heating includes induction, cast-in and band heaters, with mica- and ceramic-insulated band types. Electric heating is described as common for accuracy, reliability and ease of connection.",
      "distractors": {
        "b": "The listed screw designs are not the ram/plunger machine types, and the heating categories differ from the source.",
        "c": "The lecture includes nylon, two-stage/vented and segmented screw designs and places the named heaters under electric heating.",
        "d": "The source lists specific screw designs and heating methods rather than the flight and gas categories in this option."
      },
      "concept": "Extruder screw designs and the lecture's heating-method classification",
      "tags": [
        "reviewed",
        "revision"
      ],
      "qsLevel": 2,
      "sub": "T11.3",
      "misconceptions": {
        "b": {
          "tag": "confused-screw-designs-with-machine-types",
          "kind": "conceptual"
        },
        "c": {
          "tag": "omitted-screw-types-and-misplaced-heaters",
          "kind": "conceptual"
        },
        "d": {
          "tag": "substituted-unlisted-screw-and-heating-types",
          "kind": "conceptual"
        }
      },
      "qsScore": 92
    },
    {
      "id": "t11-37",
      "type": "concept",
      "diff": 3,
      "text": "Which comparison matches the lecture's co-rotating and counter-rotating twin-screw descriptions?",
      "options": [
        {
          "label": "a",
          "text": "Co-rotating screws have more stagnation and lower shear; counter-rotating screws give better mixing and are preferred for most thermoplastics."
        },
        {
          "label": "b",
          "text": "Co-rotating screws provide more self-wiping, less stagnation and better mixing; counter-rotating screws are preferred for PVC and have lower shear."
        },
        {
          "label": "c",
          "text": "Co-rotating screws are preferred for PVC because they have lower shear; counter-rotating screws provide greater self-wiping and mixing."
        },
        {
          "label": "d",
          "text": "Both arrangements have identical wiping and mixing behaviour, with their use determined only by screw diameter."
        }
      ],
      "answer": "b",
      "why": "The comparison table states that co-rotating screws provide more complete self-wiping, less material stagnation, better mixing and greater total shear. The lecture says co-rotating screws are used for compounding thermoplastics except PVC, while counter-rotating screws are preferred for PVC.",
      "distractors": {
        "a": "This reverses the source's comparison of stagnation, shear and mixing between the two arrangements.",
        "c": "This assigns the PVC preference and lower-shear description to the wrong screw arrangement.",
        "d": "The source lists distinct wiping, stagnation, mixing and shear behaviour for the two arrangements."
      },
      "concept": "Co-rotating versus counter-rotating twin-screw behaviour and use",
      "tags": [
        "reviewed",
        "revision"
      ],
      "qsLevel": 3,
      "sub": "T11.3",
      "misconceptions": {
        "a": {
          "tag": "reversed-twin-screw-behaviour",
          "kind": "conceptual"
        },
        "c": {
          "tag": "swapped-pvc-and-shear-assignments",
          "kind": "conceptual"
        },
        "d": {
          "tag": "missed-arrangement-dependent-behaviour",
          "kind": "conceptual"
        }
      },
      "qsScore": 93
    },
    {
      "id": "t11-38",
      "type": "match",
      "diff": 2,
      "text": "Match each extrusion product with a material family listed for it in the lecture's applications table.",
      "tableRows": [
        [
          "1",
          "Pipe / tube",
          "",
          "(i) HDPE, LDPE, LLDPE and PVC"
        ],
        [
          "2",
          "Monofilament",
          "",
          "(ii) PP and nylon"
        ],
        [
          "3",
          "Primary wire insulation",
          "",
          "(iii) LDPE and PVC"
        ],
        [
          "4",
          "Door / window profile",
          "",
          "(iv) PVC"
        ]
      ],
      "options": [
        {
          "label": "a",
          "text": "1–ii, 2–iv, 3–i, 4–iii"
        },
        {
          "label": "b",
          "text": "1–i, 2–ii, 3–iii, 4–iv"
        },
        {
          "label": "c",
          "text": "1–iii, 2–i, 3–iv, 4–ii"
        },
        {
          "label": "d",
          "text": "1–i, 2–iv, 3–ii, 4–iii"
        }
      ],
      "answer": "b",
      "why": "The p.192 table lists pipe/tube materials as HDPE, LDPE, LLDPE and PVC; monofilaments as PP and nylon; primary wire insulation as LDPE and PVC; and profiles such as doors and windows as PVC.",
      "distractors": {
        "a": "This assigns the pipe/tube family to the monofilament materials and misplaces the other applications.",
        "c": "This assigns PVC profile material to pipe/tube and places the pipe materials under wire coating.",
        "d": "This swaps the monofilament and wire-coating examples and misassigns the profile material."
      },
      "concept": "Extrusion product-to-material mappings from the lecture applications table",
      "tags": [
        "reviewed",
        "revision"
      ],
      "qsLevel": 2,
      "sub": "T11.3",
      "misconceptions": {
        "a": {
          "tag": "swapped-pipe-and-monofilament-materials",
          "kind": "observation"
        },
        "c": {
          "tag": "misassigned-profile-and-wire-materials",
          "kind": "observation"
        },
        "d": {
          "tag": "swapped-monofilament-and-wire-coating",
          "kind": "observation"
        }
      },
      "qsScore": 92
    },
    {
      "id": "t11-39",
      "type": "concept",
      "diff": 2,
      "text": "Which description distinguishes blown-film extrusion from the blow-moulding process shown in the lecture?",
      "options": [
        {
          "label": "a",
          "text": "Blown-film extrusion uses a closed mould and compressed air to expand a parison into a hollow bottle-shaped cavity."
        },
        {
          "label": "b",
          "text": "Blow moulding forms a continuous flat sheet by passing a polymer melt through a slit die and cooling rolls."
        },
        {
          "label": "c",
          "text": "Both processes use the same die and take-off arrangement, with product geometry set during a later pelletizing stage."
        },
        {
          "label": "d",
          "text": "Blown film forms an air-supported tube through a tubing die and take-off rolls; blow moulding expands polymer into a mould with compressed air."
        }
      ],
      "answer": "d",
      "why": "The p.194 diagram shows blown-film extrusion with a tubing die, air bubble, guide rolls and pinch rolls, producing film, sheet or bags. The p.195 blow-moulding slide shows compressed air spreading the polymer into a mould.",
      "distractors": {
        "a": "This describes the mould expansion principle of blow moulding rather than the blown-film line.",
        "b": "This describes a sheet-forming route and omits the air-supported tube shown in blown-film extrusion.",
        "c": "The source diagrams show different process arrangements and distinguish film take-off from mould expansion."
      },
      "concept": "Blown-film extrusion line versus compressed-air blow moulding",
      "tags": [
        "reviewed",
        "revision"
      ],
      "qsLevel": 2,
      "sub": "T11.3",
      "misconceptions": {
        "a": {
          "tag": "confused-blown-film-with-blow-moulding",
          "kind": "conceptual"
        },
        "b": {
          "tag": "confused-blown-film-with-cast-sheet",
          "kind": "conceptual"
        },
        "c": {
          "tag": "collapsed-distinct-processing-lines",
          "kind": "conceptual"
        }
      },
      "qsScore": 93
    },
    {
      "id": "t11-40",
      "type": "sequence",
      "diff": 2,
      "text": "Which sequence matches the compression-moulding description in the lecture?",
      "options": [
        {
          "label": "a",
          "text": "Melt pellets in an extruder → force the melt through a die → inflate the extrudate with compressed air → cool the film."
        },
        {
          "label": "b",
          "text": "Feed polymer into a hopper → melt it in a heated barrel → inject through a nozzle → cool it in a closed cavity."
        },
        {
          "label": "c",
          "text": "Place polymer and additives in the mould cavity → heat the mould and apply pressure → let the material conform and remove flash; thermoplastics are heated before moulding, while thermoset moulds are heated during moulding."
        },
        {
          "label": "d",
          "text": "Place a parison between open halves → clamp the mould → introduce compressed air → remove the hollow article after cooling."
        }
      ],
      "answer": "c",
      "why": "The lecture places polymer and additives directly in the mould cavity, heats the mould and applies pressure until the material conforms to the cavity; excess flash may then be removed. It distinguishes heating plastic before moulding for thermoplastics from heating the mould during moulding for thermosets.",
      "distractors": {
        "a": "This is an extrusion and blown-film sequence rather than the compression-moulding route.",
        "b": "This describes injection moulding through a barrel and nozzle, not direct placement in the mould cavity.",
        "d": "This describes blow moulding with a parison and compressed air rather than compression moulding."
      },
      "concept": "Compression-moulding sequence, flash removal and thermoplastic/thermoset heating distinction",
      "tags": [
        "reviewed",
        "revision"
      ],
      "qsLevel": 2,
      "sub": "T11.4",
      "misconceptions": {
        "a": {
          "tag": "confused-with-extrusion-and-film-blowing",
          "kind": "conceptual"
        },
        "b": {
          "tag": "confused-with-injection-moulding",
          "kind": "conceptual"
        },
        "d": {
          "tag": "confused-with-blow-moulding",
          "kind": "conceptual"
        }
      },
      "qsScore": 92
    },
    {
      "id": "t11-41",
      "type": "concept",
      "diff": 2,
      "text": "Which statement correctly combines the injection-moulding machine arrangements and mould-feed features shown in the lecture?",
      "options": [
        {
          "label": "a",
          "text": "The lecture shows a ram extruder and a two-roll mill; the feed system uses a die and a cooling bath without a mould cavity."
        },
        {
          "label": "b",
          "text": "The lecture shows only a reciprocating screw arrangement; sprues and runners are parts of the external two-roll mill."
        },
        {
          "label": "c",
          "text": "The lecture shows a plunger arrangement and a reciprocating rotating screw; the moulded part diagram labels sprues, runners and gates."
        },
        {
          "label": "d",
          "text": "The lecture shows a compression plunger and a blow-moulding air nozzle; gates are the vents used to cool the mould."
        }
      ],
      "answer": "c",
      "why": "Pages 199–200 describe a plunger-based injection arrangement and a reciprocating rotating screw arrangement. The typical moulded part diagram also labels sprues, runners and gates, with multiple parts produced from one shot.",
      "distractors": {
        "a": "A two-roll mill and extrusion die are not the two injection-machine arrangements shown on the source slide.",
        "b": "The source explicitly shows both a plunger and a reciprocating rotating screw arrangement.",
        "d": "This combines components from compression and blow moulding with the injection mould's feed system."
      },
      "concept": "Injection-moulding machine arrangements and sprue/runner/gate features",
      "tags": [
        "reviewed",
        "revision"
      ],
      "qsLevel": 2,
      "sub": "T11.3",
      "misconceptions": {
        "a": {
          "tag": "confused-injection-with-milling-and-extrusion",
          "kind": "conceptual"
        },
        "b": {
          "tag": "omitted-plunger-arrangement",
          "kind": "observation"
        },
        "d": {
          "tag": "mixed-moulding-process-components",
          "kind": "conceptual"
        }
      },
      "qsScore": 92
    },
    {
      "id": "t11-42",
      "type": "match",
      "diff": 3,
      "text": "Match each extrusion phenomenon with the description given in the lecture.",
      "tableRows": [
        [
          "1",
          "Extrudate swell",
          "",
          "(i) surface roughening caused by tensile stress and rupture at the die exit"
        ],
        [
          "2",
          "Shark skin",
          "",
          "(ii) cross-sectional expansion and axial contraction as the melt relaxes"
        ],
        [
          "3",
          "Bambooing",
          "",
          "(iii) more severe snap-back when pressure is excessive or die temperature drops"
        ]
      ],
      "options": [
        {
          "label": "a",
          "text": "1–ii, 2–i, 3–iii"
        },
        {
          "label": "b",
          "text": "1–i, 2–iii, 3–ii"
        },
        {
          "label": "c",
          "text": "1–iii, 2–ii, 3–i"
        },
        {
          "label": "d",
          "text": "1–i, 2–ii, 3–iii"
        }
      ],
      "answer": "a",
      "why": "Extrudate swell is cross-sectional expansion with contraction in the extrusion direction as constrained molecules relax; the slide defines the ratio as outer extrudate diameter divided by die-exit diameter. Shark skin is surface rupture from tensile stress at the die exit, while bambooing is a more intensive snap-back under conditions such as excessive pressure or reduced die temperature.",
      "distractors": {
        "b": "This assigns the swell ratio to shark skin and reverses the source descriptions of surface rupture and snap-back.",
        "c": "This assigns the bambooing description to swell and the swell definition to shark skin.",
        "d": "This assigns the swell definition to shark skin and misplaces the bambooing condition."
      },
      "concept": "Extrudate swell, shark-skin surface rupture and bambooing effect",
      "tags": [
        "reviewed",
        "revision"
      ],
      "qsLevel": 3,
      "sub": "T11.7",
      "misconceptions": {
        "b": {
          "tag": "swapped-swell-and-surface-rupture",
          "kind": "conceptual"
        },
        "c": {
          "tag": "misassigned-bambooing-and-swell",
          "kind": "conceptual"
        },
        "d": {
          "tag": "confused-swell-ratio-with-shark-skin",
          "kind": "conceptual"
        }
      },
      "qsScore": 93
    },
    {
      "id": "t11-43",
      "type": "sequence",
      "diff": 3,
      "text": "Which order best matches the lecture's two-roll mill mixing procedure after the elastomer is banded on the front roll?",
      "options": [
        {
          "label": "a",
          "text": "Add curatives first → remove the rolling bank → add fillers rapidly at the centre → finish with a single pass through the nip."
        },
        {
          "label": "b",
          "text": "Pelletize the elastomer → melt it in a barrel → pass it through a screen pack → add curatives after extrusion."
        },
        {
          "label": "c",
          "text": "Add fillers before the elastomer is banded → keep the bank absent → add plasticizer after curing → cool the batch in a mould."
        },
        {
          "label": "d",
          "text": "Maintain a rolling bank during ingredient incorporation → cross-cut for dispersion → add fillers gradually with repeated cutting/folding → pig-roll and cross-blend → add curatives late, preferably on cold rolls → refine."
        }
      ],
      "answer": "d",
      "why": "The p.205 procedure bands elastomer on the front roll, maintains a rolling bank, incorporates dry ingredients, cross-cuts, adds fillers slowly while cutting strips and feeding them back, then pig-rolls and cross-blends. Vulcanizing agents are added late, preferably on cold rolls, before final refinement.",
      "distractors": {
        "a": "The source adds vulcanizing agents late and uses repeated cutting and folding rather than a single final pass.",
        "b": "This is an extrusion/pelletizing route and does not describe the external two-roll mill mixing sequence.",
        "c": "The lecture maintains a rolling bank and adds curatives near the end rather than before compounding."
      },
      "concept": "Two-roll mill mixing order, rolling bank, cutting/folding and late curative addition",
      "tags": [
        "reviewed",
        "revision"
      ],
      "qsLevel": 3,
      "sub": "T11.6",
      "misconceptions": {
        "a": {
          "tag": "curatives-added-too-early",
          "kind": "conceptual"
        },
        "b": {
          "tag": "confused-with-extrusion-processing",
          "kind": "conceptual"
        },
        "c": {
          "tag": "reversed-mill-mixing-sequence",
          "kind": "conceptual"
        }
      },
      "qsScore": 92
    },
    {
      "id": "t11-44",
      "type": "match",
      "diff": 3,
      "text": "Match the four Tokita–White mill-processibility regions with the rubber behaviour described in the lecture.",
      "tableRows": [
        [
          "1",
          "Region 1",
          "",
          "(i) breaks into pieces and falls underneath the rolls"
        ],
        [
          "2",
          "Region 2",
          "",
          "(ii) forms an elastic band that squeezes the roll"
        ],
        [
          "3",
          "Region 3",
          "",
          "(iii) sags and tears, losing elastic tension"
        ],
        [
          "4",
          "Region 4",
          "",
          "(iv) develops tack and forms a band without elastic tension"
        ]
      ],
      "options": [
        {
          "label": "a",
          "text": "1–ii, 2–i, 3–iv, 4–iii"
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
          "text": "1–i, 2–ii, 3–iii, 4–iv"
        }
      ],
      "answer": "d",
      "why": "The p.206 slide describes region 1 as a charged piece breaking into pieces and falling underneath; region 2 as soft enough to form an elastic band; region 3 as softer material that sags and tears and loses elastic tension; and region 4 as tacky material forming a band without elastic tension.",
      "distractors": {
        "a": "This swaps the first two regions and assigns the tacky state to the wrong region.",
        "b": "This assigns the first region to tacky banding and misplaces the final region's behaviour.",
        "c": "This assigns region 1 to the correct behaviour but reverses the descriptions of regions 2 and 3."
      },
      "concept": "Tokita–White four regions of rubber mill processibility",
      "tags": [
        "reviewed",
        "revision"
      ],
      "qsLevel": 3,
      "sub": "T11.6",
      "misconceptions": {
        "a": {
          "tag": "swapped-regions-one-and-two",
          "kind": "observation"
        },
        "b": {
          "tag": "misplaced-tacky-band-region",
          "kind": "observation"
        },
        "c": {
          "tag": "swapped-elastic-band-and-sagging-regions",
          "kind": "observation"
        }
      },
      "qsScore": 93
    },
    {
      "id": "t11-45",
      "type": "graph",
      "diff": 3,
      "text": "On the lecture's ODR cure-characteristics curve, which interpretation correctly distinguishes marching, plateau and reversion?",
      "options": [
        {
          "label": "a",
          "text": "Marching is a continuing torque rise; plateau is a near-steady torque region; reversion is a later decrease in torque after the maximum."
        },
        {
          "label": "b",
          "text": "Marching is the initial scorch delay; plateau is the rapid torque rise; reversion is the first minimum-viscosity point."
        },
        {
          "label": "c",
          "text": "Marching is a falling torque after cure; plateau is the initial delay; reversion is a constant torque before vulcanization."
        },
        {
          "label": "d",
          "text": "Marching, plateau and reversion all describe the same constant-torque condition after the cure rise."
        }
      ],
      "answer": "a",
      "why": "The p.162 ODR figure labels a continuing torque increase as marching, a near-steady region as plateau, and a later decline as reversion. The same slide identifies scorch time and minimum and maximum torque on the cure-characteristics curve.",
      "distractors": {
        "b": "This assigns the initial scorch period and torque minimum to the wrong curve labels.",
        "c": "This reverses the time order of the cure rise, plateau and reversion portions.",
        "d": "The source figure distinguishes three different torque-time behaviours rather than one shared condition."
      },
      "concept": "ODR torque-time curve: marching, plateau, reversion and scorch",
      "tags": [
        "reviewed",
        "revision"
      ],
      "qsLevel": 3,
      "sub": "T11.6",
      "misconceptions": {
        "b": {
          "tag": "confused-scorch-with-marching",
          "kind": "observation"
        },
        "c": {
          "tag": "reversed-cure-curve-sequence",
          "kind": "observation"
        },
        "d": {
          "tag": "collapsed-distinct-odr-regions",
          "kind": "observation"
        }
      },
      "qsScore": 94
    },
    {
      "id": "t11-46",
      "type": "match",
      "diff": 3,
      "text": "Match each petroleum-oil plasticizer type with the elastomer families described as incompatible in the lecture.",
      "tableRows": [
        [
          "1",
          "Aromatic oil",
          "",
          "(i) SBR, butadiene, NBR and CR"
        ],
        [
          "2",
          "Paraffinic oil",
          "",
          "(ii) NR, isoprene, IIR and EPDM"
        ]
      ],
      "options": [
        {
          "label": "a",
          "text": "1–i, 2–ii"
        },
        {
          "label": "b",
          "text": "1–ii, 2–i"
        },
        {
          "label": "c",
          "text": "1–i, 2–i"
        },
        {
          "label": "d",
          "text": "1–ii, 2–ii"
        }
      ],
      "answer": "b",
      "why": "The lecture lists compatibility, efficiency and cost as the important plasticizer-selection criteria. It states that aromatic oil is not compatible with NR, isoprene, IIR and EPDM, while paraffinic oil is not compatible with SBR, butadiene, NBR and CR.",
      "distractors": {
        "a": "This assigns the paraffinic-oil incompatibility list to aromatic oil and reverses the source examples.",
        "c": "This assigns the same elastomer family to both oil types, contrary to the two separate lists.",
        "d": "This reverses both source compatibility examples for aromatic and paraffinic plasticizer oils."
      },
      "concept": "Aromatic and paraffinic oil compatibility examples for rubber plasticizer selection",
      "tags": [
        "reviewed",
        "revision"
      ],
      "qsLevel": 3,
      "sub": "T11.6",
      "misconceptions": {
        "a": {
          "tag": "swapped-aromatic-and-paraffinic-compatibility",
          "kind": "conceptual"
        },
        "c": {
          "tag": "collapsed-distinct-oil-compatibility-lists",
          "kind": "conceptual"
        },
        "d": {
          "tag": "reversed-plasticizer-compatibility",
          "kind": "conceptual"
        }
      },
      "qsScore": 93
    },
  ],
};

export default T11;
