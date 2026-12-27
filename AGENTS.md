# Limitless agent instructions

**These instructions are mandatory for every AI agent and every substantial contribution.** Read this file before acting, then read:
- [ChatGPT session instructions](CHATGPT.md) when using ChatGPT or ChatGPT Work; this explains context loading and the persistent ChatGPT workflow.
- [Product Experience Standard](docs/PRODUCT_EXPERIENCE_STANDARD.md)
- [Visual Development Standard](docs/VISUAL_DEVELOPMENT_STANDARD.md) and [current visual development project/audit](docs/VISUAL_DEVELOPMENT_PROJECT.md)
- [Engineering Operating System](docs/ENGINEERING_OPERATING_SYSTEM.md)
- [Project Tracker](docs/PROJECT_TRACKER.md)
- The current handoff for the target project, if one exists.

## Hard project constraint: no GitHub Copilot access

The repository owner does not have a GitHub Copilot subscription or access to Copilot CLI / Copilot Actions inference. Never design, add, merge, dispatch, or depend on Copilot-powered workflows, tokens, secrets, permissions, or paid Copilot capabilities. Do not ask the owner to purchase or configure Copilot. Use deterministic checks and preserve human review for subjective decisions. Verify any other paid-service dependency with the owner before adopting it.

Before changing study interfaces or learner-facing copy, apply the [Learner experience rulebook](docs/LEARNER_EXPERIENCE_RULEBOOK.md). Keep planning and coverage evidence in developer materials. Review the rendered first-use and returning-learner paths.

**Finding a rule:** [docs/GUIDELINES.md](docs/GUIDELINES.md) maps every standard by task and lists which rules are machine-checked.

## Non-negotiable priority order

### Priority 0 — Deliver the experience, not a description of it

The most important product requirement is that users should directly experience and accomplish the purpose of a section or feature. Do not turn internal architecture, curriculum planning, feature specifications, design rationale, roadmaps, or implementation notes into user-facing content.

Before implementation, identify:
1. The real task or outcome the user is meant to achieve.
2. The action the user can take in the product.
3. The substantive content, tool, exercise, simulation, workflow, feedback, or artifact that makes the outcome possible.
4. How the user can tell they have made progress or completed the task.

Build that experience into the interface. Do not substitute introductory essays, feature descriptions, lists of intended capabilities, generic resource links, empty dashboards, or promises of future functionality. Explanations are supporting material: keep them concise, contextual, and progressively disclosed. A substantive lesson or reference work can itself be the experience when learning or reading is the intended activity; do not add pointless interactivity. See the Product Experience Standard for acceptance criteria.

**A feature is not done because its architecture is documented, its headings exist, or its UI looks polished. It is done when the intended user outcome is usable and has been validated.**

If the user explicitly asks for a plan or architecture document, produce that internal deliverable, but do not present it as implementation or move it into the product UI unless that is explicitly intended.

### Priority 1 — Improve the whole ecosystem, reuse and recover before rebuilding

**Mandatory skill gate:** Before any substantial implementation, architecture, integration, test expansion, or project-resumption task, read and apply [Reuse Before Build](.agents/skills/reuse-before-build/SKILL.md), including its external-candidate and checkpoint references when applicable. This is mandatory even when the user does not mention reuse. Use its local-first search order and explicit `Take`, `Borrow`, `Build`, `Blocked`, or `Needs human approval` decision. Do not start implementation until the decision and supporting evidence are recorded in the task/PR context. Small bounded edits (typos, renames) are exempt.


Treat the **Limitless ecosystem and its deployed user experience** as the unit of progress, not an isolated task or PR. Before writing substantial new code:
- Inspect current `main`, production where relevant, related source modules, open PRs, branches, commit history, tests, and project handoffs.
- Search this repository, related user repositories, prior work, and maintained open-source projects for reusable implementations.
- For UI work, inspect the live interface and shared design system; recommend concrete external visual/interaction references when useful.
- Audit unfinished branches and previous implementations before restarting. Classify components as reusable, adaptable, superseded, or unsafe. Preserve original branches and known-good commits.
- Map overlapping PRs, duplicate features, shared infrastructure, dependencies, and CI runs. Integrate coherent work rather than creating competing systems.

