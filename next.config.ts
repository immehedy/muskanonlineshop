import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
    images: {
      unoptimized: true,
      domains: [
        // Your existing domains, if any
        'images.ctfassets.net'
      ],
    },
};

export default nextConfig;
