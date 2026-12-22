import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Builds plain HTML/CSS/JS into out/, so any free static host can serve it.
  output: "export",
  // GitHub Pages serves the site from /ask-a-little-ai. Empty when run locally.
  basePath: process.env.BASE_PATH ?? "",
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
