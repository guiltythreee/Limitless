# Limitless engineering operating system

**Purpose:** make Limitless progress as one coherent ecosystem, prevent duplicated engineering, recover valuable unfinished work, and ensure users receive working experiences rather than descriptions of planned experiences.

This document defines the default workflow for every substantial change in Limitless. The root `AGENTS.md` and provider-specific instruction files make these rules mandatory for coding agents.

## 0. Highest-priority product gate: build the experience, not its description

Read and apply the [Product Experience Standard](PRODUCT_EXPERIENCE_STANDARD.md) before designing or implementing a user-facing change.

- Treat the intended user outcome as the product requirement. Identify the task, action, substantive content/capability, feedback, and useful result.
- Build the user-facing experience itself: working tools, exercises, simulations, workflows, meaningful content, or artifacts as appropriate.
- Do not expose internal architecture plans, curriculum planning, feature descriptions, design rationale, roadmaps, or implementation notes as learner-facing content.
- Do not mistake a polished landing page, explanatory essay, feature list, resource list, empty dashboard, or promised capability for a completed feature.
- Keep explanations concise and contextual. Put the actual task or content first; use progressive disclosure for supporting details.
- Do not add meaningless interactivity. A substantive lesson or reference is a valid experience when reading is the intended activity.
- Validate the complete user journey. A feature is not done until its intended outcome is usable and has evidence.

This gate outranks local implementation convenience, PR count, and documentation completeness. If the user asks for architecture or a plan, deliver it as an internal artifact and do not misrepresent it as a product implementation.

For every curriculum or assessment change, also read and apply the [Curriculum Design Standard](CURRICULUM_DESIGN_STANDARD.md). The course must cover its recognised standard scope and give the learner a complete core route: teach the prerequisites, explain and illustrate the concepts, demonstrate the reasoning, and provide core problems that are solvable from the material already taught. Challenge and contrived brainstorming problems remain optional enrichment unless explicitly included in the course outcomes. A PR must include an evidence packet that maps applicable frameworks and canonical references to actual outcomes, lessons, illustrations, examples, problem IDs and mastery checks; deterministic CI and independent subject-matter/cold-solvability review are separate required gates. Never equate documentation, structural checks or question volume with pedagogical compliance. Reuse the current academic taxonomy, discipline registrations, coverage ledgers, question schemas and progress contracts; this standard creates no parallel curriculum architecture.

## 1. Work from ecosystem state, not from the latest prompt alone

Before implementation, establish a current baseline:

- Current `main` commit and the files/components relevant to the task.
- Open PRs and their head/base commits, changed files, reviews, checks, and dependencies.
- Related feature branches that have no open PR, recent merges, and relevant closed PRs.
- Active, queued, cancelled, stale, and failed GitHub Actions runs; identify which run is actually testing which commit.
- Latest Cloudflare deployment and the production routes affected by the work.
- Existing module handoffs, issues, design references, tests, reusable shared code, and related repositories.

Do not trust an old handoff's "current" section until its branch, PR, CI and main-branch assumptions have been rechecked. Record the date and commit for every status claim.

## 2. Mandatory reuse decision before building

For every substantial feature, architecture decision, integration, test expansion, or resumed project, first load and follow [the vendored Reuse Before Build skill](../.agents/skills/reuse-before-build/SKILL.md). This applies automatically; the user does not need to request it. Small bounded edits such as typos and renames are exempt.

The skill's order is mandatory: existing project code/tests and prior work → platform/standard library → installed dependencies → external open-source candidates. Do not search externally when a verified local option already satisfies the requirement. Do not claim an external candidate is suitable until its pinned implementation, manifest, tests/call site and license have been inspected. Keep an explicit decision: Take, Borrow, Build, Blocked, or Needs human approval. Missing evidence is not permission to Build.

A substantial PR must include a concise **Reuse Decision** record with scope, concrete evidence (paths/symbols and inspected upstream revisions), the existing architecture and ownership boundaries considered, what will be reused/extended/adapted versus newly introduced, decision, rejected alternatives/reasons, existing test coverage/gaps, and verification. If no external search was warranted because local reuse was sufficient, say so and identify the local implementation. If an external search was required but not completed, mark it unverified/blocked rather than implying it was done.

## 2. Search before building

For substantial functionality, perform a reuse review before writing a new implementation:

1. Search Limitless itself, sibling projects, previous PRs, branches, assets and uploaded research.
2. Search GitHub and the wider open-source ecosystem for mature projects that solve the same or adjacent problem.
3. Inspect source code, architecture, API boundaries, extension points, dependency footprint, maintenance activity, issues, tests, license and security posture.
4. Compare direct adoption, a small adapter, selective component extraction, and a clean implementation.
5. Record the chosen approach and why the alternatives were rejected.

Prefer reuse when it reduces maintenance and integration risk. Do not import a repository solely because its demo looks good. Respect licenses and preserve required notices and attribution.

