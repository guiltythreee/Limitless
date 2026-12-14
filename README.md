# Limitless

A personal study and training hub, deployed as a Cloudflare Worker with static assets.

## What's in here

| Path | What it is |
| --- | --- |
| `index.html`, `tools.js`, `studies-catalog.js` | Hub home page and catalogue of tools and studies |
| `tools/math/` | Math Trainer application; automated checks are isolated in `tools/math/tests/` |
| `tools/typing/` | Bookkeys typing trainer |
| `competition/` | Competition tracker |
| `codeforces-red/` | Codeforces problem and contest tracker |
| `meta/` | Meta progression dashboard |
| `shared/` | Shared rewards, profile, project, learning-player and Studies UI modules |
| `studies-design-system/` | Live Studies design-system reference and component gallery |
| `supabase/` | Optional sign-in and cloud sync |
| `probability-source/` | Next.js source for Probability |
| `metallurgy-source/` | Next.js source for Metallurgy |
| `quant-trading/` | Quant Trading curriculum workspace and topic registry |
| `humanities/` | Interconnected Humanities knowledge explorer and graph foundation |
| `probability/`, `metallurgy/` | Generated static exports; do not edit by hand |
| `worker.js`, `wrangler.jsonc` | Cloudflare Worker and static-asset configuration |
| `scripts/content-engine.mjs`, `content-engine.config.json` | Automatic content discovery, metadata, search and related-resource graph |
| `.agents/skills/reuse-before-build/` | Pinned MIT-licensed Agent Skill for evidence-based reuse before building |
| `docs/REUSE_BEFORE_BUILD_ADOPTION.md` | Upstream pin, agent-host limitations and adoption/update policy |
| `CHATGPT.md` | ChatGPT-specific session rules and reusable Project instructions |
| `docs/CONTENT_ENGINE_HANDOFF.md` | Current implementation state, validation status and next steps for continuing work |
| `docs/HUMANITIES_KNOWLEDGE_ARCHITECTURE.md` | Humanities knowledge graph, curriculum and platform architecture |
| `docs/HUMANITIES_IMPLEMENTATION_HANDOFF.md` | Humanities engineering status and continuation tracker |
| `scripts/` | Catalogue generators |
| `docs/` | Architecture notes |

## Before starting development

Read [`AGENTS.md`](AGENTS.md), [`CHATGPT.md`](CHATGPT.md) when working in ChatGPT, then [`docs/PROJECT_TRACKER.md`](docs/PROJECT_TRACKER.md) and [`docs/ENGINEERING_OPERATING_SYSTEM.md`](docs/ENGINEERING_OPERATING_SYSTEM.md). For substantial implementation work, also apply the vendored [`reuse-before-build` Agent Skill](.agents/skills/reuse-before-build/SKILL.md) and its [adoption and host-compatibility notes](docs/REUSE_BEFORE_BUILD_ADOPTION.md). These define the mandatory ecosystem-first workflow: inspect current main and open work, search for reusable implementations and visual references, salvage unfinished projects before restarting, coordinate overlapping PRs, and update durable handoffs so work can continue across sessions.

## Run and test locally

The hub and Math Trainer are plain static files. Serve the repository root with a static server, for example `npx serve .`.

```bash
# Math Trainer regression tests
set -euo pipefail
shopt -s nullglob
test_files=(tools/math/tests/test-*.cjs tools/math/tests/test-*.mjs)
if (( ${#test_files[@]} == 0 )); then echo 'No Math Trainer tests found.'; exit 1; fi
for t in "${test_files[@]}"; do node "$t"; done
node tools/math/tests/learning-intelligence.test.mjs
node --check tools/math/learning-intelligence.mjs
node --check tools/math/game.js
```

```bash
# Bookkeys tests
(cd tools/typing/tests && npm ci && npm test)
```

```bash
# Probability app (Node 20.9+; CI uses Node 22)
(cd probability-source && npm ci)
# Start the development server in its own terminal
(cd probability-source && npm run dev)
# Validate and build
(cd probability-source && npm run validate:curriculum && npm run test:rewards && npx tsc --noEmit && npm run build)
```

```bash
# Metallurgy app
(cd metallurgy-source && npm ci)
# Start the development server in its own terminal
(cd metallurgy-source && npm run dev)
# Run the LSR-1 checks
(cd metallurgy-source && npm run test:lsr1)
```

## Deploy

Pushes to `main` deploy through `.github/workflows/deploy-cloudflare.yml` using Wrangler. The repository needs `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` secrets.

Probability and Metallurgy are built by their own workflows, which commit generated output into `probability/` and `metallurgy/` before deployment.

## Conventions

- New Studies & Disciplines must follow `studies-design-system/` and `docs/STUDIES_VISUAL_SYSTEM.md`; use `shared/studies/components.css` and its canonical tokens. Existing pages migrate incrementally. Metallurgy remains protected pending explicit visual approval.
- Before adding or moving curriculum content, follow [the content placement policy](docs/CONTENT_PLACEMENT.md) and the canonical academic taxonomy; preserve existing learner data and stable IDs.\n- Edit `*-source/` folders, never the generated `probability/` or `metallurgy/` folders.
- Keep automated tests in the owning module's `tests/` directory.
- Progress is stored in `localStorage` first; Supabase sync mirrors it only when signed in.
