# JupyterLite notebook used by the Probability course

This is the source for the existing Monte Carlo notebook. It is not a separate course, lab section, or navigation destination. The notebook is linked from the existing **Law of Large Numbers** lesson.

## Production publication

The Probability static-export workflow:

1. Builds this pinned JupyterLite distribution into `probability-source/public/jupyterlite/`.
2. Sets the production base URL to `/probability/jupyterlite/`.
3. Runs `prepare_distribution.py`, which rejects symlinks and non-normalized base paths before touching the export, removes source maps, strips their JavaScript/CSS references, enables JupyterLite service-worker caching, and enforces a 25 MiB total-size budget and 700-file ceiling.
4. Exports the result with the existing Probability course and publishes it under `/probability/jupyterlite/`.

The source workspace itself is excluded from Cloudflare static assets. Only the generated distribution under the published `probability/` export is served.

## Notebook learning sequence

The existing notebook now moves from the exact complement calculation to a reproducible Monte Carlo estimate, then compares estimates and estimated standard errors across increasing trial counts. A second experiment changes the random seed to expose sampling variability. It uses only the Python standard library, keeps the 1,000,000-trial upper bound, and labels the normal-approximation interval as approximate rather than exact. The lesson remains a single supplementary resource; it does not create a new course activity or learner-progress record.

## Offline behavior

The first load requires network access to fetch the notebook application and the Pyodide runtime. The generated `jupyter-lite.json` enables the service-worker cache. After the notebook and kernel have loaded once, the service worker caches fetched static and runtime assets so a later reload can work offline. The browser acceptance test runs the notebook, verifies the service-worker cache is populated, switches the browser offline, reloads, and executes the notebook again.

The distribution is deliberately trimmed: source maps are not shipped. The size guard catches upstream bundle growth before it reaches production.