### Visual and interaction references

For a UI task, compare the live Limitless surface with relevant, real products. Recommend a short list of concrete websites and the specific interaction or visual system worth studying when this would accelerate design. Extract useful principles and adapt them to Limitless's architecture and design system; do not copy branding or force a blanket reskin. Keep the user's existing design decisions and protected visual systems intact.

### Independent semantic review

The `Independent AI PR review` workflow is a second, model-assisted review pass for same-repository owner/Dependabot PRs. It inspects the exact diff, base versions of changed/cited local files, and the actual pinned upstream manifest, implementation, tests/call sites and license contents. It is deliberately separate from the authoring agent and the structural Agent PR evidence gate. The CLI runs from a clean temporary directory, does not check out or execute PR code, and has shell/read/write/URL/memory tools and built-in MCPs disabled. Its short-lived Actions token has only read access to repository/PR/check metadata and `copilot-requests: write`; no PAT or repository secret is used. Copilot inference is billed to the repository owner's Copilot seat.

The reviewer must return strict JSON. Invalid output, incomplete/truncated source context, unknowns, or medium/high/critical findings fail closed. PASS is a probabilistic signal only: deterministic provenance checks, exact-head CI, risk policy and existing merge controls remain mandatory. High-risk architecture, security, privacy, license ambiguity, user-data, financial and irreversible changes remain human-review cases. A missing or unavailable Copilot entitlement must block the check rather than skip it.

## 3. Salvage existing work before restarting

A project is not "new" merely because its old branch is behind `main`.

Before a restart, inventory:

- Feature branches, PRs, commits, merge bases and changed-file overlap with current `main`.
- Existing working components, schemas, adapters, assets, generated content, tests and documentation.
- Which implementation assumptions became obsolete and which are still valid.
- What can be cherry-picked, ported, wrapped, regenerated or retained as a reference.
- Data and migration risks.

Classify each component as:

- **Reuse:** compatible and sound.
- **Adapt:** valuable but needs a bounded change for current `main`.
- **Superseded:** current `main` already has a better equivalent.
- **Reject:** demonstrably unsafe, incorrect, unmaintainable or incompatible.

Only then choose an integration strategy. Preserve the original branch and its history. Do not wholesale merge a stale branch into a much newer `main`, overwrite newer files with old snapshots, or discard assets/research/tests without an explicit reason.

## 4. Coordinate PRs as one dependency graph

Before opening a PR, check whether another PR already owns the same behaviour or files. Maintain a dependency/overlap map for related work. Prefer one integration PR when several branches implement overlapping pieces of one feature; keep independent changes separate.

For each PR, maintain:

- Purpose and user-visible outcome.
- The concrete experience or capability delivered (or why a backend/docs-only change has no direct UI).
- First-use path and how the user completes the intended task.
- Current base commit and head commit.
- Dependencies and overlapping PRs.
- Files/components changed.
- Focused and regression tests.
- CI and deployment status.
- Merge/release decision and follow-up.

After a merge, rebase or reconcile dependent work against the new `main` and rerun affected checks. A passing check on an old head or old base does not validate newer code.

The [Agent PR evidence gate](../.github/workflows/agent-pr-evidence.yml) checks whether required PR sections contain minimum outcome, product-acceptance, reuse and validation evidence. It checks evidence structure, not implementation truth or product quality. Keep actual code review and user-outcome testing mandatory. Require this check through `main` branch protection only after verifying its exact check name and behaviour.

### Independent verification and risk-based autonomy

For every substantial AI-authored change, separate evidence production from evidence verification. The authoring agent supplies a concise receipt; a different verifier inspects the actual diff and primary evidence rather than trusting the receipt. Verify:

1. The cited local files/symbols exist on the stated base, and external sources resolve at the exact immutable revision claimed.
2. Manifest/runtime and peer-dependency claims match the inspected manifest; license claims match the applicable license text and obligations.
3. The inspected implementation contains the claimed behaviour, and the cited test or real call site actually exercises the relevant path and failure mode.
4. The final diff follows the declared Take/Borrow/Build decision and does not introduce duplicate architecture, unnecessary dependencies or unreviewed copied code.
5. Test commands/results correspond to the exact PR head and current inputs; distinguish fresh execution from historical, planned, skipped or blocked checks.
6. The actual user journey and preservation risks are validated where applicable.

The verifier must record exact source URLs/revisions, paths/symbols, test commands/results, PR-head SHA, rejected/unknown claims and a risk classification. A second model's unsupported summary is not proof; the verifier must inspect the primary evidence. If evidence is inaccessible or contradictory, mark it unverified/blocked rather than approving adoption or treating missing research as permission to Build.

