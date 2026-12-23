import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.NEXT_PUBLIC_BOOKKEYS_BASE_PATH || "/tools/typing-next-preview",
  images: { unoptimized: true },
  trailingSlash: true,
  // The chapter PDF engine is shared with the static Lectern tool at repo root.
  // Give Turbopack the monorepo root so this explicit sibling import is resolvable.
  turbopack: { root: path.resolve(process.cwd(), "../..") },
};

export default nextConfig;
