import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Vercel bills one "image transformation" per image x width, the first time
  // each is requested and again whenever its cached copy expires. The free
  // plan includes 5K a month, shared by every project in the account.
  images: {
    // Keep each optimized image for 31 days (the default is 4 hours).
    minimumCacheTTL: 2678400,
    // Fewer widths to pick from (the defaults are 8 + 7), so fewer variants
    // of each image can ever be generated.
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [96, 256, 384],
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
