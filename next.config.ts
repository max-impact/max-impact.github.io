import type { NextConfig } from "next";

// Static export for GitHub Pages (served from the domain root of max-impact.github.io).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
