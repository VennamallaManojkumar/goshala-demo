import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve AVIF first (25-50% smaller than WebP), fall back to WebP
    formats: ["image/avif", "image/webp"],
    // Cache optimised images for 30 days — Unsplash URLs never change
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
