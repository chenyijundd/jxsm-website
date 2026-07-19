/**
 * 站点基础路径配置
 *
 * GitHub Pages 部署在子路径（如 /jxsm-website）时需要配置此项。
 * 迁移到自有域名（根路径 /）时改为空字符串即可。
 *
 * 此常量用于服务端组件拼接路径，弥补客户端组件 `<Link>` 在静态导出中
 * 不会自动补充 basePath 的问题。
 */
export const BASE_PATH = "/jxsm-website";