Never restart a project merely because its branch is behind `main`. Never assume old work is useless without inspecting it.

### Priority 2 — Preserve working systems and user data

- Work from a branch based on current `main`; do not push directly to `main`.
- Preserve a known-good compiling/tested checkpoint before extending it.
- A checkpoint is a commit pushed to the working branch. Do not create new `backup/` branches; use `git log` to find and restore earlier states. `docs/branch-archive/` lists merged branches that are safe to delete, with commit IDs (restore with `git push origin <commit>:refs/heads/<branch>`).
- Protect localStorage, IndexedDB books and annotations, study progress, account state, Supabase records, and migrations.
- Edit source files, not generated exports or registries; regenerate through documented workflows.
- Keep unrelated changes out of a PR. Avoid browser automation for repository work.

### Priority 3 — Validate the real result

- Test the actual user flow, not only the presence of markup, headings, prose, or routes.
- Run focused tests, affected module tests/builds, shared-contract tests, and relevant end-to-end checks.
- Verify checks against the exact PR head.
- A green PR does not prove production is correct. Verify the Cloudflare deployment and affected production routes when feasible.
- Cloudflare is the production target; Vercel is not the source of truth.
- Clearly report what was and was not tested.

## Required preflight

1. Read the target project's handoff and tracker entry; revalidate old claims.
2. Inspect current `main`, relevant production routes, PRs, branches, recent merges, and exact-commit CI runs.
3. Search for existing code, components, data models, utilities, assets, tests, prior attempts, and upstream implementations.
4. For substantial UI/features, inspect relevant visual and interaction references before inventing a design.
5. Write a short internal acceptance statement describing the intended user outcome and the actual product interaction. Do not expose this planning as filler in the product UI.

## Content placement and curriculum ownership

Before adding, moving or splitting a course, topic or lesson, read [the content placement policy](docs/CONTENT_PLACEMENT.md). Use the existing academic taxonomy and discipline-owned source registries. General mathematical/statistical theory belongs in its canonical discipline; Quant Trading owns financial applications and concise links to shared foundations. Never overwrite existing agent instructions, duplicate a curriculum registry, or remove content/IDs/progress before the destination and migration are validated.

Before authoring, extending, reviewing or auditing any Mathematics subject, lesson, derivation, proof, worked example, problem set or assessment, also read and apply the mandatory [Mathematics Content Standard](docs/MATHEMATICS_CONTENT_STANDARD.md). It applies across every Mathematics branch and to mathematical foundations embedded in interdisciplinary courses. In particular, Mathematics learning experiences must teach the mathematics itself; do not expose learner-facing roadmaps, study plans, preparation schedules or future-content task lists. Preserve logical mathematical order, prerequisites and conceptual cross-references.

Before authoring, extending, reviewing or auditing any curriculum, lesson sequence, worked example, illustration, problem set or assessment, read and apply the mandatory [Curriculum Design Standard](docs/CURRICULUM_DESIGN_STANDARD.md). A curriculum PR must show how applicable external frameworks and discipline references informed scope and outcomes, then link each essential outcome to actual teaching, examples, practice and mastery evidence in the existing discipline-owned coverage ledger. Require deterministic checks for traceability/structure plus independent subject-matter review and cold-solvability evidence for Core problems. A document, checklist, green route validator or question count alone does not establish compliance. Standard/famous problem families must be represented within the declared scope; contrived brainstorming challenges must be clearly marked as non-gating enrichment. Preserve existing content, question and progress architecture.

For every Quant Trading lesson, problem set or assessment—and every shared mathematics lesson explicitly intended to prepare learners for quantitative trading—also read and apply [the Quant Authoring Rulebook](docs/QUANT_AUTHORING_RULEBOOK.md). It is a mandatory subject-specific overlay, not an alternative to the Curriculum Design Standard or Question Authoring Standard. Preserve canonical discipline ownership: general mathematical theory stays in its mathematics discipline; Quant Trading owns trading applications and links to shared foundations. New or revised content must prioritize rigorous understanding and transferable mathematical reasoning over formula recall, puzzle volume or artificial difficulty. Do not satisfy numeric bank targets with weak filler. A content PR must state its target audience/pathway and show how the rulebook's theory, problem-family, transfer and verification requirements were met or why the lesson is explicitly partial.

