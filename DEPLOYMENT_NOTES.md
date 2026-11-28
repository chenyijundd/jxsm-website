# 九霄叁明网站部署说明

## 两个部署目标

| 平台 | 访问地址 | 站点路径 | 状态 |
|---|---|---|---|
| Cloudflare Pages（主） | https://jxsm.aidocsaas.com | 根路径 `/` | 已上线 |
| Cloudflare Pages 预览 | https://jxsm-website.pages.dev | 根路径 `/` | 已上线 |
| GitHub Pages（备用） | https://chenyijundd.github.io/jxsm-website/ | 子路径 `/jxsm-website` | 已上线 |

> `aidocsaas.com` / `www.aidocsaas.com` 当前由「AI Doc Assistant」占用，**不要**把本站绑定到根域名或 www，否则会覆盖现有产品。本站使用子域名 `jxsm`。

同一套源码通过构建时环境变量 `NEXT_PUBLIC_BASE_PATH` 切换：

- **Cloudflare / 自有域名**：不设置该变量（或设为空）→ 资源路径为 `/`；`site.url` 为 `https://jxsm.aidocsaas.com`
- **GitHub Pages**：设为 `/jxsm-website` → `basePath`、`assetPrefix` 自动生效（已在 `.github/workflows/deploy.yml` 中配置）

`src/lib/constants.ts` 中的 `BASE_PATH` 也读取同一个变量，无需手动改。

## 构建

```powershell
# Cloudflare 用（根路径）
npm run build          # 输出到 out/

# GitHub Pages 用（子路径）
$env:NEXT_PUBLIC_BASE_PATH="/jxsm-website"; npm run build
```

## Cloudflare Pages 部署

### 手动发布（wrangler）

首次：`npx wrangler login` 浏览器授权（OAuth 权限不含 DNS 编辑）。

```powershell
npm run deploy:cf
```

`deploy:cf` = `npm run build` + `npx wrangler pages deploy out --project-name jxsm-website --branch main`。

### 域名与 DNS

- Pages 项目 `jxsm-website` 已绑定自定义域名 `jxsm.aidocsaas.com`（状态 active，证书自动签发）
- DNS 记录：`CNAME jxsm → jxsm-website.pages.dev`，Proxied
- 账号：Chenyijundd@163.com's Account（ID `391b5dcb9d3275f108bdb872dda54b47`）
- Zone：`aidocsaas.com`（ID `34652ee8690406288dadbfd2a5113629`）

### 若改用 Cloudflare 后台连接 GitHub 仓库（自动部署）

- Framework preset：Next.js (Static HTML Export)
- Build command：`npm run build`
- Build output directory：`out`
- 环境变量：**不要**设置 `NEXT_PUBLIC_BASE_PATH`

## GitHub Pages 自动部署

`.github/workflows/deploy.yml`，推送到 `main` 自动构建（构建时注入 `NEXT_PUBLIC_BASE_PATH=/jxsm-website`）并发布。

## 已知资源缺失

`public/images/` 目前只有 `dksmxcx.jpg`。以下路径被页面引用但文件不存在，需要补图：

- `ewm-kefu.png`、`ewm-biz.png`、`wechat-qrcode.png`
- `incense-*.jpg`（3 个）、`jewelry-*.jpg`（3 个）
- `fan-group-1.png` ~ `fan-group-15.png`

## 国内访问说明

Cloudflare 免费版在境内可访问性通常优于 GitHub Pages，但流量仍经香港/新加坡/美西节点，速度一般。若要国内高速稳定访问，需 ICP 备案 + 国内 OSS/CDN 或 VPS（公司主体：洞口叁明文化传播有限公司）。
