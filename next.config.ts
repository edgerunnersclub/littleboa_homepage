import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // page-flip mutates the DOM; Strict Mode's double-mount breaks re-initialization.
  reactStrictMode: false,
  devIndicators: false,
};

export default nextConfig;
