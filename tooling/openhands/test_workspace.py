from __future__ import annotations

import json
import subprocess
import tempfile
import unittest
from pathlib import Path

from prepare_workspace import WorkspaceError, prepare_workspace
from export_patch import export_patch


def run_git(repo: Path, *args: str) -> str:
    return subprocess.check_output(["git", "-C", str(repo), *args], text=True).strip()


class OpenHandsWorkspaceTests(unittest.TestCase):
    def create_repo(self, root: Path) -> Path:
        repo = root / "source"
        repo.mkdir()
        subprocess.run(
            ["git", "init", "-b", "main", str(repo)],
            capture_output=True, text=True, check=True
        )
        run_git(repo, "config", "user.name", "Test")
        run_git(repo, "config", "user.email", "test@localhost")
        (repo / "README.md").write_text("safe source\n", encoding="utf-8")
        run_git(repo, "add", "--all")
        run_git(repo, "commit", "-m", "initial")
        return repo

    def test_snapshot_is_single_commit_without_remote(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            repo = self.create_repo(root)
            source_sha = run_git(repo, "rev-parse", "HEAD")
            project = prepare_workspace(repo, root / "workspaces")
            self.assertTrue((project / "README.md").is_file())
            manifest = json.loads((project / "openhands-workspace.json").read_text(encoding="utf-8"))
            self.assertEqual(manifest["source_commit"], source_sha)
            self.assertEqual(run_git(project, "remote"), "")
            self.assertEqual(run_git(project, "rev-list", "--count", "HEAD"), "1")
            self.assertEqual(run_git(project, "status", "--porcelain"), "")

    def test_dirty_source_checkout_is_refused(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            repo = self.create_repo(root)
            (repo / "uncommitted.txt").write_text("do not copy\n", encoding="utf-8")
            with self.assertRaises(WorkspaceError):
                prepare_workspace(repo, root / "workspaces")

    def test_tracked_secret_like_paths_are_refused(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            repo = self.create_repo(root)
            (repo / ".dev.vars").write_text("not-a-real-secret\n", encoding="utf-8")
            run_git(repo, "add", ".dev.vars")
            run_git(repo, "commit", "-m", "fixture")
            with self.assertRaises(WorkspaceError):
                prepare_workspace(repo, root / "workspaces")

    def test_cloud_credentials_and_infrastructure_state_paths_are_refused(self):
        sensitive_paths = [
            "application_default_credentials.json",
            "service-account.json",
            "service_account_key.json",
            ".docker/config.json",
            ".kube/config",
            "kubeconfig",
            ".azure/accessTokens.json",
            ".azure/azureProfile.json",
            "terraform.tfstate",
            "terraform.tfstate.backup",
            "infra/terraform.tfvars",
            "infra/terraform.tfvars.json",
            ".netrc",
            ".aws/credentials",
            ".aws/sso/cache/token.json",
            ".aws/cli/cache/response.json",
            ".config/gcloud/credentials.db",
            ".config/gcloud/access_tokens.db",
            ".config/gcloud/legacy_credentials/user/adc.json",
            ".kube/cache/discovery/cluster/server.json",
            ".azure/msal_token_cache.json",
            "prod-credentials.json",
            "client-secrets.json",
            "secrets.yaml",
            "client-secrets.yaml",
            "prod-secrets.yml",
            "credentials-prod.json",
        ]
        for sensitive_path in sensitive_paths:
            with self.subTest(path=sensitive_path), tempfile.TemporaryDirectory() as temporary:
                root = Path(temporary)
                repo = self.create_repo(root)
                target = repo / sensitive_path
                target.parent.mkdir(parents=True, exist_ok=True)
                target.write_text("fixture credential material\n", encoding="utf-8")
                run_git(repo, "add", sensitive_path)
                run_git(repo, "commit", "-m", "add sensitive fixture")
                with self.assertRaises(WorkspaceError):
                    prepare_workspace(repo, root / "workspaces")

    def test_ssh_private_keys_and_certificate_material_are_refused(self):
        sensitive_paths = [
            ".ssh/id_rsa",
            ".ssh/id_ed25519",
            ".ssh/id_ecdsa",
            ".ssh/id_dsa",
            ".ssh/id_ed25519_sk",
            ".ssh/id_rsa_sk",
            ".ssh/id_ecdsa_sk",
            "certificates/client.pem",
            "certificates/client.p12",
            "certificates/client.pfx",
            "keys/deploy.key",
        ]
        for sensitive_path in sensitive_paths:
            with self.subTest(path=sensitive_path), tempfile.TemporaryDirectory() as temporary:
                root = Path(temporary)
                repo = self.create_repo(root)
                target = repo / sensitive_path
                target.parent.mkdir(parents=True, exist_ok=True)
                target.write_text("fixture private-key material\\n", encoding="utf-8")
                run_git(repo, "add", sensitive_path)
                run_git(repo, "commit", "-m", "add private-key fixture")
                with self.assertRaises(WorkspaceError):
                    prepare_workspace(repo, root / "workspaces")

    def test_public_ssh_keys_are_not_flagged(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            repo = self.create_repo(root)
            public_key = repo / ".ssh" / "id_ed25519.pub"
            public_key.parent.mkdir(parents=True)
            public_key.write_text("ssh-ed25519 AAAATEST fixture\\n", encoding="utf-8")
            run_git(repo, "add", ".ssh/id_ed25519.pub")
            run_git(repo, "commit", "-m", "add public key fixture")
            project = prepare_workspace(repo, root / "workspaces")
            self.assertTrue((project / ".ssh" / "id_ed25519.pub").is_file())

    def test_secret_management_documentation_is_not_flagged(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            repo = self.create_repo(root)
            docs = repo / "docs"
            docs.mkdir()
            (docs / "secret-management.md").write_text("safe guidance\n", encoding="utf-8")
            (docs / "secrets.md").write_text("safe documentation\\n", encoding="utf-8")
            source = repo / "src"
            source.mkdir()
            (source / "secrets.ts").write_text('export const secretName = "example";\\n', encoding="utf-8")
            run_git(repo, "add", "docs/secret-management.md", "docs/secrets.md", "src/secrets.ts")
            run_git(repo, "commit", "-m", "add safe documentation")
            project = prepare_workspace(repo, root / "workspaces")
            self.assertTrue((project / "docs" / "secret-management.md").is_file())
            self.assertTrue((project / "docs" / "secrets.md").is_file())
            self.assertTrue((project / "src" / "secrets.ts").is_file())

    def test_patch_export_contains_agent_commits_only(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            repo = self.create_repo(root)
            project = prepare_workspace(repo, root / "workspaces")
            (project / "README.md").write_text("agent edit\n", encoding="utf-8")
            run_git(project, "add", "README.md")
            run_git(project, "commit", "-m", "agent: update readme")
            patch = export_patch(project, root / "review.patch")
            content = patch.read_bytes()
            self.assertIn(b"safe source", content)
            self.assertIn(b"agent edit", content)


if __name__ == "__main__":
    unittest.main()
