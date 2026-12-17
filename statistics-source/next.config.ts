import path from "node:path";
import type { NextConfig } from "next";
const isProd = process.env.NODE_ENV === "production";
const basePath = isProd ? "/statistics" : "";
// CI supplies a hash of the module and shared source trees; local builds keep Next's default ID.
const nextBuildId = process.env.NEXT_BUILD_ID;
const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: { root: path.resolve(process.cwd(), "..") },
  ...(nextBuildId ? { generateBuildId: async () => nextBuildId } : {}),
};
export default nextConfig;
