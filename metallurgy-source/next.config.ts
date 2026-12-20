import path from "node:path";
import type { NextConfig } from "next";

// "npm run dev" keeps working at http://localhost:3000 as before.
// "npm run build" makes a plain static site in the "out" folder, meant to live
// at <your-site>/metallurgy/ (next to probability/ in the Limitless repo).
const isProd = process.env.NODE_ENV === "production";
const basePath = isProd ? "/metallurgy" : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  generateBuildId: async () => process.env.LIMITLESS_BUILD_ID || "metallurgy-local",
  // Non-production prototype only: use the deterministic build ID for Next's
  // pre-decode RSC deployment check. Production builds leave this disabled.
  deploymentId: process.env.LIMITLESS_RSC_GUARD_ENABLED === "1"
    ? process.env.LIMITLESS_BUILD_ID || "metallurgy-local"
    : undefined,
  // The shared learning-player runtime lives one directory above this app.
  // Widen Turbopack's root so both apps can resolve that single source.
  turbopack: { root: path.resolve(process.cwd(), "..") },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
