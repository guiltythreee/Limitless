import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import path from "node:path";
import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
const basePath = isProd ? "/statistics" : "";

const getDeterministicBuildId = (): string => {
  try {
    const repoRoot = execFileSync("git", ["rev-parse", "--show-toplevel"], { encoding: "utf8" }).trim();
    const sourceTreeHashes = ["statistics-source", "shared"].map((sourcePath) =>
      execFileSync("git", ["-C", repoRoot, "rev-parse", "HEAD:" + sourcePath], { encoding: "utf8" }).trim(),
    );
    return createHash("sha256").update(sourceTreeHashes.join(":")).digest("hex").slice(0, 32);
  } catch {
    return process.env.GITHUB_SHA ?? "local-development";
  }
};

const deterministicBuildId = getDeterministicBuildId();

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  generateBuildId: async () => deterministicBuildId,
  turbopack: { root: path.resolve(process.cwd(), "..") },
};
export default nextConfig;
