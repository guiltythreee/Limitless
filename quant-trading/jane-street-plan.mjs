// The Jane Street study order over content that already exists on Limitless.
// Nothing is taught here: every step links to its owning course.
// Sources for the priorities: janestreet.com/trading-interviews and /probability-markets.
export const PLAN_KEY = "limitless.quant.jane-street.v1";
const PROBABILITY_KEY = "hc3-progress-v3";

const prob = (id, title) => ({ id: `probability:${id}`, probability: id, title, course: "Probability", href: `../probability/?lesson=${id}#study`, how: "Read it, then solve its questions without looking at the answers." });
const quant = (topic, n, title, course) => ({ id: `quant:${topic}:${n}`, title, course, href: `index.html?lesson=${n}#${topic}`, how: "Try each exercise before opening its answer." });
const game = (topic, title) => ({ id: `game:${topic}`, title, course: "Game theory", href: `../game-theory/#topic-${topic}`, how: "Work the examples, then explain the idea aloud in your own words." });
const guess = (topic, title) => ({ id: `guess:${topic}`, title, course: "Guesstimation", href: `../guesstimation/#topic-${topic}`, how: "Say your estimate and every assumption aloud before checking." });
const interview = (n, title) => quant("quant-interview-prep", n, title, "Interview practice");
const maker = (n, title) => quant("market-making", n, title, "Market making");

export const PHASES = [
  { title: "Counting and conditional probability", steps: [
    interview(0, "A repeatable method for quant questions"),
    prob("sample-space", "Sample spaces and events"),
    prob("counting", "Multiplication rule and permutations"),
    prob("combinations", "Combinations and binomial coefficients"),
    prob("equally-likely", "Equally likely outcomes"),
    prob("probability-counting", "Probability using counting"),
    prob("advanced-counting", "Inclusion–exclusion and cases"),
    prob("conditional", "Conditional probability"),
    prob("conditional-independence", "Independence"),
    prob("total-probability", "Total probability and Bayes"),
    prob("bayes", "Bayes' theorem"),
    interview(1, "Interview drill: counting and conditioning"),
  ] },
  { title: "Expected value and decisions", steps: [
    prob("random-variables", "Random variables and expectation"),
    prob("expectation-variance", "Indicators, expectation and variance"),
    prob("discrete-distributions", "Discrete distributions"),
    prob("occupancy-coupon", "Matching and coupon collection"),
    prob("conditional-expectation", "Conditional expectation"),
    prob("gamblers-ruin", "Random walks and hitting problems"),
    game("decisions-and-utility", "Decisions and utility"),
    interview(2, "Interview drill: expected value and risk"),
    quant("position-sizing-kelly", 0, "How much to bet: the Kelly criterion", "Position sizing"),
  ] },
  { title: "Market making and trading games", steps: [
    maker(0, "Quotes, spread and edge"),
    maker(1, "Fair value of random payoffs"),
    maker(2, "Adverse selection: a trade is information"),
    maker(3, "Learning from the order flow"),
    maker(4, "Inventory risk"),
    interview(3, "Interview drill: market-making games"),
    game("incomplete-information-and-adverse-selection", "Incomplete information"),
    game("auctions-and-winners-curse", "Auctions and the winner's curse"),
    game("mixed-strategies-and-minimax", "Mixed strategies"),
    guess("decomposition", "Breaking an estimate into parts"),
    guess("bounds-and-error", "Bounds and confidence"),
    guess("estimation-under-uncertainty", "Estimating under uncertainty"),
  ] },
  { title: "Harder probability", steps: [
    prob("continuous-rv", "Continuous random variables"),
    prob("joint-distributions", "Joint distributions and covariance"),
    prob("order-statistics", "Order statistics"),
    quant("stochastic-processes", 0, "Random walks and gambler's ruin", "Stochastic processes"),
    quant("stochastic-processes", 1, "Markov chains", "Stochastic processes"),
    quant("stochastic-processes", 2, "Martingales and stopping times", "Stochastic processes"),
  ] },
  { title: "Code and data", steps: [
    quant("python", 0, "Python as a research tool", "Python"),
    quant("python", 1, "NumPy arrays and numerical checks", "Python"),
    quant("python", 2, "Pandas and market data", "Python"),
    interview(4, "Coding rounds: explain as you solve"),
    quant("statistics", 1, "Estimation and sampling uncertainty", "Statistics"),
    quant("statistics", 2, "Hypothesis tests and effect sizes", "Statistics"),
    quant("statistics", 3, "Multiple testing and selection bias", "Statistics"),
    quant("statistics", 4, "Regression and diagnostics", "Statistics"),
  ] },
  { title: "Interview rehearsal", steps: [
    interview(5, "Research walkthroughs and mock interviews"),
    maker(5, "Choosing the spread and measuring performance"),
    { id: "js:mock", title: "Watch Jane Street's mock interview, then record your own", course: "Jane Street", href: "https://www.janestreet.com/trading-interviews/", how: "Solve one unseen problem aloud for 30 minutes and listen back." },
    { id: "js:guide", title: "Jane Street's probability and markets guide", course: "Jane Street", href: "https://www.janestreet.com/probability-markets/", how: "Do the practice problems unaided. Redo any you miss after a few days." },
  ] },
];
export const STEPS = PHASES.flatMap((phase, index) => phase.steps.map((step) => ({ ...step, phase: index })));

