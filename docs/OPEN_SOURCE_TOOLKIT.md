# Limitless open-source toolkit

This toolkit adds specialist tools around the existing Limitless architecture. It does not replace the Content Processing Engine, Studies registrations, learning player, Cloudflare Worker, or Supabase persistence.

## Adoption map

| Capability | Tooling | Pinned version | Where it is used |
|---|---|---:|---|
| GitHub workflow quality | actionlint | 1.7.12 | Workflow syntax and expression validation |
| GitHub workflow security | zizmor | 1.33.1 | Workflow security report (initially advisory) |
| Browser accessibility | @axe-core/playwright | 4.14.1 | Representative Limitless routes |
| Performance budgets | Lighthouse CI | 0.16.1 | Representative routes; initial warn-only baseline |
| Symbolic mathematics | SymPy | 1.14.0 | Independent expression evaluation |
| Mathematical answer comparison | Math-Verify | 0.9.0 | Equivalent answer checking |
| Document extraction | MarkItDown | 0.1.10 | Fast local conversions |
| Complex document extraction | Docling | 2.159.0 | Layout-aware PDF/table/formula extraction |
| Browser Python | JupyterLite + Pyodide kernel | 0.8.8 / 0.8.8 | Static computational labs |
| Interactive mathematics | JSXGraph | 1.14.4 | Linear Transformation Explorer |
| Mathematical animation | Manim Community | 0.22.1 | Rendered explainer videos as CI artifacts |
| EPUB conformance | EPUBCheck | 5.4.0 | Bookkeys EPUB validation |
| EPUB accessibility | DAISY Ace | 1.4.6 | Bookkeys EPUB accessibility reports |
| Dataset curation | OpenRefine | 3.10.0 | Local-only import/cleanup/reconciliation |
| Coding-agent workbench | OpenHands Agent Canvas | 1.53.0 | Optional isolated Docker-clone-based agent sessions |

