import path from "node:path";
import type { NextConfig } from "next";
const isProd = process.env.NODE_ENV === "production";
const basePath = isProd ? "/statistics" : "";
const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  // A stable build ID prevents identical source inputs from generating a
  // different static route tree on every CI run. CI derives this value from
  // the exact module/shared/build-contract trees; local builds use a stable
  // development identifier.
  generateBuildId: async () => process.env.LIMITLESS_BUILD_ID || "statistics-local",
  // Non-production prototype only: use the deterministic build ID for Next's
  // pre-decode RSC deployment check. Production builds leave this disabled.
  deploymentId: process.env.LIMITLESS_RSC_GUARD_ENABLED === "1"
    ? process.env.LIMITLESS_BUILD_ID || "statistics-local"
    : undefined,
  turbopack: { root: path.resolve(process.cwd(), "..") },
};
export default nextConfig;
