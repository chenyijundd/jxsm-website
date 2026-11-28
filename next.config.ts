import type { NextConfig } from "next";
import createMDX from "@next/mdx";

// GitHub Pages 部署在子路径（/jxsm-website），Cloudflare Pages / 自有域名部署在根路径。
// 构建时通过 NEXT_PUBLIC_BASE_PATH 切换：GitHub Pages 设为 "/jxsm-website"，其余留空。
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  output: "export",
  basePath,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  images: { unoptimized: true },
  devIndicators: false,
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
