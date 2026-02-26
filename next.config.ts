import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  experimental: {
    staleTimes: {
      dynamic: 0,
      static: 0,
    },
  },
  // Pastikan Next tidak "membekukan" app route
  output: "standalone",
  reactStrictMode: true,
  outputFileTracingRoot: path.join(process.cwd(), "fe_ukk"),
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '8000',
      },
    ],
  },
};

export default nextConfig;
