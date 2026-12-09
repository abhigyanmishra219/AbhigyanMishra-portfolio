import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/resume/resume.pdf",
          destination: "/api/resume",
        },
      ],
    };
  },
};

export default nextConfig;
