import type { TopicSource } from "../../mt203/types";

/**
 * MT203 — Topic 2: Polymerization Mechanisms
 * Source: Module 1 §2 + supplement (melt polycondensation lives in t3).
 * 36 questions.
 */
const T2: TopicSource = {
  id: "t2",
  module: "m1",
  title: "Polymerization Mechanisms",
  subtitle: "Topic 2 · chain-growth vs step-growth; radical, ionic and coordination routes",
  subs: [
    { id: "T2.1", title: "Addition vs condensation; chain vs step" },
    { id: "T2.2", title: "Initiation, propagation, termination, chain transfer" },
    { id: "T2.3", title: "Cationic, anionic, coordination polymerization" },
    { id: "T2.4", title: "Carothers equation & step-growth kinetics" },
    { id: "T2.5", title: "Free-radical kinetics, $R_p$, gel effect" },
    { id: "T2.6", title: "Ring-opening polymerization" },
  ],
  questions: [
        {
      "id": "t2-01",
      "type": "compare",
      "diff": 2,
      "text": "Why can a chain-growth polymerisation reach high molecular mass at relatively low monomer conversion, while a conventional step-growth polymerisation usually requires conversion close to unity?",
      "options": [
        {
            "label": "a",
            "text": "An active chain-growth centre can add many units before termination; step growth needs near-complete functional-group conversion for high mass."
        },
        {
            "label": "b",
            "text": "Step growth builds high-mass chains at its first reaction step, while chain growth adds one unit per active centre."
        },
        {
            "label": "c",
            "text": "Chain growth has no termination under any conditions, while step growth terminates only by releasing a small molecule."
        },
        {
            "label": "d",
            "text": "The difference is mainly solvent choice; at identical solvent and temperature both mechanisms show the same mass-versus-conversion profile."
        }
      ],
      "answer": "a",
      "why": "An active chain-growth centre can add many monomer units before that chain terminates. In step growth, monomers, dimers and longer species can react with one another, so high molecular mass requires almost complete consumption of functional groups.",
      "distractors": {
        "b": "This reverses the normal conversion dependence: step growth does not make high-mass chains at its first reaction step.",
        "c": "Chain growth can terminate, and step growth need not release a small molecule; those features do not define the mass-versus-conversion contrast.",
        "d": "The mechanistic distinction remains even when solvent and temperature are matched; it is not only a process-condition effect."
      },
      "concept": "molecular-mass development in chain-growth versus step-growth polymerisation",
      "tags": [
        "revision",
        "mechanism",
        "reviewed"
      ]
    },
    {
      id: "t2-02",
      type: "recall",
      diff: 1,
      text: "In free-radical polymerization, the step that generates the first reactive species is:",
      options: [
        { label: "a", text: "Propagation" },
        { label: "b", text: "Chain transfer" },
        { label: "c", text: "Termination" },
        { label: "d", text: "Initiation" }
      ],
      answer: "d",
      why: "**Initiation** = thermal/photolytic/redox decomposition of initiator (BPO, AIBN) into radicals, which then add to a monomer double bond.",
      tags: ["revision"],
    },
    {
      id: "t2-03",
      type: "numerical",
      diff: 3,
      text: "Free-radical polymerization has $k_p = 100$ L/(mol·s), $k_t = 10^{6}$ L/(mol·s), $f k_d[I] = 10^{-2}$ s⁻¹ and $[M] = 5$ mol/L. The steady-state rate $R_p$ is:",
      options: [
        { label: "a", text: "0.5 mol/(L·s)" },
        { label: "b", text: "5 mol/(L·s)" },
        { label: "c", text: "0.05 mol/(L·s)" },
        { label: "d", text: "0.005 mol/(L·s)" }
      ],
      answer: "c",
      why: "$R_p = k_p[M]\\sqrt{\\dfrac{f k_d [I]}{k_t}} = 100 \\times 5 \\times \\sqrt{\\dfrac{10^{-2}}{10^{6}}} = 500 \\times \\sqrt{10^{-8}} = 500 \\times 10^{-4} = \\mathbf{0.05}$ mol/(L·s).",
      distractors: {
        d: "0.005 forgets the factor of 10 from $k_p[M] = 500$.",
        a: "0.5 would need the initiator flux ten times higher.",
        b: "5 ignores the square root on the initiator term entirely.",
      },
      concept: "$R_p = k_p[M](fk_d[I]/k_t)^{1/2}$",
      tags: ["numeric", "formula"],
    },
    {
      id: "t2-04",
      type: "concept",
      diff: 3,
      text: "Why does the observed rate depend on $[I]^{1/2}$ rather than $[I]$ in free-radical polymerization?",
      options: [
        { label: "a", text: "Bimolecular termination gives a steady-state radical concentration proportional to √[I], so Rp scales as √[I]." },
        { label: "b", text: "Half of the initiator is wasted in every run, so the measured rate becomes proportional to its square root." },
        { label: "c", text: "Termination is monomolecular, so radical concentration and polymerization rate become independent of initiator." },
        { label: "d", text: "Initiator decomposes through exactly two sequential reactions, mathematically forcing a square-root dependence." }
      ],
      answer: "a",
      why: "At steady state, radical generation balances bimolecular termination: $R_i = 2k_t[M^\\bullet]^2$. Thus $[M^\\bullet] = \\sqrt{R_i/(2k_t)} \\propto [I]^{1/2}$, and because $R_p = k_p[M][M^\\bullet]$, the rate has the same half-order dependence on initiator concentration.",
      distractors: {
        b: "Initiator efficiency enters the radical-generation rate; it is not a fixed fraction 'wasted' in every run.",
        c: "Termination is bimolecular in the standard model, not monomolecular.",
        d: "The square-root dependence follows from balancing a first-order radical-generation rate against a second-order termination rate, not from two initiator-decomposition steps."
      },
      concept: "$[M^\\bullet]_{ss} = (fk_d[I]/k_t)^{1/2}$",
      tags: ["confused"],
    },
    {
      id: "t2-05",
      type: "concept",
      diff: 2,
      text: "During free-radical polymerization in solution, a growing chain abstracts a hydrogen atom from a solvent molecule. That chain stops growing, yet the overall rate of polymerization stays almost unchanged while the molecular weight drops. Which explanation fits these observations?",
      options: [
        {
          label: "a",
          text: "The radical site moves to the solvent molecule, which re-initiates a new chain; one chain stops but the radical count and rate persist.",
        },
        {
          label: "b",
          text: "The new solvent radical is too stable to re-initiate, so chains are lost, yet the rate holds because surviving chains grow faster.",
        },
        {
          label: "c",
          text: "Transfer is a form of termination by combination, so two radicals vanish together and the rate falls only slightly in a large system.",
        },
        {
          label: "d",
          text: "Transfer raises the propagation rate constant of the chain, so each remaining chain adds monomer faster and offsets the one that stopped.",
        }
      ],
      answer: "a",
      why: "In chain transfer the active centre is passed on rather than destroyed. The old chain is finished, but the new radical starts another chain, so the number of propagating radicals and the rate stay about the same. Because more chains share the monomer, the molecular weight falls.",
      concept: "transfer: lower MW, same rate",
      tags: ["confused"],
      distractors: {
        b: "A radical too stable to re-initiate would retard the polymerization and cut the rate, which contradicts the observation that the rate is almost unchanged.",
        c: "Termination by combination joins two radical chains into one dead chain and removes two radicals, whereas transfer keeps one radical active throughout.",
        d: "Transfer does not change the propagation rate constant, which depends on the monomer and temperature; the rate holds because the radical is regenerated.",
      },
      misconceptions: {
        b: {
          tag: "stable-radical-after-transfer",
          kind: "conceptual",
        },
        c: {
          tag: "transfer-equals-combination",
          kind: "conceptual",
        },
        d: {
          tag: "transfer-raises-kp",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t2-06",
      type: "compare",
      diff: 2,
      text: "Termination by combination vs disproportionation — which pairing is correct?",
      options: [
        { label: "a", text: "Both termination pathways leave two separate dead chains, so DP̄ equals the kinetic-chain length in each case." },
        { label: "b", text: "Combination gives DP̄ = ν, while disproportionation gives DP̄ = 2ν because each radical forms a separate chain." },
        { label: "c", text: "Both termination pathways join two radical-bearing chains into one longer chain, giving the same average DP." },
        { label: "d", text: "Combination joins two radicals into one chain (DP̄ = 2ν); disproportionation ends chains separately (DP̄ = ν)." }
      ],
      answer: "d",
      why: "**Combination** joins two kinetic chains end-to-end, so the dead molecule contains about two kinetic-chain lengths ($\\overline{DP}_n = 2\\nu$). **Disproportionation** ends two chains separately, so each dead molecule contains one kinetic-chain length ($\\overline{DP}_n = \\nu$).",
      distractors: {
        a: "Combination does not leave two separate dead chains; it couples the two radical-bearing chains into one molecule.",
        b: "The DP relationships are reversed.",
        c: "Only combination joins the chains; disproportionation transfers hydrogen and leaves two separate molecules.",
      },
      concept: "$\\nu = R_p/R_t$; DP̄ = 2ν (combination) or ν (disproportionation)",
      tags: ["confused", "formula"],
    },
    {
      id: "t2-07",
      type: "recall",
      diff: 1,
      text: "Which monomer is a standard example of cationic chain-growth polymerization?",
      options: [
        { label: "a", text: "Ethylene polymerized with a Ziegler–Natta catalyst" },
        { label: "b", text: "Isobutylene polymerized with a Lewis-acid initiating system" },
        { label: "c", text: "Vinyl acetate polymerized with a radical initiator" },
        { label: "d", text: "Acrylonitrile polymerized with a radical initiator" }
      ],
      answer: "b",
      why: "**Isobutylene** is a standard cationic monomer: its electron-donating methyl substituents stabilize the growing carbocation. Lewis-acid systems can initiate its cationic polymerization.",
      distractors: {
        a: "Ziegler–Natta polymerization of ethylene is coordination–insertion, not cationic chain growth.",
        c: "The stated route for vinyl acetate is free-radical polymerization.",
        d: "Acrylonitrile is commonly polymerized by a free-radical mechanism."
      },
      tags: ["revision"],
    },
    {
      id: "t2-08",
      type: "concept",
      diff: 3,
      text: "A chemist makes an SBS triblock copolymer by anionic polymerization, adding styrene, then butadiene, then styrene to the same reactor. Why can the chains keep growing at each new stage?",
      options: [
        {
          label: "a",
          text: "Carbanion ends couple in pairs after each stage, and each coupled chain carries an initiator fragment that restarts growth later.",
        },
        {
          label: "b",
          text: "With monomer and solvent rigorously purified, the carbanion ends have no termination route and stay active until fresh monomer arrives.",
        },
        {
          label: "c",
          text: "Trace water protonates the chain ends reversibly, so growth resumes whenever the next monomer is added to the wet reactor.",
        },
        {
          label: "d",
          text: "The counter-ion is a transition metal that inserts each monomer by coordination, and that mechanism has no termination step.",
        }
      ],
      answer: "b",
      why: "In a rigorously purified anionic system there is no impurity or bimolecular step to kill the carbanion. All chains start together and stay living, so adding a second monomer extends every chain and gives block copolymers such as SBS.",
      distractors: {
        a: "Carbanions do not combine with one another, since like charges repel, and coupling would end growth, not provide an initiator that restarts it.",
        c: "Water destroys carbanions by irreversible proton transfer, so a wet reactor kills the living ends and block copolymers cannot be made in it.",
        d: "Coordination catalysts describe Ziegler-Natta systems; the living behaviour of anionic polymerization comes from stable carbanions, not metal insertion.",
      },
      concept: "living = no termination + fast initiation",
      tags: ["confused"],
      misconceptions: {
        a: {
          tag: "carbanion-coupling",
          kind: "conceptual",
        },
        c: {
          tag: "water-reactivates-anion",
          kind: "conceptual",
        },
        d: {
          tag: "living-needs-coordination",
          kind: "conceptual",
        },
      },
      qsLevel: 2,
      rev: 2,
    },
    {
      id: "t2-09",
      type: "match",
      diff: 1,
      text: "Match each mechanism with its reactive centre and typical monomer.",
      tableRows: [
        ["1", "Free-radical", "", "(i) carbocation; isobutylene"],
        ["2", "Cationic", "", "(ii) metal–carbon bond; propylene (stereoregular)"],
        ["3", "Anionic", "", "(iii) radical; vinyl acetate"],
        ["4", "Coordination", "", "(iv) carbanion; styrene (living)"],
      ],
      options: [
        { label: "a", text: "1-iv, 2-iii, 3-i, 4-ii" },
        { label: "b", text: "1-i, 2-iii, 3-ii, 4-iv" },
        { label: "c", text: "1-iii, 2-iv, 3-i, 4-ii" },
        { label: "d", text: "1-iii, 2-i, 3-iv, 4-ii" }
      ],
      answer: "d",
      why: "Radical → vinyl acetate; cation → isobutylene; anion → styrene; coordination (Ziegler–Natta) → stereoregular polypropylene via a metal–carbon bond.",
      tags: ["revision"],
    },
    {
      id: "t2-10",
      type: "numerical",
      diff: 2,
      text: "An equimolar diacid and diol mixture undergoes polyesterification until the extent of reaction is $p = 0.995$. Using the Carothers equation, estimate the number-average degree of polymerization $DP_n$ to the nearest whole number.",
      options: [
        {
          label: "a",
          text: "200",
        },
        {
          label: "b",
          text: "20",
        },
        {
          label: "c",
          text: "100",
        },
        {
          label: "d",
          text: "399",
        }
      ],
      answer: "a",
      why: "For a stoichiometric step-growth system, $DP_n = 1/(1-p) = 1/0.005 = 200$. High molecular weight therefore appears only when conversion is very close to 1.",
      distractors: {
        b: "This comes from a decimal slip, taking $1-p=0.05$ instead of 0.005, which gives $1/0.05 = 20$ and understates $DP_n$ tenfold.",
        c: "This divides by an extra factor of two, using $1/(2(1-p))$, which wrongly treats each repeat unit as two monomer residues counted separately.",
        d: "This uses $(1+p)/(1-p)$, a formula that mixes up the Carothers equation with the stoichiometric-imbalance expression for the maximum $DP$ at full conversion.",
      },
      concept: "$DP_n = 1/(1-p)$",
      tags: ["numeric", "formula"],
      misconceptions: {
        b: {
          tag: "decimal-slip-one-minus-p",
          kind: "mathematical",
        },
        c: {
          tag: "extra-factor-two",
          kind: "mathematical",
        },
        d: {
          tag: "used-imbalance-formula",
          kind: "mathematical",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t2-11",
      type: "concept",
      diff: 2,
      text: "A polyester is made in a closed vessel from a diacid and a diol, with the diol 2 mol% in excess and no diol lost. Why does this excess limit the final molecular weight even when essentially all the acid groups have reacted?",
      options: [
        {
          label: "a",
          text: "The excess diol acts as a chain-transfer agent, capping growing chains with radicals in proportion to the size of the excess.",
        },
        {
          label: "b",
          text: "The extra diol cools the reaction mixture, which slows esterification until it effectively stops before the acid groups are used up.",
        },
        {
          label: "c",
          text: "After the acid groups are used up, chains end in OH groups that cannot react together, so growth stops at a finite $DP_n$.",
        },
        {
          label: "d",
          text: "The extra diol branches the chains, so a gel forms and viscosity rises before the molecular weight can reach high values.",
        }
      ],
      answer: "c",
      why: "With $r = 2.00/2.04 \\approx 0.98$, the acid groups run out first and every chain carries OH ends. These cannot couple with each other, so $DP_{max} = (1+r)/(1-r) \\approx 100$ even at complete conversion of the acid.",
      concept: "$DP_n=(1+r)/(1+r-2rp)$; at $p=1$: $(1+r)/(1-r)$",
      tags: ["confused", "formula"],
      distractors: {
        a: "Step-growth polymerization has no radicals or chain-transfer step; the limit comes from stoichiometry leaving unreactive like end groups, not from transfer.",
        b: "A small excess of one monomer does not meaningfully change the temperature; the limit is set by the shortage of the other functional group.",
        d: "A diol is difunctional, so a small excess adds no branch points; it only changes which end group the chains carry and so limits growth.",
      },
      misconceptions: {
        a: {
          tag: "radical-transfer-in-step-growth",
          kind: "conceptual",
        },
        b: {
          tag: "excess-monomer-cools-reaction",
          kind: "conceptual",
        },
        d: {
          tag: "excess-diol-branches",
          kind: "conceptual",
        },
      },
      qsLevel: 4,
      rev: 2,
    },
    {
      id: "t2-12",
      type: "statement",
      diff: 3,
      text: "Which statements about the classification of polymerizations are correct?",
      statements: [
        {
          num: 1,
          text: "Addition versus condensation is a mechanistic classification, based on whether the active centre is a radical or an ion.",
        },
        {
          num: 2,
          text: "Chain-growth versus step-growth describes how chains grow: monomer adding to a few active ends, or reaction between molecules carrying functional groups.",
        },
        {
          num: 3,
          text: "Polyurethane formation from a diisocyanate and a diol releases no small molecule, yet it grows by a step-growth mechanism.",
        },
        {
          num: 4,
          text: "Polyesterification with loss of water is a condensation polymerization that proceeds by step-growth kinetics.",
        }
      ],
      options: [
        {
          label: "a",
          text: "1 and 4 only",
        },
        {
          label: "b",
          text: "1, 2 and 3",
        },
        {
          label: "c",
          text: "2, 3 and 4",
        },
        {
          label: "d",
          text: "3 only",
        }
      ],
      answer: "c",
      why: "Addition versus condensation is a chemical classification, while chain-growth versus step-growth is mechanistic, so statement 1 is false. Statements 2, 3 and 4 are true: polyurethane formation loses no small molecule yet grows by step-growth, and polyesterification is a step-growth condensation.",
      distractors: {
        a: "This accepts the false statement 1, which confuses the chemical classification with the mechanism, and rejects true statements 2 and 3 about growth mechanism.",
        b: "This accepts false statement 1 and rejects true statement 4, missing that condensation reactions such as polyesterification grow by step-growth kinetics.",
        d: "This keeps only statement 3 and wrongly rejects statements 2 and 4, so it misses that growth mechanism is a separate classification axis.",
      },
      concept: "two independent axes: chemistry × mechanism",
      tags: ["confused"],
      misconceptions: {
        a: {
          tag: "chemistry-vs-mechanism-confused",
          kind: "conceptual",
        },
        b: {
          tag: "condensation-not-step-growth",
          kind: "conceptual",
        },
        d: {
          tag: "single-axis-thinking",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t2-13",
      type: "sequence",
      diff: 1,
      text: "Order the core stages of free-radical polymerization: (1) propagation (2) initiator decomposition (3) termination (4) initiation. Chain transfer may occur during chain growth.",
      options: [
        { label: "a", text: "1 → 2 → 4 → 3" },
        { label: "b", text: "2 → 4 → 3 → 1" },
        { label: "c", text: "2 → 4 → 1 → 3" },
        { label: "d", text: "4 → 2 → 1 → 3" }
      ],
      answer: "c",
      why: "Initiator decomposition (**2**) generates radicals; addition of a radical to monomer is initiation (**4**); chain growth proceeds by propagation (**1**) and ultimately ends by termination (**3**). Chain transfer can occur during propagation, but it is not a fixed sequential stage.",
      tags: ["revision"],
    },
    {
      id: "t2-14",
      type: "numerical",
      diff: 3,
      text: "Nylon-6,6 is made from 1.00 mol of adipic acid and 1.02 mol of hexamethylenediamine. Take $r$ as the ratio of the limiting to the excess functional groups. Using $DP_{max} = (1+r)/(1-r)$ at complete conversion of the limiting groups, estimate $DP_{max}$ to the nearest whole number.",
      options: [
        {
          label: "a",
          text: "10",
        },
        {
          label: "b",
          text: "26",
        },
        {
          label: "c",
          text: "51",
        },
        {
          label: "d",
          text: "101",
        }
      ],
      answer: "d",
      why: "Acid groups total 2.00 mol and amine groups 2.04 mol, so $r = 2.00/2.04 = 0.980$. Then $DP_{max} = (1+0.980)/(1-0.980) \\approx 101$. A 2% imbalance therefore caps the chain at about 100 units.",
      distractors: {
        a: "This comes from a decimal slip in the denominator, using $1-r \\approx 0.196$ instead of 0.0196, which divides by ten times too much.",
        b: "This uses $1/(2(1-r))$, wrongly halving the Carothers form and dropping the numerator $1+r$, which gives about 26 instead of 101.",
        c: "This uses $1/(1-r)$ and forgets the $1+r$ numerator, which for $r\\approx 0.98$ halves the correct value to about 51.",
      },
      concept: "$DP_{max} = (1+r)/(1-r)$",
      tags: ["numeric", "formula"],
      misconceptions: {
        a: {
          tag: "decimal-slip-denominator",
          kind: "mathematical",
        },
        b: {
          tag: "halved-carothers-form",
          kind: "mathematical",
        },
        c: {
          tag: "dropped-one-plus-r",
          kind: "mathematical",
        },
      },
      qsLevel: 4,
      rev: 2,
    },
        {
      "id": "t2-15",
      "type": "concept",
      "diff": 3,
      "text": "During bulk free-radical polymerisation, the rate rises sharply at high conversion as the mixture becomes very viscous. Which mechanism best explains the Trommsdorff (gel) effect?",
      "options": [
        {
            "label": "a",
            "text": "Termination becomes diffusion-limited before propagation is suppressed as much, so radicals accumulate and the rate accelerates."
        },
        {
            "label": "b",
            "text": "A permanent cross-linked gel forms at a fixed conversion and catalyses further chain growth."
        },
        {
            "label": "c",
            "text": "Higher viscosity makes radical collisions more frequent, increasing termination before propagation."
        },
        {
            "label": "d",
            "text": "Initiator efficiency rises with conversion, increasing radical generation regardless of diffusion."
        }
      ],
      "answer": "a",
      "why": "As viscosity rises, termination becomes diffusion-limited before propagation is suppressed to the same extent. Radicals accumulate, causing autoacceleration and potentially a dangerous exotherm.",
      "distractors": {
        "b": "A macroscopic cross-linked network and a fixed gel point are not required for the Trommsdorff autoacceleration.",
        "c": "Rising viscosity tends to restrict diffusion-controlled termination rather than making radical collisions more frequent.",
        "d": "The defining feedback is a change in termination/propagation mobility, not a universal increase in initiator efficiency."
      },
      "concept": "diffusion-limited termination and Trommsdorff autoacceleration",
      "tags": [
        "reviewed"
      ]
    },
    {
      id: "t2-16",
      type: "numerical",
      diff: 3,
      text: "If the initiator concentration is quadrupled ($[I] \\to 4[I]$) in a free-radical polymerization, $R_p$ becomes:",
      options: [
        { label: "a", text: "4 times larger" },
        { label: "b", text: "2 times larger" },
        { label: "c", text: "Half as large" },
        { label: "d", text: "Unchanged" }
      ],
      answer: "b",
      why: "$R_p \\propto [I]^{1/2}$ → $4^{1/2} = 2$. **Rate doubles** when initiator quadruples.",
      distractors: {
        a: "A fourfold increase would require a linear rate dependence; under the usual steady-state radical model the dependence is proportional to the square root of initiator concentration.",
        c: "The square-root dependence predicts a rate increase, not a decrease.",
        d: "The rate depends on initiator concentration, so it does not remain unchanged.",
      },
      concept: "$R_p \\propto [M][I]^{1/2}$",
      tags: ["numeric", "formula"],
    },
    {
      id: "t2-17",
      type: "concept",
      diff: 3,
      text: "Increasing initiator concentration makes the polymerization faster but yields *lower* molecular weight. Why?",
      options: [
        { label: "a", text: "Initiator concentration does not affect molecular weight because propagation alone fixes the final chain length." },
        { label: "b", text: "Initiator slows propagation by consuming monomer before chains can form, reducing rate as molecular weight falls." },
        { label: "c", text: "Initiator fragments dilute the polymer chains, lowering their measured molecular weight without changing chain count." },
        { label: "d", text: "More initiator creates more radicals and growing chains, so monomer is shared among more chains and average MW falls." }
      ],
      answer: "d",
      why: "$\\overline{DP}_n = k_p[M]/(fk_dk_t[I])^{1/2} \\propto [I]^{-1/2}$. More radicals → more chains started simultaneously → each consumes fewer monomers before terminating.",
      concept: "$\\overline{DP}_n \\propto [I]^{-1/2}$",
      tags: ["confused", "formula"],
    },
    {
      id: "t2-18",
      type: "compare",
      diff: 2,
      text: "Head-to-tail vs head-to-head addition in vinyl polymerization:",
      options: [
        { label: "a", text: "Head-to-tail dominates because addition leaves the radical on the more substituted carbon, stabilizing the growing chain end." },
        { label: "b", text: "Both arrangements occur equally often because the two carbon atoms of a substituted vinyl monomer are equivalent." },
        { label: "c", text: "Head-to-tail addition occurs only in ionic polymerization; radical chains cannot add vinyl monomers in that arrangement." },
        { label: "d", text: "Head-to-head dominates because placing substituents next to each other reduces steric repulsion during addition." }
      ],
      answer: "a",
      why: "The propagating radical is most stable on the **substituted carbon**; adding the next monomer so the radical lands there gives the regular **head-to-tail** sequence.",
      distractors: {
        b: "The two alkene carbons are not equivalent in a substituted vinyl monomer.",
        c: "Head-to-tail addition is common in radical vinyl polymerisation; it is not exclusive to ionic mechanisms.",
        d: "Placing substituents next to each other generally increases steric crowding rather than reducing it."
      },
      tags: ["revision"],
    },
    {
      id: "t2-19",
      type: "recall",
      diff: 1,
      text: "AIBN decomposes to radicals with the simultaneous release of:",
      options: [
        { label: "a", text: "N₂" },
        { label: "b", text: "H₂O" },
        { label: "c", text: "O₂" },
        { label: "d", text: "CO₂" }
      ],
      answer: "a",
      why: "Azobisisobutyronitrile (AIBN) decomposes by losing **N₂**, leaving two carbon-centred radicals stabilised by adjacent nitrile groups.",
      distractors: {
        b: "Water is not the characteristic gas released by AIBN decomposition.",
        c: "Oxygen is not released; oxygen can instead inhibit radical polymerisation.",
        d: "Carbon dioxide is not the gas formed in the normal AIBN decomposition pathway."
      },
      tags: ["revision"],
    },
    {
      id: "t2-20",
      type: "match",
      diff: 2,
      text: "Match each term with its correct description.",
      tableRows: [
        ["1", "Initiator efficiency f", "", "(i) two radicals couple into one chain"],
        ["2", "Combination", "", "(ii) fraction of fragments that actually start chains (typically 0.3–0.8)"],
        ["3", "Disproportionation", "", "(iii) H transfer gives saturated + unsaturated chain ends"],
        ["4", "Chain transfer agent", "", "(iv) deliberately added molecule that limits MW"],
      ],
      options: [
        { label: "a", text: "1-i, 2-ii, 3-iv, 4-iii" },
        { label: "b", text: "1-ii, 2-i, 3-iii, 4-iv" },
        { label: "c", text: "1-iv, 2-i, 3-ii, 4-iii" },
        { label: "d", text: "1-ii, 2-iii, 3-i, 4-iv" }
      ],
      answer: "b",
      why: "f = fraction of radicals that start chains; combination = coupling; disproportionation = H-transfer ending; transfer agent = MW control.",
      tags: ["revision"],
    },
    {
      id: "t2-21",
      type: "assertreason",
      diff: 3,
      assertion: "A stereospecific Ziegler–Natta catalyst can produce isotactic polypropylene.",
      reason: "The monomer coordinates at the catalyst site in a controlled orientation before insertion into the metal–carbon bond.",
      options: [
        { label: "a", text: "Both A and R are true, but R is NOT the correct explanation of A" },
        { label: "b", text: "A is true, R is false" },
        { label: "c", text: "Both A and R are true, and R is the correct explanation of A" },
        { label: "d", text: "A is false, R is true" }
      ],
      answer: "c",
      why: "**Site-controlled insertion** at a stereospecific catalyst site favours placement of successive methyl groups on the same side of the chain, producing **isotactic polypropylene**. The tacticity depends on the catalyst's stereoselectivity; it is not guaranteed by every coordination catalyst.",
      distractors: {
        a: "The reason does explain the assertion: controlled monomer orientation leads to stereoselective insertion.",
        b: "The assertion is true for a suitable stereospecific catalyst, and the stated reason is also true.",
        d: "The assertion is not false; stereospecific Ziegler–Natta catalysts can produce isotactic polypropylene."
      },
      concept: "stereospecific coordination insertion",
      tags: ["revision"],
    },
    {
      id: "t2-22",
      type: "numerical",
      diff: 4,
      text: "In a free-radical polymerization the kinetic chain length is $\\nu = 600$ repeat units per radical chain. Of all termination events, 80% occur by combination and 20% by disproportionation. Estimate the number-average degree of polymerization of the dead polymer, to the nearest whole number.",
      options: [
        {
          label: "a",
          text: "500",
        },
        {
          label: "b",
          text: "600",
        },
        {
          label: "c",
          text: "667",
        },
        {
          label: "d",
          text: "1000",
        }
      ],
      answer: "d",
      why: "Each termination event consumes two radical chains, so it accounts for about $2\\nu = 1200$ repeat units. Combination gives one molecule and disproportionation gives two, so there are $0.80 + 2(0.20) = 1.20$ molecules per event. Then $DP_n = 1200/1.20 = 1000$.",
      distractors: {
        a: "This uses $\\nu$ instead of $2\\nu$ in the numerator, so $600/1.20 = 500$, ignoring that each event consumes two radical chains.",
        b: "This assumes every termination is disproportionation, which gives $DP_n = \\nu = 600$, and ignores the 80% of events that join two chains.",
        c: "This swaps the fractions, treating 80% as disproportionation and 20% as combination, giving $1200/1.80 \\approx 667$ instead of 1000.",
      },
      concept: "$DP_n=\\frac{2\\nu}{f_{comb}+2f_{dis}}$ when fractions refer to termination events.",
      tags: ["numeric", "formula"],
      misconceptions: {
        a: {
          tag: "used-nu-not-two-nu",
          kind: "mathematical",
        },
        b: {
          tag: "all-disproportionation",
          kind: "conceptual",
        },
        c: {
          tag: "swapped-termination-fractions",
          kind: "mathematical",
        },
      },
      qsLevel: 4,
      rev: 2,
    },
    {
      id: "t2-23",
      type: "concept",
      diff: 2,
      text: "A company must pick one route for making a commodity vinyl polymer on a very large scale, in plants where traces of water and polar impurities in the feed are hard to remove. Which feature of free-radical polymerization explains why it is usually chosen?",
      options: [
        {
          label: "a",
          text: "Radical chain ends tolerate water and polar groups, so it runs in bulk, solution, suspension or emulsion with ordinary-grade feeds.",
        },
        {
          label: "b",
          text: "Radicals add monomer with high stereoregularity, so crystalline polymers with high melting points form with little process control.",
        },
        {
          label: "c",
          text: "Radical systems have no termination step, so chains grow until monomer runs out and give very narrow molecular weight distributions.",
        },
        {
          label: "d",
          text: "It uses cheap carbanion initiators that react quickly at room temperature, even in water-based media, and give living chains.",
        }
      ],
      answer: "a",
      why: "Radical propagating centres are chemically tolerant: unlike carbanions and carbocations they survive trace water and many functional groups. That lets the process run in several practical media with commercial-grade monomer, which is why it dominates commodity production.",
      distractors: {
        b: "Free-radical addition is generally poorly stereospecific and gives atactic chains; stereoregular polymers need coordination catalysts such as Ziegler-Natta systems.",
        c: "Radical polymerization terminates by combination or disproportionation, which gives broad distributions; a lack of termination is the feature of living ionic systems.",
        d: "Carbanions are destroyed by water, and radical polymerization uses initiators such as peroxides and azo compounds, which give dead rather than living chains.",
      },
      tags: ["revision"],
      misconceptions: {
        b: {
          tag: "radicals-give-stereoregularity",
          kind: "conceptual",
        },
        c: {
          tag: "radical-has-no-termination",
          kind: "conceptual",
        },
        d: {
          tag: "radical-uses-carbanions",
          kind: "conceptual",
        },
      },
      qsLevel: 2,
      rev: 2,
    },
    {
      id: "t2-24",
      type: "recall",
      diff: 1,
      text: "Ring-opening polymerization of ε-caprolactam produces:",
      options: [
        { label: "a", text: "PET" },
        { label: "b", text: "Polystyrene" },
        { label: "c", text: "Nylon 6,6" },
        { label: "d", text: "Nylon 6" }
      ],
      answer: "d",
      why: "ε-Caprolactam (6 carbons, one monomer) opens to **nylon 6** — an *addition* reaction by chemistry (nothing eliminated), driven by relief of ring strain.",
      distractors: {
        a: "PET is made by step-growth polycondensation, not ring-opening polymerization of ε-caprolactam.",
        b: "Polystyrene is made by chain-growth polymerization of styrene, not by ring-opening ε-caprolactam.",
        c: "Nylon 6,6 is a step-growth polycondensation of a diamine and a diacid (or derivative), not the product of ε-caprolactam ring opening.",
      },
      tags: ["revision"],
    },
    {
      id: "t2-25",
      type: "graph",
      diff: 3,
      text: "A schematic plot shows two molecular-weight-versus-conversion trends: curve A rises steeply only near p → 1; curve B is already high at low conversion. Identify the mechanisms.",
      tableRows: [
        ["p (conversion)", "0.5", "0.9", "0.98", "0.999"],
        ["Curve A: DP", "2", "10", "50", "1000"],
        ["Curve B: DP", "~2000", "~2100", "~2200", "~2300"],
      ],
      options: [
        { label: "a", text: "Both are step-growth at different stoichiometries" },
        { label: "b", text: "A = step-growth, B = chain-growth" },
        { label: "c", text: "A = chain-growth, B = step-growth" },
        { label: "d", text: "Both are chain-growth" }
      ],
      answer: "b",
      why: "Curve A follows the stoichiometric Carothers relation ($DP_n = 1/(1-p)$: 2, 10, 50, 1000) and represents step-growth. Curve B illustrates the characteristic high molecular mass at low conversion in chain-growth polymerization; its tabulated values are schematic, not a universal quantitative law.",
      distractors: {
        c: "Reversed — the 1/(1−p) signature belongs to step-growth.",
      },
      concept: "MW-vs-conversion profile diagnostic",
      tags: ["confused"],
    },
    {
      id: "t2-26",
      type: "statement",
      diff: 2,
      text: "Which statements about ionic chain polymerization are correct?",
      statements: [
        {
          num: 1,
          text: "Cationic polymerization is usually started by organolithium bases such as butyllithium.",
        },
        {
          num: 2,
          text: "Anionic propagation is favoured by electron-withdrawing substituents on the monomer, such as nitrile or ester groups.",
        },
        {
          num: 3,
          text: "Cationic propagation is favoured by electron-donating substituents on the monomer, as in isobutylene and vinyl ethers.",
        },
        {
          num: 4,
          text: "Under rigorously purified conditions, anionic polymerization can proceed without termination and give living chains.",
        }
      ],
      options: [
        {
          label: "a",
          text: "1 and 2 only",
        },
        {
          label: "b",
          text: "2, 3 and 4",
        },
        {
          label: "c",
          text: "1, 3 and 4",
        },
        {
          label: "d",
          text: "1, 2, 3 and 4",
        }
      ],
      answer: "b",
      why: "Cationic polymerization is started by acids, not by organolithium bases, so statement 1 is false. Statements 2, 3 and 4 are true: electron-withdrawing groups stabilise anionic chain ends, electron-donating groups stabilise carbocations, and pure anionic systems can stay living.",
      distractors: {
        a: "This accepts false statement 1 and omits true statements 3 and 4, which link substituent electronic effects to cationic and anionic propagation.",
        c: "This accepts false statement 1 about organolithium initiators for cationic systems and wrongly rejects statement 2 on the living character of pure anionic systems.",
        d: "This includes false statement 1: organolithium compounds are strong bases that start anionic polymerization, whereas cationic systems need Lewis or Brønsted acids.",
      },
      tags: ["confused"],
      misconceptions: {
        a: {
          tag: "cationic-started-by-base",
          kind: "conceptual",
        },
        c: {
          tag: "rejects-living-anionic",
          kind: "conceptual",
        },
        d: {
          tag: "accepts-all-statements",
          kind: "conceptual",
        },
      },
      qsLevel: 2,
      rev: 2,
    },
    {
      id: "t2-27",
      type: "apply",
      diff: 4,
      text: "A lab needs an A–B–A block copolymer with narrow, approximately matched PS end-block lengths. Which route is most suitable?",
      options: [
        { label: "a", text: "Use a living route and a difunctional initiator to grow the central B block from both ends, then add styrene to extend both ends." },
        { label: "b", text: "Use conventional free-radical polymerization with equal feed ratios; random termination will make the two PS blocks identical." },
        { label: "c", text: "Use step-growth polymerization with balanced functional groups; that automatically creates a linear A–B–A sequence." },
        { label: "d", text: "Use cationic initiation with BF₃, which guarantees equal PS blocks by terminating both ends at the same time." }
      ],
      answer: "a",
      why: "A difunctional initiator can grow the central B block from both ends in a controlled living process; sequential addition of styrene then extends both chain ends. Living conditions give better control and narrower block-length distributions, but they do not guarantee molecularly identical end-block lengths in every chain.",
      distractors: {
        b: "Conventional radical initiation and termination are stochastic; equal feed ratios do not force the two end blocks on each molecule to have identical lengths.",
        c: "Balanced step-growth functional groups do not automatically encode a prescribed A–B–A sequence.",
        d: "Cationic initiation does not guarantee simultaneous termination or equal block lengths."
      },
      concept: "living + sequential monomer addition = block copolymers",
      tags: ["revision"],
    },
    {
      id: "t2-28",
      type: "numerical",
      diff: 3,
      text: "In a step-growth polymerization, what conversion is needed to reach $DP_n = 200$ (stoichiometric)?",
      options: [
        { label: "a", text: "95.0%" },
        { label: "b", text: "99.0%" },
        { label: "c", text: "90.0%" },
        { label: "d", text: "99.5%" }
      ],
      answer: "d",
      why: "$p = 1 - 1/DP = 1 - 1/200 = 1 - 0.005 = 0.995$ → **99.5%**.",
      distractors: {
        b: "99% conversion gives $DP_n=100$ for the balanced system, not 200.",
        a: "95% conversion gives $DP_n=20$ for a balanced system.",
        c: "90% conversion gives $DP_n=10$ for a balanced system.",
      },
      concept: "$p = 1 - 1/DP_n$",
      tags: ["numeric", "formula"],
    },
    {
      id: "t2-29",
      type: "concept",
      diff: 3,
      text: "A film-grade polyethylene made with a metallocene catalyst shows a much narrower molecular weight distribution and more even comonomer incorporation than a grade made with a conventional Ziegler-Natta catalyst. What best accounts for this?",
      options: [
        {
          label: "a",
          text: "Metallocenes polymerize by a living anionic route, so chain length follows the monomer-to-initiator ratio and chains are monodisperse.",
        },
        {
          label: "b",
          text: "Metallocene sites insert ethylene by a radical mechanism with almost no termination, so the chain lengths come out nearly identical.",
        },
        {
          label: "c",
          text: "The metallocene has one well-defined type of active site, so every chain grows under the same conditions, unlike multi-site Ziegler-Natta.",
        },
        {
          label: "d",
          text: "Ziegler-Natta catalysts are soluble single-site species, whereas metallocenes are solid with many surface sites, so metallocene product is uniform.",
        }
      ],
      answer: "c",
      why: "Metallocene catalysts are single-site: all active centres have the same environment and so the same kinetics. This gives narrow molecular weight distributions and uniform comonomer incorporation. Conventional Ziegler-Natta catalysts have several kinds of site, producing a broader distribution.",
      distractors: {
        a: "Metallocenes work by coordination-insertion, not anionic initiation, and they are not living systems, so chain length is not simply set by a monomer-to-initiator ratio.",
        b: "Coordination-insertion polymerization is not a radical mechanism, and metallocene chains still end by chain transfer or beta-hydride elimination, so termination is present.",
        d: "This reverses the facts: conventional Ziegler-Natta catalysts are heterogeneous with several site types, while metallocenes are generally uniform single-site catalysts.",
      },
      tags: ["revision"],
      misconceptions: {
        a: {
          tag: "metallocene-is-living-anionic",
          kind: "conceptual",
        },
        b: {
          tag: "coordination-as-radical",
          kind: "conceptual",
        },
        d: {
          tag: "reversed-site-uniformity",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t2-30",
      type: "higher",
      diff: 4,
      text: "A polycondensation reaches p = 0.995 with perfect stoichiometry. A competitor claims their batch reaches DP 400 at p = 0.99 using a slight stoichiometric imbalance. Both statements are:",
      options: [
        { label: "a", text: "The first claim is wrong, but a slight stoichiometric imbalance lets the second batch reach the larger DP at lower conversion." },
        { label: "b", text: "Both claims are wrong: p = 0.995 gives a lower DP than p = 0.99, even with exact stoichiometry." },
        { label: "c", text: "The first claim is correct: ideal stoichiometric DP is 200 at p = 0.995; imbalance lowers the attainable DP, so the second claim fails." },
        { label: "d", text: "Both claims are correct: the stoichiometric batch reaches DP 200, and imbalance permits DP 400 at p = 0.99." }
      ],
      answer: "c",
      why: "Case 1: $DP = 1/(1-0.995) = 200$ ✓. Case 2: at $p = 0.99$ with balance, $DP = 100$; any imbalance ($r < 1$) reduces it further via $DP = (1+r)/(1+r-2rp)$. $DP = 400$ at $p = 0.99$ is **unattainable**.",
      distractors: {
        d: "Stoichiometric imbalance can never increase DP — it is a cap, not a boost.",
      },
      concept: "$DP = (1+r)/(1+r-2rp)$; $r \\le 1$ always reduces DP",
      tags: ["numeric", "confused"],
    },
    {
      id: "t2-31",
      type: "recall",
      diff: 1,
      text: "Which initiator is activated by **redox** chemistry (low-temperature initiation)?",
      options: [
        { label: "a", text: "Benzoyl peroxide" },
        { label: "b", text: "A peroxide/Fe²⁺ redox pair" },
        { label: "c", text: "AIBN at 60 °C" },
        { label: "d", text: "Thermal azo decomposition alone" }
      ],
      answer: "b",
      why: "**Redox initiation** (e.g. peroxide + Fe²⁺) generates radicals at low temperature — essential for emulsion polymerization at moderate temperatures.",
      tags: ["revision"],
    },
        {
      "id": "t2-32",
      "type": "apply",
      "diff": 3,
      "text": "In an emulsion polymerisation, adding surfactant above the critical micelle concentration increases the number of polymer particles and raises the overall rate. Which conclusion is most defensible?",
      "options": [
        {
            "label": "a",
            "text": "Surfactant above the critical micelle concentration always acts as a chain-transfer agent, shortening every chain and raising rate."
        },
        {
            "label": "b",
            "text": "More particles create more reaction loci; radical compartmentalization raises rate while limiting termination within each particle."
        },
        {
            "label": "c",
            "text": "Micelles serve only as heat sinks; particle count does not affect the reaction rate or the frequency of termination events."
        },
        {
            "label": "d",
            "text": "Each particle holds many radicals continuously, so bimolecular termination rises with particle number and molecular weight always falls."
        }
      ],
      "answer": "b",
      "why": "Emulsion polymerisation can combine high rate with relatively high molecular mass because many particles react concurrently and compartmentalisation limits intraparticle termination. Particle number, radical entry and surfactant level make the molecular-mass trend condition-dependent.",
      "distractors": {
        "a": "Surfactant can change particle nucleation and stabilisation; it is not necessarily a chain-transfer agent.",
        "c": "Micelles and particle number alter where reactions occur and therefore can affect the polymerisation rate.",
        "d": "Compartmentalisation tends to limit the simultaneous presence of radicals in each particle; many radicals per particle would promote termination."
      },
      "concept": "particle compartmentalisation and emulsion kinetics",
      "tags": [
        "reviewed"
      ]
    },
    {
      id: "t2-33",
      type: "compare",
      diff: 2,
      text: "Scheme X joins hexamethylenediamine and adipic acid and releases water. Scheme Y opens the C=C bond of vinyl chloride and releases nothing. Which statement about how these two are classified is correct?",
      options: [
        {
          label: "a",
          text: "X is an addition polymerization because monomers join end to end, and Y is a condensation polymerization because the double bond is lost.",
        },
        {
          label: "b",
          text: "X is a condensation polymerization that grows by step-growth, whereas Y is an addition polymerization that grows through active chain ends.",
        },
        {
          label: "c",
          text: "X and Y are both chain-growth, because they build long polymer molecules from small monomers in a repeating pattern.",
        },
        {
          label: "d",
          text: "X needs a radical initiator and carries reactive ends throughout, whereas Y has no reactive chain ends and follows Carothers' equation.",
        }
      ],
      answer: "b",
      why: "Loss of a small molecule such as water makes X a condensation polymerization, and its monomers react step by step. Y adds across the double bond with no by-product, so it is an addition polymerization that grows at a few active chain ends.",
      distractors: {
        a: "This inverts the definitions: addition polymerization loses no small molecule, while the loss of water in X is what marks it as condensation.",
        c: "Both build long chains, but X grows by reaction between any functional groups, which is step-growth, so only Y is chain-growth.",
        d: "This swaps the mechanisms: Y has active chain ends and needs an initiator, whereas X follows Carothers' equation and needs no initiator.",
      },
      tags: ["revision"],
      misconceptions: {
        a: {
          tag: "swapped-addition-condensation",
          kind: "conceptual",
        },
        c: {
          tag: "all-polymerization-chain-growth",
          kind: "conceptual",
        },
        d: {
          tag: "swapped-mechanisms",
          kind: "conceptual",
        },
      },
      qsLevel: 2,
      rev: 2,
    },
    {
      id: "t2-34",
      type: "numerical",
      diff: 4,
      text: "In a free-radical polymerization, the monomer concentration $[M]$ is raised by 50% and the initiator concentration $[I]$ is raised ninefold, with everything else unchanged. By what factor does the polymerization rate $R_p$ change, to two significant figures?",
      options: [
        {
          label: "a",
          text: "4.5",
        },
        {
          label: "b",
          text: "0.50",
        },
        {
          label: "c",
          text: "1.5",
        },
        {
          label: "d",
          text: "3.0",
        }
      ],
      answer: "a",
      why: "The steady-state rate is $R_p \\propto [M][I]^{1/2}$. The factor is therefore $1.5 \\times 9^{1/2} = 1.5 \\times 3 = 4.5$.",
      distractors: {
        b: "This is the factor for the degree of polymerization, which scales as $[M]/[I]^{1/2}$, giving $1.5/3 = 0.50$ instead of the rate.",
        c: "This ignores the change in initiator concentration and keeps only the 1.5 factor for monomer, as if the rate did not depend on $[I]$.",
        d: "This keeps only the square-root effect of the initiator, $9^{1/2}=3$, and forgets the first-order dependence on monomer concentration.",
      },
      concept: "$R_p \\propto [M][I]^{1/2}$",
      tags: ["numeric", "formula"],
      misconceptions: {
        b: {
          tag: "used-dp-scaling",
          kind: "mathematical",
        },
        c: {
          tag: "ignored-initiator-term",
          kind: "mathematical",
        },
        d: {
          tag: "ignored-monomer-term",
          kind: "mathematical",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t2-35",
      type: "assertreason",
      diff: 3,
      assertion: "Bulk polymerization of a viscous monomer may show dangerous runaway if not agitated and cooled.",
      reason: "The gel (Trommsdorff) effect causes autoacceleration as viscosity rises, and the reaction is exothermic.",
      options: [
        { label: "a", text: "A is false, R is true" },
        { label: "b", text: "A is true, R is false" },
        { label: "c", text: "Both A and R are true, but R is NOT the correct explanation of A" },
        { label: "d", text: "Both A and R are true, and R is the correct explanation of A" }
      ],
      answer: "d",
      why: "Autoacceleration (viscosity-limited termination) plus the ~80–100 kJ/mol heat of polymerization with poor heat transfer in bulk = **thermal runaway risk**. Exactly why industrially sensitive monomers are suspension- or solution-polymerized.",
      tags: ["confused"],
    },
    {
      id: "t2-36",
      type: "higher",
      diff: 4,
      text: "A polymer sample has a PDI close to 2, and NMR shows two hydroxyl end groups on each chain. Which synthesis could plausibly give this result?",
      options: [
        {
          label: "a",
          text: "Ziegler-Natta polymerization of propylene, since its multi-site catalyst terminates chains with hydroxyl groups and gives a PDI near 2.",
        },
        {
          label: "b",
          text: "High-conversion step-growth polymerization of a diacid with a slight excess of diol, giving hydroxyl-terminated chains and a PDI near 2.",
        },
        {
          label: "c",
          text: "Living anionic polymerization of styrene, because the carbanion end becomes hydroxyl with no added reagent and the PDI stays near 2.",
        },
        {
          label: "d",
          text: "Free-radical polymerization of styrene started with benzoyl peroxide, since termination by combination leaves a hydroxyl group at both ends.",
        }
      ],
      answer: "b",
      why: "A step-growth polyester at high conversion approaches the most probable (Flory) distribution with $M_w/M_n \\to 2$. A slight diol excess means the chains end in OH groups, so both observations fit. The end groups come from the chosen stoichiometry.",
      concept: "Flory distribution: PDI → 2 for step-growth",
      tags: ["confused"],
      distractors: {
        a: "Ziegler-Natta chains normally terminate by transfer to hydrogen or monomer, giving alkyl or vinyl ends, and multi-site catalysts give PDI well above 2.",
        c: "Living anionic chains have very narrow distributions, with PDI near 1.05, and carry hydroxyl ends only after a separate end-capping step such as ethylene oxide.",
        d: "Benzoyl peroxide fragments leave phenyl or benzoate ends, not hydroxyl groups, and termination by combination gives an ideal PDI of about 1.5, not 2.",
      },
      misconceptions: {
        a: {
          tag: "zn-gives-hydroxyl-ends",
          kind: "conceptual",
        },
        c: {
          tag: "living-anionic-pdi-near-2",
          kind: "conceptual",
        },
        d: {
          tag: "radical-combination-gives-oh",
          kind: "conceptual",
        },
      },
      qsLevel: 4,
      rev: 2,
    },
  ],
};

export default T2;
