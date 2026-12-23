import type {NextConfig} from "next";
const isProduction=process.env.NODE_ENV==="production";
const basePath=isProduction?"/chess":"";
const nextConfig:NextConfig={
 output:"export",basePath,trailingSlash:true,
 images:{unoptimized:true},
 generateBuildId:async()=>process.env.LIMITLESS_BUILD_ID||"chess-local",
 env:{NEXT_PUBLIC_BASE_PATH:basePath}
};
export default nextConfig;
