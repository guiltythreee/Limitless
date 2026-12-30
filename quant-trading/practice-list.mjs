// A topic-by-topic list of outside theory and problems, in study order.
// Links only: nothing is copied from the sites. Each URL was opened or found by search on 2026-12-29.
const JS = "https://www.janestreet.com";
const stat = (n) => `https://stat110.hsites.harvard.edu/sites/g/files/omnuum10111/files/stat110/files/strategic_practice_and_homework_${n}.pdf`;
const BOOK = "https://math.dartmouth.edu/~prob/prob/prob.pdf";
const easy = (n, title) => [title, `https://brainstellar.com/puzzles/easy/${n}`, "Brainstellar · easy"];
const medium = (n, title) => [title, `https://brainstellar.com/puzzles/medium/${n}`, "Brainstellar · medium"];
const own = (topic) => [`Timed set on Limitless (includes ${topic})`, "interview.html", "Limitless"];

const ALL_EASY = [easy(1, "Rolling the bullet"), easy(2, "Pirates & The Treasure"), easy(3, "The Returning Explorer"), easy(4, "Which Switch?"), easy(5, "Lucky Candy"), easy(6, "All Girls World?"), easy(7, "Tigers & The Sheep"), easy(8, "Duck & Fox"), easy(9, "The Plane in the Wind"), easy(10, "Burning Cords"), easy(11, "Pair of Socks"), easy(12, "Antipodal points"), easy(13, "Half Time"), easy(14, "Monty Hall Problem"), easy(15, "Prisoner's Hat"), easy(16, "Knight and Knave"), easy(17, "Water & Wine"), easy(18, "100 Light bulbs"), easy(19, "UnBiased coin"), easy(20, "You have a train to catch!"), easy(21, "2 Eggs"), easy(23, "Shooting in Circle"), easy(24, "Invisible Dice"), easy(25, "Daughter or Son"), easy(26, "Dark Room Deck"), easy(27, "Cheating Husbands"), easy(28, "Father of lies"), easy(29, "Devil's Penny"), easy(30, "Witches at the coffee shop"), easy(31, "Poisonous wine"), easy(32, "Half Heads")];
const ALL_MEDIUM = [medium(101, "Drunk Passenger"), medium(102, "Stick to Triangle"), medium(103, "Rabbit on the Staircase"), medium(104, "Sharing Wood"), medium(105, "Infinity & Beyond"), medium(106, "Chuck a Luck"), medium(107, "Multilingual"), medium(108, "Guess the Toss"), medium(109, "Pattern on Snowflakes"), medium(110, "King's Salary"), medium(111, "Counting on friends"), medium(112, "Random Ratio"), medium(114, "Second Chance"), medium(115, "Innocent Monkey"), medium(116, "Consecutive Heads"), medium(117, "Chess Tournament"), medium(118, "Number of Double Heads"), medium(119, "Breaking Stick"), medium(120, "Prisoner's Hat (multicolor)"), medium(121, "Rainbow Hats"), medium(122, "2 Equations & 3 Unknowns"), medium(123, "Domino Covering"), medium(124, "Fruit Magic"), medium(125, "Catching Ants"), medium(126, "Color Complex"), medium(127, "Light Bulbs in circle"), medium(128, "Chocolate Bar"), medium(129, "Dead Men Walking"), medium(130, "Square Infection"), medium(1002, "To Begin or Not to begin?"), medium(1003, "Crazy Postman"), medium(1004, "Single Bid"), medium(1005, "Waiting for a Truck"), medium(1006, "The Blind Archer"), medium(1011, "Min & Max"), medium(1013, "Crazy Clock"), medium(1014, "Candy Game"), medium(1015, "Overlapping Coins"), medium(1016, "Scaling a Square"), medium(1019, "Weird Sequences")];
const MONTHLY = [["pressure-points-index", "Pressure Points (Nov 2026)"], ["it-s-a-metric-too-index", "It's a Metric, Too (Oct 2026)"], ["hint-singles-index", "Hint Singles (Sep 2026)"], ["andys-afternoon-amble-index", "Andy's Afternoon Amble (Aug 2026)"], ["pent-up-frustration-3-knight-moves-7-index", "Pent-Up Frustration 3 / Knight Moves 7 (Jul 2026)"], ["regional-artwork-index", "Regional Artwork (Jun 2026)"], ["arch-madness-index", "Arch Madness (May 2026)"], ["can-u-dig-it-index", "Can U Dig It? (Apr 2026)"], ["planetary-parade-index", "Planetary Parade (Mar 2026)"]].map(([slug, title]) => [title, `${JS}/puzzles/${slug}/`, "Jane Street · monthly puzzle"]);

