import type { NextConfig } from "next";
import { widths } from "./src/lib/image-widths.mjs";

const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  images: { loader: "custom", loaderFile: "./src/lib/image-loader.ts", deviceSizes: widths, imageSizes: [] },
};

export default config;
