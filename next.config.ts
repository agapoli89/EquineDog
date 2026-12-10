import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // GitHub Pages project sites require basePath: "/REPO_NAME".
  // Set it here and in asset paths if deploying to a project repository.
};
export default nextConfig;
