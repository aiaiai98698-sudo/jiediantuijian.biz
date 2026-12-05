# 上线前搜索引擎 SEO/GEO 基础设施审计基线与整改对照报告

- **审计时间**：`2026-12-05`
- **正式主域**：`https://jiediantuijian.biz`（状态：尚未部署上线的新站，`local-pass` / `awaiting-deployment`）
- **静态产物目录**：`docs/.vitepress/dist/`（共 `143` 个 HTML 文件 = `142` 个正式公开可索引页面 + `1` 个 `404.html`）

---

## 一、初始化前基线排查发现的问题汇总

| 等级 | 问题项 | 原始基线证据 | 修复动作 | 复验结果 |
| :---: | :--- | :--- | :--- | :---: |
| **P0** | **25 页存在隐藏 `FAQPage` Schema** | `config.ts` 将 `frontmatter.faq` 注入 JSON-LD，但非 `/brands/*` 页面正文中未可见渲染 | 新增 `PageFaqAccordion.vue` 并在 `Layout.vue` `#doc-footer-before` 可见输出；同步将 33 个品牌页 FAQ 改为 `<details open>/<summary>` | **已清零 (`0/58`)** |
| **P1** | **目标主机 Cloudflare Pages 配置缺失** | 仓库仅有 Apache `.htaccess`，缺乏 Cloudflare Pages `_headers` 与 `_redirects` | 新增 `docs/public/_headers` 与 `docs/public/_redirects` 并保留 `.htaccess`（已激活 301 与 WebP 缓存头） | **已就绪** |
| **P1** | **Sitemap `<lastmod>` 与 HTML 地图缺漏** | `generate-sitemap.mjs` 硬编码 `2026-12-04`；`/about/sitemap` 未覆盖全部 142 页 | 升级脚本按源码 `updatedAt`/`verifiedAt` 提取真实日期；重写 `docs/about/sitemap.md` 覆盖 `142/142` URL | **已覆盖 `142/142`** |
| **P1** | **141 页 `BreadcrumbList` 英文裸 Slug 与尾斜杠错配** | `config.ts` 未映射中文目录名且末级 `item` 缺少尾斜杠 | 在 `config.ts` 加入 `SEGMENT_MAP` 映射并令末级 `item` 复用 `canonicalUrl` | **已清零 (`0` 错配)** |
| **P1** | **`SoftwareApplication` 非法价格与 `ItemList` 数量不符** | `shadowrocket` 输出 `"Paid"`；`/brands/` `ItemList` `numberOfItems=33` 却仅输出 14 项；`/brands/` 未读 `?q=` | 为 `shadowrocket.md` 补充 `appPrice: "2.99"`；`ItemList` 输出全部 33 项；`BrandDatabaseView.vue` 读取 `?q=` | **已全量修复** |
| **P1** | **全站高频外部链接漏加 `nofollow`** | 导航 `socialLinks` Telegram 与正文中部分 GitHub/App Store 外链缺少 `nofollow` | 移除 `socialLinks` 并在 `Layout.vue` 手工渲染带 `rel="nofollow noopener noreferrer"` 的入口；在 `config.ts` `link_open` 钩子全量注入 | **已清零 (`0` 漏标)** |
| **P2** | **搜索平台所有权验证入口与 Meta 规范** | 缺集中环境验证入口；11 页标题 >60 字符、13 页描述 <40 字符、`/about/*` <400 字 | 新增 `site-verification.ts`（零空/假占位符）；统一 `titleTemplate` 并优化长标题/短描述、7 枢纽 Answer-First、3 个 `/about/*` 与 `guangsuyun-plans.md` | **已全部达标** |

---

## 二、四重验收门槛执行状态（`audit-prelaunch-seo.mjs`）

- **Gate A（内容完整性与万字正文保护）**：`PASS` — 一级支柱 `12/12` 适用达标（+ `2` 豁免）、二级专题 `77/77` 达标、三级与评测 `7/7` 适用达标（+ `1` 豁免）。
- **Gate B（技术 SEO / GEO / AEO 与 URL 一致性）**：`PASS` — `142` 个唯一规范页面、`0` Canonical 冲突、`0` 隐藏 FAQ、`142/142` XML & HTML Sitemap 一致、`0` 非意图 `noindex`。
- **Gate C（内部链接、图片与商业链接规范）**：`PASS` — 全站 `19,813` 条边（站内 `19,351` 条）、`0` 死链、`0` 孤立页、`maxCrawlDepth = 2`、全部商业推广外链 `100%` 含 `rel="nofollow sponsored noopener"`。
- **Gate D（部署文件与搜索平台接入准备）**：`PASS` — `_headers`、`_redirects`、`.htaccess`、`robots.txt`、`sitemap.xml`、`404.html`、`og-cover.png` 与 Pagefind 索引文件均完整存在于 `docs/.vitepress/dist/`。
