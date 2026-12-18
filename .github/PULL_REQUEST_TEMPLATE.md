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

**External candidates:** None — local/platform evidence already satisfies the requirement; or list each candidate below. Do not list an uninspected candidate as selected/rejected. Uninspected candidates must be marked `unverified`.

For each external GitHub candidate, use one immutable commit SHA and provide all five source links (each file URL must use that same SHA):

```markdown
### External candidate: owner/repository@<40-character-commit-sha>
- Status: selected | rejected | unverified
- Artifact: https://github.com/owner/repository/tree/<40-character-commit-sha>
- Compatibility: manifest/runtime evidence — https://github.com/owner/repository/blob/<40-character-commit-sha>/package.json
- Behavior: implementation path and symbol — https://github.com/owner/repository/blob/<40-character-commit-sha>/src/implementation.ts
- Corroboration: test or real call site — https://github.com/owner/repository/blob/<40-character-commit-sha>/test/implementation.test.ts
- Rights: license text — https://github.com/owner/repository/blob/<40-character-commit-sha>/LICENSE
```

The CI verifier confirms the pinned commit and that the cited files are retrievable. This is provenance validation, not proof that the code semantically supports the claim; the independent verifier must read and assess the contents.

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

## Independent verification (complete for substantial changes; verifier must not be the author)


The `Independent semantic review` workflow is a separate model-assisted check. Its job summary records the exact head, findings and unknowns. Do not copy an AI PASS into this section as proof: deterministic checks and the risk-based human-review requirements still apply. High-risk changes must remain held for human review.

**Verifier:**

**Exact PR-head SHA inspected:**

**Primary evidence independently checked:** local paths/symbols; external repository + immutable revision; manifest/runtime; license text; implementation; test/call site.

**Diff-to-decision check:** Does the implementation follow the recorded Take/Borrow/Build decision without duplicate architecture or unjustified dependencies?

**Exact-head tests independently inspected or rerun:**

**Result:** Verified | Partially verified | Blocked — include evidence links and explain any unknowns. Do not select Verified when decisive evidence is inaccessible or only author-reported.

**Related PRs, branches, upstream projects, or references:**

**Known risks / follow-up:**

## Merge automation

Automatic merging is opt-in and limited to routine, reversible changes with a mapped validator. Do not opt in UI/visual, shared-contract, infrastructure, security, persistence, migration, learner-state, generated-export, or unmapped changes. Keep those PRs manual or as drafts. See `docs/PR_AUTOMATION.md` for the exact opt-in marker and path policy.
