# Limitless guidelines: where every rule lives

Any AI agent or contributor: start here. Read [AGENTS.md](../AGENTS.md) first, then only the rows that match your task.
This page is a map, not a second rulebook. If it disagrees with a linked document, the document wins.

## Always
| Read | For |
|---|---|
| [AGENTS.md](../AGENTS.md) | Canonical rules: priorities, data safety, no GitHub Copilot, PR gate, delegation |
| [Product Experience Standard](PRODUCT_EXPERIENCE_STANDARD.md) | Deliver the usable experience, not a description of it |
| [Engineering Operating System](ENGINEERING_OPERATING_SYSTEM.md) | Reuse, recovery, testing and coordination workflow |
| [Project Tracker](PROJECT_TRACKER.md) | Current status. Search it for your project; do not read it end to end |
| [Reuse Before Build](../.agents/skills/reuse-before-build/SKILL.md) | Required before substantial implementation |

## By task
| If you are changing... | Read |
|---|---|
| Curriculum, lessons, examples, problem sets | [Curriculum Design Standard](CURRICULUM_DESIGN_STANDARD.md), [Quality Parameter Contract](CURRICULUM_QUALITY_PARAMETER_CONTRACT.md), [Profile Authoring Gate](CURRICULUM_PROFILE_AUTHORING_GATE.md) |
| Mathematics lessons, examples and problem banks | [Mathematics Content Standard](MATHEMATICS_CONTENT_STANDARD.md), [Curriculum Design Standard](CURRICULUM_DESIGN_STANDARD.md) |
| Quant Trading and interview-preparation applications | [Mathematics Content Standard](MATHEMATICS_CONTENT_STANDARD.md), [Quant Authoring Rulebook](QUANT_AUTHORING_RULEBOOK.md) |
| Questions and answer keys | [Question Authoring Standard](../QUESTION_AUTHORING_STANDARD.md) |
| Where content belongs | [Content Placement](CONTENT_PLACEMENT.md), [Academic Classification Policy](ACADEMIC_CLASSIFICATION_POLICY.md) |
| Study screens or learner-facing text | [Learner Experience Rulebook](LEARNER_EXPERIENCE_RULEBOOK.md), [Studies Visual System](STUDIES_VISUAL_SYSTEM.md), [Academic Content Typography](ACADEMIC_CONTENT_TYPOGRAPHY_STANDARD.md) |
| Theory, explanations, worked examples and solutions | [Academic Content Typography](ACADEMIC_CONTENT_TYPOGRAPHY_STANDARD.md) |
| Site-wide visual systems, theme tokens and accessibility | [Visual Development Standard](VISUAL_DEVELOPMENT_STANDARD.md) |
| Navigation, course registration, shared features | [Consistency](CONSISTENCY.md), [Parity matrix](PARITY.md) (generated) |
| Content pipeline and search index | [Content Engine](CONTENT_ENGINE.md) |
| Offline use or downloads | [Offline Downloads Standard](OFFLINE_DOWNLOADS_STANDARD.md) |
| Saved user data or cloud sync | [Cloud Sync Storage Registry](CLOUD_SYNC_STORAGE_REGISTRY.md), "Preserve data" in the Operating System |
| CI, workflows, merging | [CI Workflow Policy](CI_WORKFLOW_POLICY.md), [PR Automation](PR_AUTOMATION.md) |
| Dependencies and outside tools | [Dependency Security](DEPENDENCY_SECURITY_AND_UPSTREAM_DRIFT.md), [Open Source Tooling](OPEN_SOURCE_TOOLING_ADOPTION.md), [Reuse adoption](REUSE_BEFORE_BUILD_ADOPTION.md) |
| Using ChatGPT | [CHATGPT.md](../CHATGPT.md) |

## History, not rules
Files named `*_HANDOFF*`, `*_AUDIT*`, `*_ROADMAP*`, `*_PLAN*` and `*_MATRIX*` record one project at one date.
Read the one for your project and re-check its claims against current `main`.

## What a machine checks
| Rule | Check |
|---|---|
| Every standard, policy, rulebook, contract and gate is listed here; links work | `scripts/check-guidelines.mjs` |
| Every agent entry file sends the agent to AGENTS.md | `scripts/check-guidelines.mjs` |
| Workflows never depend on GitHub Copilot | `scripts/check-guidelines.mjs` |
| A workflow you add or edit sets `timeout-minutes` on its jobs | `scripts/check-guidelines.mjs` |
| PR description shows outcome, reuse and validation evidence | [agent-pr-evidence.yml](../.github/workflows/agent-pr-evidence.yml) |
| Navigation links match their single source | [test-site-nav.yml](../.github/workflows/test-site-nav.yml) |

Everything else (product quality, teaching quality, visual judgement, data safety) still needs a reviewer.
A green check does not prove those.

Adding a new rule document? Add it to this page, or the check fails.
