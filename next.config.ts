import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  rewrites: async () => [{ source: "/teamo", destination: "/teamo/index.html" }],
};

export default nextConfig;
