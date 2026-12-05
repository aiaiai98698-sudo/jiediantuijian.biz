# SEO / GEO / AEO QA Report｜全站静态审计报告

报告日期：2026-12-04  
检测脚本：`scripts/seo-audit/audit-dist.mjs`

## 静态产物自动化校验结果（`npm run build`）
- **HTML 页面总数**：`143`（`404.html` 已配置 `noindex, nofollow`）
- **唯一 Title**：`142 / 142`（0 重复）
- **唯一 Description**：`142 / 142`（0 重复）
- **H1 规范**：全部正式页面均含唯一 `<h1>`（0 告警）
- **Canonical & Open Graph**：全部指向正式域名 `https://jiediantuijian.biz/...`
- **JSON-LD 结构化数据**：全部通过 `JSON.parse()` 语法校验（包含 `Organization`、`WebSite`、`WebPage`、`BreadcrumbList`、`Article`、`ItemList`、`SoftwareApplication`、`FAQPage`）
- **站内链接与图片检查**：校验 `13,082` 条内部链接与 `40` 条图片引用，**0 死链、0 缺图**
- **推广链接合规检查**：校验 `115` 处推广外链，全部具备 `rel="nofollow sponsored noopener"`
- **关键词库**：`docs/seo/keyword-map.csv` 已导出 `192` 条结构化记录
- **Sitemap & Pagefind**：`sitemap.xml`（`142` URLs）、`robots.txt`、`.htaccess` 与 `pagefind`（`143` 页索引）全部生成且验证存在。
