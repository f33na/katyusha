import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  transpilePackages: ["@katyusha/form", "@katyusha/lib", "@katyusha/model", "@katyusha/ui"],
  outputFileTracingRoot: path.join(__dirname, "../../"),
  // Включает forbidden()/unauthorized() и роуты forbidden.tsx
  experimental: {
    authInterrupts: true,
  },
  // Browsers and some crawlers ask for /favicon.ico without reading the <link> tags.
  async rewrites() {
    return [{ source: "/favicon.ico", destination: "/icon/32" }];
  },
};

export default nextConfig;
