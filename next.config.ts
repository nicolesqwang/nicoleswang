import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Cross-fade and shared-title morph between the work index and case studies.
    viewTransition: true,
  },
};

export default nextConfig;
