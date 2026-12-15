# Limitless browser Python labs

This folder is the source for the static JupyterLite site deployed at \`/tools/python-lab/\`.

Build locally with Python 3.12:

\`\`\`sh
python -m pip install -r tools/python-lab-source/requirements-build.txt
jupyter lite init \\
  --lite-dir tools/python-lab-source \\
  --output-dir tools/python-lab
jupyter lite build \\
  --lite-dir tools/python-lab-source \\
  --contents notebooks \\
  --output-dir tools/python-lab \\
  --base-url /tools/python-lab/
jupyter lite check \\
  --lite-dir tools/python-lab-source \\
  --output-dir tools/python-lab
\`\`\`

Add authored notebooks to \`notebooks/\`. Keep the deployed output out of Git; the Cloudflare workflow builds it after the existing export-freshness gate.

The Pyodide kernel runs Python in the browser. Notebook code does not send to a Limitless backend and does not read/write Supabase learner progress. Browser storage is controlled by JupyterLite; do not put sensitive data in notebooks.
