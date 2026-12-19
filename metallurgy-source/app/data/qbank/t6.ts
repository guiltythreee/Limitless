import type { TopicSource } from "../../mt203/types";

/**
 * MT203 — Topic 6: Thermal Transitions (Tg, Tm, HDT)
 * Source: Module 3 §3 + Module 2 §5. 23 questions.
 */
const T6: TopicSource = {
  id: "t6",
  module: "m1",
  title: "Thermal Transitions: Tg, Tm & HDT",
  subtitle: "Topic 6 · why amorphous and crystalline regions soften differently",
  subs: [
    { id: "T6.1", title: "Tg: the glass transition" },
    { id: "T6.2", title: "Tm: first-order melting" },
    { id: "T6.3", title: "Factors affecting Tg and Tm" },
    { id: "T6.4", title: "HDT, Vicat and the service window" },
    { id: "T6.5", title: "Copolymers, plasticizers, Fox & Fox–Flory" },
    { id: "T6.6", title: "Thermal-transition measurement and DMA" },
    { id: "T6.7", title: "Free-volume theory" },
  ],
  questions: [
    {
      id: "t6-01",
      type: "recall",
      diff: 1,
      text: "The glass-transition temperature Tg is the temperature at which:",
      options: [
        { label: "a", text: "Amorphous regions change from glassy and brittle to rubbery or leathery as segmental motion becomes possible." },
        { label: "b", text: "The backbone decomposes and releases volatile fragments, creating the mechanical change that defines Tg." },
        { label: "c", text: "Covalent cross-links first form in amorphous regions, making the polymer brittle before the glass transition." },
        { label: "d", text: "Crystalline regions melt and lose long-range order at the temperature that defines the glass transition." }
      ],
      answer: "a",
      why: "**Tg** marks the temperature range in which cooperative segmental motion becomes accessible in the amorphous phase: below Tg the material is glassy; above Tg it becomes rubbery or leathery. It produces a heat-capacity step rather than the latent-heat peak associated with melting.",
      distractors: {
        d: "Crystalline regions melt at **Tm**, which is always higher than Tg.",
      },
      tags: ["revision"],
    },
    {
      id: "t6-02",
      type: "compare",
      diff: 2,
      text: "Which statement correctly contrasts Tg and Tm?",
      options: [
        { label: "a", text: "Both Tg and Tm release latent heat because each marks a first-order change in the polymer's crystal structure." },
        { label: "b", text: "Tm is first-order with latent heat as crystals melt; Tg is a rate-dependent transition in amorphous regions." },
        { label: "c", text: "Tg is first-order melting of amorphous regions, whereas Tm is a second-order change in chain mobility." },
        { label: "d", text: "Tg occurs only in semicrystalline polymers because the crystalline fraction drives the glass transition." }
      ],
      answer: "b",
      why: "Melting is a first-order transition of crystalline regions and involves latent heat. The glass transition is a rate-dependent change in segmental mobility of the amorphous phase, commonly observed as a step in heat capacity rather than a latent-heat peak. A polymer can show Tg whether it is fully amorphous or semi-crystalline, because semi-crystalline polymers also contain an amorphous fraction.",
      distractors: {
        a: "Tg shows a step in heat capacity, not an endotherm.",
      },
      concept: "Tm: endotherm · Tg: Cp step",
      tags: ["confused"],
    },
    {
      id: "t6-03",
      type: "concept",
      diff: 3,
      text: "Which change would raise a polymer's Tg?",
      options: [
        { label: "a", text: "Adding a plasticizer raises Tg by shielding chain segments and reducing intermolecular separation." },
        { label: "b", text: "Lower molecular weight usually raises Tg because shorter chains have fewer ends and pack more efficiently." },
        { label: "c", text: "Bulky side groups or stronger intermolecular attractions restrict segmental motion, raising Tg." },
        { label: "d", text: "Increasing free volume raises Tg by making each local segment require more thermal energy to move." }
      ],
      answer: "c",
      why: "Anything that **restricts segmental motion** raises Tg: bulky/stiff backbones, polar groups, H-bonding, cross-linking and higher MW. Plasticizers and free volume *lower* Tg.",
      concept: "Tg ↑ with chain stiffness, forces, cross-linking, MW",
      tags: ["revision"],
    },
    {
      id: "t6-04",
      type: "numerical",
      diff: 3,
      text: "Use the Fox equation to estimate the glass transition temperature of a fully miscible blend containing 70 wt% polymer A (Tg = 60 °C) and 30 wt% polymer B (Tg = 160 °C). Convert temperatures to kelvin using 273.15 and give your answer to the nearest whole °C.",
      options: [
        {
          label: "a",
          text: "124 °C",
        },
        {
          label: "b",
          text: "85 °C",
        },
        {
          label: "c",
          text: "110 °C",
        },
        {
          label: "d",
          text: "90 °C",
        }
      ],
      answer: "b",
      why: "Fox: $1/T_g = 0.7/333.15 + 0.3/433.15 = 2.794\\times10^{-3}$ K⁻¹, so $T_g = 358$ K, which is 85 °C. The harmonic form always lies below the weight-averaged value of 90 °C, so Tg sits closer to the lower-Tg component.",
      distractors: {
        a: "124 °C comes from swapping the weight fractions, so polymer B is treated as the 70 wt% component and the Fox result is pulled toward its higher Tg.",
        c: "110 °C is the plain mean of the two Tgs, which ignores the 70/30 composition and treats the blend as if it were 50/50.",
        d: "90 °C is the weight-averaged arithmetic mean $0.7(60)+0.3(160)$; the Fox equation is harmonic in kelvin, so its result is slightly lower than this.",
      },
      concept: "$1/T_g = \\sum w_i/T_{gi}$ (Fox)",
      tags: ["numeric", "formula"],
      misconceptions: {
        a: {
          tag: "swapped-weight-fractions",
          kind: "mathematical",
        },
        c: {
          tag: "unweighted-mean-of-tgs",
          kind: "mathematical",
        },
        d: {
          tag: "linear-mixing-instead-of-fox",
          kind: "mathematical",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t6-05",
      type: "numerical",
      diff: 4,
      text: "By the Fox–Flory relation $T_g = T_g^\\infty - K/M_n$, with $T_g^\\infty = 373$ K and $K = 1.0\\times10^{5}$ K·g/mol, find Tg for $M_n = 10{,}000$ g/mol.",
      options: [
        { label: "a", text: "87 °C" },
        { label: "b", text: "100 °C" },
        { label: "c", text: "98 °C" },
        { label: "d", text: "90 °C" }
      ],
      answer: "d",
      why: "$T_g = 373 - \\dfrac{1.0\\times10^5}{10{,}000} = 373 - 10 = 363$ K $= \\mathbf{90}$ °C.",
      distractors: {
        b: "100 °C is the $\\infty$-MW limit; finite chains always have a lower Tg.",
        c: "98 °C corresponds to $M_n = 50{,}000$.",
      },
      concept: "$T_g = T_g^\\infty - K/M_n$ (free volume from chain ends)",
      tags: ["numeric", "formula"],
    },
    {
      id: "t6-06",
      type: "recall",
      diff: 1,
      text: "Which polymer has the lowest Tg?",
      options: [
        { label: "a", text: "Polyethylene (~ −120 °C)" },
        { label: "b", text: "Poly(methyl methacrylate) (~105 °C)" },
        { label: "c", text: "Poly(vinyl chloride) (~80 °C)" },
        { label: "d", text: "Polystyrene (~100 °C)" }
      ],
      answer: "a",
      why: "**Polyethylene** has the most flexible backbone (no side groups, only C–C and C–H) → Tg ≈ −120 °C. Bulky side groups (phenyl, methyl, Cl) raise Tg.",
      tags: ["revision"],
    },
    {
      id: "t6-07",
      type: "concept",
      diff: 2,
      text: "How does a plasticizer lower a polymer's Tg?",
      options: [
        { label: "a", text: "Small molecules separate chains and add free volume, allowing segmental motion to occur at a lower temperature." },
        { label: "b", text: "It increases crystallinity, which loosens chain packing and reduces intermolecular constraints in the amorphous phase." },
        { label: "c", text: "It adds covalent cross-links between chains, increasing mobility and lowering the glass-transition temperature." },
        { label: "d", text: "It raises the melting point, which prevents segmental motion but leaves the material flexible at room temperature." }
      ],
      answer: "a",
      why: "Plasticizer molecules **shield inter-chain attractions and add free volume**, so segments move at lower temperature → Tg and HDT fall and flexibility rises (the PVC ↔ plasticized-PVC contrast).",
      distractors: {
        b: "Plasticizers usually *lower* crystallinity too.",
      },
      concept: "free volume ↑ → Tg ↓",
      tags: ["revision"],
    },
    {
      id: "t6-08",
      type: "match",
      diff: 2,
      text: "In dynamic mechanical analysis, match each quantity with its meaning.",
      tableRows: [
        ["1", "E′ (storage modulus)", "", "(i) elastic energy stored, in phase"],
        ["2", "E″ (loss modulus)", "", "(ii) energy dissipated as heat, out of phase"],
        ["3", "tan δ", "", "(iii) E″/E′, damping; peaks at Tg"],
        ["4", "Tg from DMA", "", "(iv) temperature of the tan-δ peak"],
      ],
      options: [
        { label: "a", text: "1-ii, 2-i, 3-iv, 4-iii" },
        { label: "b", text: "1-i, 2-ii, 3-iv, 4-iii" },
        { label: "c", text: "1-iii, 2-iv, 3-i, 4-ii" },
        { label: "d", text: "1-i, 2-ii, 3-iii, 4-iv" }
      ],
      answer: "d",
      why: "E′ is the in-phase storage modulus; E″ is the out-of-phase loss modulus; and $\\tan\\delta=E''/E'$ is a damping measure. In this question, Tg is defined operationally by the tan-δ maximum. DMA transition temperatures can differ when Tg is instead taken from the E′ onset or E″ peak, so the chosen criterion must be stated.",
      distractors: {
        a: "This swaps storage and loss moduli and also assigns tan δ and Tg to the wrong quantities.",
        b: "The first two matches are correct, but tan δ is E″/E′ and Tg here is the tan-δ peak.",
        c: "This assigns the damping ratio to E′ and the tan-δ peak to E″, so the quantities are mismatched.",
      },
      tags: ["revision"],
    },
    {
      id: "t6-09",
      type: "graph",
      diff: 3,
      text: "A DSC heating scan of a semi-crystalline polymer shows a step in the baseline at 75 °C, a small exothermic peak at 130 °C and a large endothermic peak at 255 °C. Which assignment of these events is correct?",
      options: [
        {
          label: "a",
          text: "Melting at 75 °C, glass transition at 130 °C, decomposition at 255 °C",
        },
        {
          label: "b",
          text: "Glass transition at 75 °C, cold crystallization at 130 °C, melting at 255 °C",
        },
        {
          label: "c",
          text: "Glass transition at 75 °C, melting of small crystals at 130 °C, degradation at 255 °C",
        },
        {
          label: "d",
          text: "Enthalpy relaxation at 75 °C, melting at 130 °C, cold crystallization at 255 °C",
        }
      ],
      answer: "b",
      why: "A step in heat flow is the glass transition, where heat capacity jumps. An exotherm on heating means chains that gained mobility above Tg are crystallizing (cold crystallization). The large endotherm is melting of crystals.",
      concept: "read DSC: step = Tg · exo = crystallization · endo = Tm",
      tags: ["confused"],
      distractors: {
        a: "Reverses the first two events and calls the endotherm decomposition; melting is an endothermic peak, not a step, and a baseline step is a heat-capacity change at Tg.",
        c: "Reads the exotherm at 130 °C as melting, but melting absorbs heat, so an exotherm must be crystallization; the large endotherm at 255 °C is melting, not degradation.",
        d: "Swaps the exothermic and endothermic peaks: crystallization releases heat (exotherm) while melting absorbs it (endotherm), so 130 °C cannot be melting.",
      },
      misconceptions: {
        a: {
          tag: "step-read-as-melting",
          kind: "observation",
        },
        c: {
          tag: "exotherm-read-as-melting",
          kind: "observation",
        },
        d: {
          tag: "exo-endo-swapped",
          kind: "observation",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t6-10",
      type: "statement",
      diff: 2,
      text: "Which of the following statements about factors that affect the glass transition temperature Tg are correct?",
      statements: [
        {
          num: 1,
          text: "Adding a plasticizer raises Tg because the small molecules stiffen the chains.",
        },
        {
          num: 2,
          text: "Raising the number-average molecular weight of a short-chain polymer lowers Tg, because longer chains carry extra free volume.",
        },
        {
          num: 3,
          text: "Cross-linking lowers Tg, because the junction points add free volume to the network.",
        },
        {
          num: 4,
          text: "Replacing a methyl ester group by a longer flexible n-alkyl ester group, as in PMMA to poly(n-butyl methacrylate), lowers Tg.",
        }
      ],
      options: [
        {
          label: "a",
          text: "1 and 3 only",
        },
        {
          label: "b",
          text: "4 only",
        },
        {
          label: "c",
          text: "2 and 4 only",
        },
        {
          label: "d",
          text: "1, 2, 3 and 4",
        }
      ],
      answer: "b",
      why: "Only statement 4 is correct: longer flexible side chains act as internal plasticizer and free volume, lowering Tg (PMMA about 105 °C, PnBMA about 20 °C). Plasticizers actually lower Tg, higher molecular weight raises Tg by removing chain-end free volume, and cross-linking raises Tg by restricting segmental motion.",
      distractors: {
        a: "Accepts statements 1 and 3, which both reverse the real effects: plasticizers lower Tg, and cross-linking restricts motion and raises Tg, so both are false.",
        c: "Accepts false statement 2 along with true statement 4; chain ends add free volume, so removing them by raising molecular weight raises Tg rather than lowering it.",
        d: "Accepts all four statements, including three that reverse real trends: plasticizer, molecular weight and cross-linking effects on Tg are each described backwards.",
      },
      tags: ["confused"],
      misconceptions: {
        a: {
          tag: "plasticizer-and-crosslink-effects-reversed",
          kind: "conceptual",
        },
        c: {
          tag: "chain-ends-lower-tg-reversed",
          kind: "conceptual",
        },
        d: {
          tag: "all-tg-trends-reversed",
          kind: "conceptual",
        },
      },
      qsLevel: 4,
      rev: 2,
    },
    {
      id: "t6-11",
      type: "assertreason",
      diff: 3,
      assertion: "Cross-linking raises the glass-transition temperature of a polymer.",
      reason: "Covalent cross-links tie chains together and restrict the segmental motion that the glass transition requires.",
      options: [
        { label: "a", text: "A is true, R is false" },
        { label: "b", text: "Both A and R are true, and R is the correct explanation of A" },
        { label: "c", text: "A is false, R is true" },
        { label: "d", text: "Both A and R are true, but R is NOT the correct explanation of A" }
      ],
      answer: "b",
      why: "Cross-links reduce the number of conformations and **restrict segmental mobility**, so a higher temperature is needed to mobilize the chains — the direct cause of the Tg rise.",
      concept: "cross-link density ↑ → Tg ↑",
      tags: ["revision"],
    },
    {
      id: "t6-12",
      type: "apply",
      diff: 3,
      text: "A part must remain dimensionally stable under load at 90 °C. Which is the safest choice?",
      options: [
        { label: "a", text: "Choose a glass-fibre-reinforced semicrystalline grade with an HDT comfortably above 90 °C and low creep." },
        { label: "b", text: "Use plasticized PVC because plasticizer raises Tg and increases stiffness when the part is loaded above room temperature." },
        { label: "c", text: "Use atactic polystyrene because its Tg near 100 °C guarantees toughness and dimensional stability under load." },
        { label: "d", text: "Use unplasticized PVC because a Tg near 80 °C means it remains stiff and stable at a 90 °C service temperature." }
      ],
      answer: "a",
      why: "Selection should be based on the grade's heat-deflection temperature and long-term creep at the actual stress, not Tg alone. In a reinforced semi-crystalline grade, fibres and crystalline regions can help carry load above Tg, but the amorphous phase still softens and creep must be checked. Unplasticized PVC with Tg near 80 °C is above Tg at 90 °C and is a poor choice for stiffness retention.",
      distractors: {
        d: "At 90 °C unplasticized PVC is already past Tg → it creeps.",
        b: "Plasticizer moves Tg well below 90 °C — worst choice.",
      },
      concept: "service T < Tg (amorphous) or < Tm (crystalline)",
      tags: ["revision"],
    },
    {
      id: "t6-13",
      type: "concept",
      diff: 3,
      text: "Why is the experimentally measured Tg of a polymer dependent on the cooling rate?",
      options: [
        { label: "a", text: "Tg is rate-independent; apparent shifts arise solely from instrument calibration or specimen geometry." },
        { label: "b", text: "The cooling rate shifts the melting point, which directly determines the measured glass-transition temperature." },
        { label: "c", text: "Faster cooling leaves less time for segmental relaxation, so the measured glass-transition temperature typically shifts upward." },
        { label: "d", text: "The polymer degrades as it cools, producing shorter chains that raise Tg regardless of the cooling rate." }
      ],
      answer: "c",
      why: "Unlike melting, the glass transition is **relaxation-limited**: at a faster cooling/heating rate the system is further from equilibrium, so Tg appears higher. DSC values are therefore quoted at a standard rate (e.g. 10 K/min).",
      concept: "Tg is rate-dependent; Tm is not",
      tags: ["confused"],
    },
    {
      id: "t6-14",
      type: "recall",
      diff: 2,
      text: "The heat-deflection temperature (HDT) of a plastic is:",
      options: [
        { label: "a", text: "The onset temperature of a specified percentage of mass loss during thermogravimetric analysis in inert gas." },
        { label: "b", text: "The glass-transition temperature measured from the heat-capacity step of an amorphous polymer." },
        { label: "c", text: "The temperature at which a standard specimen reaches a specified deflection under a stated bending load." },
        { label: "d", text: "The melting temperature at which all crystalline regions disappear, regardless of load or specimen geometry." }
      ],
      answer: "c",
      why: "**HDT** is a *stiffness* (mechanical) measure under load, not a thermodynamic transition — hence reinforcing or crystallizing a polymer raises HDT even if Tg is unchanged.",
      tags: ["revision"],
    },
    {
      id: "t6-15",
      type: "compare",
      diff: 2,
      text: "A data sheet for an amorphous thermoplastic lists an HDT of 98 °C and a Vicat softening temperature of 105 °C. A student asks what each test measures. Which description is correct?",
      options: [
        {
          label: "a",
          text: "HDT is the temperature at which the sample melts under bending load, and Vicat measures Tg directly by indentation.",
        },
        {
          label: "b",
          text: "Vicat softening is reported well below Tg, because the needle sinks as soon as segmental motion begins.",
        },
        {
          label: "c",
          text: "The two tests use identical geometry and loading, differing just in the specimen thickness each standard specifies.",
        },
        {
          label: "d",
          text: "HDT is where a bar under fixed bending stress deflects by a set amount; Vicat is where a flat-ended needle penetrates 1 mm.",
        }
      ],
      answer: "d",
      why: "Both are empirical, standardized load-deformation tests, not fundamental transitions. HDT uses a bar in three-point bending under a fixed outer-fibre stress and records the temperature for a set deflection (0.25 mm). Vicat presses a flat-ended needle into the specimen and records the temperature at 1 mm penetration.",
      tags: ["revision"],
      distractors: {
        a: "HDT marks a set deflection, not melting, and Vicat is an arbitrary penetration temperature; neither test is a direct measurement of Tg or of a melting point.",
        b: "For an amorphous polymer the Vicat temperature typically lies near or somewhat above Tg because the needle needs a considerable drop in modulus to penetrate 1 mm.",
        c: "HDT is a three-point bending test and Vicat is needle penetration, so geometry and loading are entirely different, not just the specimen thickness.",
      },
      misconceptions: {
        a: {
          tag: "hdt-equals-melting-vicat-equals-tg",
          kind: "conceptual",
        },
        b: {
          tag: "vicat-below-tg",
          kind: "conceptual",
        },
        c: {
          tag: "hdt-and-vicat-same-test",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t6-16",
      type: "concept",
      diff: 3,
      text: "A semi-crystalline polymer such as polypropylene can be used far above its Tg (−10 °C) up to near its Tm (~165 °C). Why?",
      options: [
        { label: "a", text: "Polypropylene is a thermoset, and its permanent covalent network prevents melting or creep during service." },
        { label: "b", text: "It has no amorphous phase, so segmental motion is impossible at all temperatures and the material never softens." },
        { label: "c", text: "Its Tg is actually close to 165 °C, so service above −10 °C remains below the glass transition." },
        { label: "d", text: "Crystallites act as physical cross-links that hold shape above Tg until the crystalline phase approaches Tm." }
      ],
      answer: "d",
      why: "Above Tg, the amorphous fraction gains segmental mobility and softens, but the crystalline regions remain ordered until temperatures approach Tm. These crystallites act as physical junctions that help preserve shape and load-bearing capacity; they do not prevent all softening or creep in the amorphous phase.",
      concept: "semi-crystalline: service window extends to Tm, not Tg",
      tags: ["confused"],
    },
    {
      id: "t6-17",
      type: "numerical",
      diff: 3,
      text: "A rule of thumb for many polymers is $T_g \\approx \\tfrac{2}{3}T_m$ with both temperatures in kelvin. Estimate the Tg, to the nearest whole °C, of a polymer with $T_m = 255$ °C. Use 273.15 for the conversion between °C and K.",
      options: [
        {
          label: "a",
          text: "519 °C",
        },
        {
          label: "b",
          text: "352 °C",
        },
        {
          label: "c",
          text: "170 °C",
        },
        {
          label: "d",
          text: "79 °C",
        }
      ],
      answer: "d",
      why: "Convert first: $T_m = 255 + 273.15 = 528.15$ K. Then $T_g \\approx (2/3)(528.15) = 352.1$ K, and converting back gives $352.1 - 273.15 \\approx 79$ °C. The ratio rule only holds in kelvin, and this is a rough estimate.",
      distractors: {
        a: "519 °C inverts the ratio and uses $\\tfrac{3}{2}T_m$ in kelvin, which puts the estimated Tg above the melting point, physically impossible for a semi-crystalline polymer.",
        b: "352 °C is the correct kelvin value of 352 K reported without subtracting 273.15, so the answer is left in the wrong temperature unit.",
        c: "170 °C applies the two-thirds ratio directly to the Celsius value; the rule requires an absolute temperature scale, so this misapplies it.",
      },
      concept: "$T_g \\approx \\tfrac{1}{2}$–$\\tfrac{2}{3} T_m$ (rough rule; many exceptions)",
      tags: ["numeric"],
      misconceptions: {
        a: {
          tag: "inverted-ratio",
          kind: "mathematical",
        },
        b: {
          tag: "forgot-kelvin-to-celsius-conversion",
          kind: "mathematical",
        },
        c: {
          tag: "ratio-applied-in-celsius",
          kind: "mathematical",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t6-18",
      type: "concept",
      diff: 2,
      text: "In the classical free-volume picture of the glass transition (as used in the WLF equation), the fractional free volume of a polymer at Tg is approximately which value?",
      options: [
        {
          label: "a",
          text: "25%",
        },
        {
          label: "b",
          text: "2.5%",
        },
        {
          label: "c",
          text: "50%",
        },
        {
          label: "d",
          text: "11%",
        }
      ],
      answer: "b",
      why: "In the free-volume picture, the fractional free volume at Tg is taken as roughly 0.025, that is 2.5%, and it stays near that value below Tg as the structure is frozen. It is an empirical model value, not an exact constant for every polymer.",
      concept: "free-volume fraction at Tg ≈ 0.025 (WLF)",
      tags: ["revision"],
      distractors: {
        a: "25% results from a decimal slip, reading 0.025 as 0.25; a glass has far too little unoccupied volume for a quarter of its volume to be free.",
        c: "50% would mean half the volume is empty, which describes a loose open structure and not a glass that has just lost the mobility needed to flow.",
        d: "11% is the Simha-Boyer product of expansion-coefficient change and Tg, about 0.11, which is a different quantity and is wrongly taken as the free volume fraction.",
      },
      misconceptions: {
        a: {
          tag: "decimal-slip-free-volume",
          kind: "mathematical",
        },
        c: {
          tag: "free-volume-fraction-is-large",
          kind: "conceptual",
        },
        d: {
          tag: "confused-with-simha-boyer-constant",
          kind: "conceptual",
        },
      },
      qsLevel: 1,
      rev: 2,
    },
    {
      id: "t6-19",
      type: "statement",
      diff: 3,
      text: "Which of the following statements about the melting temperature Tm of semi-crystalline polymers are correct?",
      statements: [
        {
          num: 1,
          text: "Random copolymerization with a small amount of a second comonomer raises Tm, because the chain becomes more varied.",
        },
        {
          num: 2,
          text: "Thicker lamellae melt at a higher temperature than thin lamellae of the same polymer.",
        },
        {
          num: 3,
          text: "Hydrogen bonding between amide groups is one reason nylon 6,6 melts at a higher temperature than HDPE.",
        },
        {
          num: 4,
          text: "Annealing a sample just below its melting range lowers Tm, because the crystals become more defective.",
        }
      ],
      options: [
        {
          label: "a",
          text: "2 and 3 only",
        },
        {
          label: "b",
          text: "1 and 2 only",
        },
        {
          label: "c",
          text: "2, 3 and 4",
        },
        {
          label: "d",
          text: "1 and 4 only",
        }
      ],
      answer: "a",
      why: "Statements 2 and 3 are correct: thicker lamellae have a smaller surface-energy penalty and melt higher (Gibbs-Thomson), and hydrogen bonds strengthen the crystal in nylon. Statement 1 is false because comonomer units disrupt regularity and lower Tm. Statement 4 is false because annealing thickens and perfects lamellae and raises Tm.",
      distractors: {
        b: "Accepts false statement 1 and omits true statement 3; random comonomer units break chain regularity and lower Tm, while hydrogen bonding in nylon raises it.",
        c: "Adds false statement 4 to the correct pair; annealing lets crystals thicken and become more perfect, so it raises Tm rather than lowering it.",
        d: "Accepts both false statements and omits both true ones, reversing the effects of comonomer disruption and of annealing on crystal perfection and melting point.",
      },
      tags: ["confused"],
      misconceptions: {
        b: {
          tag: "comonomer-raises-tm",
          kind: "conceptual",
        },
        c: {
          tag: "annealing-lowers-tm",
          kind: "conceptual",
        },
        d: {
          tag: "tm-effects-all-reversed",
          kind: "conceptual",
        },
      },
      qsLevel: 4,
      rev: 2,
    },
    {
      id: "t6-20",
      type: "apply",
      diff: 4,
      text: "An engineer must raise the HDT of a polypropylene housing from 90 °C to > 140 °C without changing the polymer. The most effective route is:",
      options: [
        { label: "a", text: "Lower molecular weight so the shorter chains crystallize more easily and deflect less under a sustained hot load." },
        { label: "b", text: "Add a plasticizer to increase chain mobility, improving dimensional stability above the matrix's glass transition." },
        { label: "c", text: "Quench the moulding faster to make it more amorphous and raise high-temperature stiffness without reinforcement." },
        { label: "d", text: "Glass-fibre reinforcement raises the modulus under load, which can substantially increase HDT." }
      ],
      answer: "d",
      why: "**HDT is a stiffness test**: glass fibres (and other reinforcements/fillers) raise the modulus and carry load at high temperature — the standard way to lift HDT dramatically. Nucleation from the filler also helps.",
      distractors: {
        b: "Plasticizer lowers HDT.",
        c: "Faster quenching lowers crystallinity → could reduce HDT.",
      },
      concept: "reinforcement/filler ↗ HDT",
      tags: ["confused"],
    },
    {
      id: "t6-21",
      type: "concept",
      diff: 2,
      text: "A well-mixed random copolymer of styrene (Tg near 100 °C) and butadiene (Tg near −90 °C) shows a single glass transition between these two values. What best explains this behaviour?",
      options: [
        {
          label: "a",
          text: "Both kinds of unit sit along the same chains and form one amorphous phase, so one Tg lies between the homopolymer values.",
        },
        {
          label: "b",
          text: "Random placement of unlike units raises crystallinity, and the crystals then merge the two glass transitions into one.",
        },
        {
          label: "c",
          text: "The copolymer Tg equals the simple average of the two homopolymer Tgs, regardless of composition or interactions.",
        },
        {
          label: "d",
          text: "The two homopolymer Tgs add together in kelvin to give one transition far above both parent polymers.",
        }
      ],
      answer: "a",
      why: "In a well-mixed random copolymer, unlike units are distributed along the same chains, so there is one amorphous phase and one Tg whose value lies between the homopolymer values and shifts with composition. Phase-separated systems such as immiscible blends or block copolymers can show two transitions.",
      concept: "random copolymer: 1 Tg · immiscible blend: 2 Tgs",
      tags: ["confused"],
      distractors: {
        b: "Random sequences disrupt regularity and normally reduce crystallinity, and crystals cannot merge glass transitions that belong to the amorphous phase.",
        c: "The Tg shifts with composition (for example by the Fox equation, which is harmonic) and is not a fixed simple average that ignores weight fractions.",
        d: "Adding Tgs has no physical meaning; the copolymer Tg lies between the two homopolymer values and does not go above both.",
      },
      misconceptions: {
        b: {
          tag: "copolymer-crystallinity-merges-tgs",
          kind: "conceptual",
        },
        c: {
          tag: "tg-always-arithmetic-mean",
          kind: "conceptual",
        },
        d: {
          tag: "tgs-add-together",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t6-22",
      type: "higher",
      diff: 4,
      text: "A clear PET bottle (Tg 69 °C, Tm 265 °C) must not distort in a 60 °C hot-fill process; a competitor uses hot-fill PET with higher crystallinity. The reasoning is:",
      options: [
        { label: "a", text: "Higher crystallinity lowers heat-deflection temperature because crystal domains disrupt load transfer and soften the wall." },
        { label: "b", text: "Hot filling chemically cross-links the PET wall, converting the bottle into a permanent thermoset." },
        { label: "c", text: "Amorphous PET is close to Tg at 60 °C; heat-setting crystallizes the wall and raises stiffness/HDT." },
        { label: "d", text: "PET's glass transition is about 265 °C and its melting point is 69 °C, so the bottle is safely below Tg at 60 °C." }
      ],
      answer: "c",
      why: "At 60 °C, amorphous PET is close to its Tg and can lose dimensional stability. Heat-setting develops crystalline regions that act as physical junctions and improve stiffness and heat resistance. Transparency is retained only if the crystalline morphology (especially crystallite/spherulite size) is sufficiently fine; increased crystallinity does not automatically guarantee clarity.",
      concept: "crystallinity ⇒ higher HDT above Tg",
      tags: ["confused"],
    },

    {
      id: "t6-23",
      type: "match",
      diff: 3,
      text: "Match each structural factor with the example or trend stated in the lecture.",
      tableRows: [
        ["1", "Hydrogen bonding", "", "(i) Poly(4-vinylpyridine), dipole–dipole interaction of the pyridine ring"],
        ["2", "Dipole–dipole interaction", "", "(ii) Poly(vinyl alcohol), Tg = 85 °C"],
        ["3", "Rigid aromatic backbone", "", "(iii) Polybenzimidazole, Tg = 429 °C"],
        ["4", "Increasing linear alkyl side-chain length", "", "(iv) Tg decreases"]
      ],
      options: [
        { label: "a", text: "1–i, 2–ii, 3–iv, 4–iii" },
        { label: "b", text: "1–ii, 2–iii, 3–i, 4–iv" },
        { label: "c", text: "1–ii, 2–i, 3–iii, 4–iv" },
        { label: "d", text: "1–iii, 2–iv, 3–ii, 4–i" }
      ],
      answer: "c",
      why: "The lecture links PVA (85 °C) with hydrogen bonding, poly(4-vinylpyridine) (142 °C) with dipole–dipole interaction, and polybenzimidazole (429 °C) with a rigid aromatic heterocyclic backbone. Page 67 states that increasing linear alkyl side-chain length decreases Tg.",
      distractors: {
        a: "This swaps the PVA and pyridine examples and misassigns the backbone and side-chain trends.",
        b: "This assigns polybenzimidazole to dipole interactions and misplaces the rigid-backbone example.",
        d: "This reverses the PVA and polybenzimidazole examples and misassigns the side-chain trend.",
      },
      concept: "Structural restrictions on segmental motion and the lecture's stated Tg examples",
      tags: ["reviewed", "revision"],
      qsLevel: 3,
      sub: "T6.3",
      misconceptions: {
        a: { tag: "swapped-intermolecular-forces", kind: "conceptual" },
        b: { tag: "misassigned-backbone-stiffness", kind: "conceptual" },
        d: { tag: "reversed-structure-trends", kind: "conceptual" }
      },
      qsScore: 92,
    },
  ],
};

export default T6;