**Autonomy boundary:** low-risk, reversible work can proceed without owner intervention when the independent verification and required CI are green. Escalate only material architecture, security, privacy, licensing, financial, user-data-loss, irreversible or authorization decisions, plus unresolved contradictions. This gate does not grant permission to bypass review, required checks, merge protections or Cloudflare deployment controls. Deterministic CI can validate provenance, links, declared fields and executable tests; it cannot by itself prove semantic truth or replace the independent verifier.

## 5. Preserve data and established contracts

Treat localStorage, IndexedDB, imported books, annotations, learning progress, account snapshots, rewards, Supabase rows and migrations as protected data surfaces. Do not read, rewrite, delete, upload, merge or migrate user-owned data without a scoped reason and explicit tests.

Keep source files authoritative. Regenerate generated catalogues, exports, indexes and registries through their documented build process. Respect module ownership and shared contracts.

## 6. Test the actual risk surface and user outcome

Run tests in this order where practical:

1. Focused unit/contract tests for changed logic.
2. Module-level type-check, tests and production build.
3. Shared components and cross-module regression tests.
4. Relevant end-to-end/browser tests that follow the intended user journey.
5. GitHub Actions on the exact PR head.
6. Cloudflare deployment verification and production smoke tests for affected routes.

For a user-facing feature, test that a first-time user can start and complete the core task. Assert useful behaviour and results, not merely that a heading, card, route, or text string exists. Capture screenshots or a short recording when visual comparison materially helps review.

For flaky or stuck CI, inspect run and job IDs, commit SHA, workflow trigger, queued/running status and logs. Cancel only obsolete runs that are safe to cancel. Do not infer that a test is running against current code merely because a workflow is visible.

## 7. Keep design coherent without flattening differences

Use canonical shared design systems and component libraries where applicable. Inspect the live implementation first. Reuse shared tokens/components instead of copying CSS. Migrate incrementally and protect deliberate exceptions. Validate mobile, desktop, light/dark themes, keyboard access, reduced motion, long content, equations and data-heavy layouts as relevant.

## 8. Maintain durable context

The repository is the source of truth across chats:

- `AGENTS.md` and provider-specific instruction files: rules every coding agent must follow.
- `CHATGPT.md`: ChatGPT conversation/Work instructions and a reusable Project-instructions block. Ordinary ChatGPT conversations do not automatically load arbitrary repository files; load them explicitly and treat memory as a behavioural reminder, not a live repository index.
- `docs/PRODUCT_EXPERIENCE_STANDARD.md`: user-facing experience acceptance criteria.
- `docs/ENGINEERING_OPERATING_SYSTEM.md`: detailed development and integration process.
- `docs/PROJECT_TRACKER.md`: current cross-project status, dependencies, blockers and next actions.
- Project-specific handoffs: detailed implementation state and resume steps for each substantial subsystem.
- GitHub issues: long-running decisions, acceptance criteria and dependency maps.

Update the tracker and relevant handoff after every material milestone, not only at the end of a chat. Every active project entry must identify its last verified main base, branch/PR, last known-good commit, checks, deployment state and next concrete action. Mark unknown or stale data explicitly; never fill gaps with guesses.

## 9. ChatGPT sessions and delegated agents

### ChatGPT

- At the start of a Limitless task in ChatGPT, load `CHATGPT.md`, root `AGENTS.md`, the Product Experience Standard, this operating system, the project tracker, and the target project's current handoff.
- Do not assume a normal ChatGPT conversation has automatically loaded repository instructions just because they exist in GitHub. If the repo or files are not in context, retrieve them through the available repository/file connection before making repository claims or changes.
- Use saved ChatGPT memory to retain the owner's standing priorities and working preferences. Memory is not a live repository index: re-check current `main`, PRs, branches, CI, and Cloudflare deployment before acting.
- When ChatGPT is used through a Project, place the concise block in `CHATGPT.md` under **Project-instructions block** into that Project's instructions as well. Keep the full canonical rules in the repository; do not let a shorter Project prompt contradict them.
- Do not claim a PR is merged, a workflow passed, a file exists, or production is updated until the exact state has been checked.

### Delegation and multi-agent work

Before launching a delegated agent, provide a context packet containing the user outcome, mandatory priorities, current main SHA, relevant source paths and handoff, existing PR/branch overlap, data-preservation constraints, expected deliverable, and exact validation requirements. The delegated agent must confirm which existing work it inspected and return its branch/commit, changed files, test commands/results, deployment status (if applicable), and unresolved risks. The coordinating agent must inspect the actual diff, independently validate the user journey and important tests, reconcile integration conflicts, and update the tracker. Never treat a subagent's summary, green local test claim, or generated checklist as proof without evidence.



## 10. Decision and communication policy

Proceed independently on reversible engineering decisions after inspecting the evidence. Ask the owner only for genuine product preferences, material trade-offs, irreversible actions, or missing access/credentials. Challenge a proposed implementation when an existing approach is safer or materially cheaper. Do not create work merely to appear productive.

Final reports should state completed work, evidence, links, test results, deployment state, remaining risks and the next action. Avoid generic progress narration.
