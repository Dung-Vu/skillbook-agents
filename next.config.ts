import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.1.24", "192.168.1.178", "localhost", "127.0.0.1"],
  outputFileTracingExcludes: {
    '*': ['**/*_not-found*'],
  },
};

export default nextConfig;
