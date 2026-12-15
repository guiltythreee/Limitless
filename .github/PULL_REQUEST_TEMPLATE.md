## User outcome and experience

**What should a user be able to accomplish after this change?**

**What is actually delivered?** Describe the working tool, interaction, exercise, simulation, workflow, substantive content, or artifact. For backend/docs-only work, state the capability or safety property enabled and why UI validation does not apply.

**First-use path:** How does a user begin and complete the core task?

## Product experience acceptance

- [ ] This implements the intended outcome, rather than exposing internal architecture, curriculum planning, design rationale, or a list of intended features.
- [ ] The actual experience/content is present; this is not a placeholder, empty shell, or resource-link-only landing page.
- [ ] A first-time user can start without reading a lengthy explanation of what the feature intends to do.
- [ ] The core task and relevant feedback/results/progress were tested directly.
- [ ] Responsive/accessibility behaviour was checked where applicable.
- [ ] Supporting explanations are concise, contextual, and do not displace the actual experience.

## Ecosystem and reuse review

- [ ] Current `main`, related PRs/branches, project handoffs, and the production surface were inspected.
- [ ] Existing Limitless modules, related repositories, previous work, and appropriate open-source implementations were considered.
- [ ] For UI changes, relevant real-world visual/interaction references and the canonical design system were reviewed.
- [ ] Unfinished work was audited and salvaged where possible before any restart.
- [ ] Overlapping PRs, shared components, data risks, and dependencies were checked.

## Reuse Decision

Complete this before substantial implementation. Keep it concise but evidence-based.

**Scope:** What specific capability or implementation decision was assessed?

**Evidence:** Existing Limitless paths/symbols, prior PRs/branches, platform/dependency options, and (only when a material gap remained) external repository + pinned revision and inspected files. State when external search was not warranted because local evidence already satisfied the requirement.

**Architecture reuse:** Are we using an existing architecture? Name its canonical owner/modules, boundaries, contracts and extension points. State what is reused/extended/adapted. If introducing a new architecture, identify the proven gap that existing systems cannot meet and explain coexistence/migration. For a small bounded change that does not affect architecture, state why this is not applicable.

**Decision:** Take | Borrow | Build | Blocked | Needs human approval — explain why. For Build, name the strongest rejected reuse options and the incompatibility/gap. Do not call an unread candidate rejected or suitable.

**Tests:** Existing coverage, the real gap (if any), and what will be reused or extended.

## Validation

- [ ] Focused tests passed.
- [ ] Relevant module build/type-check/regression tests passed.
- [ ] Exact PR-head checks were inspected.
- [ ] Cloudflare deployment and affected production route were verified where relevant.
- [ ] Remaining unverified behaviour and known risks are stated below.

**Validation evidence / screenshots / test paths:**

**Related PRs, branches, upstream projects, or references:**

**Known risks / follow-up:**

## Merge automation

Routine, reversible changes can auto-merge after the exact-head evidence and relevant validation checks pass. To keep a PR manual, remove the hidden marker below or add a `manual-review`, `hold`, or `needs-visual-review` label. UI/visual, shared-contract, learner-state, security, infrastructure, and migration changes are held for manual acceptance.

<!-- limitless-automerge: true -->
