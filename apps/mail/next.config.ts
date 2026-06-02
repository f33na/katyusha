import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  transpilePackages: ["@katyusha/form", "@katyusha/lib", "@katyusha/model", "@katyusha/ui"],
  outputFileTracingRoot: path.join(__dirname, "../../"),
};

export default nextConfig;
