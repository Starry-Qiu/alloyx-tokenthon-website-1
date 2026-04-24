import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "alloyx-tokenthon-backend.onrender.com",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "alloyx-tokenthon-backend.onrender.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "tokenthon.org",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "tokenthon.org",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
