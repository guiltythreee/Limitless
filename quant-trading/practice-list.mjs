// A topic-by-topic list of outside theory and problems, in study order.
// Links only: nothing is copied from the sites. Each URL was opened or found by search on 2026-12-29.
const JS = "https://www.janestreet.com";
const stat = (n) => `https://stat110.hsites.harvard.edu/sites/g/files/omnuum10111/files/stat110/files/strategic_practice_and_homework_${n}.pdf`;
const BOOK = "https://math.dartmouth.edu/~prob/prob/prob.pdf";
const easy = (n, title) => [title, `https://brainstellar.com/puzzles/easy/${n}`, "Brainstellar · easy"];
const medium = (n, title) => [title, `https://brainstellar.com/puzzles/medium/${n}`, "Brainstellar · medium"];
const own = (topic) => [`Timed set on Limitless (includes ${topic})`, "interview.html", "Limitless"];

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
    solve: [["Current monthly puzzle", `${JS}/puzzles/current-puzzle/`, "Jane Street"], ["Past puzzles with solutions", `${JS}/puzzles/archive/`, "Jane Street"]] },
];
export const itemId = (topic, title) => `${topic.id}:${title}`;
