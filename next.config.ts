import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Required for Railway / self-hosted Node deployments
  output: "standalone",

  // Optional performance flags (Next 16)
  cacheComponents: true,
  partialPrefetching: true,

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
