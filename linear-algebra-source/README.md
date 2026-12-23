# Linear Algebra — Limitless

A Next.js static learning application for the Linear Algebra study area in Limitless.

## Local development

Requires Node.js 22 and npm.

```bash
npm ci
npm run dev
```

## Validation

```bash
npm run validate:curriculum
npm run test:app
npm run test:rewards
npx tsc --noEmit
npm run build
```

The canonical lesson catalogue is in `app/content/index.ts`; pathways are defined separately in `app/content/pathways.ts`. The static export is generated into `out/` and published under `/linear-algebra/` by the repository's build workflow.

## Publishing

Do not copy `out/` into the root repository by hand. The root `.github/workflows/build-linear-algebra.yml` workflow runs the module checks, derives the deterministic static-export build ID, verifies the exported routes and offline lesson, then publishes the validated artifact through the dedicated `automation/linear-algebra-export` pull request.

The generated directory carries `.source-commit` provenance. The root release workflow checks that the export's build ID still matches the current source inputs before Cloudflare deployment. If source inputs change, regenerate and merge a fresh export PR rather than bypassing the freshness gate.


Pull-request runs validate and upload an artifact only. The publisher job runs from `main` after merge and creates the export PR; a feature-branch validation run does not publish production assets.