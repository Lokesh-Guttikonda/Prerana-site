import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "*.ngrok-free.dev",
    "*.ngrok.io",
    "*.ngrok.app",
    "localhost:3000",
  ],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
