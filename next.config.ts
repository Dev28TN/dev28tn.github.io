import type { NextConfig } from "next";

// Static export for GitHub Pages: plain files, no Next.js server at request time.
// Cache Components is not supported together with `output: "export"`.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
};

export default nextConfig;