const WARMUP = { id: "warmup", title: "Mental maths, 10 minutes", href: "../tools/math/", how: "Speed with accuracy. Do this first, every day." };
// Sunday first: one short practice per weekday so none is forgotten.
const DRILLS = [
  { title: "Review: redo two problems you got wrong this week", href: "../probability/practice/" },
  { title: "Probability: five mixed questions against a clock", href: "../probability/practice/" },
  { title: "Estimation: one market-size question, said aloud", href: "../guesstimation/#topic-market-sizing" },
  { title: "Trading game: quote a market on an unknown number, then update after each trade", href: "index.html?lesson=3#quant-interview-prep" },
  { title: "Coding: one problem, explaining as you type", href: "../codeforces-red/" },
  { title: "Probability: five mixed questions against a clock", href: "../probability/practice/" },
  { title: "Game theory: solve one game and explain the strategy", href: "../game-theory/" },
];
export const dayKey = (date = new Date()) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
export function dailyTasks(date = new Date()) {
  return [WARMUP, { id: "drill", how: "15 minutes, after the main step.", ...DRILLS[date.getDay()] }];
}

function parse(raw) { try { return JSON.parse(raw); } catch { return undefined; } }

// Returns { ok:false } when saved data cannot be read, so it is never overwritten.
export function readPlan(storage) {
  try {
    const raw = storage.getItem(PLAN_KEY);
    if (raw === null) return { ok: true, done: [], days: {} };
    const value = parse(raw);
    if (value?.version !== 1 || !Array.isArray(value.done) || typeof value.days !== "object" || !value.days) return { ok: false, done: [], days: {} };
    return { ok: true, done: value.done, days: value.days };
  } catch { return { ok: false, done: [], days: {} }; }
}
function write(storage, next) {
  try { storage.setItem(PLAN_KEY, JSON.stringify({ version: 1, done: next.done, days: next.days })); return true; } catch { return false; }
}
export function setStepDone(storage, id, done) {
  const plan = readPlan(storage);
  if (!plan.ok) return false;
  const rest = plan.done.filter((item) => item !== id);
  return write(storage, { ...plan, done: done ? [...rest, id] : rest });
}
export function setDailyDone(storage, id, done, date = new Date()) {
  const plan = readPlan(storage);
  if (!plan.ok) return false;
  const key = dayKey(date);
  const rest = (plan.days[key] ?? []).filter((item) => item !== id);
  return write(storage, { ...plan, days: { ...plan.days, [key]: done ? [...rest, id] : rest } });
}
// Probability lessons already marked complete in that course count automatically.
export function completedSteps(storage) {
  const done = new Set(readPlan(storage).done);
  try {
    const completed = parse(storage.getItem(PROBABILITY_KEY))?.completed;
    if (Array.isArray(completed)) for (const step of STEPS) if (step.probability && completed.includes(step.probability)) done.add(step.id);
  } catch { /* unreadable course data simply counts nothing */ }
  return done;
}
export const nextStep = (done) => STEPS.find((step) => !done.has(step.id)) ?? null;
