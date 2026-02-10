import type { NextConfig } from "next";

const nextConfig: NextConfig = {
   images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      // Add your API's image domain here when ready:
      // { protocol: "https", hostname: "your-api-domain.com" },
    ],
  },
};

export default nextConfig;
