# JupyterLite notebook used by the Probability course

This is the source for the existing Monte Carlo notebook. It is not a separate course, lab section, or navigation destination. The notebook is linked from the existing **Law of Large Numbers** lesson.

## Production publication

The Probability static-export workflow:

1. Builds this pinned JupyterLite distribution into `probability-source/public/jupyterlite/`.
2. Sets the production base URL to `/probability/jupyterlite/`.
3. Runs `prepare_distribution.py`, which rejects symlinks and non-normalized base paths before touching the export, removes source maps, strips their JavaScript/CSS references, enables JupyterLite service-worker caching, and enforces a 25 MiB total-size budget and 700-file ceiling.
4. Exports the result with the existing Probability course and publishes it under `/probability/jupyterlite/`.

The source workspace itself is excluded from Cloudflare static assets. Only the generated distribution under the published `probability/` export is served.

## Offline behavior

The first load requires network access to fetch the notebook application and the Pyodide runtime. The generated `jupyter-lite.json` enables the service-worker cache. After the notebook and kernel have loaded once, the service worker caches fetched static and runtime assets so a later reload can work offline. The browser acceptance test runs the notebook, verifies the service-worker cache is populated, switches the browser offline, reloads, and executes the notebook again.

The distribution is deliberately trimmed: source maps are not shipped. The size guard catches upstream bundle growth before it reaches production.
