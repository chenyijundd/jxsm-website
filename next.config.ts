import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  output: "export",
  basePath: "/jxsm-website",
  assetPrefix: "/jxsm-website/",
  images: { unoptimized: true },
  devIndicators: false,
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
