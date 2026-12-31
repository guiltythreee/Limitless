// The Quant topic list: module, topic, difficulty 1-5, importance 1-3 stars, what to read and what to solve.
// Difficulty and importance of a topic are Limitless's judgement. Outside material is linked, never copied.
export const LEVELS = ["Very easy", "Easy", "Medium", "Hard", "Very hard"];
export const MODULES = [
 {
  "title": "Start here",
  "topics": [
   {
    "id": "answering",
    "title": "How to answer a question",
    "level": 1,
    "stars": 3,
    "learn": [
     [
      "Trading interviews",
      "https://www.janestreet.com/trading-interviews/",
      "Jane Street"
     ]
    ],
    "solve": [],
    "backup": [
     [
      "A method for quant questions",
      "index.html?lesson=0#quant-interview-prep",
      "Limitless lesson"
     ]
    ]
   },
   {
    "id": "mental-maths",
    "title": "Mental maths",
    "level": 1,
    "stars": 3,
    "learn": [
     [
      "Arithmetic speed game",
      "https://arithmetic.zetamac.com/",
      "Zetamac"
     ]
    ],
    "solve": [],
    "backup": [
     [
      "Mental maths trainer",
      "../tools/math/",
      "Limitless"
     ]
    ]
   }
  ]
 },
 {
  "title": "Counting",
  "topics": [
   {
    "id": "counting",
    "title": "Counting principles",
    "level": 1,
    "stars": 3,
    "learn": [
     [
      "Lecture 1: sample spaces and counting",
      "https://www.youtube.com/watch?v=KbB0FjPg0mw",
      "Harvard Stat 110 video"
     ],
     [
      "Lecture 2: story proofs and counting",
      "https://www.youtube.com/watch?v=FJd_1H3rZGg",
      "Harvard Stat 110 video"
     ],
     [
      "Grinstead and Snell, chapter 3",
      "https://math.dartmouth.edu/~prob/prob/prob.pdf",
      "Free book"
     ]
    ],
    "solve": [
     [
      "Pair of Socks",
      "https://brainstellar.com/puzzles/easy/11",
      "Brainstellar · easy"
     ]
    ],
    "backup": [
     [
      "Multiplication rule and permutations",
      "../probability/?lesson=counting#study",
      "Limitless lesson"
     ]
    ]
   },
   {
    "id": "combinations",
    "title": "Combinations",
    "level": 2,
    "stars": 3,
    "learn": [
     [
      "Mathematics for Computer Science: counting units",
      "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/",
      "MIT OpenCourseWare"
     ],
     [
      "Lecture 3: birthday problem, inclusion-exclusion",
      "https://www.youtube.com/watch?v=LZ5Wergp_PA",
      "Harvard Stat 110 video"
     ]
    ],
    "solve": [
     [
      "Practice set 1: counting and story proofs",
      "https://stat110.hsites.harvard.edu/sites/g/files/omnuum10111/files/stat110/files/strategic_practice_and_homework_1.pdf",
      "Harvard Stat 110 · with solutions"
     ]
    ],
    "backup": [
     [
      "Combinations and binomial coefficients",
      "../probability/?lesson=combinations#study",
      "Limitless lesson"
     ],
     [
      "Combinatorics course",
      "../combinatorics/",
      "Limitless"
     ],
     [
      "Inclusion–exclusion and cases",
      "../probability/?lesson=advanced-counting#study",
      "Probability"
     ]
    ]
   }
  ]
 },
 {
  "title": "Probability",
  "topics": [
   {
    "id": "sample-space",
    "title": "Sample space",
    "level": 1,
    "stars": 3,
    "learn": [
     [
      "Lecture 1: sample spaces and counting",
      "https://www.youtube.com/watch?v=KbB0FjPg0mw",
      "Harvard Stat 110 video"
     ],
     [
      "Lecture 3: birthday problem, inclusion-exclusion",
      "https://www.youtube.com/watch?v=LZ5Wergp_PA",
      "Harvard Stat 110 video"
     ],
     [
      "Introduction to Probability (free book)",
      "https://probabilitybook.net",
      "Blitzstein and Hwang"
     ]
    ],
    "solve": [
     [
      "Daughter or Son",
      "https://brainstellar.com/puzzles/easy/25",
      "Brainstellar · easy"
     ]
    ],
    "backup": [
     [
      "Sample spaces and events",
      "../probability/?lesson=sample-space#study",
      "Limitless lesson"
     ],
     [
      "Equally likely outcomes",
      "../probability/?lesson=equally-likely#study",
      "Limitless lesson"
     ],
     [
      "Probability using counting",
      "../probability/?lesson=probability-counting#study",
      "Probability"
     ]
    ]
   },
   {
    "id": "conditional",
    "title": "Conditional probability",
    "level": 2,
    "stars": 3,
    "learn": [
     [
      "Lecture 4: independence, conditional probability, Bayes",
      "https://www.youtube.com/watch?v=P7NE4WF8j-Q",
      "Harvard Stat 110 video"
     ],
     [
      "Lecture 6: Monty Hall, Simpson's paradox",
      "https://www.youtube.com/watch?v=fDcjhAKuhqQ",
      "Harvard Stat 110 video"
     ],
     [
      "Grinstead and Snell, chapter 4",
      "https://math.dartmouth.edu/~prob/prob/prob.pdf",
      "Free book"
     ]
    ],
    "solve": [
     [
      "Monty Hall Problem",
      "https://brainstellar.com/puzzles/easy/14",
      "Brainstellar · easy"
     ],
     [
      "Practice set 2: inclusion–exclusion, independence, conditioning",
      "https://stat110.hsites.harvard.edu/sites/g/files/omnuum10111/files/stat110/files/strategic_practice_and_homework_2.pdf",
      "Harvard Stat 110 · with solutions"
     ]
    ],
    "backup": [
     [
      "Conditional probability",
      "../probability/?lesson=conditional#study",
      "Limitless lesson"
     ]
    ]
   },
   {
    "id": "independence",
    "title": "Independence",
    "level": 2,
    "stars": 2,
    "learn": [
     [
      "Lecture 5: total probability, conditional independence",
      "https://www.youtube.com/watch?v=JzDvVgNDxo8",
      "Harvard Stat 110 video"
     ]
    ],
    "solve": [
     [
      "UnBiased Coin",
      "https://brainstellar.com/puzzles/easy/19",
      "Brainstellar · easy"
     ]
    ],
    "backup": [
     [
      "Independence",
      "../probability/?lesson=conditional-independence#study",
      "Limitless lesson"
     ]
    ]
   },
   {
    "id": "bayes",
    "title": "Bayes' theorem",
    "level": 2,
    "stars": 3,
    "learn": [
     [
      "Lecture 4: independence, conditional probability, Bayes",
      "https://www.youtube.com/watch?v=P7NE4WF8j-Q",
      "Harvard Stat 110 video"
     ],
     [
      "Lecture 5: total probability, conditional independence",
      "https://www.youtube.com/watch?v=JzDvVgNDxo8",
      "Harvard Stat 110 video"
     ]
    ],
    "solve": [
     [
      "Guess the Toss",
      "https://brainstellar.com/puzzles/medium/108",
      "Brainstellar · medium"
     ]
    ],
    "backup": [
     [
      "Total probability",
      "../probability/?lesson=total-probability#study",
      "Limitless lesson"
     ],
     [
      "Bayes' theorem",
      "../probability/?lesson=bayes#study",
      "Limitless lesson"
     ],
     [
      "Interview drill: counting and conditioning",
      "index.html?lesson=1#quant-interview-prep",
      "Interview practice"
     ]
    ]
   }
  ]
 },
 {
  "title": "Expected value",
  "topics": [
   {
    "id": "expectation",
    "title": "Expectation",
    "level": 2,
    "stars": 3,
    "learn": [
     [
      "Lecture 8: random variables and their distributions",
      "https://www.youtube.com/watch?v=k2BB0p8byGA",
      "Harvard Stat 110 video"
     ],
     [
      "Lecture 9: expected value, linearity, symmetry",
      "https://www.youtube.com/watch?v=LX2q356N2rU",
      "Harvard Stat 110 video"
     ],
     [
      "Grinstead and Snell, chapter 6",
      "https://math.dartmouth.edu/~prob/prob/prob.pdf",
      "Free book"
     ]
    ],
    "solve": [
     [
      "All Girls World?",
      "https://brainstellar.com/puzzles/easy/6",
      "Brainstellar · easy"
     ],
     [
      "Chuck a Luck",
      "https://brainstellar.com/puzzles/medium/106",
      "Brainstellar · medium"
     ],
     [
      "Invisible Dice",
      "https://brainstellar.com/puzzles/easy/24",
      "Brainstellar · easy"
     ]
    ],
    "backup": [
     [
      "Random variables and expectation",
      "../probability/?lesson=random-variables#study",
      "Limitless lesson"
     ]
    ]
   },
   {
    "id": "linearity",
    "title": "Linearity and indicators",
    "level": 3,
    "stars": 3,
    "learn": [
     [
      "Lecture 9: expected value, linearity, symmetry",
      "https://www.youtube.com/watch?v=LX2q356N2rU",
      "Harvard Stat 110 video"
     ],
     [
      "Lecture 10: linearity, St. Petersburg paradox",
      "https://www.youtube.com/watch?v=P1fSFvhPf7Q",
      "Harvard Stat 110 video"
     ]
    ],
    "solve": [
     [
      "Practice set 4: expectation and indicators",
      "https://stat110.hsites.harvard.edu/sites/g/files/omnuum10111/files/stat110/files/strategic_practice_and_homework_4.pdf",
      "Harvard Stat 110 · with solutions"
     ]
    ],
    "backup": [
     [
      "Indicators, expectation and variance",
      "../probability/?lesson=expectation-variance#study",
      "Limitless lesson"
     ],
     [
      "Matching and coupon collection",
      "../probability/?lesson=occupancy-coupon#study",
      "Probability"
     ]
    ]
   },
   {
    "id": "distributions",
    "title": "Distributions and variance",
    "level": 2,
    "stars": 2,
    "learn": [
     [
      "Lecture 11: Poisson distribution",
      "https://www.youtube.com/watch?v=TD1N4hxqMzY",
      "Harvard Stat 110 video"
     ],
     [
      "Lecture 12: continuous variables and variance",
      "https://www.youtube.com/watch?v=Tci---bVs60",
      "Harvard Stat 110 video"
     ]
    ],
    "solve": [
     [
      "No calls in an hour",
      "interview.html?problem=poisson-none",
      "Limitless"
     ],
     [
      "Spread of ten tosses",
      "interview.html?problem=heads-variance",
      "Limitless"
     ]
    ],
    "backup": [
     [
      "Discrete distributions",
      "../probability/?lesson=discrete-distributions#study",
      "Probability"
     ]
    ]
   },
   {
    "id": "conditional-expectation",
    "title": "Conditional expectation",
    "level": 3,
    "stars": 3,
    "learn": [
     [
      "Lecture 27: conditional expectation",
      "https://www.youtube.com/watch?v=gjBvCiRt8QA",
      "Harvard Stat 110 video"
     ]
    ],
    "solve": [
     [
      "A die, then coins",
      "interview.html?problem=die-then-coins",
      "Limitless"
     ]
    ],
    "backup": [
     [
      "Conditional expectation",
      "../probability/?lesson=conditional-expectation#study",
      "Probability"
     ]
    ]
   },
   {
    "id": "symmetry",
    "title": "Symmetry",
    "level": 3,
    "stars": 2,
    "learn": [
     [
      "Lecture 9: expected value, linearity, symmetry",
      "https://www.youtube.com/watch?v=LX2q356N2rU",
      "Harvard Stat 110 video"
     ]
    ],
    "solve": [
     [
      "Drunk Passenger",
      "https://brainstellar.com/puzzles/medium/101",
      "Brainstellar · medium"
     ],
     [
      "Devil's Penny",
      "https://brainstellar.com/puzzles/easy/29",
      "Brainstellar · easy"
     ],
     [
      "Antipodal Points",
      "https://brainstellar.com/puzzles/easy/12",
      "Brainstellar · easy"
     ]
    ],
    "backup": [
     [
      "Symmetry, from zero",
      "index.html?lesson=6#quant-interview-prep",
      "Limitless lesson"
     ]
    ]
   },
   {
    "id": "recursion",
    "title": "Recursion and states",
    "level": 3,
    "stars": 3,
    "learn": [
     [
      "Lecture 7: gambler's ruin and first-step analysis",
      "https://www.youtube.com/watch?v=PNrqCdslGi4",
      "Harvard Stat 110 video"
     ]
    ],
    "solve": [
     [
      "Consecutive Heads",
      "https://brainstellar.com/puzzles/medium/116",
      "Brainstellar · medium"
     ],
     [
      "Number of Double Heads",
      "https://brainstellar.com/puzzles/medium/118",
      "Brainstellar · medium"
     ],
     [
      "Rabbit on the Staircase",
      "https://brainstellar.com/puzzles/medium/103",
      "Brainstellar · medium"
     ]
    ],
    "backup": [
     [
      "Random walks and hitting problems",
      "../probability/?lesson=gamblers-ruin#study",
      "Limitless lesson"
     ]
    ]
   },
   {
    "id": "stopping",
    "title": "When to stop",
    "level": 3,
    "stars": 3,
    "learn": [
     [
      "Optimal Stopping, chapters 1 and 2",
      "https://www.math.ucla.edu/~tom/Stopping/Contents.html",
      "Ferguson, UCLA"
     ]
    ],
    "solve": [
     [
      "Second Chance",
      "https://brainstellar.com/puzzles/medium/114",
      "Brainstellar · medium"
     ]
    ],
    "backup": [
     [
      "Interview drill: expected value and risk",
      "index.html?lesson=2#quant-interview-prep",
      "Interview practice"
     ],
     [
      "Decisions and utility",
      "../game-theory/#topic-decisions-and-utility",
      "Game theory"
     ]
    ]
   }
  ]
 },
 {
  "title": "Processes and continuous",
  "topics": [
   {
    "id": "random-walks",
    "title": "Random walks",
    "level": 3,
    "stars": 2,
    "learn": [
     [
      "Lecture 7: gambler's ruin and first-step analysis",
      "https://www.youtube.com/watch?v=PNrqCdslGi4",
      "Harvard Stat 110 video"
     ],
     [
      "Grinstead and Snell, chapter 12",
      "https://math.dartmouth.edu/~prob/prob/prob.pdf",
      "Free book"
     ]
    ],
    "solve": [
     [
      "Practice set 3: conditioning and gambler's ruin",
      "https://stat110.hsites.harvard.edu/sites/g/files/omnuum10111/files/stat110/files/strategic_practice_and_homework_3.pdf",
      "Harvard Stat 110 · with solutions"
     ],
     [
      "Drunk Ant",
      "https://brainstellar.com/puzzles/hard/202",
      "Brainstellar · hard"
     ],
     [
      "Random Walk",
      "https://brainstellar.com/puzzles/hard/215",
      "Brainstellar · hard"
     ]
    ],
    "backup": [
     [
      "Random walks and gambler's ruin",
      "index.html?lesson=0#stochastic-processes",
      "Limitless lesson"
     ],
     [
      "Martingales and stopping times",
      "index.html?lesson=2#stochastic-processes",
      "Stochastic processes"
     ]
    ]
   },
   {
    "id": "markov",
    "title": "Markov chains",
    "level": 4,
    "stars": 2,
    "learn": [
     [
      "Lecture 31: Markov chains",
      "https://www.youtube.com/watch?v=8AJPs3gvNlY",
      "Harvard Stat 110 video"
     ],
     [
      "Lecture 32: Markov chains, continued",
      "https://www.youtube.com/watch?v=aBGOyZv2pZE",
      "Harvard Stat 110 video"
     ],
     [
      "Grinstead and Snell, chapter 11",
      "https://math.dartmouth.edu/~prob/prob/prob.pdf",
      "Free book"
     ]
    ],
    "solve": [
     [
      "One Hundred Solved Exercises in Stochastic Processes",
      "https://www.stat.berkeley.edu/~aldous/150/takis_exercises.pdf",
      "Konstantopoulos, hosted at Berkeley"
     ]
    ],
    "backup": [
     [
      "Markov chains",
      "index.html?lesson=1#stochastic-processes",
      "Limitless lesson"
     ],
     [
      "Long-run sunny days",
      "interview.html?problem=weather-chain",
      "Limitless"
     ],
     [
      "Ant on a cube",
      "interview.html?problem=cube-ant",
      "Limitless"
     ]
    ]
   },
   {
    "id": "geometric",
    "title": "Continuous and geometric probability",
    "level": 3,
    "stars": 1,
    "learn": [
     [
      "Lecture 16: exponential distribution",
      "https://www.youtube.com/watch?v=bM6nFDjvEns",
      "Harvard Stat 110 video"
     ],
     [
      "Lecture 19: joint and conditional distributions",
      "https://www.youtube.com/watch?v=J70dP_AECzQ",
      "Harvard Stat 110 video"
     ]
    ],
    "solve": [
     [
      "Stick to Triangle",
      "https://brainstellar.com/puzzles/medium/102",
      "Brainstellar · medium"
     ],
     [
      "Breaking Stick",
      "https://brainstellar.com/puzzles/medium/119",
      "Brainstellar · medium"
     ],
     [
      "Random point on disk",
      "https://brainstellar.com/puzzles/hard/210",
      "Brainstellar · hard"
     ],
     [
      "Enclosing The Center",
      "https://brainstellar.com/puzzles/hard/211",
      "Brainstellar · hard"
     ]
    ],
    "backup": [
     [
      "Continuous random variables",
      "../probability/?lesson=continuous-rv#study",
      "Limitless lesson"
     ],
     [
      "Joint distributions and covariance",
      "../probability/?lesson=joint-distributions#study",
      "Probability"
     ],
     [
      "Two uniforms, small sum",
      "interview.html?problem=sum-under-half",
      "Limitless"
     ]
    ]
   },
   {
    "id": "order-statistics",
    "title": "Order statistics",
    "level": 4,
    "stars": 2,
    "learn": [
     [
      "Lecture 25: order statistics, conditional expectation",
      "https://www.youtube.com/watch?v=2LR5JYbhyjg",
      "Harvard Stat 110 video"
     ]
    ],
    "solve": [
     [
      "Practice set 9: order statistics, conditional expectation",
      "https://stat110.hsites.harvard.edu/sites/g/files/omnuum10111/files/stat110/files/strategic_practice_and_homework_9.pdf",
      "Harvard Stat 110 · with solutions"
     ]
    ],
    "backup": [
     [
      "Order statistics",
      "../probability/?lesson=order-statistics#study",
      "Limitless lesson"
     ]
    ]
   }
  ]
 },
 {
  "title": "Trading",
  "topics": [
   {
    "id": "quoting",
    "title": "Quotes and fair value",
    "level": 2,
    "stars": 3,
    "learn": [
     [
      "Probability and markets guide",
      "https://www.janestreet.com/probability-markets/",
      "Jane Street"
     ]
    ],
    "solve": [
     [
      "Figgie, Jane Street's trading game",
      "https://www.figgie.com/",
      "Jane Street"
     ],
     [
      "Trade or Tighten (free to start, needs sign-up)",
      "https://traderprep.org/exercises/trade-or-tighten",
      "TraderPrep"
     ]
    ],
    "backup": [
     [
      "Quotes, spread and edge",
      "index.html?lesson=0#market-making",
      "Limitless lesson"
     ],
     [
      "Fair value",
      "index.html?lesson=1#market-making",
      "Limitless lesson"
     ],
     [
      "Profit from one sale",
      "interview.html?problem=quote-profit",
      "Limitless"
     ],
     [
      "Choosing the spread",
      "interview.html?problem=best-spread",
      "Limitless"
     ]
    ]
   },
   {
    "id": "adverse-selection",
    "title": "Adverse selection",
    "level": 3,
    "stars": 3,
    "learn": [
     [
      "Lectures 23 and 24: asymmetric information, winner's curse",
      "https://oyc.yale.edu/economics/econ-159",
      "Yale, Ben Polak"
     ]
    ],
    "solve": [
     [
      "Single Bid",
      "https://brainstellar.com/puzzles/medium/1004",
      "Brainstellar · medium"
     ]
    ],
    "backup": [
     [
      "A trade is information",
      "index.html?lesson=2#market-making",
      "Limitless lesson"
     ],
     [
      "Learning from order flow",
      "index.html?lesson=3#market-making",
      "Limitless lesson"
     ],
     [
      "Incomplete information",
      "../game-theory/#topic-incomplete-information-and-adverse-selection",
      "Game theory"
     ]
    ]
   },
   {
    "id": "inventory",
    "title": "Inventory risk",
    "level": 3,
    "stars": 2,
    "learn": [
     [
      "Inventory and reservation price",
      "index.html?lesson=4#market-making",
      "Limitless lesson"
     ],
     [
      "Choosing the spread and measuring performance",
      "index.html?lesson=5#market-making",
      "Market making"
     ],
     [
      "Interview drill: market-making games",
      "index.html?lesson=3#quant-interview-prep",
      "Interview practice"
     ]
    ],
    "solve": [
     [
      "Market-making games (free account for some)",
      "https://marketmakinggames.com/",
      "Trading Interview"
     ]
    ],
    "backup": [
     [
      "Risk of a position",
      "interview.html?problem=long-risk",
      "Limitless"
     ],
     [
      "Moving your quotes",
      "interview.html?problem=reservation",
      "Limitless"
     ]
    ]
   },
   {
    "id": "kelly",
    "title": "Bet sizing",
    "level": 3,
    "stars": 2,
    "learn": [
     [
      "The Kelly Criterion",
      "https://crypto.stanford.edu/~blynn/pr/kelly.html",
      "Ben Lynn, Stanford"
     ]
    ],
    "solve": [
     [
      "Kelly at 2 to 1",
      "interview.html?problem=kelly-odds",
      "Limitless"
     ]
    ],
    "backup": [
     [
      "Discrete Kelly",
      "index.html?lesson=0#position-sizing-kelly",
      "Limitless lesson"
     ]
    ]
   },
   {
    "id": "games",
    "title": "Game theory",
    "level": 3,
    "stars": 2,
    "learn": [
     [
      "Lectures 1 to 10: strategies, Nash equilibrium, mixed strategies",
      "https://oyc.yale.edu/economics/econ-159",
      "Yale, Ben Polak"
     ],
     [
      "Game Theory, parts I to III",
      "https://www.math.ucla.edu/~tom/Game_Theory/Contents.html",
      "Ferguson, UCLA"
     ]
    ],
    "solve": [
     [
      "Exercises in Ferguson's Game Theory (solutions included)",
      "https://www.math.ucla.edu/~tom/Game_Theory/Contents.html",
      "Ferguson, UCLA"
     ]
    ],
    "backup": [
     [
      "Game theory course",
      "../game-theory/",
      "Limitless"
     ],
     [
      "Mixed strategies",
      "../game-theory/#topic-mixed-strategies-and-minimax",
      "Game theory"
     ],
     [
      "Auctions and the winner's curse",
      "../game-theory/#topic-auctions-and-winners-curse",
      "Game theory"
     ],
     [
      "Unequal matching pennies",
      "interview.html?problem=mixed-coin",
      "Limitless"
     ],
     [
      "First-price auction",
      "interview.html?problem=first-price",
      "Limitless"
     ]
    ]
   },
   {
    "id": "estimation",
    "title": "Estimation",
    "level": 2,
    "stars": 3,
    "learn": [
     [
      "Street-Fighting Mathematics (course and free book)",
      "https://ocw.mit.edu/courses/18-098-street-fighting-mathematics-january-iap-2008/",
      "MIT OpenCourseWare"
     ]
    ],
    "solve": [
     [
      "Fermi problems",
      "https://sense-sensibility-science.berkeley.edu/topic/15",
      "Sense and Sensibility and Science, Berkeley"
     ]
    ],
    "backup": [
     [
      "Breaking an estimate into parts",
      "../guesstimation/#topic-decomposition",
      "Guesstimation"
     ],
     [
      "Bounds and confidence",
      "../guesstimation/#topic-bounds-and-error",
      "Guesstimation"
     ],
     [
      "Estimating under uncertainty",
      "../guesstimation/#topic-estimation-under-uncertainty",
      "Guesstimation"
     ],
     [
      "Market sizing practice",
      "../guesstimation/#topic-market-sizing",
      "Limitless"
     ]
    ]
   }
  ]
 },
 {
  "title": "Code and data",
  "topics": [
   {
    "id": "python",
    "title": "Python for research",
    "level": 2,
    "stars": 1,
    "learn": [
     [
      "Learn Python",
      "https://www.kaggle.com/learn/python",
      "Kaggle"
     ]
    ],
    "solve": [
     [
      "Coding practice",
      "../codeforces-red/",
      "Limitless"
     ]
    ],
    "backup": [
     [
      "Python as a research tool",
      "index.html?lesson=0#python",
      "Python"
     ],
     [
      "NumPy arrays and numerical checks",
      "index.html?lesson=1#python",
      "Python"
     ],
     [
      "Pandas and market data",
      "index.html?lesson=2#python",
      "Python"
     ],
     [
      "Coding rounds: explain as you solve",
      "index.html?lesson=4#quant-interview-prep",
      "Interview practice"
     ]
    ]
   },
   {
    "id": "statistics",
    "title": "Statistics",
    "level": 3,
    "stars": 2,
    "learn": [
     [
      "OpenIntro Statistics (free book)",
      "https://www.openintro.org/book/os/",
      "OpenIntro"
     ]
    ],
    "solve": [],
    "backup": [
     [
      "Estimation and sampling uncertainty",
      "index.html?lesson=1#statistics",
      "Statistics"
     ],
     [
      "Hypothesis tests and effect sizes",
      "index.html?lesson=2#statistics",
      "Statistics"
     ],
     [
      "Multiple testing and selection bias",
      "index.html?lesson=3#statistics",
      "Statistics"
     ],
     [
      "Regression and diagnostics",
      "index.html?lesson=4#statistics",
      "Statistics"
     ]
    ]
   }
  ]
 },
 {
  "title": "Final rehearsal",
  "topics": [
   {
    "id": "timed",
    "title": "Timed mixed sets",
    "level": 3,
    "stars": 3,
    "learn": [
     [
      "Research walkthroughs and mock interviews",
      "index.html?lesson=5#quant-interview-prep",
      "Interview practice"
     ]
    ],
    "solve": [
     [
      "Interview problems on Limitless",
      "interview.html",
      "Limitless"
     ]
    ]
   },
   {
    "id": "mock",
    "title": "Mock interview",
    "level": 4,
    "stars": 3,
    "learn": [
     [
      "Watch Jane Street's mock interview, then record your own",
      "https://www.janestreet.com/trading-interviews/",
      "Jane Street"
     ],
     [
      "Jane Street's probability and markets guide",
      "https://www.janestreet.com/probability-markets/",
      "Jane Street"
     ]
    ],
    "solve": []
   }
  ]
 },
 {
  "title": "Extra practice",
  "extra": true,
  "topics": [
   {
    "id": "more-probability",
    "title": "Mixed probability",
    "level": 4,
    "stars": 2,
    "learn": [],
    "solve": [
     [
      "Rolling the bullet",
      "https://brainstellar.com/puzzles/easy/1",
      "Brainstellar · easy"
     ],
     [
      "Lucky Candy",
      "https://brainstellar.com/puzzles/easy/5",
      "Brainstellar · easy"
     ],
     [
      "Half Time",
      "https://brainstellar.com/puzzles/easy/13",
      "Brainstellar · easy"
     ],
     [
      "You have a train to catch!",
      "https://brainstellar.com/puzzles/easy/20",
      "Brainstellar · easy"
     ],
     [
      "Father of lies",
      "https://brainstellar.com/puzzles/easy/28",
      "Brainstellar · easy"
     ],
     [
      "Witches at the coffee shop",
      "https://brainstellar.com/puzzles/easy/30",
      "Brainstellar · easy"
     ],
     [
      "Half Heads",
      "https://brainstellar.com/puzzles/easy/32",
      "Brainstellar · easy"
     ],
     [
      "Pattern on Snowflakes",
      "https://brainstellar.com/puzzles/medium/109",
      "Brainstellar · medium"
     ],
     [
      "Random Ratio",
      "https://brainstellar.com/puzzles/medium/112",
      "Brainstellar · medium"
     ],
     [
      "Innocent Monkey",
      "https://brainstellar.com/puzzles/medium/115",
      "Brainstellar · medium"
     ],
     [
      "Chess Tournament",
      "https://brainstellar.com/puzzles/medium/117",
      "Brainstellar · medium"
     ],
     [
      "To Begin or Not to begin?",
      "https://brainstellar.com/puzzles/medium/1002",
      "Brainstellar · medium"
     ],
     [
      "Crazy Postman",
      "https://brainstellar.com/puzzles/medium/1003",
      "Brainstellar · medium"
     ],
     [
      "Waiting for a Truck",
      "https://brainstellar.com/puzzles/medium/1005",
      "Brainstellar · medium"
     ],
     [
      "The Blind Archer",
      "https://brainstellar.com/puzzles/medium/1006",
      "Brainstellar · medium"
     ],
     [
      "Colored Runs of Cards",
      "https://brainstellar.com/puzzles/hard/201",
      "Brainstellar · hard"
     ],
     [
      "Distance from North Pole",
      "https://brainstellar.com/puzzles/hard/203",
      "Brainstellar · hard"
     ],
     [
      "Expected Breakup Length",
      "https://brainstellar.com/puzzles/hard/204",
      "Brainstellar · hard"
     ],
     [
      "Messing with Envelops",
      "https://brainstellar.com/puzzles/hard/205",
      "Brainstellar · hard"
     ],
     [
      "Collecting Lucky coupons",
      "https://brainstellar.com/puzzles/hard/206",
      "Brainstellar · hard"
     ],
     [
      "The Noodles",
      "https://brainstellar.com/puzzles/hard/207",
      "Brainstellar · hard"
     ],
     [
      "Distinct Number Draws",
      "https://brainstellar.com/puzzles/hard/208",
      "Brainstellar · hard"
     ],
     [
      "Greed for an ACE",
      "https://brainstellar.com/puzzles/hard/209",
      "Brainstellar · hard"
     ],
     [
      "Sum To One",
      "https://brainstellar.com/puzzles/hard/213",
      "Brainstellar · hard"
     ],
     [
      "Left Some Candies",
      "https://brainstellar.com/puzzles/hard/216",
      "Brainstellar · hard"
     ],
     [
      "Color Switches",
      "https://brainstellar.com/puzzles/hard/1020",
      "Brainstellar · hard"
     ],
     [
      "Bullets of Fate",
      "https://brainstellar.com/puzzles/deadly/1008",
      "Brainstellar · very hard"
     ],
     [
      "Clan Size",
      "https://brainstellar.com/puzzles/deadly/1009",
      "Brainstellar · very hard"
     ]
    ]
   },
   {
    "id": "more-strategy",
    "title": "Strategy puzzles",
    "level": 4,
    "stars": 1,
    "learn": [],
    "solve": [
     [
      "Pirates & The Treasure",
      "https://brainstellar.com/puzzles/easy/2",
      "Brainstellar · easy"
     ],
     [
      "Tigers & The Sheep",
      "https://brainstellar.com/puzzles/easy/7",
      "Brainstellar · easy"
     ],
     [
      "Duck & Fox",
      "https://brainstellar.com/puzzles/easy/8",
      "Brainstellar · easy"
     ],
     [
      "Prisoner's Hat",
      "https://brainstellar.com/puzzles/easy/15",
      "Brainstellar · easy"
     ],
     [
      "Knight and Knave",
      "https://brainstellar.com/puzzles/easy/16",
      "Brainstellar · easy"
     ],
     [
      "2 Eggs",
      "https://brainstellar.com/puzzles/easy/21",
      "Brainstellar · easy"
     ],
     [
      "Cheating Husbands",
      "https://brainstellar.com/puzzles/easy/27",
      "Brainstellar · easy"
     ],
     [
      "Poisonous wine",
      "https://brainstellar.com/puzzles/easy/31",
      "Brainstellar · easy"
     ],
     [
      "Infinity & Beyond",
      "https://brainstellar.com/puzzles/medium/105",
      "Brainstellar · medium"
     ],
     [
      "King's Salary",
      "https://brainstellar.com/puzzles/medium/110",
      "Brainstellar · medium"
     ],
     [
      "Prisoner's Hat (multicolor)",
      "https://brainstellar.com/puzzles/medium/120",
      "Brainstellar · medium"
     ],
     [
      "Rainbow Hats",
      "https://brainstellar.com/puzzles/medium/121",
      "Brainstellar · medium"
     ],
     [
      "Min & Max",
      "https://brainstellar.com/puzzles/medium/1011",
      "Brainstellar · medium"
     ],
     [
      "Catching the Submarine",
      "https://brainstellar.com/puzzles/hard/217",
      "Brainstellar · hard"
     ],
     [
      "Catching the Spy",
      "https://brainstellar.com/puzzles/hard/218",
      "Brainstellar · hard"
     ],
     [
      "Pure Gold",
      "https://brainstellar.com/puzzles/hard/220",
      "Brainstellar · hard"
     ],
     [
      "Counter Strike",
      "https://brainstellar.com/puzzles/hard/222",
      "Brainstellar · hard"
     ],
     [
      "Game of Divisors",
      "https://brainstellar.com/puzzles/deadly/221",
      "Brainstellar · very hard"
     ],
     [
      "Prisoner's Hat (Infinity)",
      "https://brainstellar.com/puzzles/deadly/1012",
      "Brainstellar · very hard"
     ]
    ]
   },
   {
    "id": "more-logic",
    "title": "Logic and maths puzzles",
    "level": 3,
    "stars": 1,
    "learn": [],
    "solve": [
     [
      "The Returning Explorer",
      "https://brainstellar.com/puzzles/easy/3",
      "Brainstellar · easy"
     ],
     [
      "Which Switch?",
      "https://brainstellar.com/puzzles/easy/4",
      "Brainstellar · easy"
     ],
     [
      "The Plane in the Wind",
      "https://brainstellar.com/puzzles/easy/9",
      "Brainstellar · easy"
     ],
     [
      "Burning Cords",
      "https://brainstellar.com/puzzles/easy/10",
      "Brainstellar · easy"
     ],
     [
      "Water & Wine",
      "https://brainstellar.com/puzzles/easy/17",
      "Brainstellar · easy"
     ],
     [
      "100 Light bulbs",
      "https://brainstellar.com/puzzles/easy/18",
      "Brainstellar · easy"
     ],
     [
      "Shooting in Circle",
      "https://brainstellar.com/puzzles/easy/23",
      "Brainstellar · easy"
     ],
     [
      "Dark Room Deck",
      "https://brainstellar.com/puzzles/easy/26",
      "Brainstellar · easy"
     ],
     [
      "Sharing Wood",
      "https://brainstellar.com/puzzles/medium/104",
      "Brainstellar · medium"
     ],
     [
      "Multilingual",
      "https://brainstellar.com/puzzles/medium/107",
      "Brainstellar · medium"
     ],
     [
      "Counting on friends",
      "https://brainstellar.com/puzzles/medium/111",
      "Brainstellar · medium"
     ],
     [
      "2 Equations & 3 Unknowns",
      "https://brainstellar.com/puzzles/medium/122",
      "Brainstellar · medium"
     ],
     [
      "Domino Covering",
      "https://brainstellar.com/puzzles/medium/123",
      "Brainstellar · medium"
     ],
     [
      "Fruit Magic",
      "https://brainstellar.com/puzzles/medium/124",
      "Brainstellar · medium"
     ],
     [
      "Catching Ants",
      "https://brainstellar.com/puzzles/medium/125",
      "Brainstellar · medium"
     ],
     [
      "Color Complex",
      "https://brainstellar.com/puzzles/medium/126",
      "Brainstellar · medium"
     ],
     [
      "Light Bulbs in circle",
      "https://brainstellar.com/puzzles/medium/127",
      "Brainstellar · medium"
     ],
     [
      "Chocolate Bar",
      "https://brainstellar.com/puzzles/medium/128",
      "Brainstellar · medium"
     ],
     [
      "Dead Men Walking",
      "https://brainstellar.com/puzzles/medium/129",
      "Brainstellar · medium"
     ],
     [
      "Square Infection",
      "https://brainstellar.com/puzzles/medium/130",
      "Brainstellar · medium"
     ],
     [
      "Crazy Clock",
      "https://brainstellar.com/puzzles/medium/1013",
      "Brainstellar · medium"
     ],
     [
      "Candy Game",
      "https://brainstellar.com/puzzles/medium/1014",
      "Brainstellar · medium"
     ],
     [
      "Overlapping Coins",
      "https://brainstellar.com/puzzles/medium/1015",
      "Brainstellar · medium"
     ],
     [
      "Scaling a Square",
      "https://brainstellar.com/puzzles/medium/1016",
      "Brainstellar · medium"
     ],
     [
      "Weird Sequences",
      "https://brainstellar.com/puzzles/medium/1019",
      "Brainstellar · medium"
     ],
     [
      "e^Pi or Pi^e",
      "https://brainstellar.com/puzzles/hard/22",
      "Brainstellar · hard"
     ],
     [
      "Sharing a Secret",
      "https://brainstellar.com/puzzles/hard/223",
      "Brainstellar · hard"
     ],
     [
      "Weights Reckoning",
      "https://brainstellar.com/puzzles/hard/224",
      "Brainstellar · hard"
     ],
     [
      "Gas Stations on Circular Trek",
      "https://brainstellar.com/puzzles/hard/225",
      "Brainstellar · hard"
     ],
     [
      "Bricking Box",
      "https://brainstellar.com/puzzles/hard/226",
      "Brainstellar · hard"
     ],
     [
      "Consecutive sums",
      "https://brainstellar.com/puzzles/hard/1017",
      "Brainstellar · hard"
     ],
     [
      "Intersecting Pillars",
      "https://brainstellar.com/puzzles/hard/1018",
      "Brainstellar · hard"
     ]
    ]
   },
   {
    "id": "more-sets",
    "title": "University problem sets",
    "level": 3,
    "stars": 1,
    "learn": [],
    "solve": [
     [
      "Stat 110 practice set 5",
      "https://stat110.hsites.harvard.edu/sites/g/files/omnuum10111/files/stat110/files/strategic_practice_and_homework_5.pdf",
      "Harvard Stat 110 · with solutions"
     ],
     [
      "Stat 110 practice set 6: exponential distribution, generating functions",
      "https://stat110.hsites.harvard.edu/sites/g/files/omnuum10111/files/stat110/files/strategic_practice_and_homework_6.pdf",
      "Harvard Stat 110 · with solutions"
     ],
     [
      "Stat 110 practice set 7",
      "https://stat110.hsites.harvard.edu/sites/g/files/omnuum10111/files/stat110/files/strategic_practice_and_homework_7.pdf",
      "Harvard Stat 110 · with solutions"
     ],
     [
      "Stat 110 practice set 8",
      "https://stat110.hsites.harvard.edu/sites/g/files/omnuum10111/files/stat110/files/strategic_practice_and_homework_8.pdf",
      "Harvard Stat 110 · with solutions"
     ],
     [
      "Stat 110 practice set 10",
      "https://stat110.hsites.harvard.edu/sites/g/files/omnuum10111/files/stat110/files/strategic_practice_and_homework_10.pdf",
      "Harvard Stat 110 · with solutions"
     ],
     [
      "Stat 110 practice set 11",
      "https://stat110.hsites.harvard.edu/sites/g/files/omnuum10111/files/stat110/files/strategic_practice_and_homework_11.pdf",
      "Harvard Stat 110 · with solutions"
     ]
    ]
   },
   {
    "id": "monthly",
    "title": "Jane Street monthly puzzles",
    "level": 5,
    "stars": 1,
    "learn": [],
    "solve": [
     [
      "Pressure Points (Nov 2026)",
      "https://www.janestreet.com/puzzles/pressure-points-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "It's a Metric, Too (Oct 2026)",
      "https://www.janestreet.com/puzzles/it-s-a-metric-too-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Hint Singles (Sep 2026)",
      "https://www.janestreet.com/puzzles/hint-singles-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Andy's Afternoon Amble (Aug 2026)",
      "https://www.janestreet.com/puzzles/andys-afternoon-amble-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Pent-Up Frustration 3 / Knight Moves 7 (Jul 2026)",
      "https://www.janestreet.com/puzzles/pent-up-frustration-3-knight-moves-7-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Regional Artwork (Jun 2026)",
      "https://www.janestreet.com/puzzles/regional-artwork-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Arch Madness (May 2026)",
      "https://www.janestreet.com/puzzles/arch-madness-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Can U Dig It? (Apr 2026)",
      "https://www.janestreet.com/puzzles/can-u-dig-it-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Planetary Parade (Mar 2026)",
      "https://www.janestreet.com/puzzles/planetary-parade-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Subtiles 2",
      "https://www.janestreet.com/puzzles/subtiles-2-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Timely Journey",
      "https://www.janestreet.com/puzzles/timely-journey-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Robot Javelin",
      "https://www.janestreet.com/puzzles/robot-javelin-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Shut the Box",
      "https://www.janestreet.com/puzzles/shut-the-box-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Robot Baseball",
      "https://www.janestreet.com/puzzles/robot-baseball-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Hooks 11",
      "https://www.janestreet.com/puzzles/hooks-11-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Dogs Playing Poker",
      "https://www.janestreet.com/puzzles/dogs-playing-poker-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Robot Road Trip",
      "https://www.janestreet.com/puzzles/robot-road-trip-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Some Ones, Somewhere",
      "https://www.janestreet.com/puzzles/some-ones-somewhere-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Number Cross 5",
      "https://www.janestreet.com/puzzles/number-cross-5-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Sum One, Somewhere",
      "https://www.janestreet.com/puzzles/sum-one-somewhere-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Hall of Mirrors 3",
      "https://www.janestreet.com/puzzles/hall-of-mirrors-3-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Top Score (Give or Take)",
      "https://www.janestreet.com/puzzles/top-score-give-or-take-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Somewhat Square Sudoku",
      "https://www.janestreet.com/puzzles/somewhat-square-sudoku-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Games Night!",
      "https://www.janestreet.com/puzzles/games-night-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Beside the Point",
      "https://www.janestreet.com/puzzles/beside-the-point-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Knight Moves 6",
      "https://www.janestreet.com/puzzles/knight-moves-6-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Fences 2",
      "https://www.janestreet.com/puzzles/fences-2-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Tree-edge Triage",
      "https://www.janestreet.com/puzzles/tree-edge-triage-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Many Happy Returns",
      "https://www.janestreet.com/puzzles/many-happy-returns-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Altered States 2",
      "https://www.janestreet.com/puzzles/altered-states-2-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Number Cross 4",
      "https://www.janestreet.com/puzzles/number-cross-4-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Robot Capture-the-Flag",
      "https://www.janestreet.com/puzzles/robot-capture-the-flag-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Hooks 10",
      "https://www.janestreet.com/puzzles/hooks-10-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Some Off Square",
      "https://www.janestreet.com/puzzles/some-off-square-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Some F Squares",
      "https://www.janestreet.com/puzzles/some-f-squares-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Hall of Mirrors 2",
      "https://www.janestreet.com/puzzles/hall-of-mirrors-2-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Knight Moves 5",
      "https://www.janestreet.com/puzzles/knight-moves-5-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "A Weird Tour",
      "https://www.janestreet.com/puzzles/a-weird-tour-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Getting from a to b",
      "https://www.janestreet.com/puzzles/getting-from-a-to-b-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Single-Cross 2",
      "https://www.janestreet.com/puzzles/single-cross-2-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Choco Banana",
      "https://www.janestreet.com/puzzles/choco-banana-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Hooks 9",
      "https://www.janestreet.com/puzzles/hooks-9-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Game Night!",
      "https://www.janestreet.com/puzzles/game-night-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Arc-edge Acreage",
      "https://www.janestreet.com/puzzles/arc-edge-acreage-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Robot Long Jump",
      "https://www.janestreet.com/puzzles/robot-long-jump-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Twenty Four Seven (Four-in-One)",
      "https://www.janestreet.com/puzzles/twenty-four-seven-four-in-one-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Lesses More",
      "https://www.janestreet.com/puzzles/lesses-more-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Die Agony",
      "https://www.janestreet.com/puzzles/die-agony-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "'Pent-up' Frustration 2",
      "https://www.janestreet.com/puzzles/pent-up-frustration-2-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Robot Archery",
      "https://www.janestreet.com/puzzles/robot-archery-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Split Division 2",
      "https://www.janestreet.com/puzzles/split-division-2-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Robot Swimming Trials",
      "https://www.janestreet.com/puzzles/robot-swimming-trials-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Knight Moves 4",
      "https://www.janestreet.com/puzzles/knight-moves-4-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Robot Tug-of-War",
      "https://www.janestreet.com/puzzles/robot-tug-of-war-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "It's Symmetric 2",
      "https://www.janestreet.com/puzzles/it-s-symmetric-2-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Robot Weightlifting",
      "https://www.janestreet.com/puzzles/robot-weightlifting-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Past Tens",
      "https://www.janestreet.com/puzzles/past-tens-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Bracketology 101",
      "https://www.janestreet.com/puzzles/bracketology-101-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Tit for Tat",
      "https://www.janestreet.com/puzzles/tit-for-tat-index/",
      "Jane Street · monthly puzzle"
     ],
     [
      "Current monthly puzzle",
      "https://www.janestreet.com/puzzles/current-puzzle/",
      "Jane Street"
     ],
     [
      "All past puzzles",
      "https://www.janestreet.com/puzzles/archive/",
      "Jane Street"
     ]
    ]
   }
  ]
 }
];

export const TOPICS = MODULES.flatMap((module) => module.topics);
export const problemId = (entry) => "p:" + entry[1];

// Ticks saved by the earlier list were "section:title"; match them to the same problem by title.
export function carryOver(done) {
  const byTitle = new Map(TOPICS.flatMap((topic) => topic.solve.map((entry) => [entry[0], problemId(entry)])));
  return [...new Set(done.map((id) => (id.startsWith("p:") ? id : byTitle.get(id.slice(id.indexOf(":") + 1)) ?? id)))];
}