const hard = (n, title) => [title, `https://brainstellar.com/puzzles/hard/${n}`, "Brainstellar · hard"];
const deadly = (n, title) => [title, `https://brainstellar.com/puzzles/deadly/${n}`, "Brainstellar · very hard"];
const ALL_HARD = [hard(22, "e^Pi or Pi^e"), hard(201, "Colored Runs of Cards"), hard(202, "Drunk Ant"), hard(203, "Distance from North Pole"), hard(204, "Expected Breakup Length"), hard(205, "Messing with Envelops"), hard(206, "Collecting Lucky coupons"), hard(207, "The Noodles"), hard(208, "Distinct Number Draws"), hard(209, "Greed for an ACE"), hard(210, "Random point on disk"), hard(211, "Enclosing The Center"), hard(213, "Sum To One"), hard(215, "Random Walk"), hard(216, "Left Some Candies"), hard(217, "Catching the Submarine"), hard(218, "Catching the Spy"), hard(220, "Pure Gold"), hard(222, "Counter Strike"), hard(223, "Sharing a Secret"), hard(224, "Weights Reckoning"), hard(225, "Gas Stations on Circular Trek"), hard(226, "Bricking Box"), hard(1017, "Consecutive sums"), hard(1018, "Intersecting Pillars"), hard(1020, "Color Switches")];
const ALL_DEADLY = [deadly(221, "Game of Divisors"), deadly(1008, "Bullets of Fate"), deadly(1009, "Clan Size"), deadly(1012, "Prisoner's Hat (Infinity)")];
const PROBABILITY_IDS = [1, 5, 6, 13, 14, 19, 20, 24, 25, 28, 30, 32, 101, 102, 106, 108, 109, 112, 114, 115, 116, 117, 118, 119, 201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211, 213, 215, 216, 1002, 1003, 1004, 1005, 1006, 1008, 1009, 1020];
const STRATEGY_IDS = [2, 7, 8, 15, 16, 21, 27, 31, 105, 110, 120, 121, 217, 218, 220, 221, 222, 1011, 1012];
const OLDER_MONTHLY = [["subtiles-2", "Subtiles 2"], ["timely-journey", "Timely Journey"], ["robot-javelin", "Robot Javelin"], ["shut-the-box", "Shut the Box"], ["robot-baseball", "Robot Baseball"], ["hooks-11", "Hooks 11"], ["dogs-playing-poker", "Dogs Playing Poker"], ["robot-road-trip", "Robot Road Trip"], ["some-ones-somewhere", "Some Ones, Somewhere"], ["number-cross-5", "Number Cross 5"], ["sum-one-somewhere", "Sum One, Somewhere"], ["hall-of-mirrors-3", "Hall of Mirrors 3"], ["top-score-give-or-take", "Top Score (Give or Take)"], ["somewhat-square-sudoku", "Somewhat Square Sudoku"], ["games-night", "Games Night!"], ["beside-the-point", "Beside the Point"], ["knight-moves-6", "Knight Moves 6"], ["fences-2", "Fences 2"], ["tree-edge-triage", "Tree-edge Triage"], ["many-happy-returns", "Many Happy Returns"], ["altered-states-2", "Altered States 2"], ["number-cross-4", "Number Cross 4"], ["robot-capture-the-flag", "Robot Capture-the-Flag"], ["hooks-10", "Hooks 10"], ["some-off-square", "Some Off Square"], ["some-f-squares", "Some F Squares"], ["hall-of-mirrors-2", "Hall of Mirrors 2"], ["knight-moves-5", "Knight Moves 5"], ["a-weird-tour", "A Weird Tour"], ["getting-from-a-to-b", "Getting from a to b"], ["single-cross-2", "Single-Cross 2"], ["choco-banana", "Choco Banana"], ["hooks-9", "Hooks 9"], ["game-night", "Game Night!"], ["arc-edge-acreage", "Arc-edge Acreage"], ["robot-long-jump", "Robot Long Jump"], ["twenty-four-seven-four-in-one", "Twenty Four Seven (Four-in-One)"], ["lesses-more", "Lesses More"], ["die-agony", "Die Agony"], ["pent-up-frustration-2", "'Pent-up' Frustration 2"], ["robot-archery", "Robot Archery"], ["split-division-2", "Split Division 2"], ["robot-swimming-trials", "Robot Swimming Trials"], ["knight-moves-4", "Knight Moves 4"], ["robot-tug-of-war", "Robot Tug-of-War"], ["it-s-symmetric-2", "It's Symmetric 2"], ["robot-weightlifting", "Robot Weightlifting"], ["past-tens", "Past Tens"], ["bracketology-101", "Bracketology 101"], ["tit-for-tat", "Tit for Tat"]].map(([slug, title]) => [title, `${JS}/puzzles/${slug}-index/`, "Jane Street · monthly puzzle"]);

