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
};

export default nextConfig;
