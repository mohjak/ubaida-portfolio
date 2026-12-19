import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static only (ADR-0001): `next build` emits plain files to `out/`.
  output: "export",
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
