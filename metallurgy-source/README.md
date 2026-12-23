# Metallurgical & Materials Engineering — The MT202 Archive

A Next.js learning site for the Limitless "Metallurgical and Materials Engineering"
discipline, styled as a gothic archive in the same family as the Probability Archive.
The first chamber is **MT202 — Physical Metallurgy**: condensed lessons, 522 chapter-wise
MCQs with concise *and* detailed solutions on reveal, a timed exam simulator, metallurgy
calculators and browser-local progress.

## Requirements
- Node.js 22
- npm

## Run locally
```bash
npm ci
npm run dev
```
Open http://localhost:3000.

## Build and publish

```sh
npm run build
```

The static export is written to `out/` for local inspection. Do not copy it into the root repository by hand. The root `.github/workflows/test-metallurgy.yml` workflow runs the module regression suite, validates the static routes, builds the site and exercises representative exported routes in Chromium. Its publisher submits the validated output through the dedicated `automation/metallurgy-export` pull request.

The generated `metallurgy/` directory carries `.source-commit` provenance and a deterministic build ID. The root release workflow blocks Cloudflare deployment when the export no longer matches the current source inputs. Regenerate and merge a fresh export PR; do not bypass the freshness gate.

Useful local checks include `npm run test:ingestion`, `npm run test:quality`, `npm run test:lsr1`, `npm run test:cloud-sync-wiring` and `npm run test:resilience`. The full CI workflow runs additional course, learning, export and browser acceptance checks.

## Architecture
- `app/page.tsx`: discipline landing page ("Metallurgical and Materials Engineering") with
  one card per course; add a course by extending the `COURSES` list.
- `app/mt202/page.tsx`: the MT202 archive shell — sidebar, lesson reader, quiz routing.
- `app/mt202/quiz.tsx`: chapter quiz player (answer → reveal concise + detailed solution).
- `app/mt202/exam.tsx`: timed exam simulator (Ch09 mix or all-chapter random pull).
- `app/mt202/calculators.tsx`: lever rule, Schmid factor, Hall–Petch, carburising √(Dt).
- `app/data/lessons.ts`: condensed lesson theory per chapter + formula cards + memorise lists.
- `app/globals.css`: dark/light gothic palette (tokens shared with the Probability Archive).
- `localStorage` keys: `mm-mt202-v1` (progress, exam best) and `mm-theme-v1` (theme).

## Content sync — the Markdown is the source of truth
`npm run sync` parses the question bank and solutions folder:

```
node scripts/sync.mjs "<path-to-approved-question-bank>"
```

into `public/data/mt202/ch01.json … ch09.json` (+ `index.json`). Keep source paths
local to the command line; never commit machine-specific absolute paths or private
source locations. The app fetches one chapter at a time, so re-run the appropriate
sync command and validate the generated data before building after Markdown changes.

## Connect it to the existing Limitless site
The hub (`tools.js` in the Limitless repo) links to this build as the
"Metallurgical and Materials Engineering" card under Studies & Disciplines, next to
Probability. The build uses `basePath = /metallurgy`, so keep the deployed folder named
`metallurgy`.


Pull-request runs validate and upload an artifact only. The publisher job runs from `main` after merge and creates the export PR; a feature-branch validation run does not publish production assets.