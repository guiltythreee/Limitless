import type { TopicSource } from "../../mt203/types";

/**
 * MT203 — Topic 10: Mechanical & Viscoelastic Properties
 * Source: Module 3 §1, §4 + Module 2 §5. 45 questions.
 */
const T10: TopicSource = {
  id: "t10",
  module: "m3",
  title: "Mechanical & Viscoelastic Properties",
  subtitle: "Topic 10 · stress–strain, creep, relaxation, models and time–temperature behaviour",
  subs: [
    { id: "T10.1", title: "Stress–strain behaviour and modulus" },
    { id: "T10.2", title: "Fracture, impact and toughness" },
    { id: "T10.3", title: "Creep, relaxation and hardness" },
    { id: "T10.4", title: "Viscoelastic models, hysteresis and Deborah number" },
    { id: "T10.5", title: "Time–temperature superposition and WLF" },
    { id: "T10.6", title: "Mechanical-property improvement" },
    { id: "T10.7", title: "Rheology" },
    { id: "T10.8", title: "Permeability, electrical, optical and flammability properties" },
  ],
  questions: [
    {
      id: "t10-01",
      type: "recall",
      diff: 1,
      text: "For a polymer specimen in the initial linear-elastic region, Young's modulus is:",
      options: [
        {
            label: "a",
            text: "The compliance, strain divided by stress, taken in the initial linear region and reported in reciprocal-pressure units.",
        },
        {
            label: "b",
            text: "Engineering stress, force divided by original cross-sectional area, with no division by the measured strain.",
        },
        {
            label: "c",
            text: "The area under the stress–strain curve up to fracture, representing energy absorbed per unit volume.",
        },
        {
            label: "d",
            text: "The slope of the initial linear-elastic stress–strain curve, given by stress change divided by strain change.",
        }
      ],
      answer: "d",
      why: "Young's modulus is the initial elastic slope of stress against strain. Compliance is its reciprocal; engineering stress is not a modulus; the area under the curve measures energy absorption per unit volume.",
      tags: [
        "revision"
      ],
      distractors: {
        a: "This is compliance, the reciprocal of Young's modulus.",
        b: "This is engineering stress, not stress divided by strain.",
        c: "This is the energy absorbed to fracture per unit volume (toughness), not the elastic slope.",
      },
    },
    {
      id: "t10-02",
      type: "numerical",
      diff: 2,
      text: "A composite bar of cross-section 20 mm² carries a tensile force of 600 N and stretches elastically by 0.5% of its original length. Using Hooke's law, the Young's modulus is approximately:",
      options: [
        {
          label: "a",
          text: "60 GPa",
        },
        {
          label: "b",
          text: "0.06 GPa",
        },
        {
          label: "c",
          text: "6 GPa",
        },
        {
          label: "d",
          text: "0.6 GPa",
        }
      ],
      answer: "c",
      why: "Stress is $\\sigma = F/A = 600\\,\\text{N}/20\\,\\text{mm}^2 = 30$ MPa, and the strain 0.5% is $\\varepsilon = 0.005$. Then $E = \\sigma/\\varepsilon = 30/0.005 = 6000$ MPa, which is 6 GPa.",
      distractors: {
        a: "60 GPa comes from reading 0.5% as 0.0005, moving the decimal point one place too far, which makes the strain ten times too small and the modulus ten times too large.",
        b: "0.06 GPa comes from putting the strain in as 0.5 instead of converting the percentage to 0.005, so the modulus is 100 times too small.",
        d: "0.6 GPa comes from converting 0.5% to 0.05 instead of 0.005, a one-place decimal slip that makes the strain ten times too big and E ten times too small.",
      },
      concept: "$\\sigma = F/A$ · $\\varepsilon = \\Delta L/L$ · $E = \\sigma/\\varepsilon$",
      tags: ["numeric", "formula"],
      misconceptions: {
        a: {
          tag: "percent-conversion-too-small",
          kind: "mathematical",
        },
        b: {
          tag: "percent-not-converted",
          kind: "mathematical",
        },
        d: {
          tag: "percent-conversion-too-large",
          kind: "mathematical",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t10-03",
      type: "numerical",
      diff: 2,
      text: "A polymer strip of original gauge length 40 mm breaks when the gauge length has grown to 120 mm. Its elongation at break, to the nearest 1%, is approximately:",
      options: [
        {
          label: "a",
          text: "300%",
        },
        {
          label: "b",
          text: "67%",
        },
        {
          label: "c",
          text: "400%",
        },
        {
          label: "d",
          text: "200%",
        }
      ],
      answer: "d",
      why: "Elongation at break is the extension divided by the original length, $\\varepsilon_b = (L_b - L_0)/L_0 \\times 100 = (120-40)/40 \\times 100 = 200\\%$. The strip has stretched to three times its length.",
      distractors: {
        a: "300% is the ratio $L_b/L_0$ expressed as a percentage, which forgets to subtract the original length so it measures final length rather than extension.",
        b: "67% divides the 80 mm extension by the final length of 120 mm, using the wrong reference length when the definition needs the original length.",
        c: "400% adds the original length to the final length instead of subtracting it, giving 160/40, a sign slip when forming the extension.",
      },
      concept: "$\\varepsilon_b = (L_b-L_0)/L_0$",
      tags: ["numeric", "formula"],
      misconceptions: {
        a: {
          tag: "final-over-original-ratio",
          kind: "mathematical",
        },
        b: {
          tag: "divided-by-final-length",
          kind: "mathematical",
        },
        c: {
          tag: "added-instead-of-subtracted",
          kind: "mathematical",
        },
      },
      qsLevel: 2,
      rev: 2,
    },
    {
      id: "t10-04",
      type: "graph",
      diff: 3,
      text: "Tensile tests on three unlabelled polymer bars give these results: bar X is stiff and linear up to fracture at 2% strain with no yield; bar Y yields near 8% strain and then draws to 400% strain; bar Z has a very low modulus and recovers fully after stretching to 700% strain. Which assignment is most consistent with the data?",
      options: [
        {
          label: "a",
          text: "X is an elastomer, Y is brittle and Z is ductile, since a high modulus signals rubbery chain segments",
        },
        {
          label: "b",
          text: "X is ductile, Y is an elastomer and Z is brittle, since a large strain at break signals brittle fracture",
        },
        {
          label: "c",
          text: "X is brittle, such as polystyrene, Y is ductile, such as nylon, and Z is an elastomer, such as rubber",
        },
        {
          label: "d",
          text: "X is brittle, Y is an elastomer and Z is ductile, since a yield point followed by drawing means recoverable stretch",
        }
      ],
      answer: "c",
      why: "X fractures at 2% strain without yielding, which is brittle behaviour. Y yields and then cold-draws to 400% with permanent deformation, which is ductile. Z has a low modulus and fully recoverable huge strain from entropy elasticity, so it is an elastomer.",
      concept: "shape of the curve identifies the class",
      tags: ["confused"],
      distractors: {
        a: "This links stiffness to rubbery behaviour, but elastomers have a very low modulus; the stiff, low-strain bar X is the brittle one, so the assignment is inverted.",
        b: "This treats a large strain to break as brittleness, but brittle fracture happens at small strain; large permanent strain after yielding marks ductile bar Y, not the stiff X.",
        d: "This gets X right but confuses cold drawing with rubber elasticity; the drawn strain of Y is permanent, whereas only the fully recovered strain of Z is elastomeric.",
      },
      misconceptions: {
        a: {
          tag: "stiff-means-elastomer",
          kind: "conceptual",
        },
        b: {
          tag: "large-strain-means-brittle",
          kind: "conceptual",
        },
        d: {
          tag: "drawing-confused-with-rubber-elasticity",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t10-05",
      type: "concept",
      diff: 3,
      text: "A bar of semicrystalline polymer in a tensile test develops a narrow thinned region that then lengthens along the bar at nearly constant load while the rest of the bar stays thick. What is happening at the molecular level?",
      options: [
        {
          label: "a",
          text: "Cross-links form between neighbouring chains under the load, which locks the thinned region in place at a fixed length",
        },
        {
          label: "b",
          text: "Chains in the neck slide and line up along the pull direction, and the neck spreads by drawing in fresh material",
        },
        {
          label: "c",
          text: "The neck heats above the melting point, so the crystals melt and then reform as randomly oriented spherulites on cooling",
        },
        {
          label: "d",
          text: "Chain scission in the neck lowers the molecular weight, and the shorter chains then flow like a liquid to lengthen the bar",
        }
      ],
      answer: "b",
      why: "This is cold drawing: after yield, a neck forms and propagates as chains slide, orient and align along the draw direction. The oriented, partly aligned crystallites make the drawn region stronger and stiffer, so material is drawn in from the thick shoulders.",
      concept: "drawing = orientation-induced strengthening",
      tags: ["revision"],
      distractors: {
        a: "This invents chemical cross-linking during loading; cold drawing is a purely physical rearrangement of chains and crystallites, and fixed length would stop the neck from propagating.",
        c: "This suggests the neck melts and recrystallizes isotropically, but cold drawing happens well below the melting point and produces oriented, not random, chain structure.",
        d: "This blames chain scission and viscous flow, but chains stay intact in cold drawing; it is orientation, not degradation, that strengthens the neck as it travels.",
      },
      misconceptions: {
        a: {
          tag: "crosslinking-during-drawing",
          kind: "conceptual",
        },
        c: {
          tag: "neck-melts-and-recrystallizes",
          kind: "conceptual",
        },
        d: {
          tag: "drawing-is-chain-scission",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t10-06",
      type: "recall",
      diff: 1,
      text: "Which test is designed to compare the impact energy absorbed by notched polymer specimens under a pendulum strike?",
      options: [
        {
            label: "a",
            text: "Use a notched Izod or Charpy pendulum to measure impact energy absorbed during fracture.",
        },
        {
            label: "b",
            text: "A fracture-toughness test, using a pre-cracked specimen to determine a critical stress-intensity factor.",
        },
        {
            label: "c",
            text: "A tensile test, using the area under the engineering stress–strain curve from a slow uniaxial pull.",
        },
        {
            label: "d",
            text: "A flexural test, using the maximum bending stress measured during a three-point loading cycle.",
        }
      ],
      answer: "a",
      why: "Izod and Charpy pendulum tests measure impact energy absorbed by breaking a notched specimen. Tensile and flexural tests use different loading modes; fracture-toughness tests measure a different fracture parameter under specified conditions.",
      tags: [
        "revision"
      ],
      distractors: {
        c: "The area under a tensile stress–strain curve is work per unit volume, but it is not the notched pendulum impact result.",
        d: "Flexural testing applies bending and reports a flexural response rather than pendulum impact energy.",
        b: "Fracture toughness uses a crack geometry and fracture-mechanics criterion, not the simple pendulum energy measure.",
      },
    },
    {
      id: "t10-07",
      type: "concept",
      diff: 3,
      text: "Notched Charpy bars of an unfilled amorphous polymer absorb far less energy at −30 °C than at 23 °C, even though the bar and notch geometry are identical. Which explanation fits best?",
      options: [
        {
          label: "a",
          text: "Cooling raises the crystallinity of the polymer, so the bar becomes a stiff semicrystalline solid that cracks easily",
        },
        {
          label: "b",
          text: "The notch tip radius shrinks on cooling, so the stress concentration rises enough to explain the whole drop in energy",
        },
        {
          label: "c",
          text: "Impact energy is a geometry property of the bar and does not depend on temperature, so the readings must be errors",
        },
        {
          label: "d",
          text: "Cooling freezes segmental motion, so energy-absorbing crazing and shear yielding stop and the bar fractures brittly",
        }
      ],
      answer: "d",
      why: "Impact toughness comes from energy-dissipating mechanisms such as crazing and shear yielding, which need chain segmental mobility. Cooling toward and below Tg removes that mobility, so little energy is absorbed before the bar fractures in a brittle manner.",
      concept: "impact toughness ∝ available chain mobility",
      tags: ["revision"],
      distractors: {
        a: "This claims cooling crystallizes an amorphous polymer, but it cannot crystallize without ordered chain packing, and the brittleness comes from lost mobility, not from added crystallinity.",
        b: "This says the notch becomes sharper on cooling, but thermal contraction changes the notch radius by a negligible amount and cannot account for a large drop in energy.",
        c: "This treats impact energy as independent of temperature, which contradicts experience; ductile-to-brittle transitions with temperature are standard for polymers and are not measurement errors.",
      },
      misconceptions: {
        a: {
          tag: "cooling-causes-crystallization",
          kind: "conceptual",
        },
        b: {
          tag: "notch-sharpens-on-cooling",
          kind: "observation",
        },
        c: {
          tag: "impact-energy-temperature-independent",
          kind: "observation",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t10-08",
      type: "concept",
      diff: 2,
      text: "A polymer pipe clip carries a constant dead weight for months. Its extension keeps slowly increasing even though the applied load stays constant. This time-dependent behaviour is called:",
      options: [
        {
          label: "a",
          text: "creep, the gradual growth of strain under a constant applied stress over time",
        },
        {
          label: "b",
          text: "stress relaxation, the gradual decay of stress under a constant applied strain",
        },
        {
          label: "c",
          text: "hysteresis, the energy lost as heat per loading and unloading cycle of the sample",
        },
        {
          label: "d",
          text: "elastic recovery, the instantaneous return of strain once the applied load is removed",
        }
      ],
      answer: "a",
      why: "The load is constant while the strain grows with time, which defines creep. Stress relaxation is the opposite test, where strain is fixed and the stress decays. The clip therefore shows creep, a viscoelastic response.",
      distractors: {
        b: "Stress relaxation needs a fixed deformation with falling force; here the load is fixed and the strain increases, so this swaps the controlled and measured variables.",
        c: "Hysteresis refers to the loop area between loading and unloading in a cyclic test, not to slow strain growth under a single steady dead load.",
        d: "Elastic recovery describes strain returning after unloading, but the clip is still loaded and its strain is still rising, so no recovery is involved.",
      },
      tags: ["revision"],
      misconceptions: {
        b: {
          tag: "creep-relaxation-swapped",
          kind: "conceptual",
        },
        c: {
          tag: "hysteresis-confused-with-creep",
          kind: "conceptual",
        },
        d: {
          tag: "recovery-confused-with-creep",
          kind: "conceptual",
        },
      },
      qsLevel: 2,
      rev: 2,
    },
    {
      id: "t10-09",
      type: "compare",
      diff: 2,
      text: "Test P clamps a polymer strip at a fixed 2% extension and records the force falling over an hour. Test Q hangs a fixed 20 N weight on an identical strip and records its extension rising over an hour. Which pairing is correct?",
      options: [
        {
          label: "a",
          text: "Test P is stress relaxation and test Q is creep, since the held variable differs",
        },
        {
          label: "b",
          text: "Test P is creep and test Q is stress relaxation, since the weight is the cause",
        },
        {
          label: "c",
          text: "Test P and test Q are creep, since the chains flow in each strip tested",
        },
        {
          label: "d",
          text: "Test P and test Q are stress relaxation, since force and extension change",
        }
      ],
      answer: "a",
      why: "In P the strain is held constant and the stress decays, which is stress relaxation. In Q the stress is held constant and the strain grows with time, which is creep. Both reflect slow molecular rearrangement in a viscoelastic material.",
      tags: ["revision"],
      distractors: {
        b: "This swaps the two tests, linking constant strain with creep, when creep is measured at constant stress and relaxation at constant strain.",
        c: "This says both are creep because chains flow in each, but flow occurs in both while the variable that is held constant defines which test it is.",
        d: "This says both are relaxation because something changes in each, but what matters is which quantity is held constant: stress in Q, strain in P.",
      },
      misconceptions: {
        b: {
          tag: "creep-relaxation-swapped",
          kind: "conceptual",
        },
        c: {
          tag: "any-time-dependence-called-creep",
          kind: "conceptual",
        },
        d: {
          tag: "any-time-dependence-called-relaxation",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t10-10",
      type: "concept",
      diff: 3,
      text: "A rubber engine mount is cycled in tension at 10 Hz. Its stress–strain trace forms a closed loop instead of a single line, and the mount gets warm. Which explanation is correct?",
      options: [
        {
          label: "a",
          text: "Stress and strain stay in phase, so the loop records elastic energy stored and returned in each cycle without loss",
        },
        {
          label: "b",
          text: "Stress lags behind strain from viscoelastic damping, and the loop area is the energy per cycle turned into heat",
        },
        {
          label: "c",
          text: "The rubber melts locally in each cycle, and the loop area is the latent heat of fusion absorbed by the mount",
        },
        {
          label: "d",
          text: "Energy is created when crosslinks snap back faster than they were stretched, so the loop area measures a net energy gain",
        }
      ],
      answer: "b",
      why: "Viscoelastic damping makes the stress response lag the strain, so loading and unloading curves differ and form a hysteresis loop. The loop area equals the energy dissipated as heat per cycle, which explains the warming and why tyres self-heat.",
      concept: "hysteresis area = heat dissipated per cycle",
      tags: ["confused"],
      distractors: {
        a: "This assumes stress and strain are in phase, which would give a single retraced line and no heating; the loop itself shows that energy is lost each cycle.",
        c: "This proposes local melting, but cyclic loading far below the melting point does not melt rubber; the heat comes from viscous dissipation of chain motion.",
        d: "This claims energy is created, which breaks energy conservation; the loop area is energy dissipated as heat, taken from the mechanical work done on the mount.",
      },
      misconceptions: {
        a: {
          tag: "loop-means-elastic-storage",
          kind: "conceptual",
        },
        c: {
          tag: "hysteresis-heat-from-melting",
          kind: "conceptual",
        },
        d: {
          tag: "energy-created-in-cycle",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t10-11",
      type: "match",
      diff: 2,
      text: "Match each viscoelastic model with its behaviour.",
      tableRows: [
        ["1", "Maxwell (spring + dashpot in series)", "", "(i) stress relaxation, finite relaxation time"],
        ["2", "Voigt/Kelvin (spring + dashpot in parallel)", "", "(ii) retarded elastic creep, no instantaneous elasticity"],
        ["3", "Burgers (4 elements)", "", "(iii) creep with instantaneous elasticity, retarded elasticity and permanent viscous flow"],
        ["4", "Ideal spring / dashpot", "", "(iv) purely elastic / purely viscous limits"],
      ],
      options: [
        { label: "a", text: "1-i, 2-ii, 3-iii, 4-iv" },
        { label: "b", text: "1-ii, 2-i, 3-iv, 4-iii" },
        { label: "c", text: "1-iii, 2-iv, 3-i, 4-ii" },
        { label: "d", text: "1-i, 2-ii, 3-iv, 4-iii" }
      ],
      answer: "a",
      why: "**Maxwell** (series) predicts stress relaxation and creep with instantaneous elastic strain plus viscous flow; **Voigt/Kelvin** (parallel) predicts retarded elastic creep with no instantaneous strain; **Burgers** combines Maxwell and Kelvin elements to represent instantaneous elasticity, delayed elasticity and long-term viscous flow in creep. The ideal spring and dashpot are the purely elastic and purely viscous limits.",
      tags: ["revision"],
    },
    {
      id: "t10-12",
      type: "numerical",
      diff: 3,
      text: "A Maxwell element has spring modulus $E = 1.0\\times10^{6}$ Pa and dashpot viscosity $\\eta = 1.0\\times10^{9}$ Pa·s. Its relaxation time $\\tau$ is:",
      options: [
        { label: "a", text: "1 s" },
        { label: "b", text: "0.001 s" },
        { label: "c", text: "1,000 s" },
        { label: "d", text: "$10^{15}$ s" }
      ],
      answer: "c",
      why: "$\\tau = \\eta/E = 10^{9}/10^{6} = \\mathbf{1000}$ s. Physically, the sample relaxes a large fraction of its stress in about $\\tau$.",
      distractors: {
        b: "0.001 s is $E/\\eta$, the reciprocal.",
        d: "$10^{15}$ multiplies rather than divides.",
      },
      concept: "$\\tau = \\eta/E$ (Maxwell)",
      tags: ["numeric", "formula"],
    },
    {
      id: "t10-13",
      type: "concept",
      diff: 3,
      text: "In a Voigt (Kelvin) element under constant stress, the strain is:",
      options: [
        {
            label: "a",
            text: "exponentially decaying",
        },
        {
            label: "b",
            text: "time-dependent and retarded: $\\varepsilon(t) = \\dfrac{\\sigma}{E}(1 - e^{-t/\\tau})$",
        },
        {
            label: "c",
            text: "instantaneous and constant",
        },
        {
            label: "d",
            text: "always zero",
        }
      ],
      answer: "b",
      why: "Because the dashpot is in **parallel** with the spring, strain cannot be instantaneous: it approaches the equilibrium value $\\sigma/E$ exponentially with time constant $\\tau = \\eta/E$ — ideal for describing creep (retardation), not relaxation.",
      concept: "Voigt: retarded creep · Maxwell: stress relaxation",
      tags: ["confused"],
    },
    {
      id: "t10-14",
      type: "concept",
      diff: 3,
      text: "The Deborah number $De = \\tau_{relaxation}/\\tau_{observation}$ tells us that:",
      options: [
        {
            label: "a",
            text: "It is a fixed material property.",
        },
        {
            label: "b",
            text: "It measures crystallinity.",
        },
        {
            label: "c",
            text: "It equals the glass-transition temperature.",
        },
        {
            label: "d",
            text: "The same material behaves glassy ($De \\gg 1$), rubbery or viscous ($De \\ll 1$) depending on the timescale of observation.",
        }
      ],
      answer: "d",
      why: "The Deborah number compares the material relaxation time with the observation time. If $De\\gg1$, the material cannot relax appreciably during the experiment and appears solid-like; if $De\\ll1$, it relaxes within the observation time and appears more fluid-like. Whether that relaxed response is rubbery or terminally viscous depends on the material's relaxation spectrum and temperature.",
      concept: "De = relaxation time / observation time",
      tags: ["confused"],
    },
    {
      id: "t10-15",
      type: "concept",
      diff: 3,
      text: "Creep curves of an amorphous polymer measured at 40, 60 and 80 °C are shifted along the log-time axis onto one master curve. What physical reasoning makes this shift valid?",
      options: [
        {
          label: "a",
          text: "Each temperature scales the modulus by a fixed factor with unchanged relaxation times, so the curves shift vertically",
        },
        {
          label: "b",
          text: "The glass transition temperature of the polymer rises with the test temperature, so the data fall on one curve",
        },
        {
          label: "c",
          text: "Higher temperature speeds up molecular relaxation, so a short test when hot matches a long test when cold",
        },
        {
          label: "d",
          text: "Temperature changes the elastic modulus but leaves relaxation times unchanged, so the horizontal shift is cosmetic",
        }
      ],
      answer: "c",
      why: "Time–temperature superposition rests on the fact that raising temperature accelerates segmental relaxation, which shifts the response to shorter times. A short hot test therefore mimics a long cold test, and shifting along log time builds a master curve for long-term prediction.",
      concept: "shift factor $a_T$; WLF above Tg, Arrhenius below",
      tags: ["confused"],
      distractors: {
        a: "This describes a vertical shift with fixed relaxation times, but the main effect of temperature is on relaxation rates, so the required shift is along the time axis.",
        b: "The polymer's Tg is a material property that does not change with the test temperature; what changes is how far the test is above Tg and so how fast chains relax.",
        d: "This claims relaxation times do not change with temperature, which is false; the temperature dependence of relaxation times is exactly what justifies and sets the horizontal shift.",
      },
      misconceptions: {
        a: {
          tag: "vertical-shift-instead-of-horizontal",
          kind: "conceptual",
        },
        b: {
          tag: "tg-depends-on-test-temperature",
          kind: "conceptual",
        },
        d: {
          tag: "relaxation-time-temperature-independent",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t10-16",
      type: "statement",
      diff: 2,
      text: "Which statements about the viscoelastic mechanical response of polymers are correct?",
      statements: [
        {
          num: 1,
          text: "For a given polymer under fixed loading conditions, the measured modulus generally falls as the test temperature is raised.",
        },
        {
          num: 2,
          text: "The stiffness a polymer shows depends on the rate or frequency at which the load is applied.",
        },
        {
          num: 3,
          text: "In a creep test at constant stress, the strain of a viscoelastic polymer stays at its initial elastic value after the first jump.",
        },
        {
          num: 4,
          text: "Raising the loading frequency softens a polymer in the same direction as raising the temperature does.",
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
          text: "1, 2 and 4",
        },
        {
          label: "d",
          text: "1 and 2",
        }
      ],
      answer: "d",
      why: "Statements 1 and 2 are true: heating increases segmental mobility so the modulus drops, and faster loading gives chains less time to relax so the response is stiffer. Statement 3 describes an elastic solid, and statement 4 has the direction reversed.",
      distractors: {
        a: "This accepts statement 3 and drops statement 2; it treats the polymer as elastic with constant strain in creep and forgets that stiffness depends on loading rate.",
        b: "This accepts statements 3 and 4 and rejects statement 1; it assumes creep strain stays constant and wrongly equates a higher frequency with a higher temperature.",
        c: "This correctly keeps statements 1 and 2 but also accepts statement 4, confusing time-temperature equivalence: higher frequency acts like lower temperature, so it stiffens.",
      },
      tags: ["confused"],
      misconceptions: {
        a: {
          tag: "creep-strain-constant",
          kind: "conceptual",
        },
        b: {
          tag: "frequency-equals-heating",
          kind: "conceptual",
        },
        c: {
          tag: "frequency-softens-polymer",
          kind: "conceptual",
        },
      },
      qsLevel: 2,
      rev: 2,
    },
    {
      id: "t10-17",
      type: "graph",
      diff: 3,
      text: "Tensile creep strain is plotted against time at three temperatures for one polymer under the same stress: at 20 °C it flattens after a short rise, at 60 °C it keeps rising slowly, and at 90 °C it is still rising steeply. Which reading is most defensible?",
      options: [
        {
          label: "a",
          text: "Temperature has little effect on creep, because every curve starts with the same initial elastic jump in strain",
        },
        {
          label: "b",
          text: "The melting point is about 20 °C, because the flat curve shows strain stops growing once the crystals have melted",
        },
        {
          label: "c",
          text: "Creep is greatest at 20 °C and weakens on heating, because warmer chains relax stress and then need less strain",
        },
        {
          label: "d",
          text: "Creep grows strongly with temperature, fitting rising chain mobility near and above Tg, though three curves cannot fix Tg",
        }
      ],
      answer: "d",
      why: "The strong increase in creep with temperature fits greater segmental mobility as the polymer approaches and passes Tg. Three temperatures show the trend but are too few to locate Tg, which needs a thermal or dynamic mechanical test.",
      concept: "creep ∝ chain mobility (temperature)",
      tags: ["confused"],
      distractors: {
        a: "This ignores the obvious difference in the curves after the initial jump; the time-dependent part grows strongly with temperature, so temperature clearly matters.",
        b: "This reads a flat creep curve as a melting point, but strain stops rising when chains cannot flow, which is a solid-like state well below melting.",
        c: "This inverts the trend shown by the data; warmer chains flow more easily so the creep strain at constant stress grows with temperature instead of shrinking.",
      },
      misconceptions: {
        a: {
          tag: "temperature-ignored-in-creep",
          kind: "observation",
        },
        b: {
          tag: "flat-curve-read-as-melting",
          kind: "conceptual",
        },
        c: {
          tag: "creep-decreases-with-temperature",
          kind: "conceptual",
        },
      },
      qsLevel: 4,
      rev: 2,
    },
    {
      id: "t10-18",
      type: "recall",
      diff: 1,
      text: "A formulator needs a solvent for a non-polar polymer with Hildebrand solubility parameter $\\delta = 17$ MPa$^{1/2}$. The candidate liquids have $\\delta$ values of 12, 16, 23 and 30 MPa$^{1/2}$. Which choice and reasoning is correct?",
      options: [
        {
          label: "a",
          text: "Use the liquid with δ = 16, since similar cohesive energy densities favour mixing, so the polymer should dissolve or swell",
        },
        {
          label: "b",
          text: "Use the liquid with δ = 30, since a large δ difference supplies a driving force that pulls the chains apart into solution",
        },
        {
          label: "c",
          text: "Use the liquid with δ = 23, since δ measures molar mass and a heavier solvent penetrates between the chains better",
        },
        {
          label: "d",
          text: "Use the liquid with δ = 12, since the lowest δ gives the lowest melting point and so softens the polymer into solution",
        }
      ],
      answer: "a",
      why: "The solubility parameter is the square root of the cohesive energy density, and a polymer dissolves or swells in liquids whose δ is close to its own. The 16 liquid is within 1 MPa^½ of the polymer, so it is the best match.",
      concept: "$\\delta = (\\Delta E_{vap}/V)^{1/2}$",
      tags: ["revision"],
      distractors: {
        b: "This treats a large mismatch as a driving force, but a large δ difference means unlike cohesive energies, which opposes mixing and gives poor solubility.",
        c: "This takes δ as a measure of molar mass, but it is derived from cohesive energy density per unit volume, not from molecular weight or size.",
        d: "This links δ to a melting point, but δ does not predict melting temperature; the 12 liquid is also further from 17 than the 16 liquid.",
      },
      misconceptions: {
        b: {
          tag: "large-delta-difference-drives-dissolution",
          kind: "conceptual",
        },
        c: {
          tag: "delta-means-molar-mass",
          kind: "conceptual",
        },
        d: {
          tag: "delta-predicts-melting-point",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t10-19",
      type: "apply",
      diff: 3,
      text: "Using only the Hildebrand solubility-parameter match as a first screening criterion, which solvent family is most compatible with a polyolefin surface (δ ≈ 16 (J/cm³)^½)?",
      options: [
        {
            label: "a",
            text: "Water (δ ≈ 48)",
        },
        {
            label: "b",
            text: "An aliphatic hydrocarbon such as hexane/heptane (δ ≈ 15–16)",
        },
        {
            label: "c",
            text: "Ethanol (δ ≈ 26)",
        },
        {
            label: "d",
            text: "Formamide (δ ≈ 39)",
        }
      ],
      answer: "b",
      why: "The non-polar aliphatic hydrocarbon has a Hildebrand parameter closest to the stated polyolefin value, so it is the best match under this simplified screening criterion. This does not prove that the solvent will dissolve the solid polymer or provide a durable ink bond under ordinary printing conditions. Polyolefin surfaces are often corona- or flame-treated to improve ink adhesion.",
      concept: "δ match → solubility/wetting/adhesion",
      tags: ["revision"],
    },
    {
      id: "t10-20",
      type: "concept",
      diff: 2,
      text: "A weight hangs from a rubber band that has been stretched to about twice its relaxed length. When the band is warmed with a hairdryer, it shortens and lifts the weight. Which explanation is correct?",
      options: [
        {
          label: "a",
          text: "Heating breaks the cross-links, so the freed chains recoil and pull the weight upward as the network relaxes",
        },
        {
          label: "b",
          text: "Heating lengthens the covalent bonds, and the stretched bonds recoil with a larger enthalpic restoring force",
        },
        {
          label: "c",
          text: "Heating raises the entropic restoring force, since stretched chains have few conformations and thermal motion pulls them back",
        },
        {
          label: "d",
          text: "Heating makes the rubber crystallize, and the denser crystalline regions pull the band to a shorter length",
        }
      ],
      answer: "c",
      why: "Rubber elasticity is entropic: stretching reduces the number of accessible chain conformations, and the retractive force is proportional to absolute temperature. Heating at fixed load therefore increases the force and the band contracts, unlike a metal wire which lengthens.",
      concept: "rubber force ∝ T; metal force ∝ bond strain",
      tags: ["confused"],
      distractors: {
        a: "This claims cross-links break on warming; mild warming does not cut covalent cross-links, and fewer cross-links would make the band flow and lengthen, not lift the weight.",
        b: "This gives an enthalpic, bond-stretching origin as in metals, but rubber force comes mainly from entropy, and heating would lengthen the bonds, not shorten the band.",
        d: "This suggests heating induces crystallization, but heating melts crystals; strain-induced crystallization appears on stretching and does not explain contraction on warming.",
      },
      misconceptions: {
        a: {
          tag: "heating-breaks-crosslinks",
          kind: "conceptual",
        },
        b: {
          tag: "rubber-elasticity-enthalpic",
          kind: "conceptual",
        },
        d: {
          tag: "heating-causes-crystallization",
          kind: "conceptual",
        },
      },
      qsLevel: 4,
      rev: 2,
    },
    {
      id: "t10-21",
      type: "numerical",
      diff: 4,
      text: "In the Maxwell model a polymer held at fixed strain relaxes as $\\sigma(t) = \\sigma_0 e^{-t/\\tau}$, with $\\sigma_0 = 5$ MPa and relaxation time $\\tau = 100$ s. Using $e^{-1.5} \\approx 0.223$, the stress remaining at $t = 150$ s, to two decimal places, is:",
      options: [
        {
          label: "a",
          text: "3.88 MPa",
        },
        {
          label: "b",
          text: "0.25 MPa",
        },
        {
          label: "c",
          text: "0.53 MPa",
        },
        {
          label: "d",
          text: "1.12 MPa",
        }
      ],
      answer: "d",
      why: "With $t/\\tau = 150/100 = 1.5$, the stress is $\\sigma = 5\\,e^{-1.5} = 5 \\times 0.223 \\approx 1.12$ MPa. About 22% of the initial stress is left after one and a half relaxation times.",
      distractors: {
        a: "3.88 MPa comes from using $\\sigma_0(1 - e^{-t/\\tau})$, the build-up form of a creep or charging curve, which grows with time instead of decaying.",
        b: "0.25 MPa uses an exponent of $-3$, as if the exponent were $2t/\\tau$ or $\\tau$ were 50 s, so the stress decays twice as fast as it should.",
        c: "0.53 MPa squares the exponent and uses $e^{-(t/\\tau)^2} = e^{-2.25}$, mixing up the single exponential of the Maxwell model with a Gaussian-type decay.",
      },
      concept: "$\\sigma(t) = \\sigma_0e^{-t/\\tau}$",
      tags: ["numeric", "formula"],
      misconceptions: {
        a: {
          tag: "creep-form-used-for-relaxation",
          kind: "mathematical",
        },
        b: {
          tag: "exponent-doubled",
          kind: "mathematical",
        },
        c: {
          tag: "exponent-squared",
          kind: "mathematical",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t10-22",
      type: "assertreason",
      diff: 3,
      assertion: "Increasing the molecular weight of a thermoplastic generally raises its impact strength and toughness.",
      reason: "Longer chains form more entanglements and tie molecules, which must be broken or pulled out before crack growth can proceed.",
      options: [
        { label: "a", text: "A is false, R is true" },
        { label: "b", text: "Both A and R are true, and R is the correct explanation of A" },
        { label: "c", text: "A is true, R is false" },
        { label: "d", text: "Both A and R are true, but R is NOT the correct explanation of A" }
      ],
      answer: "b",
      why: "Increasing molecular weight generally increases entanglement density and the number of load-bearing chain connections, which can improve impact strength and resistance to crack growth until an entanglement-related plateau is approached. The trend is not universal across all grades: crystallinity, phase morphology, defects, temperature and loading rate also influence toughness.",
      concept: "toughness ↑ with MW (entanglement network)",
      tags: ["revision"],
    },
    {
      id: "t10-23",
      type: "concept",
      diff: 3,
      text: "Driving the glass transition with changing frequency in DMA shows that, at higher frequency, the tan-δ peak:",
      options: [
        {
            label: "a",
            text: "stays at exactly the same temperature",
        },
        {
            label: "b",
            text: "moves to absolute zero",
        },
        {
            label: "c",
            text: "moves to higher temperature (the polymer has less time to relax, so a higher temperature is needed)",
        },
        {
            label: "d",
            text: "disappears",
        }
      ],
      answer: "c",
      why: "The glass transition is **frequency-dependent**: at high frequency the segments cannot keep up (short observation time), so Tg shifts **upward** — the same physics as the rate-dependence of DSC Tg.",
      concept: "higher frequency ≡ shorter time ≡ higher apparent Tg",
      tags: ["confused"],
    },
    {
      id: "t10-24",
      type: "numerical",
      diff: 4,
      text: "Gas permeability is $P = D \\times S$. A film has $D = 2\\times10^{-8}$ cm²/s and $S = 3\\times10^{-2}$ cm³(STP)/(cm³·atm). Using 1 atm = 76 cmHg and 1 Barrer = $10^{-10}$ cm³(STP)·cm/(cm²·s·cmHg), the permeability, to two significant figures, is approximately:",
      options: [
        {
          label: "a",
          text: "6.0 Barrer",
        },
        {
          label: "b",
          text: "0.0010 Barrer",
        },
        {
          label: "c",
          text: "0.079 Barrer",
        },
        {
          label: "d",
          text: "456 Barrer",
        }
      ],
      answer: "c",
      why: "The product is $P = (2\\times10^{-8})(3\\times10^{-2}) = 6\\times10^{-10}$ in units per atm. Dividing by 76 cmHg/atm gives $7.9\\times10^{-12}$ per cmHg, and dividing by $10^{-10}$ gives 0.079 Barrer.",
      distractors: {
        a: "6.0 Barrer divides by the Barrer unit but forgets to convert atm to cmHg, so the pressure basis of S stays in atmospheres and the value is 76 times too large.",
        b: "0.0010 Barrer applies the atm to cmHg conversion twice, dividing by 76 two times, which makes the result about 76 times too small.",
        d: "456 Barrer multiplies by 76 when converting from per atm to per cmHg, instead of dividing, so the pressure conversion is inverted and the value is far too large.",
      },
      concept: "$P = D\\times S$",
      tags: ["numeric", "formula"],
      misconceptions: {
        a: {
          tag: "forgot-atm-to-cmhg",
          kind: "mathematical",
        },
        b: {
          tag: "pressure-conversion-applied-twice",
          kind: "mathematical",
        },
        d: {
          tag: "pressure-conversion-inverted",
          kind: "mathematical",
        },
      },
      qsLevel: 4,
      rev: 2,
    },
    {
      id: "t10-25",
      type: "concept",
      diff: 2,
      text: "Two PET films have the same composition. One is quenched amorphous. The other is biaxially stretched and heat-set to about 40% crystallinity, and it shows much lower oxygen permeability. Which explanation is best?",
      options: [
        {
          label: "a",
          text: "Dense crystallites exclude the gas and orientation tightens chain packing, so molecules take a longer, more tortuous path",
        },
        {
          label: "b",
          text: "Crystallites add free volume between the lamellae, which traps oxygen molecules and keeps them from reaching the far side",
        },
        {
          label: "c",
          text: "Crystallites absorb oxygen chemically, so each gas molecule is consumed before it reaches the far face of the film",
        },
        {
          label: "d",
          text: "Stretching breaks the chains, and the shorter chains lie flat and form a sealing skin that blocks the gas",
        }
      ],
      answer: "a",
      why: "Diffusion needs free volume and chain mobility. Crystallites are dense and exclude the permeant, so molecules must go around them along a tortuous path, and orientation packs chains more tightly. Both effects cut diffusion and therefore permeability.",
      concept: "permeation ∝ free volume; crystallites add tortuosity",
      tags: ["revision"],
      distractors: {
        b: "This says crystallites add free volume, but crystalline regions are more tightly packed than amorphous ones and have less free volume, so permeation falls.",
        c: "This proposes chemical absorption, but oxygen is not consumed by PET crystals; the barrier effect is physical, through lower diffusivity and lower solubility in crystallites.",
        d: "This blames chain scission, but stretching orients intact chains and increases their packing; shortened chains would give a weaker and more permeable film.",
      },
      misconceptions: {
        b: {
          tag: "crystallinity-adds-free-volume",
          kind: "conceptual",
        },
        c: {
          tag: "barrier-from-chemical-absorption",
          kind: "conceptual",
        },
        d: {
          tag: "orientation-breaks-chains",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t10-26",
      type: "statement",
      diff: 2,
      text: "Which statements about toughness and impact modification of polymers are correct?",
      statements: [
        {
          num: 1,
          text: "Rubber particles toughen a glassy matrix by triggering crazing and shear yielding around the particles, which absorb energy.",
        },
        {
          num: 2,
          text: "Notched impact bars are used because the notch concentrates stress and reveals how sensitive a polymer is to notches.",
        },
        {
          num: 3,
          text: "An amorphous polymer cooled to below its glass transition temperature loses much of its impact toughness.",
        },
        {
          num: 4,
          text: "Adding rigid mineral filler to a polymer typically raises stiffness but lowers impact toughness unless the filler is specially coupled.",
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
          text: "1 and 2",
        },
        {
          label: "d",
          text: "2 and 3",
        }
      ],
      answer: "b",
      why: "All four are correct. Rubber particles initiate energy-absorbing crazes and shear bands, notches expose notch sensitivity, glassy polymers turn brittle below Tg, and rigid filler gives the usual stiffness-toughness trade-off.",
      distractors: {
        a: "This rejects statement 4 because it assumes that filler always strengthens a polymer, missing the stiffness-toughness trade-off that rigid particles usually cause.",
        c: "This rejects statements 3 and 4, wrongly believing toughness does not change at low temperature and that stiffening fillers also raise toughness.",
        d: "This rejects statements 1 and 4, treating rubber particles as mere softeners that cannot toughen and overlooking the stiffness-toughness trade-off of rigid fillers.",
      },
      tags: ["confused"],
      misconceptions: {
        a: {
          tag: "filler-always-toughens",
          kind: "conceptual",
        },
        c: {
          tag: "toughness-independent-of-temperature",
          kind: "conceptual",
        },
        d: {
          tag: "rubber-only-softens",
          kind: "conceptual",
        },
      },
      qsLevel: 2,
      rev: 2,
    },
    {
      id: "t10-27",
      type: "apply",
      diff: 4,
      text: "A polymer bracket must carry a static load for 1000 hours at 50 °C without exceeding 2% strain. Which test and reasoning is most relevant for the design?",
      options: [
        {
          label: "a",
          text: "Notched impact testing at 50 °C, because a long static load is equivalent to a series of small impacts",
        },
        {
          label: "b",
          text: "Short-term tensile modulus at 23 °C, because the strain under a constant stress is stress divided by that modulus",
        },
        {
          label: "c",
          text: "Melt-flow index measurement, because a higher flow rate in the melt gives the creep strain in service",
        },
        {
          label: "d",
          text: "Long-term creep tests at 50 °C or a master curve, since strain grows with time and short tests underestimate it",
        }
      ],
      answer: "d",
      why: "Viscoelastic strain accumulates with time and temperature, so a short modulus test underestimates the strain after 1000 hours. Design uses long-term creep data or a time–temperature master curve extrapolated to 1000 h at 50 °C.",
      concept: "creep design needs time-based data, not instantaneous modulus",
      tags: ["confused"],
      distractors: {
        a: "This confuses creep with impact; impact tests measure energy at high loading rates, while a static load over weeks causes slow viscoelastic strain, not repeated impacts.",
        b: "This uses a short-term modulus at room temperature, which ignores time and temperature dependence, so it underestimates the strain at 1000 hours and 50 °C.",
        c: "Melt-flow index measures flow of molten polymer under standard conditions, which is a processing property and gives no direct estimate of solid-state creep strain.",
      },
      misconceptions: {
        a: {
          tag: "creep-treated-as-impact",
          kind: "conceptual",
        },
        b: {
          tag: "short-term-modulus-used-for-long-term",
          kind: "conceptual",
        },
        c: {
          tag: "melt-flow-predicts-creep",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t10-28",
      type: "higher",
      diff: 4,
      text: "A tyre compound is tuned for high hysteretic grip, while a vibration isolator must limit heat build-up. Which measurement most directly quantifies energy dissipated per deformation cycle?",
      options: [
        {
            label: "a",
            text: "The area enclosed by the cyclic stress–strain loop, representing dissipated work per unit volume for each cycle.",
        },
        {
            label: "b",
            text: "The monotonic tensile strength, which is the maximum stress reached before the material fails in a tensile test.",
        },
        {
            label: "c",
            text: "The long-time static compliance, relating creep strain to applied stress after a sustained load rather than cyclic loss.",
        },
        {
            label: "d",
            text: "The storage modulus $E'$, which measures the in-phase elastic component and energy stored during oscillation.",
        }
      ],
      answer: "a",
      why: "The hysteresis-loop area is the work dissipated per unit volume in one loading–unloading cycle. Storage modulus describes the elastic component; tensile strength and static compliance do not directly measure cyclic energy loss.",
      concept: "Hysteresis-loop area measures dissipated energy per cycle.",
      tags: [
        "confused"
      ],
      distractors: {
        d: "Storage modulus describes energy stored elastically, not the loop's dissipated area.",
        b: "Tensile strength is a failure stress, not a measure of cyclic hysteresis.",
        c: "Static compliance describes time-dependent deformation under load, not energy dissipated per cycle.",
      },
    },
    {
      id: "t10-29",
      type: "concept",
      diff: 3,
      text: "A glassy polymer under tensile stress develops a planar region containing microvoids bridged by oriented fibrils. What is this feature?",
      options: [
        { label: "a", text: "A craze" },
        { label: "b", text: "A fully open crack with no material bridging its faces" },
        { label: "c", text: "A crystalline spherulite" },
        { label: "d", text: "A shear band with no volume change" }
      ],
      answer: "a",
      why: "A **craze** is a microvoided, fibril-bridged region that forms roughly perpendicular to tensile stress. It can carry load through the oriented fibrils and may precede crack propagation.",
      distractors: {
        b: "A crack is an open fracture discontinuity; a craze still contains load-bearing fibrils.",
        c: "A spherulite is a crystalline morphology, not a tensile damage zone.",
        d: "Shear yielding is localized plastic flow along maximum-shear planes, not a microvoid/fibril structure."
      },
      concept: "Crazing is not the same as cracking.",
      tags: ["confused"]
    },
    {
      id: "t10-30",
      type: "apply",
      diff: 3,
      text: "A sharply notched amorphous PMMA bracket bends and yields without breaking in a slow bend test at 23 °C. The same bracket is then struck at a much higher loading rate at −20 °C. Which outcome is most likely, and why?",
      options: [
        {
          label: "a",
          text: "It yields as before, because the fracture mode is fixed by the polymer chemistry and is not changed by test temperature or loading rate.",
        },
        {
          label: "b",
          text: "It becomes more ductile, because cooling stiffens the chains and a stiffer chain network can absorb more energy before it breaks.",
        },
        {
          label: "c",
          text: "It fractures in a brittle manner from the notch, because chain segments have little time or mobility to rearrange and the notch concentrates stress.",
        },
        {
          label: "d",
          text: "It fractures less readily, because the sharp notch blunts the crack tip and spreads the load over a larger cross-section of material.",
        }
      ],
      answer: "c",
      why: "Cooling and faster loading both cut the time and mobility available for segmental rearrangement, so the polymer cannot dissipate energy by yielding. The notch raises the local stress, so a crack starts there and runs in a brittle way.",
      distractors: {
        a: "This treats fracture mode as a fixed material property, but temperature, strain rate and notches all shift the ductile to brittle balance in polymers.",
        b: "This confuses stiffness with toughness; lower temperature reduces segmental mobility, so less plastic deformation is possible and the part becomes more brittle.",
        d: "This misreads the notch; a sharp notch is a stress concentrator that raises local stress at the tip rather than blunting it or spreading the load.",
      },
      concept: "Lower temperature + higher strain rate + notch → brittle-fracture tendency.",
      tags: ["revision"],
      misconceptions: {
        a: {
          tag: "fracture-independent-of-conditions",
          kind: "conceptual",
        },
        b: {
          tag: "stiffer-means-tougher",
          kind: "conceptual",
        },
        d: {
          tag: "notch-removes-stress-concentration",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t10-31",
      type: "numerical",
      diff: 4,
      text: "A cracked polymer plate has an edge crack of length $a = 2.5$ mm and carries an applied stress of $\\sigma = 40$ MPa. Take $K = Y\\sigma\\sqrt{\\pi a}$ with $Y = 1$ and $K_{IC} = 2.5$ MPa$\\sqrt{\\text{m}}$. Which result and conclusion are correct, to about two significant figures?",
      options: [
        {
          label: "a",
          text: "$K \\approx 3.5$ MPa$\\sqrt{\\text{m}}$, which exceeds $K_{IC}$, so unstable crack growth is predicted.",
        },
        {
          label: "b",
          text: "$K \\approx 2.0$ MPa$\\sqrt{\\text{m}}$, which is below $K_{IC}$, so the crack is predicted to stay stable.",
        },
        {
          label: "c",
          text: "$K \\approx 110$ MPa$\\sqrt{\\text{m}}$, which far exceeds $K_{IC}$, so the plate is predicted to fail.",
        },
        {
          label: "d",
          text: "$K \\approx 0.31$ MPa$\\sqrt{\\text{m}}$, which is below $K_{IC}$, so the crack is predicted to stay stable.",
        }
      ],
      answer: "a",
      why: "Convert the crack length to metres: a = 0.0025 m. Then K = 40 × √(π × 0.0025) = 40 × 0.0886 = 3.5 MPa√m. Because 3.5 is greater than K_IC = 2.5, the criterion K ≥ K_IC predicts fracture.",
      distractors: {
        b: "This value, 2.0, comes from dropping the factor π inside the square root; including π gives 3.5, which is above K_IC and not below it.",
        c: "This value comes from putting a = 2.5 into the formula in millimetres instead of metres, which inflates K by a factor of about thirty.",
        d: "This value, 0.31, comes from multiplying by πa without taking the square root, so the result is far too small and gives a false safe conclusion.",
      },
      concept: "K = Yσ√(πa); fracture criterion K ≥ K_IC.",
      tags: ["numeric", "formula"],
      misconceptions: {
        b: {
          tag: "omitted-pi-in-sqrt",
          kind: "mathematical",
        },
        c: {
          tag: "crack-length-not-in-metres",
          kind: "mathematical",
        },
        d: {
          tag: "forgot-square-root",
          kind: "mathematical",
        },
      },
      qsLevel: 4,
      rev: 2,
    },
    {
      id: "t10-32",
      type: "apply",
      diff: 2,
      text: "A laboratory must measure the indentation resistance of a soft elastomer and a rigid engineering-plastic specimen. Which pairing is most appropriate from the lecture's hardness methods?",
      options: [
        { label: "a", text: "Rockwell for the soft elastomer only; Shore A for every rigid plastic." },
        { label: "b", text: "Izod for the elastomer; Charpy for the rigid plastic." },
        { label: "c", text: "Shore A for the soft elastomer; Shore D or Rockwell for the rigid plastic." },
        { label: "d", text: "Melt-flow index for both, because MFI is a surface-indentation test." }
      ],
      answer: "c",
      why: "The lesson associates **Shore A** with soft elastomers, **Shore D** with rigid plastics/hard rubbers, and **Rockwell** with rigid engineering plastics.",
      distractors: {
        a: "This reverses the usual Shore A and Shore D applications.",
        b: "Izod and Charpy are impact tests, not indentation-hardness tests.",
        d: "MFI measures melt flow under specified conditions, not surface hardness."
      },
      concept: "Hardness method selection: Shore A / Shore D / Rockwell.",
      tags: ["revision"]
    },
    {
      id: "t10-33",
      type: "compare",
      diff: 3,
      text: "Sample A, a polymer melt, shows a steady-state viscosity that falls from 800 to 200 Pa·s when the shear rate is raised from 1 to 100 s⁻¹. Sample B is held at a constant shear rate of 10 s⁻¹, and its viscosity drifts down from 500 to 300 Pa·s over 60 s, then recovers at rest. How are A and B correctly classified?",
      options: [
        {
          label: "a",
          text: "A is thixotropic because its viscosity falls, and B is pseudoplastic because its viscosity changes during the test.",
        },
        {
          label: "b",
          text: "A is pseudoplastic (shear-thinning) and B is thixotropic, because B depends on time under constant shear.",
        },
        {
          label: "c",
          text: "A is dilatant and B is rheopectic, because both show a large change in viscosity under shear.",
        },
        {
          label: "d",
          text: "Both are pseudoplastic, because a falling viscosity is called shear thinning whether rate or time causes it.",
        }
      ],
      answer: "b",
      why: "Sample A's viscosity depends on shear rate at steady state, which defines pseudoplastic (shear-thinning) flow. Sample B's viscosity falls with time at fixed shear rate and recovers at rest, which defines thixotropy.",
      distractors: {
        a: "This swaps the two definitions; thixotropy is the time-dependent effect at constant shear rate, while the rate-dependent drop in A is pseudoplastic behaviour.",
        c: "Dilatancy and rheopexy describe viscosity that rises with shear rate or time, so they cannot describe two samples that both thin.",
        d: "This ignores the rate versus time distinction; pseudoplasticity depends on shear rate, whereas B's drift at constant rate with recovery at rest is thixotropy.",
      },
      concept: "Pseudoplastic = shear-rate dependence; thixotropic = time dependence.",
      tags: ["confused"],
      misconceptions: {
        a: {
          tag: "swapped-pseudoplastic-thixotropic",
          kind: "conceptual",
        },
        c: {
          tag: "thinning-confused-with-thickening",
          kind: "observation",
        },
        d: {
          tag: "rate-time-dependence-not-distinguished",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t10-34",
      type: "concept",
      diff: 3,
      text: "A concentrated suspension resists flow until a minimum stress is exceeded, then flows. Which rheological model best describes this behaviour?",
      options: [
        { label: "a", text: "Newtonian fluid" },
        { label: "b", text: "Pseudoplastic fluid with no yield stress" },
        { label: "c", text: "Rheopectic fluid" },
        { label: "d", text: "Bingham plastic" }
      ],
      answer: "d",
      why: "A **Bingham plastic** behaves like a rigid body below a yield stress and flows after that threshold is exceeded.",
      distractors: {
        a: "A Newtonian fluid flows at any nonzero shear stress and has constant viscosity at fixed conditions.",
        b: "Shear-thinning describes viscosity falling with shear rate; it does not by itself specify a yield-stress threshold.",
        c: "Rheopexy is time-dependent viscosity increase under constant shear."
      },
      concept: "Bingham plastic: finite yield stress before flow.",
      tags: ["revision"]
    },
    {
      id: "t10-35",
      type: "apply",
      diff: 3,
      text: "An insulating polymer component must withstand a specified electric field without dielectric breakdown. Which property is the direct design criterion?",
      options: [
        { label: "a", text: "Elongation at break" },
        { label: "b", text: "Dielectric strength" },
        { label: "c", text: "Melt-flow index" },
        { label: "d", text: "Limiting oxygen index" }
      ],
      answer: "b",
      why: "The lesson defines **dielectric strength** as the maximum electric field a material can withstand before breakdown. Resistivity and dielectric constant are also electrical properties, but they answer different design questions.",
      distractors: {
        a: "Elongation at break measures tensile deformation before failure.",
        c: "MFI is a melt-processing quality/flow measure.",
        d: "LOI measures the oxygen concentration needed to sustain combustion."
      },
      concept: "Dielectric strength = electric field at breakdown.",
      tags: ["revision"]
    },
    {
      id: "t10-36",
      type: "statement",
      diff: 3,
      text: "Which statements about optical and flammability behaviour of polymers are correct?",
      statements: [
        {
          num: 1,
          text: "Semi-crystalline HDPE is usually transparent in thick sections, because its crystallites are much smaller than visible wavelengths.",
        },
        {
          num: 2,
          text: "Spherulites in a semi-crystalline polymer differ in refractive index from the surrounding amorphous phase, so they scatter light and reduce transparency.",
        },
        {
          num: 3,
          text: "A birefringent injection-moulded amorphous part shows that the polymer has crystallised during moulding.",
        },
        {
          num: 4,
          text: "A polymer with a limiting oxygen index of 28% needs at least 28% oxygen in an oxygen/nitrogen mixture to keep burning, so it self-extinguishes in air at about 21% oxygen.",
        }
      ],
      options: [
        {
          label: "a",
          text: "1 and 2 only",
        },
        {
          label: "b",
          text: "2 and 4 only",
        },
        {
          label: "c",
          text: "3 and 4 only",
        },
        {
          label: "d",
          text: "1, 2 and 3",
        }
      ],
      answer: "b",
      why: "Spherulites have a different refractive index from the amorphous matrix and scatter light, so statement 2 is true. An LOI of 28% is above the 21% oxygen in air, so the polymer self-extinguishes, making statement 4 true. Statements 1 and 3 are false.",
      distractors: {
        a: "This accepts statement 1 and rejects 4; crystallites and spherulites scatter light so HDPE is translucent, and a high LOI does mean self-extinguishing in air.",
        c: "This accepts statement 3 and rejects 2; birefringence comes from frozen-in molecular orientation, which amorphous parts can show, and spherulites do scatter light.",
        d: "This accepts statements 1 and 3 and rejects 4; it treats crystallites as too small to scatter and birefringence as proof of crystallinity, both wrong.",
      },
      concept: "Optical clarity / scattering / birefringence; LOI definition.",
      tags: ["revision"],
      misconceptions: {
        a: {
          tag: "crystallites-do-not-scatter-light",
          kind: "conceptual",
        },
        c: {
          tag: "birefringence-means-crystallinity",
          kind: "conceptual",
        },
        d: {
          tag: "loi-direction-misread",
          kind: "conceptual",
        },
      },
      qsLevel: 4,
      rev: 2,
    },
    {
      "id": "t10-37",
      "type": "match",
      "diff": 2,
      "text": "Match each mechanical-property group with the measurement description given in the lecture.",
      "tableRows": [
        [
          "1",
          "Short-term",
          "",
          "(i) time-dependent deformation or stress decay"
        ],
        [
          "2",
          "Long-term",
          "",
          "(ii) constant-rate stress or strain tests"
        ],
        [
          "3",
          "Surface",
          "",
          "(iii) surface-related mechanical behaviour"
        ]
      ],
      "options": [
        {
          "label": "a",
          "text": "1–iii, 2–ii, 3–i"
        },
        {
          "label": "b",
          "text": "1–i, 2–iii, 3–ii"
        },
        {
          "label": "c",
          "text": "1–ii, 2–i, 3–iii"
        },
        {
          "label": "d",
          "text": "1–i, 2–ii, 3–iii"
        }
      ],
      "answer": "c",
      "why": "The slide classifies plastics mechanical properties as short-term, long-term and surface properties. Short-term properties are measured at a constant rate of stress or strain in modes such as tension, compression, flexure and shear. Long-term properties measure deformation or stress decay with time, including creep and stress relaxation.",
      "distractors": {
        "a": "This assigns the surface category to short-term and reverses the time-dependent and constant-rate groups.",
        "b": "This assigns time-dependent behaviour to short-term and the surface category to long-term.",
        "d": "This assigns time-dependent measurements to short-term and constant-rate tests to long-term."
      },
      "concept": "Short-term, long-term and surface mechanical-property classification",
      "tags": [
        "reviewed",
        "revision"
      ],
      "qsLevel": 2,
      "sub": "T10.1",
      "misconceptions": {
        "a": {
          "tag": "misclassified-surface-properties",
          "kind": "conceptual"
        },
        "b": {
          "tag": "misassigned-property-measurement-groups",
          "kind": "conceptual"
        },
        "d": {
          "tag": "swapped-short-and-long-term-properties",
          "kind": "conceptual"
        }
      },
      "qsScore": 93
    },
    {
      "id": "t10-38",
      "type": "match",
      "diff": 2,
      "text": "Match each tensile-test term with the definition printed in the lecture.",
      "tableRows": [
        [
          "1",
          "Gauge length",
          "",
          "(i) original distance between the two marks on the test piece"
        ],
        [
          "2",
          "Yield point",
          "",
          "(ii) first point where strain increases without an increase in stress"
        ],
        [
          "3",
          "Proportional limit",
          "",
          "(iii) greatest stress sustained without deviation from stress–strain proportionality"
        ],
        [
          "4",
          "Secant modulus",
          "",
          "(iv) total stress divided by corresponding strain at a selected point"
        ]
      ],
      "options": [
        {
          "label": "a",
          "text": "1–i, 2–ii, 3–iii, 4–iv"
        },
        {
          "label": "b",
          "text": "1–ii, 2–i, 3–iv, 4–iii"
        },
        {
          "label": "c",
          "text": "1–iii, 2–iv, 3–i, 4–ii"
        },
        {
          "label": "d",
          "text": "1–iv, 2–iii, 3–ii, 4–i"
        }
      ],
      "answer": "a",
      "why": "Gauge length is the original marked length over which elongation is measured. The slide defines yield point as the first point where strain increases without an increase in stress, proportional limit as the greatest stress retaining proportionality, and secant modulus as stress divided by corresponding strain at a selected point.",
      "distractors": {
        "b": "This assigns the gauge-length definition to yield point and exchanges the proportional-limit and secant-modulus definitions.",
        "c": "This assigns the proportional-limit definition to gauge length and misplaces the other three terms.",
        "d": "This reverses the source definitions for gauge length, yield point and secant modulus."
      },
      "concept": "Lecture definitions of gauge length, yield point, proportional limit and secant modulus",
      "tags": [
        "reviewed",
        "revision"
      ],
      "qsLevel": 2,
      "sub": "T10.1",
      "misconceptions": {
        "b": {
          "tag": "swapped-gauge-and-yield-definitions",
          "kind": "conceptual"
        },
        "c": {
          "tag": "confused-stress-limit-with-measurement-length",
          "kind": "conceptual"
        },
        "d": {
          "tag": "reversed-tensile-terminology",
          "kind": "conceptual"
        }
      },
      "qsScore": 92
    },
    {
      "id": "t10-39",
      "type": "sequence",
      "diff": 3,
      "text": "Which ordered description matches the A–F molecular deformation stages in the lecture's tensile stress–strain curve?",
      "options": [
        {
          "label": "a",
          "text": "A–B: chain slippage; A–C: fracture; C–D: instantaneous recovery; D–E: elastic bending; E–F: cross-link formation."
        },
        {
          "label": "b",
          "text": "A–B: necking; A–C: viscous flow; C–D: bond rupture; D–E: proportional elasticity; E–F: immediate recovery."
        },
        {
          "label": "c",
          "text": "A–B: molecular orientation; A–C: yielding; C–D: fracture; D–E: bond bending; E–F: elastic recovery."
        },
        {
          "label": "d",
          "text": "A–B: bond bending and stretching; A–C: recoverable elastic response to the proportionality limit; C–D: straightening without slippage; D–E: deformation without increased stress; E–F: slippage/orientation and failure."
        }
      ],
      "answer": "d",
      "why": "The source describes A–B as near-instantaneous bond bending and stretching, A–C as the recoverable elastic region up to the proportionality limit, C–D as molecular straightening without slippage, D–E as deformation without increased stress, and E–F as slippage and orientation followed by failure at F.",
      "distractors": {
        "a": "This places molecular slippage at the start and fracture before the proportionality limit, reversing the source sequence.",
        "b": "This moves necking and viscous flow into early regions and assigns immediate recovery to the final stage.",
        "c": "This places orientation before the elastic and straightening regions and misassigns fracture to C–D."
      },
      "concept": "A–F tensile deformation sequence from bond response to chain slippage and failure",
      "tags": [
        "reviewed",
        "revision"
      ],
      "qsLevel": 3,
      "sub": "T10.1",
      "misconceptions": {
        "a": {
          "tag": "reversed-early-and-late-deformation-stages",
          "kind": "observation"
        },
        "b": {
          "tag": "misplaced-necking-and-viscous-flow",
          "kind": "observation"
        },
        "c": {
          "tag": "misordered-orientation-and-fracture",
          "kind": "observation"
        }
      },
      "qsScore": 93
    },
    {
      "id": "t10-40",
      "type": "recall",
      "diff": 2,
      "text": "Which combination matches the lecture's tensile-test standard, specimen and testing equipment?",
      "options": [
        {
          "label": "a",
          "text": "ASTM D790; rectangular flexural bar; pendulum impact tester for tensile loading."
        },
        {
          "label": "b",
          "text": "ASTM D256; notched Izod specimen; universal testing machine used only for impact testing."
        },
        {
          "label": "c",
          "text": "ASTM D638; rectangular beam specimen; a three-point loading fixture used for tensile strength."
        },
        {
          "label": "d",
          "text": "ASTM D638 with the listed IS/JIS/ISO/BS standards; a dumb-bell specimen tested on a universal testing machine."
        }
      ],
      "answer": "d",
      "why": "The lecture lists ASTM D638, IS-8453, JIS-7113, ISO-1184 and BS-2782 for tensile properties. It shows a dumb-bell-shaped specimen and a universal testing machine for tension or compression testing.",
      "distractors": {
        "a": "ASTM D790 and a rectangular bar belong to the flexural-property section rather than the tensile test.",
        "b": "ASTM D256 and a notched specimen are listed for pendulum impact testing, not tensile testing.",
        "c": "The lecture shows a dumb-bell specimen and does not describe tensile testing with a three-point flexural fixture."
      },
      "concept": "Tensile-test standards, dumb-bell specimen and universal testing machine",
      "tags": [
        "reviewed",
        "revision"
      ],
      "qsLevel": 2,
      "sub": "T10.1",
      "misconceptions": {
        "a": {
          "tag": "confused-with-flexural-testing",
          "kind": "conceptual"
        },
        "b": {
          "tag": "confused-with-impact-testing",
          "kind": "conceptual"
        },
        "c": {
          "tag": "confused-with-flexural-fixture",
          "kind": "conceptual"
        }
      },
      "qsScore": 94
    },
    {
      "id": "t10-41",
      "type": "graph",
      "diff": 3,
      "text": "For the PMMA stress–strain plot in the lecture, what is the stated effect of decreasing temperature and increasing strain rate?",
      "options": [
        {
          "label": "a",
          "text": "Decreasing temperature lowers modulus and tensile strength while increasing elongation; faster loading reverses those changes."
        },
        {
          "label": "b",
          "text": "Decreasing temperature raises modulus and tensile strength while lowering percentage elongation; increasing strain rate has the same stated effects."
        },
        {
          "label": "c",
          "text": "Decreasing temperature raises elongation while lowering tensile strength; increasing strain rate produces a softer response."
        },
        {
          "label": "d",
          "text": "Decreasing temperature changes modulus but leaves tensile strength and elongation unchanged; strain rate affects only failure time."
        }
      ],
      "answer": "b",
      "why": "The p.137 slide states that decreasing temperature increases modulus and tensile strength and decreases percentage elongation. It states that increasing strain rate produces the same effects as decreasing temperature for the plotted thermoplastic response.",
      "distractors": {
        "a": "This reverses the three directions stated beside the lecture's temperature-dependent PMMA plot.",
        "c": "The source states that decreasing temperature lowers elongation and raises tensile strength, not the reverse.",
        "d": "The slide lists changes in all three plotted properties rather than modulus alone."
      },
      "concept": "Temperature and strain-rate effects on thermoplastic tensile response",
      "tags": [
        "reviewed",
        "revision"
      ],
      "qsLevel": 3,
      "sub": "T10.1",
      "misconceptions": {
        "a": {
          "tag": "reversed-temperature-property-trends",
          "kind": "observation"
        },
        "c": {
          "tag": "reversed-strength-and-elongation-trends",
          "kind": "observation"
        },
        "d": {
          "tag": "missed-multiple-property-effects",
          "kind": "observation"
        }
      },
      "qsScore": 94
    },
    {
      "id": "t10-42",
      "type": "match",
      "diff": 2,
      "text": "Match the flexural test arrangement with the loading description in the lecture.",
      "tableRows": [
        [
          "1",
          "Three-point loading",
          "",
          "(i) one central load on a simply supported beam"
        ],
        [
          "2",
          "Four-point loading",
          "",
          "(ii) two equal loads spaced from adjacent supports"
        ],
        [
          "3",
          "Test specimen",
          "",
          "(iii) rectangular bar cut from sheet, plate or moulded shape"
        ],
        [
          "4",
          "General scope",
          "",
          "(iv) rigid and semi-rigid materials; flexible materials when they break or fail in the outer fibre"
        ]
      ],
      "options": [
        {
          "label": "a",
          "text": "1–i, 2–ii, 3–iii, 4–iv"
        },
        {
          "label": "b",
          "text": "1–ii, 2–i, 3–iv, 4–iii"
        },
        {
          "label": "c",
          "text": "1–i, 2–iii, 3–ii, 4–iv"
        },
        {
          "label": "d",
          "text": "1–iii, 2–ii, 3–i, 4–iv"
        }
      ],
      "answer": "a",
      "why": "The lecture describes three-point loading as a central load on a simply supported beam and four-point loading as two equal loads spaced from adjacent supports. It uses rectangular bars and states that the methods generally apply to rigid and semi-rigid materials; flexible materials are assessable when they break or fail in the outer fibre. Listed standards include ASTM D790, JIS-7203-1982 and BS-2782.",
      "distractors": {
        "b": "This exchanges the central and two-load arrangements and misassigns specimen form and material scope.",
        "c": "This assigns the rectangular specimen description to four-point loading and swaps the two loading methods.",
        "d": "This assigns the specimen form to three-point loading and places the central-load description under the specimen row."
      },
      "concept": "Flexural loading methods, specimen form, scope and listed test standards",
      "tags": [
        "reviewed",
        "revision"
      ],
      "qsLevel": 2,
      "sub": "T10.2",
      "misconceptions": {
        "b": {
          "tag": "swapped-three-and-four-point-tests",
          "kind": "conceptual"
        },
        "c": {
          "tag": "misassigned-flexural-specimen",
          "kind": "conceptual"
        },
        "d": {
          "tag": "confused-loading-method-with-specimen",
          "kind": "conceptual"
        }
      },
      "qsScore": 93
    },
    {
      "id": "t10-43",
      "type": "match",
      "diff": 2,
      "text": "Match each pendulum impact method with the specimen position and reporting detail stated in the lecture.",
      "tableRows": [
        [
          "1",
          "Izod",
          "",
          "(i) specimen clamped with notch facing the striker; energy read directly from the scale in in-lb or ft-lb"
        ],
        [
          "2",
          "Charpy",
          "",
          "(ii) specimen horizontal and supported at both ends; complete breaks accepted; result per thickness in ft-lb/in"
        ]
      ],
      "options": [
        {
          "label": "a",
          "text": "1–ii, 2–i"
        },
        {
          "label": "b",
          "text": "1–i, 2–ii"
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
      "why": "For Izod, the specimen is clamped with its notched end facing the striking edge, and the impact value is read directly from the scale in in-lb or ft-lb. For Charpy, the specimen is mounted horizontally and supported at both ends; only complete breaks are accepted, and the result is reported per specimen thickness in ft-lb/in. of notch for notched specimens and ft-lb/in. for unnotched specimens.",
      "distractors": {
        "a": "This exchanges the Izod clamping arrangement and the horizontal Charpy support arrangement.",
        "c": "This assigns the same orientation to both tests and omits the Charpy support condition.",
        "d": "This reverses both specimen arrangements described in the source for the two pendulum impact methods."
      },
      "concept": "Izod and Charpy specimen orientation, support and result reporting",
      "tags": [
        "reviewed",
        "revision"
      ],
      "qsLevel": 2,
      "sub": "T10.2",
      "misconceptions": {
        "a": {
          "tag": "swapped-izod-charpy-setups",
          "kind": "conceptual"
        },
        "c": {
          "tag": "missed-distinct-specimen-position",
          "kind": "conceptual"
        },
        "d": {
          "tag": "reversed-impact-test-fixtures",
          "kind": "conceptual"
        }
      },
      "qsScore": 93
    },
    {
      "id": "t10-44",
      "type": "match",
      "diff": 2,
      "text": "Match each stress-related term with the definition given on the lecture slide.",
      "tableRows": [
        [
          "1",
          "Stress-optical sensitivity",
          "",
          "(i) magnification of applied stress near a notch, crack, void or inclusion"
        ],
        [
          "2",
          "Stress concentration",
          "",
          "(ii) double refraction of light when a material is under stress"
        ]
      ],
      "options": [
        {
          "label": "a",
          "text": "1–i, 2–ii"
        },
        {
          "label": "b",
          "text": "1–i, 2–i"
        },
        {
          "label": "c",
          "text": "1–ii, 2–ii"
        },
        {
          "label": "d",
          "text": "1–ii, 2–i"
        }
      ],
      "answer": "d",
      "why": "Stress-optical sensitivity is the ability of a material to exhibit double refraction of light when placed under stress. Stress concentration is the magnification of applied stress near a notch, crack, void, inclusion or other stress raiser.",
      "distractors": {
        "a": "This assigns double refraction to stress concentration and notch-related magnification to optical sensitivity.",
        "b": "This gives the double-refraction definition to both terms and does not distinguish stress raisers.",
        "c": "This assigns the same stress-raiser definition to both terms and omits the optical response."
      },
      "concept": "Stress-optical sensitivity versus stress concentration",
      "tags": [
        "reviewed",
        "revision"
      ],
      "qsLevel": 2,
      "sub": "T10.3",
      "misconceptions": {
        "a": {
          "tag": "swapped-optical-and-concentration-definitions",
          "kind": "conceptual"
        },
        "b": {
          "tag": "collapsed-distinct-stress-terms",
          "kind": "conceptual"
        },
        "c": {
          "tag": "confused-light-response-with-stress-raiser",
          "kind": "conceptual"
        }
      },
      "qsScore": 92
    },
    {
      "id": "t10-45",
      "type": "sequence",
      "diff": 2,
      "text": "Which sequence gives the three stages of gas or vapour permeability through a polymer, in the order shown in the lecture?",
      "options": [
        {
          "label": "a",
          "text": "Diffusion through the polymer → absorption into the polymer → desorption from the far surface."
        },
        {
          "label": "b",
          "text": "Desorption from the polymer surface → absorption into the polymer → diffusion through the polymer."
        },
        {
          "label": "c",
          "text": "Absorption into the polymer → diffusion through the polymer → desorption from the surface and removal."
        },
        {
          "label": "d",
          "text": "Absorption into the polymer → desorption from the surface → diffusion through the polymer."
        }
      ],
      "answer": "c",
      "why": "The lecture lists absorption of the permeating species into the polymer, diffusion through the polymer, and desorption from the surface followed by removal. It identifies solubility and diffusivity, chain packing, side-group complexity, polarity, crystallinity, orientation, fillers, humidity and plasticization as factors.",
      "distractors": {
        "a": "This places diffusion before absorption and therefore reverses the first two stages in the source sequence.",
        "b": "This begins with desorption before the species has entered or crossed the polymer.",
        "d": "This places desorption before diffusion through the polymer, reversing the final two stages."
      },
      "concept": "Absorption, diffusion and desorption stages of polymer permeability",
      "tags": [
        "reviewed",
        "revision"
      ],
      "qsLevel": 2,
      "sub": "T10.8",
      "misconceptions": {
        "a": {
          "tag": "reversed-absorption-and-diffusion",
          "kind": "observation"
        },
        "b": {
          "tag": "desorption-before-permeation",
          "kind": "observation"
        },
        "d": {
          "tag": "reversed-diffusion-and-desorption",
          "kind": "observation"
        }
      },
      "qsScore": 92
    },
  ],
};

export default T10;
