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

The canonical lesson catalogue is in `app/content/index.ts`; pathways are defined separately in `app/content/pathways.ts`. The static export is generated into `out/` and published under `/linear-algebra/` by the repository's build workflow. Generated deployment output is not committed from the source-import step.
