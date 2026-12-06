import type { Lesson } from "./types";

/** Sequence 01 · Sage — estimation, bounds and sanity checks. */
export const rank01: Lesson[] = [
  {
    id: "fermi-estimation", rank: 1, title: "Fermi Estimation", minutes: 15,
    description: "Break an unknown quantity into factors you can estimate.",
    objective: "Decompose a quantity into estimable factors, use round numbers and powers of ten, and combine estimates with an awareness of error.",
    body: [
      "A Fermi estimate finds an order of magnitude quickly by splitting a hard question into factors you can reason about. A typical form is the number of people × the fraction who do something × how often × the size of each. The goal is the right power of ten, not the exact digits.",
      "Use round, memorable anchors: the number of seconds in a year is about 3 × 10⁷, there are 1,440 minutes in a day, and there are roughly 8,800 hours in a year. Anchors turn into factors without any lookup.",
      "Errors multiply when quantities multiply. If four factors are each uncertain by a factor of 2, the product can be off by up to 2⁴ = 16. Independent over- and under-estimates partly cancel, so honest estimates of each factor combine better than one wild guess.",
      "Work in scientific notation: (3 × 10⁵)(2 × 10³) = 6 × 10⁸. Multiply the coefficients and add the exponents. A handy fact is that two factors of 3 make about 10, since 3 × 3 = 9.",
      "State your model and assumptions aloud. In an interview the reasoning matters more than the digits, and an estimate whose steps are explained can be improved one factor at a time."
    ],
    formulas: [
      { label: "Fermi form", text: "quantity = N × fraction × rate × size" },
      { label: "Scientific notation", text: "(a × 10ᵖ)(b × 10ᑫ) = ab × 10ᵖ⁺ᑫ" },
      { label: "Error compounding", text: "k factors each off by up to ×2 ⟹ the product is off by up to ×2ᵏ" },
      { label: "Seconds in a year", text: "about 3 × 10⁷ (π × 10⁷ is a good approximation)" }
    ],
    examples: [
      { title: "Seconds in a lifetime", problem: "Estimate the number of seconds in 80 years.", steps: [
        "One year is about 3 × 10⁷ seconds.",
        "So 80 years is about 80 × 3 × 10⁷ = 240 × 10⁷ = 2.4 × 10⁹ seconds.",
        "That is roughly 2.5 billion seconds."
      ] },
      { title: "Breaths per day", problem: "Estimate how many breaths a person takes in a day.", steps: [
        "A resting person takes about 15 breaths per minute.",
        "A day has 1,440 ≈ 1.4 × 10³ minutes.",
        "The product is about 15 × 1.4 × 10³ ≈ 2 × 10⁴, so roughly 20,000 breaths per day."
      ] },
      { title: "Compounding error", problem: "Four factors are each uncertain by up to a factor of 2. How wrong can the product be?", steps: [
        "In the worst case all four errors point the same way, giving 2⁴ = 16 times too large or too small.",
        "Independent errors usually partly cancel, so the typical error is smaller.",
        "That is why you estimate each factor honestly instead of rounding every factor in the same direction."
      ] }
    ],
    quiz: [
      { question: "What is the main goal of a Fermi estimate?", options: ["The exact value", "The right order of magnitude", "A lower bound only", "A proof"], answer: 1, difficulty: "easy", explanation: "A Fermi estimate is judged on its power of ten and on the soundness of its steps." },
      { question: "(3 × 10⁴) × (2 × 10³) =", options: ["6 × 10⁷", "6 × 10¹²", "5 × 10⁷", "6 × 10⁶"], answer: 0, difficulty: "easy", explanation: "Multiply the coefficients (3 × 2 = 6) and add the exponents (4 + 3 = 7)." },
      { question: "About how many seconds are there in one year?", options: ["3 × 10⁵", "3 × 10⁶", "3 × 10⁷", "3 × 10⁹"], answer: 2, difficulty: "medium", explanation: "365 × 24 × 3600 = 31,536,000, which is about 3 × 10⁷." },
      { question: "Four independent factors are each uncertain by up to a factor of 2. The worst-case uncertainty of their product is…", options: ["×4", "×8", "×16", "×32"], answer: 2, difficulty: "medium", explanation: "Worst-case errors multiply: 2 × 2 × 2 × 2 = 16." },
      { question: "Estimate the number of heartbeats in 70 years at 70 beats per minute.", options: ["2.6 × 10⁷", "2.6 × 10⁸", "2.6 × 10⁹", "2.6 × 10¹¹"], answer: 2, difficulty: "hard", explanation: "70 years ≈ 70 × 525,600 ≈ 3.7 × 10⁷ minutes. Multiplying by 70 gives about 2.6 × 10⁹ beats." },
      { question: "A city has 2 × 10⁶ people with 2.5 people per household. If 1 household in 50 owns a piano, about how many pianos are there?", options: ["1.6 × 10³", "1.6 × 10⁴", "1.6 × 10⁵", "1.6 × 10⁶"], answer: 1, difficulty: "hard", explanation: "There are 2 × 10⁶ / 2.5 = 8 × 10⁵ households, and 8 × 10⁵ / 50 = 1.6 × 10⁴ pianos." }
    ]
  },
  {
    id: "bounds-sanity", rank: 1, title: "Bounds, Units & Sanity Checks", minutes: 15,
    description: "Bracket an answer between two bounds and test it against common sense.",
    objective: "Bound a quantity from above and below, use units and dimensional analysis to catch errors, and sanity-check results with limits and simple cases.",
    body: [
      "A bound brackets the answer: it is at least L and at most U. When the bounds differ by orders of magnitude, the geometric mean √(LU) is a good point estimate. For L = 10³ and U = 10⁵ the estimate is √(10⁸) = 10⁴.",
      "Units are a free error detector. Both sides of an equation must have the same units and only like units can be added. A rate times a time gives an amount: 50 km/h × 3 h = 150 km. If an answer comes out in the wrong units, the setup is wrong.",
      "Dimensional analysis chains conversion factors so that units cancel, for example 1 day = 24 h × 60 min/h × 60 s/min = 86,400 s. Write the unit next to every number and cancel as you go.",
      "Sanity checks test an answer against limits it must satisfy. A probability lies between 0 and 1, a fraction of a whole cannot exceed 1, and an average lies between the smallest and largest values. If a process is linear, ten items should cost about ten times as much as one.",
      "Check extreme or simple cases of a formula. A formula for the area of a rectangle with sides a and b should give 0 when a = 0 and should double when a doubles. A formula that fails a simple case is wrong."
    ],
    formulas: [
      { label: "Bracketing", text: "L ≤ x ≤ U, with point estimate √(LU)" },
      { label: "Rate × time", text: "amount = rate × time, with units (unit per time) × time" },
      { label: "Seconds in a day", text: "24 × 60 × 60 = 86,400" },
      { label: "Average bound", text: "minimum ≤ mean ≤ maximum" }
    ],
    examples: [
      { title: "Bracket and take the geometric mean", problem: "By two rough bounds a box holds between 200 and 20,000 marbles. Give a point estimate.", steps: [
        "L = 2 × 10² and U = 2 × 10⁴.",
        "√(LU) = √(4 × 10⁶) = 2 × 10³.",
        "A reasonable estimate is about 2,000 marbles."
      ] },
      { title: "A unit check", problem: "A car uses 8 litres per 100 km. How many litres does it use on a 250 km trip?", steps: [
        "Litres = (8 L / 100 km) × 250 km = 20 L; the kilometres cancel and leave litres, the right unit.",
        "A wrong setup such as 250 ÷ 8 would leave km per litre, which flags the error.",
        "The trip uses 20 litres."
      ] },
      { title: "A sanity check", problem: "A student claims that the average of five test scores, each between 40 and 90, is 95. Is that plausible?", steps: [
        "The average of a list lies between its smallest and largest values.",
        "So the average cannot exceed 90.",
        "95 is impossible, which shows there is an arithmetic error."
      ] }
    ],
    quiz: [
      { question: "A quantity is at least 100 and at most 10,000. What is the geometric-mean point estimate?", options: ["100", "1,000", "5,050", "10,000"], answer: 1, difficulty: "easy", explanation: "√(100 × 10,000) = √(10⁶) = 1,000." },
      { question: "A car travels at 60 km/h for 2.5 hours. How far does it go?", options: ["24 km", "120 km", "150 km", "1,500 km"], answer: 2, difficulty: "easy", explanation: "Distance = rate × time = 60 × 2.5 = 150 km." },
      { question: "How many seconds are there in one day?", options: ["3,600", "86,400", "1,440", "360,000"], answer: 1, difficulty: "medium", explanation: "24 hours × 60 minutes × 60 seconds = 86,400." },
      { question: "Which value is impossible as the average of 12, 18, 25 and 30?", options: ["20", "21", "31", "25"], answer: 2, difficulty: "medium", explanation: "An average cannot exceed the largest value. 31 is larger than 30, so it cannot be an average of these numbers." },
      { question: "A pipe delivers 12 litres per minute. How long does it take to fill a 2,160-litre tank?", options: ["3 hours", "18 hours", "180 hours", "30 hours"], answer: 0, difficulty: "hard", explanation: "2,160 L ÷ 12 L/min = 180 min, which is 3 hours." },
      { question: "A formula for tiling a rectangular floor of sides a and b metres at c dollars per square metre is claimed to be C = c(a + b). What does a unit check show?", options: ["It gives dollars, so it is correct", "It gives dollars per metre, so it is wrong; it should be c × a × b", "It gives square metres, so it is wrong", "Units cannot be checked here"], answer: 1, difficulty: "hard", explanation: "c(a + b) has units (dollars/m²) × m = dollars per metre. The area must be a × b, so the cost is c × a × b, which has units of dollars." }
    ]
  },
  {
    id: "scaling-rates", rank: 1, title: "Scaling Laws, Rates & Doubling", minutes: 15,
    description: "Estimate how quantities change with size, rate and time.",
    objective: "Use length, area and volume scaling, rates and densities, and doubling-time estimates such as the rule of 72.",
    body: [
      "If every length is multiplied by k, areas are multiplied by k² and volumes (and masses at constant density) by k³. Doubling every length makes the area 4 times larger and the volume 8 times larger.",
      "The ratio of surface area to volume falls like 1/k as a body grows. That is why small animals lose heat faster than large ones and why very large structures need disproportionately more support.",
      "Rates and densities give amounts: amount = rate × time and mass = density × volume. Estimate each factor separately, multiply, and write the units to confirm that the result has the right unit.",
      "A quantity growing at r percent per period doubles in about 72/r periods (the rule of 72, good for rates of roughly 5 to 10 percent). At 6 percent growth doubling takes about 12 periods.",
      "Linear growth adds the same amount each period, while exponential growth multiplies by the same factor. Over long times exponential growth overtakes any linear growth."
    ],
    formulas: [
      { label: "Area scaling", text: "lengths × k ⟹ area × k²" },
      { label: "Volume scaling", text: "lengths × k ⟹ volume × k³" },
      { label: "Rule of 72", text: "doubling time ≈ 72 / r, with r in percent per period" },
      { label: "Mass", text: "mass = density × volume" }
    ],
    examples: [
      { title: "Scaling a model", problem: "A model ship is 1/10 of the length of the real ship and made of the same materials. How many times heavier is the real ship?", steps: [
        "Mass scales like volume, which scales as k³.",
        "Here k = 10, so k³ = 1000.",
        "The real ship is about 1000 times heavier."
      ] },
      { title: "The rule of 72", problem: "An investment grows 8% per year. About how long does it take to double?", steps: [
        "Apply the rule of 72: 72 / 8 = 9.",
        "So it doubles in about 9 years.",
        "The exact value is ln 2 / ln 1.08 ≈ 9.0 years."
      ] },
      { title: "Mass from density", problem: "Estimate the mass of air in a room 5 m × 4 m × 3 m, given that air has a density of about 1.2 kg per cubic metre.", steps: [
        "The volume is 5 × 4 × 3 = 60 m³.",
        "The mass is density × volume = 1.2 × 60 kg.",
        "That is about 72 kg."
      ] }
    ],
    quiz: [
      { question: "If every length of a cube is doubled, its volume becomes…", options: ["2 times", "4 times", "8 times", "16 times"], answer: 2, difficulty: "easy", explanation: "Volume scales as k³, so doubling gives 2³ = 8 times." },
      { question: "Which formula gives mass?", options: ["density × area", "density × volume", "volume / density", "rate × time"], answer: 1, difficulty: "easy", explanation: "Mass equals density times volume." },
      { question: "A balloon’s radius grows from 10 cm to 30 cm. By what factor does its surface area grow?", options: ["3", "6", "9", "27"], answer: 2, difficulty: "medium", explanation: "Lengths grow by k = 3, so areas grow by k² = 9." },
      { question: "At 12% growth per period, about how many periods does it take to double (rule of 72)?", options: ["3", "6", "9", "12"], answer: 1, difficulty: "medium", explanation: "By the rule of 72, doubling takes 72 divided by the growth rate of 12, which is 6 periods." },
      { question: "A solid statue 2 m tall weighs 100 kg. A similar statue of the same material that is 6 m tall weighs about…", options: ["300 kg", "900 kg", "2,700 kg", "8,100 kg"], answer: 2, difficulty: "hard", explanation: "Lengths grow by k = 3, so the mass grows by k³ = 27, and 100 × 27 = 2,700 kg." },
      { question: "A population grows 3% per year. About how long does it take to quadruple?", options: ["24 years", "36 years", "48 years", "96 years"], answer: 2, difficulty: "hard", explanation: "Doubling takes about 72 / 3 = 24 years, and quadrupling needs two doublings, so about 48 years." }
    ]
  }
];
