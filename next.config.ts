import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    loader: "custom",
    loaderFile: "./image-loader.ts",
  },
  basePath: process.env.PAGES_BASE_PATH,
};

export default nextConfig;
