import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  transpilePackages: ["@katyusha/lib", "@katyusha/model", "@katyusha/ui"],
  outputFileTracingRoot: path.join(__dirname, "../../"),
  experimental: {
    viewTransition: true,
  },
};

export default nextConfig;
