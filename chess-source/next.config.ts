import path from "node:path";
import type {NextConfig} from "next";
const isProduction=process.env.NODE_ENV==="production";
const basePath=isProduction?"/chess":"";
const nextConfig:NextConfig={
 output:"export",basePath,trailingSlash:true,
 images:{unoptimized:true},
 generateBuildId:async()=>process.env.LIMITLESS_BUILD_ID||"chess-local",
 // Reuse the canonical storage-health contract from the repository root.
 // Widen Turbopack's root so the isolated Chess app can import it.
 turbopack:{root:path.resolve(process.cwd(),"..")},
 env:{NEXT_PUBLIC_BASE_PATH:basePath}
};
export default nextConfig;