## Visual development requirements

Before adding or changing UI styling, read [the Visual Development Standard](docs/VISUAL_DEVELOPMENT_STANDARD.md). Use shared semantic theme tokens for component colours, keep normal reading copy at 16 CSS px, preserve visible keyboard focus, and support both light and dark themes. Do not add local hard-coded palette values. A genuine subject/brand exception requires a nearby `/* visual-exception: reason */` comment and review. The `Visual Guidelines Gate` CI workflow checks added CSS/SCSS declarations for hard-coded colours, text below 12 CSS px, removed focus outlines and broad `transition: all`. This static check complements—not replaces—rendered browser review in both themes. Do not blanket-reskin protected designs such as Metallurgy.

## Pull request acceptance gate

Every substantial PR must explain:
- **Architecture reuse:** which existing architecture/system owns this capability; whether it is being reused, extended or adapted; and, if a new architecture is proposed, the specific gap that prevents reuse and the migration/interop plan.
- **User outcome:** what can the user actually accomplish?
- **Experience delivered:** the concrete interaction, usable content, workflow, exercise, tool, simulation, or artifact.
- **First-use path:** how a user starts and completes the core task.
- **Validation evidence:** tests or direct inspection proving the task works.
- **Reuse and recovery:** what existing work/upstream projects were inspected and what was reused or rejected, with reasons.
- **Integration:** related PRs/branches, current base SHA, data risks, and deployment impact.

For documentation-only or infrastructure-only changes, state why a direct user interaction is not applicable and identify the capability or safety property the change enables. Do not invent a user-facing claim.

The CI workflow [Agent PR evidence gate](.github/workflows/agent-pr-evidence.yml) checks that required PR sections contain minimum evidence and applicable acceptance items are marked. A passing result validates the completeness of the PR description only; reviewers must still inspect the actual implementation, user journey, and supporting test evidence. The check becomes a hard merge requirement only when `main` branch protection/rulesets require it.

**Independent verification is a separate acceptance step for substantial work.** A passing PR evidence check proves only that the PR description has the required structure. A verifier other than the authoring agent must inspect the actual diff and independently check decisive local/upstream evidence, pinned source revisions, manifest/runtime compatibility, license terms, test/call-site corroboration, exact-head CI and consistency between the reuse decision and implementation. The verifier records exact refs, commands/results, unknowns and risk classification. Do not mark a candidate Take/Borrow or a PR verified based only on the author's summary, README, search snippet, link title or green structural check. If no independent verifier or primary evidence is available, mark the claim unverified/blocked and continue independent work; do not silently pass it. Routine low-risk reversible changes need no owner intervention when independent verification and required CI pass. Escalate material architecture, security, privacy, licensing, user-data, financial, irreversible or authorization decisions and unresolved contradictions. This verification step does not authorize auto-merge or deployment.

## Delegated and parallel agents

When delegating any work to a subagent, parallel agent, or external coding agent, the coordinating agent must pass the same non-negotiable priorities and a complete context packet: task outcome, current `main` SHA, relevant handoff and source paths, constraints/data risks, branch/PR ownership, required tests, and expected evidence. Every delegated agent must read and follow this file and the relevant standards. Do not delegate implementation with only a vague task description. The coordinator remains responsible for inspecting the resulting diff, checking that no work was duplicated or lost, independently verifying tests and user outcomes, and updating the tracker. A delegated agent's assertion that work is complete is not validation.



## End-of-session requirement

After every meaningful milestone, update [the project tracker](docs/PROJECT_TRACKER.md) and the target project's handoff with the current base SHA, branch/PR, known-good commit, completed work, exact tests, deployment state, blockers, dependencies, and next action. The repository must retain enough context for a new agent to resume without chat history.
