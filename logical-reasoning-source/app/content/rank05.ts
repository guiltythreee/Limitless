import type { Lesson } from "./types";

/** Sequence 05 · Adept — ordering and grid puzzles as constraint problems. */
export const rank05: Lesson[] = [
  {
    id: "linear-ordering", rank: 5, title: "Linear Ordering & Chained Inequalities", minutes: 15,
    description: "Place items in a line from comparison clues.",
    objective: "Turn clues like “A is taller than B” into chains, merge chains, count valid orderings and detect inconsistent clues.",
    body: [
      "Many puzzles give comparisons: A finished before B, C is older than D. Treat each clue as an arrow A → B meaning “A comes before B”. Strict comparisons are transitive: A → B and B → C force A → C.",
      "Merge the clues into chains. The clues A → B and C → B put two items before B but give no order between A and C, so the order is only partly determined. A complete order is forced only when every neighbouring pair is linked by a chain of clues.",
      "Count orderings carefully. n items can be arranged in n! orders, and each clue removes some of them. A single clue “A before B” keeps exactly half of the orders, because swapping A and B pairs every order with one in which they are reversed.",
      "Always check consistency. A cycle such as A → B, B → C, C → A is impossible with strict comparisons, since it would force A before A. When a puzzle seems to have no solution, look for a cycle in the clues.",
      "Extremes make good anchors. The first item has no arrow pointing into it and the last has none pointing out. Remove the first item, repeat on what is left, and the order builds itself."
    ],
    formulas: [
      { label: "Transitivity", text: "A < B and B < C ⟹ A < C" },
      { label: "Orderings of n items", text: "n!" },
      { label: "One clue “A before B”", text: "keeps n!/2 of the n! orders (n ≥ 2)" },
      { label: "Cycle", text: "A < B < C < A is impossible" }
    ],
    examples: [
      { title: "Merge the chains", problem: "Runners P, Q, R, S, T. P beat Q. Q beat R. S beat R. T beat P. Which runners could have won?", steps: [
        "Write the clues as arrows: T → P → Q → R and S → R.",
        "A winner has no arrow pointing into it. Only T and S have none.",
        "So the winner is T or S, and nothing in the clues decides between them."
      ] },
      { title: "Count the orders", problem: "How many orders of four items A, B, C, D have A before B?", steps: [
        "There are 4! = 24 orders in total.",
        "Swapping A and B pairs every order with one in which they are reversed, so exactly half have A before B.",
        "The answer is 12."
      ] },
      { title: "Detect a contradiction", problem: "Ann is older than Ben, Ben is older than Cy, and Cy is older than Ann. Is this possible?", steps: [
        "Ann > Ben > Cy > Ann gives Ann > Ann by transitivity, which is impossible.",
        "The clues form a cycle, so nobody’s ages can satisfy them.",
        "The puzzle is inconsistent."
      ] }
    ],
    quiz: [
      { question: "A finished before B, and B finished before C. What must be true?", options: ["C finished before A", "A finished before C", "A and C tied", "Nothing can be said about A and C"], answer: 1, difficulty: "easy", explanation: "Strict comparisons are transitive: A before B and B before C force A before C." },
      { question: "In how many different orders can 5 items be arranged?", options: ["25", "60", "120", "720"], answer: 2, difficulty: "easy", explanation: "The number of orders of 5 items is 5! = 5 × 4 × 3 × 2 × 1 = 120." },
      { question: "Clues about heights: X > Y and Z > Y. Which statement is certain?", options: ["X > Z", "Z > X", "Y is the shortest of the three", "The order is X, Z, Y from tallest to shortest"], answer: 2, difficulty: "medium", explanation: "Y is shorter than both X and Z. The clues say nothing about how X and Z compare." },
      { question: "Of the 6 orders of A, B and C, how many have A before B?", options: ["2", "3", "4", "6"], answer: 1, difficulty: "medium", explanation: "Reversing A and B pairs the orders up, so exactly half of the 6 orders, that is 3, have A before B." },
      { question: "Clues: A < B, C < B, C < D, A < D (smaller to larger). How many orders of the four items satisfy all of them?", options: ["2", "4", "6", "8"], answer: 1, difficulty: "hard", explanation: "A and C are each below both B and D, so A and C fill the bottom two places in either order and B and D fill the top two in either order. That gives 2 × 2 = 4 orders." },
      { question: "Which set of clues is inconsistent?", options: ["A < B, B < C, A < C", "A < B, C < B, C < A", "A < B, B < C, C < A", "A < B, A < C, B < C"], answer: 2, difficulty: "hard", explanation: "A < B, B < C and C < A form a cycle that would force A < A. The other sets can all be satisfied, for example by orders such as C, A, B or A, B, C." }
    ]
  },
  {
    id: "grid-matching", rank: 5, title: "Grid Puzzles & Elimination", minutes: 17,
    description: "Solve matching puzzles with a grid and systematic elimination.",
    objective: "Set up a grid, record clues as ticks and crosses, and use forced moves and hypothesis tests to finish a matching puzzle.",
    body: [
      "A matching puzzle pairs items from several categories (people, pets, colours) so that each item is used exactly once. Draw a grid with one row per item of the first category and one column per item of each other category. Every cell is either true (a tick) or false (a cross).",
      "The one-to-one rule gives two forced moves. When a row already has a tick in a block, cross out the rest of that row and column in the block. When all but one cell of a row or column are crossed, the last cell must be a tick.",
      "Use clues in a sound order. Direct clues (“Ann owns the cat”) go in first. Negative clues (“Ben does not own the dog”) give crosses. Relative clues (“the dog owner lives next to the tea drinker”) are used last, once enough of the grid is filled to apply them.",
      "Ticks chain across blocks just as relations do: if Ann has the cat and the cat owner has a red door, then Ann has the red door. Keep all blocks consistent with each other.",
      "When you are stuck, try a hypothesis: assume one cell is a tick, follow the forced moves, and if you reach a contradiction the cell must be a cross. A puzzle with a unique solution always yields to forced moves plus the occasional hypothesis."
    ],
    formulas: [
      { label: "One-to-one matchings", text: "n items matched with n items: n! possible matchings" },
      { label: "Block rule", text: "exactly one tick in each row and each column of a block" },
      { label: "Last cell", text: "n − 1 crosses in a row ⟹ the remaining cell is a tick" },
      { label: "Chaining", text: "(Ann, cat) and (cat, red door) ⟹ (Ann, red door)" }
    ],
    examples: [
      { title: "Forced moves", problem: "Ann, Ben and Cy each own exactly one of a cat, a dog and a fish. Ann owns neither the dog nor the fish. Cy does not own the fish. Who owns what?", steps: [
        "Ann owns neither the dog nor the fish, so Ann owns the cat.",
        "Cy does not own the fish and the cat is taken, so Cy owns the dog.",
        "The last cell forces Ben to own the fish."
      ] },
      { title: "Chaining across categories", problem: "Ann owns the cat, and the cat owner has the red door. The doors are red, blue and green. Cy has the blue door. What colour is Ben’s door?", steps: [
        "(Ann, cat) and (cat, red) chain to (Ann, red).",
        "Cy has blue, so the only colour left for Ben is green.",
        "Ben’s door is green."
      ] },
      { title: "Hypothesis test", problem: "X and Y each wear one hat, red or blue, and the hats are different. Clue: if X wears red, then Y wears red. Which hat does X wear?", steps: [
        "Assume X wears red. The clue then forces Y to wear red.",
        "But the two hats must be different, which is a contradiction.",
        "So X wears blue, and Y wears red."
      ] }
    ],
    quiz: [
      { question: "In a one-to-one matching grid, a row has a tick in a block. What should you do with the other cells of that row and column in the block?", options: ["Leave them blank", "Mark them all as ticks", "Cross them out", "Move the tick"], answer: 2, difficulty: "easy", explanation: "Each item is used exactly once, so no other cell in that row or column of the block can be true." },
      { question: "Three people each own exactly one of a cat, a dog and a fish. Ann owns neither the dog nor the fish. What does Ann own?", options: ["The cat", "The dog", "The fish", "It cannot be determined"], answer: 0, difficulty: "easy", explanation: "Ann owns exactly one of the three pets, and the dog and the fish are ruled out, so she owns the cat." },
      { question: "In a grid with 4 items per category, three of the four cells in a row of a block are crossed. What is the fourth cell?", options: ["A cross", "A tick", "Unknown", "A tick only if another row agrees"], answer: 1, difficulty: "medium", explanation: "Every row must contain exactly one tick, so the last remaining cell is forced to be a tick." },
      { question: "Ann owns the dog, and the dog owner drinks tea. What follows?", options: ["Ann drinks tea", "Ann does not drink tea", "Everyone drinks tea", "Nothing follows"], answer: 0, difficulty: "medium", explanation: "The ticks chain across blocks: (Ann, dog) and (dog, tea) give (Ann, tea)." },
      { question: "P, Q and R each wear one of a red, green and blue hat. P wears neither red nor green. Q does not wear green. R does not wear blue. Which assignment is correct?", options: ["P red, Q green, R blue", "P blue, Q red, R green", "P blue, Q green, R red", "P green, Q red, R blue"], answer: 1, difficulty: "hard", explanation: "P is neither red nor green, so P is blue. Q is not green and blue is taken, so Q is red. That leaves green for R, which respects R not wearing blue." },
      { question: "Three people are matched one-to-one with three different pets, and Ann must not own the cat. How many matchings are possible?", options: ["2", "3", "4", "6"], answer: 2, difficulty: "hard", explanation: "There are 3! = 6 matchings in all. In 2 of them Ann owns the cat (the other two people can swap the other pets), so 6 − 2 = 4 remain." }
    ]
  },
  {
    id: "arrangements-adjacency", rank: 5, title: "Arrangements, Adjacency & Circular Seating", minutes: 16,
    description: "Count seatings under adjacency and position constraints.",
    objective: "Count linear and circular arrangements, handle “together” and “not together” constraints, and arrange objects with repeats.",
    body: [
      "n distinct people can stand in a line in n! ways. A constraint such as “A must be first” fixes one position and leaves (n − 1)! arrangements.",
      "If A and B must stand together, glue them into a block. The block and the other n − 2 people form n − 1 objects, which can be arranged in (n − 1)! ways, and the block can be ordered in 2 ways, giving 2 · (n − 1)! arrangements.",
      "If A and B must not stand together, count all arrangements and subtract those where they are together: n! − 2 · (n − 1)!. Counting the complement is often easier than counting directly.",
      "Around a round table only relative positions matter, so n people can be seated in (n − 1)! ways. Fix one person’s seat to remove the rotations.",
      "Repeated objects reduce the count: arrangements of n objects with repeats are n! divided by the factorial of each repeat count. For BANANA (3 A’s, 2 N’s, 1 B) this is 6! / (3! · 2!) = 60."
    ],
    formulas: [
      { label: "Line", text: "n! arrangements" },
      { label: "Together", text: "2 · (n − 1)! when A and B must be adjacent" },
      { label: "Not together", text: "n! − 2 · (n − 1)!" },
      { label: "Circle", text: "(n − 1)! seatings" },
      { label: "Repeats", text: "n! / (a! · b! · …)" }
    ],
    examples: [
      { title: "Together", problem: "Five people stand in a line with A and B adjacent. How many arrangements are there?", steps: [
        "Glue A and B into a block. The block and the other three people make 4 objects, which can be arranged in 4! = 24 ways.",
        "The block can be ordered AB or BA, which gives 2 ways.",
        "The total is 24 × 2 = 48."
      ] },
      { title: "Not together", problem: "How many of the 5! = 120 arrangements keep A and B apart?", steps: [
        "The arrangements with A and B adjacent number 48.",
        "Subtract them from the total.",
        "120 − 48 = 72."
      ] },
      { title: "A round table", problem: "Six people sit at a round table, with A and B next to each other and rotations counted as the same seating. How many seatings are there?", steps: [
        "Glue A and B into a block. Five objects around a table give (5 − 1)! = 24 seatings.",
        "The block can be ordered in 2 ways.",
        "The total is 24 × 2 = 48."
      ] }
    ],
    quiz: [
      { question: "In how many ways can 4 different books be arranged on a shelf?", options: ["12", "16", "24", "64"], answer: 2, difficulty: "easy", explanation: "Four different books can be arranged in 4! = 4 × 3 × 2 × 1 = 24 ways." },
      { question: "In how many ways can 5 people be seated around a round table, with rotations counted as the same?", options: ["24", "60", "120", "5"], answer: 0, difficulty: "easy", explanation: "Circular arrangements of n people number (n − 1)!, so (5 − 1)! = 24." },
      { question: "Four people stand in a line with A and B adjacent. How many arrangements are there?", options: ["6", "12", "18", "24"], answer: 1, difficulty: "medium", explanation: "Glue A and B: 3 objects give 3! = 6 arrangements, and the block can be ordered in 2 ways, so 12." },
      { question: "How many arrangements of 4 people in a line keep A and B apart?", options: ["8", "12", "16", "20"], answer: 1, difficulty: "medium", explanation: "There are 4! = 24 arrangements in all and 12 with A and B adjacent, so 24 − 12 = 12." },
      { question: "How many distinct arrangements are there of the letters of LETTER?", options: ["120", "180", "360", "720"], answer: 1, difficulty: "hard", explanation: "There are 6 letters with E repeated twice and T repeated twice, so 6! / (2! · 2!) = 180." },
      { question: "Six people sit around a round table. In how many seatings (rotations the same) are A and B not next to each other?", options: ["48", "72", "96", "120"], answer: 1, difficulty: "hard", explanation: "There are 5! = 120 seatings in all. With A and B together there are 2 · 4! = 48, so 120 − 48 = 72." }
    ]
  }
];
