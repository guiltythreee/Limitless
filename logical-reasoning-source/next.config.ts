import path from "node:path";
import type { NextConfig } from "next";

// "npm run dev" keeps working at http://localhost:3000 as before.
// "npm run build" makes a plain static site in the "out" folder, meant to live at <your-site>/logical-reasoning/.
const isProd = process.env.NODE_ENV === "production";
const basePath = isProd ? "/logical-reasoning" : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  generateBuildId: async () => process.env.LIMITLESS_BUILD_ID || "logical-reasoning-local",
  // The shared learning-player runtime lives one directory above this app.
  // Widen Turbopack's root so both apps can resolve that single source.
  turbopack: { root: path.resolve(process.cwd(), "..") },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