export const TOPICS = [
  { id: "counting", title: "Counting", why: "Every probability starts by counting what can happen.",
    learn: [["Counting lessons", "../combinatorics/", "Limitless"], ["Probability book, chapter 3", BOOK, "Grinstead and Snell · free PDF"]],
    solve: [easy(11, "Pair of Socks"), medium(103, "Rabbit on the Staircase"), ["Practice set 1: counting and story proofs", stat(1), "Harvard Stat 110 · with solutions"]] },
  { id: "conditioning", title: "Conditional probability and Bayes", why: "How one piece of information changes the odds.",
    learn: [["Conditional probability lesson", "../probability/?lesson=conditional#study", "Limitless"], ["Probability book, chapter 4", BOOK, "Grinstead and Snell · free PDF"]],
    solve: [easy(14, "Monty Hall Problem"), easy(25, "Daughter or Son"), easy(19, "UnBiased Coin"), medium(108, "Guess the Toss"), ["Practice set 2: inclusion–exclusion, independence, conditioning", stat(2), "Harvard Stat 110 · with solutions"], own("Bayes")] },
  { id: "expected-value", title: "Expected value", why: "What a gamble is worth on average. Trading is built on this.",
    learn: [["Expectation lesson", "../probability/?lesson=random-variables#study", "Limitless"], ["Probability book, chapter 6", BOOK, "Grinstead and Snell · free PDF"]],
    solve: [easy(6, "All Girls World?"), easy(24, "Invisible Dice"), medium(106, "Chuck a Luck"), ["Practice set 4: expectation and indicators", stat(4), "Harvard Stat 110 · with solutions"], own("expected value")] },
  { id: "recursion", title: "Recursion and random walks", why: "Solve a long game by looking one step ahead.",
    learn: [["Random walks and ruin lesson", "../probability/?lesson=gamblers-ruin#study", "Limitless"], ["Probability book, chapters 11 and 12", BOOK, "Grinstead and Snell · free PDF"]],
    solve: [medium(116, "Consecutive Heads"), medium(118, "Number of Double Heads"), ["Practice set 3: conditioning and gambler's ruin", stat(3), "Harvard Stat 110 · with solutions"]] },
  { id: "stopping", title: "When to stop", why: "Keep what you have, or try again?",
    learn: [["Optimal Stopping, chapters 1 and 2", "https://www.math.ucla.edu/~tom/Stopping/Contents.html", "Ferguson, UCLA · free"]],
    solve: [medium(114, "Second Chance"), own("stopping")] },
  { id: "tricks", title: "Symmetry and geometry", why: "Shortcuts that replace long calculations.",
    learn: [["Order statistics lesson", "../probability/?lesson=order-statistics#study", "Limitless"]],
    solve: [medium(101, "Drunk Passenger"), easy(29, "Devil's Penny"), easy(12, "Antipodal Points"), medium(102, "Stick to Triangle"), medium(119, "Breaking Stick"), ["Practice set 9: order statistics, conditional expectation", stat(9), "Harvard Stat 110 · with solutions"]] },
  { id: "markets", title: "Quoting and bidding", why: "The other person may know more than you.",
    learn: [["Jane Street's probability and markets guide", `${JS}/probability-markets/`, "Jane Street"], ["Market making lessons", "index.html#market-making", "Limitless"]],
    solve: [medium(1004, "Single Bid"), own("quoting")] },
  { id: "games", title: "Game theory", why: "Your best move depends on theirs.",
    learn: [["Game theory lessons", "../game-theory/", "Limitless"], ["Game Theory, parts I to III", "https://www.math.ucla.edu/~tom/Game_Theory/Contents.html", "Ferguson, UCLA · free"]],
    solve: [["Exercises in Ferguson's Game Theory (solutions included)", "https://www.math.ucla.edu/~tom/Game_Theory/Contents.html", "Ferguson, UCLA"]] },
  { id: "stretch", title: "Jane Street's own puzzles", why: "Much harder than interview questions. Try one a month, after the topics above.",
    learn: [["What Jane Street says about trading interviews", `${JS}/trading-interviews/`, "Jane Street"]],
    solve: [["Current monthly puzzle", `${JS}/puzzles/current-puzzle/`, "Jane Street"], ["All past puzzles", `${JS}/puzzles/archive/`, "Jane Street"]] },
];
// Every remaining Brainstellar puzzle, by the site's own difficulty; not yet sorted by topic.
const sorted = new Set(TOPICS.flatMap((topic) => topic.solve.map((entry) => entry[1])));
const rest = (list) => list.filter((entry) => !sorted.has(entry[1]));
const more = (id, title, why, solve) => ({ id, title, why, learn: [["Practise the topics above first", "practice.html", "Limitless"]], solve });
const number = (entry) => Number(entry[1].split("/").pop());
const left = rest([...ALL_EASY, ...ALL_MEDIUM, ...ALL_HARD, ...ALL_DEADLY]);
const pick = (ids) => left.filter((entry) => ids.includes(number(entry)));
TOPICS.splice(TOPICS.length - 1, 0,
  more("more-probability", "More probability puzzles", "Brainstellar's probability set, easy to very hard. Do these after topics 1 to 6.", pick(PROBABILITY_IDS)),
  more("more-strategy", "Strategy puzzles", "Games against other players or against rules, easy to very hard.", pick(STRATEGY_IDS)),
  more("more-logic", "Logic and maths puzzles", "Lower priority: useful for thinking aloud, less about odds.", left.filter((entry) => !PROBABILITY_IDS.includes(number(entry)) && !STRATEGY_IDS.includes(number(entry)))),
  more("more-sets", "More university problem sets", "Longer sets with full solutions.", [5, 6, 7, 8, 10, 11].map((n) => [`Stat 110 practice set ${n}${n === 6 ? ": exponential distribution, generating functions" : ""}`, stat(n), "Harvard Stat 110 · with solutions"])),
  more("monthly", "Jane Street monthly puzzles", "Very long and hard, some are grid puzzles. Optional: one a month is plenty.", [...MONTHLY, ...OLDER_MONTHLY]),
);
export const itemId = (topic, title) => `${topic.id}:${title}`;

// Ticks made while puzzles sat in the old "easy" and "medium" sections still count.
export function carryOver(done) {
  const titles = new Set(done.filter((id) => /^more-(easy|medium):/.test(id)).map((id) => id.slice(id.indexOf(":") + 1)));
  const moved = TOPICS.flatMap((topic) => topic.solve.filter(([title]) => titles.has(title)).map(([title]) => itemId(topic, title)));
  return [...done, ...moved.filter((id) => !done.includes(id))];
}
