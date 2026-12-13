import path from "node:path";
import type { NextConfig } from "next";
const isProd = process.env.NODE_ENV === "production";
const basePath = isProd ? "/statistics" : "";
const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: { root: path.resolve(process.cwd(), "..") },
};
export default nextConfig;
