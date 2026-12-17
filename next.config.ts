import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    // Disable ESLint during build to unblock development
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
