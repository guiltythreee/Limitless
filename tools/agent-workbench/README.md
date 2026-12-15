# OpenHands Agent Canvas workbench

This is an optional, locally run coding-agent environment. It is not installed into the production Worker.

Requirements: Node.js 24+, Docker Desktop/Engine, a model-provider account/key configured locally in Agent Canvas, and a clean local Limitless checkout.

- Windows: \`./tools/agent-workbench/start-openhands.ps1\`
- macOS/Linux: \`./tools/agent-workbench/start-openhands.sh\`

The launcher pins \`@openhands/agent-canvas@1.53.0\`, creates a separate sibling Git worktree and sets that worktree as the only project root passed to Agent Canvas. The original checkout and current branch remain untouched. When the session is complete, inspect the worktree diff, run tests, create a normal PR, then remove it with \`git worktree remove <path>\` when no longer needed.

Agent Canvas uses local services and Docker-backed workspaces. Keep the Docker daemon and local machine secure. Do not pass \`LIMITLESS_AUTOMERGE_TOKEN\`, Cloudflare API tokens, Supabase service-role credentials or production environment files to the agent. Configure only the model provider needed for the task. The separate worktree is a data-preservation boundary, not a substitute for reviewing agent output.
