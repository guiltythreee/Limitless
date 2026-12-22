import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const temp = mkdtempSync(path.join(os.tmpdir(), "limitless-pdf-lib-"));
try {
  const install = spawnSync("npm", [
    "install", "--prefix", temp, "--no-save", "--ignore-scripts", "--no-audit", "--no-fund", "--package-lock=false", "pdf-lib@1.17.1",
  ], { stdio: "inherit" });
  if (install.error) throw install.error;
  if (install.status !== 0) throw new Error("Could not install the pinned pdf-lib@1.17.1 build dependency.");
  const packageRoot = path.join(temp, "node_modules", "pdf-lib");
  const packageMetadata = JSON.parse(readFileSync(path.join(packageRoot, "package.json"), "utf8"));
  if (packageMetadata.version !== "1.17.1") throw new Error("The staged PDF library version is not the pinned 1.17.1 release.");
  const bundle = path.join(packageRoot, "dist", "pdf-lib.min.js");
  const license = path.join(packageRoot, "LICENSE.md");
  if (!existsSync(bundle) || statSync(bundle).size < 100_000) throw new Error("The expected pdf-lib browser bundle is missing or unexpectedly small.");
  if (!existsSync(license)) throw new Error("The pdf-lib license file is missing.");
  const destination = path.join(root, "tools", "lectern", "vendor");
  mkdirSync(destination, { recursive: true });
  copyFileSync(bundle, path.join(destination, "pdf-lib.min.js"));
  copyFileSync(license, path.join(destination, "pdf-lib.LICENSE.md"));
  console.log("Staged pdf-lib@1.17.1 and its MIT license in the published Lectern vendor directory.");
} finally {
  rmSync(temp, { recursive: true, force: true });
}
