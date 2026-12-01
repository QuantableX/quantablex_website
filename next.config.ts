import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Plain static files in out/: any static server (Caddy later) can host them.
  output: "export",
  // /privacy/ -> out/privacy/index.html, so no server rewrite rules are needed.
  trailingSlash: true,
  // No dev badge over the page while reviewing designs.
  devIndicators: false,
  images: {
    // Static export has no image server: the loader picks pre-generated
    // WebP variants (see src/lib/image-loader.ts and scripts/images.mjs).
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [640, 960, 1280, 1920, 2560],
    imageSizes: [],
  },
  experimental: {
    // EN and DE are separate root layouts (correct <html lang>), so the 404
    // page needs the global not-found convention.
    globalNotFound: true,
  },
  // Tailwind runs as a PostCSS plugin (postcss.config.mjs). The template's
  // Turbopack loader missed CSS edits in `next dev` on Windows.
};

export default nextConfig;
