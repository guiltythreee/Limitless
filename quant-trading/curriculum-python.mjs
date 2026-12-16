// Python and data work for quantitative trading.
// Focus: reproducible market-data analysis, not general Python encyclopaedia coverage.
export const QUANT_CURRICULUM_PYTHON = {
  python: {
    title: "Python and market-data research",
    level: "Starts from basic programming; no finance experience assumed",
    hours: "About 32–40 hours across 6 lessons, a project and a checkpoint",
    intro: "A trader uses code to inspect data, test hypotheses and improve an automated strategy. This course builds a small, reliable research workflow: read data, validate it, transform it, calculate returns, test assumptions and reproduce results. Work through the lessons in order. Use the canonical Probability course for probability theory and the existing Competitive Programming workspace for algorithmic drills.",
    outcomes: [
      "Write small Python functions and data transformations with explicit inputs, outputs and failure cases.",
      "Use NumPy arrays and vectorised operations without confusing array shape or axis.",
      "Use Pandas indexes, joins, grouping and time-based resampling correctly.",
      "Detect duplicated, missing, unsorted and future-dated observations before analysis.",
      "Write deterministic tests and preserve the assumptions behind an experiment.",
      "Produce a reproducible market-data report with validated metrics and plots."
    ],
    lessons: [
      {
        title: "Lesson 1. Python as a research tool",
        time: "4–5 hours",
        teach: [
          "A research script should be a sequence of small transformations whose meaning can be checked. A function takes explicit inputs and returns an explicit result. Prefer a pure function when possible: the same input gives the same output, and the function does not silently change a global variable or saved file.",
          "The containers most useful in data work are lists, tuples, dictionaries and sets. A list preserves order; a tuple is a fixed record; a dictionary maps a key to a value; a set stores unique elements. Use a dictionary for a symbol-to-metadata map and a set when checking whether an identifier has already appeared.",
          "A market-data row is not just a number. It has a timestamp, instrument, price, quantity and event type. Represent a row with named fields or a small record rather than relying on unexplained positions such as row[3]. Validate types at the boundary: a timestamp must parse, a price must be finite and positive, and quantity must satisfy the instrument's rules.",
          "Floating-point numbers are approximations. Binary floating point cannot represent many decimal fractions exactly, so compare computed values with a tolerance rather than exact equality. Use Decimal only when exact decimal arithmetic is actually required by the business rule; do not use it by default for large numerical arrays."
        ],
        worked: [
          { q: "Write a pure function that returns a simple return from two positive prices.", a: "Define simple_return(previous, current). Reject non-positive prices, then return current / previous - 1. For 100 followed by 102, the return is 0.02. Keeping validation inside the function makes every caller obey the same rule." },
          { q: "Why can 0.1 + 0.2 fail an exact equality check against 0.3?", a: "The values are stored as finite binary floating-point approximations. Their sum may be 0.30000000000000004. Use a tolerance such as abs(result - target) < 1e-12 when the scale permits it." }
        ],
        exercises: [
          { q: "A price changes from 250 to 245. Calculate its simple return.", a: "245 / 250 - 1 = -0.02, or -2%." },
          { q: "A dictionary maps symbols to tick sizes. Why is a dictionary better than parallel lists?", a: "The symbol and tick size remain linked by key. Reordering one parallel list cannot silently mismatch it with the other." },
          { q: "You receive the same trade identifier twice. Which built-in structure can detect the duplicate efficiently?", a: "Maintain a set of seen identifiers. Before accepting an identifier, test membership and then add it." },
          { q: "A function reads a global price list and mutates it. Give one reason this is risky.", a: "Its result depends on hidden state and calling order. Tests become harder to isolate and a later caller may see already-modified data." },
          { q: "What should a price parser do with NaN, zero and a negative price?", a: "Reject them as invalid observations for a positive traded price. NaN is especially dangerous because ordinary comparisons with it do not behave like comparisons with normal numbers." }
        ]
      },
      {
        title: "Lesson 2. NumPy arrays, vectorisation and numerical checks",
        time: "5 hours",
        teach: [
          "A NumPy array is a typed block of numerical data. Its shape describes its dimensions: a vector of 100 prices has shape (100,), while a table of 100 observations and 4 fields has shape (100, 4). Shape is part of the meaning of the data, not just a storage detail.",
          "Vectorisation applies an operation to whole arrays in compiled numerical code. If p contains prices, p[1:] / p[:-1] - 1 calculates every adjacent simple return without a Python loop. It is usually clearer and faster, but only when the array alignment is correct.",
          "The axis argument determines which dimension is reduced. For a matrix with rows as observations and columns as features, mean(axis=0) returns one mean per feature; mean(axis=1) returns one mean per observation. Always write down what each row and column represents before choosing an axis.",
          "Broadcasting lets compatible shapes work together without manually copying values. A vector of 4 feature means can be subtracted from a matrix with 4 columns. If the dimensions do not line up, do not force a reshape until you understand whether the intended operation is row-wise or column-wise.",
          "Numerical analysis needs invariants. Check that prices and returns are finite, that an array has the expected shape, and that an output is within a sensible range. A fast wrong calculation is worse than a slower calculation that exposes its assumptions."
        ],
        worked: [
          { q: "Prices are [100, 101, 99]. Calculate the adjacent simple returns.", a: "The first return is 101/100 - 1 = 0.01. The second is 99/101 - 1 = -0.01980198. NumPy expression: prices[1:] / prices[:-1] - 1." },
          { q: "A matrix has shape (5, 3). What are the shapes of mean(axis=0) and mean(axis=1)?", a: "mean(axis=0) reduces the five rows and returns three feature means, shape (3,). mean(axis=1) reduces the three columns and returns five row means, shape (5,)." }
        ],
        exercises: [
          { q: "An array has shape (250, 4). How many rows and features does it contain?", a: "250 observations and 4 features, assuming rows are observations and columns are features." },
          { q: "Why does a length-250 price array produce only 249 adjacent returns?", a: "Each return needs both a current and a previous price. The first price has no earlier price inside the array." },
          { q: "A 100 by 3 matrix stores bid, ask and trade size. Which axis gives the mean of each field?", a: "axis=0, because it reduces across observations and leaves the three columns." },
          { q: "What is wrong with silently replacing every NaN return by zero?", a: "It turns missing information into a real zero return, biases statistics and can create false evidence of low volatility." },
          { q: "State two numerical invariants for a valid price array.", a: "All values should be finite and strictly positive; the array should have the expected one-dimensional shape and chronological ordering." }
        ]
      },
      {
        title: "Lesson 3. Pandas and time-indexed market data",
        time: "6 hours",
        teach: [
          "A DataFrame is a labelled table. The index identifies rows and columns identify fields. For market data, a DatetimeIndex makes time operations explicit. Parse timestamps with a declared timezone, sort them, and check duplicates before calculating returns or joining another dataset.",
          "A time series has an order that must not be destroyed. A normal sort on a text timestamp can be wrong if formats differ. Parse first, sort by the parsed timestamp, and document whether timestamps are exchange time, UTC or local time. Daylight-saving and market-session boundaries can otherwise shift observations.",
          "groupby applies a calculation within categories such as instrument or trading day. resample groups by time intervals, but it requires a datetime-like index. The interval label and whether a bar is left-closed or right-closed affect which trade belongs to which bar, so make the choice explicit.",
          "A join combines tables using keys. A many-to-many join can multiply rows unexpectedly. Before joining, ask whether the key is unique on each side and whether the intended relationship is one-to-one, one-to-many or many-to-one. For time-varying metadata, an as-of join can match each observation to the latest record available at that time.",
          "A forward fill carries the last observed value into later rows. It can be appropriate for a quote state that remains active until replaced, but it is not automatically appropriate for trades, returns or missing prices. The data-generating process determines the correct treatment."
        ],
        worked: [
          { q: "A quote timestamp is 09:15:00 UTC and a trade timestamp is 09:15:00 Asia/Kolkata. Are they the same instant?", a: "No. Asia/Kolkata is UTC+05:30, so 09:15 local equals 03:45 UTC. Normalise timezones before joining." },
          { q: "A symbol table has one row per symbol, but the event table has 10,000 rows per symbol. What join cardinality is expected?", a: "Many event rows to one symbol row. Validate symbol uniqueness in the lookup table and preserve the event row count after the join." }
        ],
        exercises: [
          { q: "Why should timestamps be parsed before sorting?", a: "Text order may not match chronological order, and parsing reveals invalid or ambiguous timestamps." },
          { q: "A DataFrame has 2,000 rows before a supposed many-to-one join and 2,600 afterwards. What should you inspect?", a: "Check duplicate keys in the lookup table. A non-unique right-side key may have multiplied the event rows." },
          { q: "When is forward-filling a quote more defensible than forward-filling a trade price?", a: "A displayed quote may remain active until updated. A missing trade is not a quote state and must not be invented as a transaction." },
          { q: "What does resample('1min') do to a DatetimeIndex?", a: "It groups observations into one-minute time bins, after which an aggregation such as last, sum or mean can be applied." },
          { q: "What is the danger of joining metadata using the nearest future timestamp?", a: "The analysis gains information that was not available at decision time. That is look-ahead leakage." }
        ]
      },
      {
        title: "Lesson 4. Data integrity and leakage prevention",
        time: "5–6 hours",
        teach: [
          "A research dataset needs a contract: required columns, units, timezone, permitted values, key uniqueness and ordering. Validate the contract immediately after loading. Do not let an invalid row quietly flow into a model and contaminate later results.",
          "Look-ahead leakage occurs when a feature or label contains information from after the decision time. Examples include using the final daily close to make a decision earlier that day, normalising with full-sample statistics, or attaching a future corporate action before it was known.",
          "The timestamp of the signal, the order and the fill are not interchangeable. A strategy observes information at time t, submits an order after processing, and may fill later. Backtests that assume a fill at the same price used to create the signal can be optimistic, especially when the signal depends on a price movement.",
          "A chronological split trains on earlier observations and tests on later observations. Randomly shuffling a time series can put tomorrow in the training set and yesterday in the test set. The test period must remain untouched until the strategy and all thresholds are fixed.",
          "Missingness has meaning. A missing quote, no trade, stale feed, trading halt and parsing failure are different states. Preserve reason codes where possible. Replacing every missing value with zero discards the mechanism that caused it."
        ],
        worked: [
          { q: "A feature uses the day's high and low to generate a signal at 10:00. Why is that invalid?", a: "The final high and low are not known at 10:00. The feature uses future information and makes the backtest impossible to reproduce in live time." },
          { q: "You have 3 years of data. Give a chronological 70/15/15 split.", a: "Use the earliest 70% for training, the next 15% for validation and the final 15% for one untouched test. Keep every feature calculation causal at each timestamp." }
        ],
        exercises: [
          { q: "An indicator uses close[t+1] to predict return[t+1]. Identify the error.", a: "It uses the future close to make a decision before that close is available. This is direct look-ahead leakage." },
          { q: "Why should the final test set be used only once after model selection?", a: "Repeated tuning against it makes it part of the training process and destroys its role as an independent estimate." },
          { q: "A join increases the row count by 15%. Give two possible causes.", a: "Duplicate join keys or an unintended many-to-many relationship. Validate key uniqueness and expected cardinality." },
          { q: "Should no trade in a minute be encoded as a zero return automatically?", a: "Not automatically. A no-trade interval, stale quote and missing feed have different meanings; the market-data policy must define them." },
          { q: "What time must a feature be available by?", a: "The actual decision timestamp, after accounting for data publication, processing and any operational delay." }
        ]
      },
      {
        title: "Lesson 5. Tests, reproducibility and debugging",
        time: "5 hours",
        teach: [
          "A research result should be reproducible from code, data version, configuration and random seed. A notebook cell executed out of order is not a reproducible pipeline. Move important calculations into functions and make the run order explicit.",
          "Unit tests check small functions, such as return calculation, fee calculation or a fill rule. Property tests check invariants across many inputs: a positive price should produce a finite return, a buy cannot fill above its limit price, and cash plus marked inventory should reconcile with the ledger.",
          "Use a simple reference implementation to validate an optimised one. For a small dataset, compute returns with a clear Python loop and compare them against the NumPy result using a numerical tolerance. This catches alignment mistakes that performance tests will not.",
          "When debugging, reduce the failing case. Print or inspect the inputs at the boundary, check shapes and timestamps, then test one transformation at a time. Do not fix a data problem by adding a broad exception handler or silently dropping every suspicious row.",
          "Separate configuration from code. Record the instrument, date range, fee schedule, event ordering, fill assumptions and random seed. If two runs differ, the configuration should tell you which assumption changed."
        ],
        worked: [
          { q: "A market order simulation reports a negative remaining quantity. What invariant should have caught it?", a: "Remaining quantity must stay between zero and the original order quantity. Every fill must be positive and no larger than the available remaining quantity." },
          { q: "Why compare a vectorised calculation to a simple loop?", a: "The loop is easy to reason about. Agreement on small hand-checkable data increases confidence that vectorisation has not introduced an indexing or alignment error." }
        ],
        exercises: [
          { q: "Name four items that belong in a reproducible experiment record.", a: "Code revision, data version, configuration such as fees and fill assumptions, and random seed. The date range and environment are also useful." },
          { q: "What is a property test for a simple-return function?", a: "For positive prices, the output is finite; equal prices give zero; doubling the price gives a return of one." },
          { q: "A test passes only after running a notebook cell manually. What does that suggest?", a: "The computation depends on hidden state or execution order. Convert it into an explicit function or pipeline step and test it independently." },
          { q: "Why is catching every exception and returning zero a bad recovery strategy?", a: "It hides the real failure and turns invalid computation into plausible-looking data." },
          { q: "How should a stochastic simulation be made repeatable?", a: "Fix and record the random seed, data and configuration, and use a controlled random-number generator." }
        ]
      },
      {
        title: "Lesson 6. From data pipeline to an event-driven experiment",
        time: "6–7 hours",
        teach: [
          "A vectorised calculation is suitable for independent observations. A limit order book is stateful: each order changes the book that the next order encounters. Process events in timestamp and sequence order, update the book, and record the resulting state. This is an event-driven simulation.",
          "Represent events with an explicit type and required fields: add order, cancel order or execute trade. Reject invalid events before changing state. Store the event sequence so another person can replay the same input and reproduce the book.",
          "Performance comes after correctness. Profile the slow function using a realistic sample, find the dominant cost, and optimise only that part. A complicated data structure is not useful if it makes matching rules or queue priority incorrect.",
          "Separate the data pipeline from the strategy. The pipeline normalises and validates market events; the strategy reads the current state and emits an action; the execution model decides whether and how the order fills; accounting records cash and inventory. This separation makes assumptions testable.",
          "An experiment is a comparison, not just a plot. State a baseline, vary one assumption, calculate the same metrics for both versions, and explain uncertainty. If the result depends on an optimistic fill model, say so."
        ],
        worked: [
          { q: "Why must two events with the same timestamp also have a stable sequence order?", a: "The first event may change the book seen by the second. A deterministic tie-break order makes replay reproducible and matching behaviour unambiguous." },
          { q: "A simulation is slow. What should be done before rewriting it in C++?", a: "Profile a realistic run, identify the bottleneck, add a benchmark and preserve correctness tests. Optimise the measured hot path first." }
        ],
        exercises: [
          { q: "What are the four separate responsibilities in the described simulator?", a: "Data pipeline, strategy decision, execution/fill model, and cash/inventory accounting." },
          { q: "Why is a single timestamp insufficient to order simultaneous add and cancel events?", a: "The event sequence affects state. Use the feed sequence number or another documented deterministic tie-break." },
          { q: "A strategy's P&L improves after removing fees. What can you conclude?", a: "Only that fees were material under that experiment. It does not establish a viable strategy; use realistic costs and compare out-of-sample." },
          { q: "Which should be optimised first: a correct slow matcher or an untested fast matcher?", a: "The correct implementation. Establish invariants and regression tests, then optimise without changing the matching contract." },
          { q: "What is the purpose of a baseline strategy?", a: "It provides a reference so that an apparent improvement can be judged against a simpler, known method." }
        ]
      }
    ],
    project: {
      title: "Project: a reproducible market-data research pipeline",
      time: "8–10 hours",
      goal: "Turn a raw, time-indexed sample into an auditable dataset and a short research report.",
      tasks: [
        "Choose a small public market-data sample. Record its source, instrument, date range, timezone and data licence.",
        "Validate required columns, numeric ranges, duplicate event keys, chronological order and missing-value reasons. Stop the pipeline when a hard invariant fails.",
        "Build a Pandas pipeline that creates one-minute features and adjacent returns without using future observations.",
        "Implement one simple baseline statistic and compare a loop-based reference calculation with the NumPy result.",
        "Add tests for invalid prices, duplicate events, empty intervals and chronological feature availability.",
        "Publish the code, configuration, data instructions and a short report that another person can reproduce."
      ],
      check: "The same input and configuration reproduce the same row counts and metrics. The report documents timezone, missing-data policy, join cardinality, causal feature timing and test results."
    },
    checkpoint: {
      title: "Python and data-work checkpoint",
      time: "60–75 minutes",
      questions: [
        { q: "Prices are [50, 51, 49]. What are the two adjacent simple returns?", a: "51/50 - 1 = 0.02; 49/51 - 1 = -0.0392157." },
        { q: "A matrix has shape (1000, 5). Which axis gives five column means?", a: "axis=0." },
        { q: "Why can a many-to-many merge invalidate a strategy result?", a: "It can duplicate observations and silently change sample weights, counts and metrics." },
        { q: "Why must an as-of join use only records available at the decision timestamp?", a: "Otherwise it introduces future information and look-ahead bias." },
        { q: "What is a useful test for a simple-return function?", a: "Equal positive prices return zero; doubling returns one; non-positive prices are rejected; outputs are finite." },
        { q: "Why is a fixed seed important in simulation?", a: "It enables the same random sequence and makes result differences attributable to code or configuration changes." },
        { q: "What makes an experiment reproducible?", a: "Versioned code and data, explicit configuration, fixed seed and a documented execution path." },
        { q: "Why should a correct event-driven simulator be profiled before it is rewritten?", a: "Profiling finds the actual bottleneck; a rewrite without evidence may add complexity without improving performance." }
      ]
    }
  }
};
