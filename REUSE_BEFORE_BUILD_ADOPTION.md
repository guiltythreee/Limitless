# Reuse Before Build skill adoption

## Upstream source and pin

- Repository: [Ai-Eastern/reuse-before-build](https://github.com/Ai-Eastern/reuse-before-build)
- Inspected revision: `c619ba176c9a644273c787a052b3948c46de9a33` (commit dated 2026-10-11). The exact upstream blob IDs are recorded in `.agents/skills/reuse-before-build/UPSTREAM.md`.
- Upstream installable unit: `skills/reuse-before-build/`.
- License: MIT. The vendored `LICENSE` file is retained unchanged; preserve its copyright and permission notice in any redistribution or update.
- Vendored without local edits: `SKILL.md`, `references/external-candidates.md`, `references/checkpoints.md`, and `LICENSE`.

## Why Limitless adopts it

The skill operationalizes a reuse-first gate using **Take / Borrow / Build / Blocked** decisions. It checks local code, platform/standard-library support and already-installed dependencies before external research; bounds candidate screening; requires pinned-revision inspection of implementation, tests/call sites, compatibility and license; and treats missing evidence as unverified rather than permission to rebuild. It also avoids heavyweight external research for trivial edits.

This complements, rather than replaces, Limitless-specific requirements for experience-first delivery, branch/PR salvage, Cloudflare deployment, data preservation and user-outcome validation.

## How agents use it

- The repository copy lives at `.agents/skills/reuse-before-build/`, the project skill location documented by the upstream compatibility guide for Codex.
- Root `AGENTS.md` explicitly requires every agent to read and apply the skill for qualifying tasks. This provides a shared path for agents whose host uses a different native discovery directory.
- ChatGPT's `CHATGPT.md` points to the same file; ordinary ChatGPT conversations must explicitly load repository files rather than assume the skill is already present.
- Trivial typos, renames and small bounded edits skip heavyweight external research as defined in the upstream skill.

Native auto-discovery and behavioral compliance have **not** been independently tested on every agent host. The host paths in the upstream compatibility guide are documentation-level guidance, not proof of runtime loading. Explicit repository instructions are the cross-agent mechanism where the host reads them; ChatGPT must explicitly load the repository files. Do not claim universal native skill discovery or that branch protection enforces this decision gate until the check is configured as required.

## Update policy

Do not track upstream `main` automatically. For an update, inspect the new pinned revision, review the changed skill and references, verify the license and file set, preserve the previous pin in Git history, update this record, and rerun the Agent PR evidence workflow. Do not replace the vendored copy merely because a newer commit exists.