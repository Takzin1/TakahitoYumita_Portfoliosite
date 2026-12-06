import type { NextConfig } from "next";

// Base path for sub-path deployments (e.g. GitHub Pages project sites).
// Set NEXT_PUBLIC_BASE_PATH=/TakahitoYumita_Portfoliosite for
// https://takzin1.github.io/TakahitoYumita_Portfoliosite/
// Leave it empty for root-domain hosting (custom domain, Cloudflare Pages, Netlify).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  // Emit directory-style pages (ja/index.html, ja/about/index.html, ...) so
  // GitHub Pages serves every route directly without extension resolution.
  trailingSlash: true,
  basePath,
  assetPrefix: basePath || undefined,
  images: {
    // Static export has no image optimization server.
    unoptimized: true,
  },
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
