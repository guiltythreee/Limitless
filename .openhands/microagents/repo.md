---
name: limitless-repository-guidance
type: knowledge
---

# Limitless repository guidance

Read and follow the root [AGENTS.md](../../AGENTS.md) first; it is canonical. [docs/GUIDELINES.md](../../docs/GUIDELINES.md) maps every rule by task.

Limitless is a coordinated learning and product ecosystem. Treat the deployed Cloudflare experience and repository as one system.

## Required priorities

1. Deliver the real user outcome, not a plan, feature list or decorative UI.
2. Reuse existing source modules, design system, Content Engine, learning player, validators, integrations, tests and previous work before building.
3. Inspect current main, open PRs, exact-head CI, Cloudflare production and the target handoff before making claims.
4. Protect IndexedDB books, reading positions, annotations, localStorage, study progress, Supabase records, account state, stable IDs and migrations.
5. Work on a feature branch based on current main; never push directly to main.
6. Run focused and regression tests, inspect the diff, and validate the actual user journey. A green build alone is not completion.
7. Update docs/PROJECT_TRACKER.md and the target handoff after a meaningful milestone.

## Architecture ownership

- Cloudflare Workers + static assets are the production target; Supabase is the existing backend. Do not add another production server without an evidenced requirement.
- scripts/content-engine.mjs and its adapters own generated content/search metadata; never hand-edit generated exports.
- shared/studies/registrations.ts and the academic taxonomy are the canonical Studies ownership boundary.
- Probability, Statistics, Linear Algebra, Logical Reasoning, Metallurgy, Quant Trading, Competitive Programming, Bookkeys and ADW retain their existing source owners.
- Keep the shared design system and learning-player contracts intact. Extend existing systems rather than creating parallel registries or UI kits.

## Open-source tooling

- The pinned tools in tooling/ are isolated authoring aids, validators, local labs or CI checks around the existing architecture.
- Treat extraction as a candidate: source equations, diagrams and tables need human verification. Mathematical comparisons need question-specific tolerances.
- Never send user books, learner data, private documents or private datasets to third-party services. Use local explicit file paths.
- Do not execute arbitrary learner-supplied code on a server. The Pyodide pilot runs only its fixed, bounded example in a browser Web Worker.
- OpenHands guidance does not grant credentials, repository permissions, merge authority or approval to change production data.

## Delegation

Every delegated agent must receive current base SHA, task outcome, exact paths, target handoff, data risks, expected tests and PR ownership. The coordinator remains responsible for reviewing the diff and independently verifying claims.
