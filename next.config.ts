import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: "/EquineDog",
  images: { unoptimized: true },
};
export default nextConfig;
