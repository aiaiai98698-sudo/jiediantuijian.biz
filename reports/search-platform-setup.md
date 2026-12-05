# 上线部署、Cloudflare Pages 与搜索引擎平台接入操作清单

> **当前真实状态**：站点尚未部署至公网生产环境（`awaiting-deployment`）；搜索引擎验证环境变量尚未注入（`unconfigured`）。本清单仅供站点正式部署上线后，由站点管理员按实际平台控制台逐项执行并记录结果。

---

## 一、环境变量与所有权验证 Meta 注入机制

仓库已在 `docs/.vitepress/site-verification.ts` 预留集中验证入口，构建时自动读取环境变量并输出 `<meta>` 标签（未设置环境变量或为空字符串时绝不输出假标签或占位符）：

| 搜索平台 | 环境变量名 | 渲染 HTML `<meta>` name | 当前本地状态 |
|---|---|---|---|
| Google Search Console | `SITE_VERIFY_GOOGLE` | `google-site-verification` | `unconfigured` |
| Bing Webmaster Tools | `SITE_VERIFY_BING` | `msvalidate.01` | `unconfigured` |
| 百度搜索资源平台 | `SITE_VERIFY_BAIDU` | `baidu-site-verification` | `unconfigured` |
| 神马站长平台 | `SITE_VERIFY_SHENMA` | `shenma-site-verification` | `unconfigured`（平台当前字段请登录官网核实） |

**在 Cloudflare Pages 中的用法**：在 Cloudflare Pages 项目设置 → **Settings → Environment variables → Production** 中添加上述非空环境变量并重新触发部署，重新构建产物即可在首页及全站初始 `<head>` 中输出对应 `<meta>` 标签。

---

## 二、Cloudflare Pages 部署与域名规范化操作步骤

1. **绑定自定义域名（Custom domains）**：
   - 绑定主域 `jiediantuijian.biz` 以及跳转辅助域 `www.jiediantuijian.biz`。
2. **SSL / TLS 与 HTTPS 设置**：
   - 将加密模式设为 **Full (strict)**（或与源站匹配），开启 **Always Use HTTPS** 与 **Automatic HTTPS Rewrites**。
3. **验证边缘 Redirects 与 Headers 规则**：
   - 仓库构建已包含 `docs/.vitepress/dist/_redirects`（将 `http://`、`www.` 与 `/index.html` 通过 `301` 跳转至 `https://jiediantuijian.biz`）与 `docs/.vitepress/dist/_headers`（安全响应头、缓存头与 `/404.html` `X-Robots-Tag: noindex, nofollow`）。
   - 如果同时在 Cloudflare Rules → Redirect Rules 配置边缘跳转，请避免与 `_redirects` 形成循环跳转。
4. **WAF 与爬虫兼容检查（禁止凭 UA 字符串放行任意流量）**：
   - 确认开启 Cloudflare 官方 **Verified Bots** 放行能力，避免误拦截 Googlebot / Bingbot / Baiduspider；不要为特定预览子域（如 `*.pages.dev`）提交收录或公开引流。
5. **生产上线后必跑 HTTP 抽检命令（替换真实环境运行）**：
   ```bash
   curl -I https://jiediantuijian.biz/
   curl -I https://www.jiediantuijian.biz/
   curl -I http://jiediantuijian.biz/nodes/
   curl -I https://jiediantuijian.biz/robots.txt
   curl -I https://jiediantuijian.biz/sitemap.xml
   curl -I https://jiediantuijian.biz/nonexistent-check-404
   ```
   核对：`https://jiediantuijian.biz/` 与 `/robots.txt`、`/sitemap.xml` 返回 `200`；`www.` 与 `http://` 返回 `301` 到 `https://jiediantuijian.biz/...`；不存在路由返回 `404`（切勿返回 `200` 回退首页）。

---

## 三、四大搜索平台人工提交与待核实流程

> **重要前置条件**：必须在完成生产部署并确认线上 `https://jiediantuijian.biz/`、`robots.txt` 与 `sitemap.xml` 均返回规范响应后再提交。**切勿提交 `*.pages.dev` 预览域名。**

### 1. Google Search Console (`https://search.google.com/search-console`)
- **添加资源**：推荐使用**域名资源（Domain property）** `jiediantuijian.biz` 通过 Cloudflare DNS TXT 验证（覆盖全部子域与协议），或使用网址前缀资源 `https://jiediantuijian.biz/` + `SITE_VERIFY_GOOGLE` Meta 验证。
- **提交 Sitemap**：进入 **索引编制 → 站点地图（Sitemaps）**，提交 `https://jiediantuijian.biz/sitemap.xml`。
- **首轮抽检**：使用 **网址检查（URL Inspection）** 检查 `/`、`/nodes/`、`/brands/`、`/brands/guangsuyun` 与 `/reviews/guangsuyun`，确认渲染 HTML 可读取正文与结构化数据（注：不保证立即抓取或展现富媒体结果）。

### 2. Bing Webmaster Tools (`https://www.bing.com/webmasters`)
- **添加站点**：添加 `https://jiediantuijian.biz`，通过 `SITE_VERIFY_BING`（`msvalidate.01`）或从已验证的 GSC 同步导入完成所有权验证。
- **提交 Sitemap**：在 **Sitemaps** 菜单提交 `https://jiediantuijian.biz/sitemap.xml`。

### 3. 百度搜索资源平台 (`https://ziyuan.baidu.com/`)
- **添加站点与验证**：选择 HTTPS 协议头 `https://jiediantuijian.biz`，使用 HTML 标签验证（注入 `SITE_VERIFY_BAIDU`）或文件验证。
- **数据引入**：在当前账号已开通的实际可用入口（Sitemap / 普通收录）中核实并提交 `https://jiediantuijian.biz/sitemap.xml`（不同新站账号配额与权限以实际登录界面为准，本清单标为**待核实**）。

### 4. 神马站长平台 / UC / 夸克（`https://zhanzhang.sm.cn/` 等官方入口需登录实核）
- **待核实提示**：神马及 UC/夸克生态的站长工具权限、实际 Meta 字段名（`shenma-site-verification` 仅在平台页面明确要求时写入）及 Sitemap 提交配额需以部署后实际登录官方平台为准，**不得在未登录核实前假定接入成功或收录状态**。
