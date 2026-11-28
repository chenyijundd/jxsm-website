/**
 * 站点基础路径配置
 *
 * 构建时由 NEXT_PUBLIC_BASE_PATH 注入：
 * - GitHub Pages（子路径部署）："/jxsm-website"
 * - Cloudflare Pages / 自有域名（根路径部署）：留空
 *
 * 此常量用于服务端组件拼接路径，弥补客户端组件 `<Link>` 在静态导出中
 * 不会自动补充 basePath 的问题。
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
