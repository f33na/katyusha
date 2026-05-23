import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  transpilePackages: ["@katyusha/lib", "@katyusha/ui", "@katyusha/model"],
  outputFileTracingRoot: path.join(__dirname, "../../"),
};

export default nextConfig;
