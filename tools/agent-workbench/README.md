# OpenHands Agent Canvas workbench

This is an optional, locally run coding-agent environment. It is not installed into the production Worker.

Requirements: Docker Desktop/Engine, a running local Docker daemon, and a clean local Limitless checkout.

- Windows: \`tools/agent-workbench/start-openhands.ps1\`
- macOS/Linux: \`tools/agent-workbench/start-openhands.sh\`

The launcher creates a separate full Git clone beside the original checkout, creates an \`agent/openhands-*\` branch, and mounts only that clone's containing \`projects\` directory into the official OpenHands Agent Canvas Docker image \`ghcr.io/openhands/agent-canvas:1.53.0\`. It publishes the UI on host loopback only at http://localhost:8000/canvas and stores Canvas state in the named Docker volume \`limitless-openhands-state\`.

Only committed files from the original checkout are copied. Uncommitted working-tree changes cause the launcher to stop rather than silently omit them. The source clone is retained after the container exits so its diff can be reviewed and cherry-picked or converted into a PR from the host.

Configure the model provider in the local Agent Canvas UI. Do not pass \`LIMITLESS_AUTOMERGE_TOKEN\`, Cloudflare API tokens, Supabase service-role credentials or production environment files to the agent. The clone/container boundary limits accidental writes to the original checkout; it is not a guarantee that agent output is trustworthy. Review every diff and independently run tests before integration.

The Docker daemon is a privileged local service. Keep it secured and never expose the Canvas port on a LAN/public interface without following OpenHands' authentication and network-hardening documentation.