Versions are pinned intentionally. Update them through reviewed dependency changes, not floating \`latest\` tags.

## First-use paths

### GitHub workflow quality and site experience

The \`Open-source tooling quality\` workflow runs actionlint over repository workflow YAML and scans workflows with zizmor. Zizmor is initially advisory: its full report is retained as an artifact so findings can be triaged before selecting any blocking rules.

The same workflow starts a local static server, runs axe-core/Playwright against representative site routes at desktop and mobile viewports, and collects separate desktop and mobile Lighthouse CI reports. Critical axe violations fail the check. Serious, moderate and minor issues remain visible in the report. Lighthouse scores are warn-only until the repository has stable baselines; thresholds can be tightened after the first reports have been reviewed.

### Mathematical answer verification

Install Python 3.12 and run:

\`\`\`sh
python -m venv .venv
# Activate the environment, then:
python -m pip install -r tools/academic-verification/requirements.txt
python tools/academic-verification/verify_answers.py \
  --input tools/academic-verification/fixtures/answer-fixtures.jsonl \
  --report tools/academic-verification/report.json
python -m unittest discover -s tools/academic-verification -p 'test_*.py'
\`\`\`

Each JSONL record contains an ID, gold answer and candidate answer. Optional `expression` and `expected_expression` fields provide a separate exact SymPy identity check, so the mathematical answer itself may remain in LaTeX. These expressions are parsed through a restricted Python AST mapped to SymPy functions; arbitrary Python code, attribute access and imports are rejected. Math-Verify compares the gold answer with the candidate answer (gold first because its comparison semantics are directional).

Use this for authoring QA in Probability, Mathematics, Statistics, Quant Trading and mathematical parts of Metallurgy. It verifies mathematical equivalence and an independently specified expression; it does not establish that a question is conceptually sound, well-designed, unambiguous or faithful to a source. Human review remains required. It is an authoring utility, not a learner-facing grading service.

### Document extraction

Install one engine at a time:

\`\`\`sh
python -m pip install -r tools/document-ingest/requirements-markitdown.txt
python tools/document-ingest/convert.py ./source.pdf --engine markitdown --output-dir ./extracted

# For complex layouts, tables and formula-heavy PDFs:
python -m pip install -r tools/document-ingest/requirements-docling.txt
python tools/document-ingest/convert.py ./source.pdf --engine docling --output-dir ./extracted
\`\`\`

The converter writes Markdown plus provenance JSON containing the original file SHA-256, engine/version, timestamp and mandatory review notes. It never writes into a canonical course directory or edits an existing source. Review equations, figures, tables and page references before using extracted text in a course. Docling may download model weights on first use; individual models can carry separate terms from the MIT-licensed Python package.

### Computational Python labs

The Cloudflare deploy workflow builds JupyterLite into the static route \`/tools/python-lab/\` after the existing five-export freshness gate and before Wrangler deploys the site. The source notebooks live in \`tools/python-lab-source/notebooks/\`; generated output under \`tools/python-lab/\` is build output, not an authoring source.

The starter notebooks demonstrate Monte Carlo estimation and the Central Limit Theorem using Python's standard library. Pyodide runs the kernel in the browser. Notebook state is controlled by JupyterLite in the browser and is not a source of truth for Limitless progress or Supabase. Do not place sensitive material in notebooks.

Build locally with Python 3.12:

\`\`\`sh
python -m pip install -r tools/python-lab-source/requirements-build.txt
jupyter lite init \
  --lite-dir tools/python-lab-source \
  --output-dir tools/python-lab
jupyter lite build \
  --lite-dir tools/python-lab-source \
  --contents notebooks \
  --output-dir tools/python-lab \
  --base-url /tools/python-lab/
jupyter lite check \
  --lite-dir tools/python-lab-source \
  --output-dir tools/python-lab
\`\`\`

### Interactive mathematics

Open [the Linear Transformation Explorer](/mathematics/labs/linear-transformations/). Change the four matrix entries to see the image of the unit square and basis vectors under a 2×2 linear map. The determinant reports signed area scaling and orientation. JSXGraph is loaded from a version-pinned CDN URL; a readable fallback appears if it cannot load.

The first implementation belongs to Mathematics and is deliberately an isolated page. Reuse the interaction pattern for Probability, Statistics, vector fields and phase diagrams only when it adds instructional value; do not introduce a second site-wide visual system.

### Mathematical animations

The \`Render mathematical animation\` workflow renders a version-controlled Manim scene and uploads the MP4 as a GitHub Actions artifact. Videos are not automatically committed or published to the static site. Review equations, timing, legibility, contrast and the teaching value before deciding where an animation belongs.

Local rendering instructions are in \`tools/manim/README.md\`. Manim requires platform dependencies such as FFmpeg, Cairo and Pango.

### Bookkeys EPUB validation

Run \`tools/epub-quality/validate-epub.sh path/to/book.epub\` after installing Java 17+, Node.js 22+, EPUBCheck 5.4.0 and \`@daisy/ace@1.4.6\`. The dedicated workflow creates a synthetic EPUB fixture and runs both validators; an optional repository-relative EPUB can be supplied through workflow dispatch.

EPUBCheck is the conformance gate. Ace produces an accessibility report for review. Neither replaces reading a book in Bookkeys, screen-reader testing or the existing reader regression tests. Validation does not rewrite imported EPUBs or Bookkeys progress.

### OpenRefine

Install the official OpenRefine 3.10.0 distribution from https://openrefine.org/download.html. Then run:

- Windows: \`tools/data-curation/openrefine/start-openrefine.ps1\`
- macOS/Linux: \`tools/data-curation/openrefine/start-openrefine.sh\`

The launcher binds only to \`127.0.0.1:3333\` and keeps its project database in the user's home directory. OpenRefine has no built-in authentication: do not change the bind address to a public interface or expose the port through a tunnel.

Use it for reversible import, clustering, normalization and reconciliation. Export a reviewed TSV/CSV into a staging directory. Do not point it at authoritative source files or production exports.

### OpenHands Agent Canvas

From a local Limitless checkout:

- Windows: \`tools/agent-workbench/start-openhands.ps1\`
- macOS/Linux: \`tools/agent-workbench/start-openhands.sh\`

Requirements: Node.js 24+, Docker Desktop/Engine, and a model-provider account configured locally in Agent Canvas. The launcher creates a separate Git worktree on an \`agent/openhands-*\` branch, exposes only that worktree as the project root, and runs the pinned \`@openhands/agent-canvas@1.53.0\` package.

Do not provide production secrets, Cloudflare credentials, Supabase service-role credentials or the repository auto-merge token to the agent. Review every diff and independently run the repository checks before creating a PR. Docker and local model-provider setup are prerequisites; this repository configuration does not claim to start an agent on the developer's machine or automatically grant it GitHub permissions.

## Data, privacy and safety boundaries

- Document conversion and OpenRefine operate on local files; there is no automatic upload to a hosted conversion service.
- Math verification is a developer-side QA step. Do not expose Python expression parsing to untrusted users.
- JupyterLite notebooks execute in the browser and do not read or mutate Limitless learner records.
- Manim output is an Actions artifact, not automatically published.
- EPUB validation reports do not modify books, annotations, reading positions or progress.
- OpenRefine is unauthenticated and must remain bound to loopback.
- OpenHands uses a separate worktree, but its Docker sandbox and model-provider configuration still require local security review. Never provide production credentials.
- No new production backend, datastore, authentication flow or learner-progress migration is introduced.

## Licensing and attribution

The pinned upstream tools/packages declare these licence families: actionlint MIT; zizmor MIT; axe-core/Playwright MPL-2.0; Lighthouse CI Apache-2.0; SymPy BSD; Math-Verify Apache-2.0; MarkItDown MIT; Docling MIT (model licences are separate); JupyterLite BSD-3-Clause; Pyodide MPL-2.0; JSXGraph dual MIT/LGPL-3.0; Manim MIT; EPUBCheck BSD-3-Clause; DAISY Ace MIT; OpenRefine BSD-3-Clause; OpenHands Agent Canvas MIT. Re-check the exact release's licence files and model-specific terms when upgrading. These tools are consumed as tools/dependencies; no upstream source code is copied into Limitless.
