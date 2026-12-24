# OpenHands Agent Canvas — isolated Limitless workbench

This is the actual local OpenHands Agent Canvas runtime, not only repository guidance. It is optional developer tooling and is not installed in the Cloudflare Worker.

## Requirements

- Docker Desktop (Windows/macOS) or Docker Engine (Linux), running locally.
- Python 3.12+ and Git.
- A model provider configured in the local Agent Canvas UI. Model credentials are stored by OpenHands in its named Docker volume; they are not copied from Limitless or injected by these scripts.

## Start

From a clean, committed Limitless checkout:

- Windows PowerShell: tooling/openhands/start-openhands.ps1
- macOS/Linux: bash tooling/openhands/start-openhands.sh

The launchers use the official ghcr.io/openhands/agent-canvas:1.54.0 image, publish the UI only on 127.0.0.1:8000 (open http://localhost:8000/canvas), and disable Agent Canvas telemetry by default. The local container stores its own Agent Canvas settings and conversations in the named volume limitless-openhands-state. CI smoke-tests the actual container, loopback-only port binding, dropped capabilities, no-new-privileges setting, two expected mounts and workspace write access; it does not configure a model provider or run a paid agent task.

## Workspace and trust boundary

Before starting, prepare_workspace.py requires a clean source checkout, rejects tracked paths matching common secret-bearing filename patterns (including cloud service-account credentials, Docker/Kubernetes credentials, AWS CLI/SSO caches, Google Cloud credential databases, Azure token caches, Kubernetes credentials, SSH keys, and Terraform state/variable files), and exports only the committed HEAD snapshot. Agent Canvas needs UID 10001 to write to the mounted `/projects` root as well as the individual project directory; the Linux launcher grants this through ACLs only on that disposable session root and snapshot. The CI smoke checks both paths. The PowerShell launcher runs an explicit UID-level write-permission preflight against the Docker Desktop bind mount before starting the UI. This detects incompatible host paths; it does not broaden Windows ACLs or silently change host permissions. The helper creates a separate single-commit Git repository with:

- No Git remote, source history, host credential helper, GitHub token, Cloudflare token or Supabase service-role key.
- The repo's .openhands/microagents/repo.md instructions included in the snapshot.
- Only the one session's project snapshot is exposed through the dedicated `/projects` bind mount; no sibling sessions are present. Its per-session mount root and snapshot must permit UID `10001` to create and edit files. The Linux launcher grants an ACL only to that disposable session root and snapshot. The PowerShell launcher checks the actual UID-level write path before starting; use a Docker Desktop-shared/WSL2 workspace if the preflight rejects the host path.
- A local branch the agent can edit and commit, but no configured push destination.

The Docker container is not privileged, drops Linux capabilities, does not receive the Docker socket, and has no host home-directory mount. Network access remains available for model APIs and package downloads. Agent tools can execute commands and modify files in the mounted snapshot, so treat their output as untrusted and review it.

The snapshot script refuses dirty working trees rather than omitting uncommitted files, and refuses common tracked secret paths rather than silently copying them. This is a conservative filename-based screen, not proof that the repository contains no embedded secrets. Do not add private documents, user books, account data, GitHub/Cloudflare/Supabase credentials, or other production secrets to the isolated workspace through the UI. A dedicated model-provider credential may be configured in Agent Canvas settings; OpenHands stores it in the named `limitless-openhands-state` volume and makes it available to the agent for model requests. Use a separate, least-privilege provider key with appropriate usage limits. No provider key is copied from Limitless or injected by the launch scripts/CI.

## Review and bring changes back

Ask the agent to commit its completed changes in its local workspace. On the host, export a binary-safe patch:

~~~sh
python tooling/openhands/export_patch.py \
  --project ../Limitless-agent-workspaces/session-YYYYMMDD-HHMMSS/projects/Limitless \
  --output ../Limitless-agent-workspaces/review/openhands-task.patch
~~~

Then create a normal feature branch in the original checkout, apply the patch, inspect the full diff and run the repository tests. The sandbox repository intentionally has no remote; the host remains the only place where GitHub PRs, reviews, permissions and merges are performed.

The official OpenHands documentation describes Agent Canvas as a client plus backend that can run agents with shell, file and tool access. Use the container boundary and narrow mounts; never expose the Docker daemon or production credentials to the agent.

## Upstream licensing and image composition

The pinned Agent Canvas image is an all-in-one bundle, not a single source repository. The v1.54.0 upstream Dockerfile identifies three bundled services: Agent Server, Automation and the Agent Canvas frontend. The matching upstream version pins are:

- Agent Canvas frontend/source: `OpenHands/OpenHands` v1.54.0 — MIT.
- Agent Server/SDK: `OpenHands/software-agent-sdk` v1.69.0 — MIT.
- Automation: `openhands-automation` 1.40.0 — MIT per the PyPI release metadata; its verified PyPI publishing provenance points to `OpenHands/automation` commit `4e7e281f01e700b072b158aad60b7ff606a35c0a` (sdist SHA-256 `8410ad099289d984fbe224750f52fd19a2e1c89fef7cbd03d49a295bbcecaa37`).
- Extensions package used by the frontend: `OpenHands/extensions` v0.46.0 — MIT.

A monthly Anchore SBOM Action v0.24.3 run (Apache-2.0, bundling Syft v1.54.0) generates an SPDX JSON inventory for the pinned Agent Canvas 1.54.0 image. The workflow uploads the full SBOM and a separate review queue for packages whose declared/concluded license remains `NOASSERTION`; the artifact is retained for 90 days. This materially improves coverage of the image, including its base layers and transitive packages, but unresolved entries still require human license review. Do not describe the entire image or all bundled bytes as MIT-only.

The container remains optional. Native Windows/Docker Desktop preflight and an actual model-backed first task still require acceptance on the owner's machine with a model access path configured locally; no API key is committed, copied from Limitless, or supplied by CI.

## Automated versus owner-side acceptance

Automated checks now cover the Linux container smoke, Windows PowerShell syntax, isolated snapshot/patch-export tests on a Windows runner, and the monthly SPDX image inventory with an unresolved-license review queue. The Windows runner does not provide the owner's Docker Desktop filesystem-sharing configuration, so it cannot validate the real bind-mount UID preflight. Before treating OpenHands as fully accepted, run the PowerShell launcher on the target Windows machine, confirm the UID 10001 write preflight succeeds without broad host ACL changes, configure a dedicated least-privilege model-provider key in the local Agent Canvas volume, and complete one small model-backed task. Review/export the resulting patch from the host checkout.

## Model-provider first use

Open `http://localhost:8000/canvas` after the local launcher starts, then configure a dedicated model provider in Agent Canvas settings. The provider credential is stored in the named Docker volume `limitless-openhands-state`, not in the Limitless checkout or the isolated project snapshot. Use a separate key with least privilege and usage limits; do not configure GitHub, Cloudflare, Supabase, production database or other account credentials. CI deliberately does not configure a model provider or run a paid agent task.
