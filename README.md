<div align="center">

<img src="docs/public/avatar.webp" alt="NODE ATLAS Logo" width="72" height="72" />

# NODE ATLAS｜节点推荐

**中文专业网络节点知识库 · 跨境线路实验室 · 实测性能观测中心 · 33 家机场品牌档案与代理客户端百科**

[![Site](https://img.shields.io/badge/Domain-jiediantuijian.biz-176B87?style=flat-square)](https://jiediantuijian.biz)
[![VitePress](https://img.shields.io/badge/VitePress-1.6.4-646CFF?style=flat-square&logo=vitepress&logoColor=white)](https://vitepress.dev/)
[![Vue](https://img.shields.io/badge/Vue-3.5-4FC08D?style=flat-square&logo=vuedotjs&logoColor=white)](https://vuejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Pagefind](https://img.shields.io/badge/Search-Pagefind_1.3-102A43?style=flat-square)](https://pagefind.app/)
[![Deploy](https://img.shields.io/badge/Hosting-Cloudflare_Pages-F38020?style=flat-square&logo=cloudflare&logoColor=white)](https://pages.cloudflare.com/)
[![Pages](https://img.shields.io/badge/Indexed_Pages-142-20B6A3?style=flat-square)](#核心架构与验证指标)

</div>

---

## 项目简介

**NODE ATLAS（节点推荐 · `https://jiediantuijian.biz`）** 是面向中文用户的网络基础设施科普、跨境传输架构解析、实测性能数据归档与代理客户端技术平台。

站点坚持 **「商业展示顺位与客观实测证据严格分离」** 与 **「单源数据驱动（Single Source of Truth）」** 两大工程准则：

- **Light Network Atlas + Dark Performance Observatory 双视觉体系**：正文采用高可读浅色知识图谱排版，性能实测、拓扑与 AI/流媒体矩阵采用深色工程观测面板。
- **9 级证据状态溯源体系**：严格区分 `Measured Data`、`Verified`、`Vendor Data`、`User Provided`、`Historical`、`Conflicted` 与 `Not Tested`，绝不删除低速异常样本，绝不将品牌宣传稿包装为实测成绩。
- **完整的 SEO / GEO / AEO 技术底座**：全静态 SSG 输出、动态真实 `<lastmod>` XML Sitemap、142 页全覆盖 HTML 网站地图、原生 `<details>/<summary>` 可见 FAQ 语义折叠、`BreadcrumbList` / `Article` / `FAQPage` / `SoftwareApplication` / `ItemList` 全量 JSON-LD 校验，以及 Cloudflare Pages 与 Apache 双平台部署规范。

---

## 核心架构与验证指标

| 维度 | 实测基线数据 | 说明 |
| :--- | :---: | :--- |
| **正式可索引页面** | `142` 页（+ `404.html`） | 全量 SSG 静态直出，`0` 冲突 Canonical，`0` 非意图 `noindex` |
| **品牌与商业档案** | `33` 家品牌 / `14` 个商业顺位 | 全站推广外链 `100%` 强制包裹 `rel="nofollow sponsored noopener"` |
| **实测原始截图库** | `24` 份 WebP 原图（`6.58 MB`） | 保留原始分辨率与异常样本，覆盖 2026-08-11 与 2026-08-19 批次 |
| **地区与线路专题** | `14` 大核心地区 / `11` 篇线路实验 | 涵盖 IEPL / IPLC / BGP / 原生 IP / 晚高峰降速与海缆拓扑 |
| **客户端与协议百科** | `16` 篇客户端 / `5` 篇协议专题 | 覆盖 Clash Verge Rev、FlClash、v2rayN、Shadowrocket、OpenWrt 等 |
| **全站知识内链图谱** | `19,351` 条站内边（`19,813` 总边） | `0` 死链、`0` 锚点失效、`0` 孤立页、`maxCrawlDepth = 2` |
| **结构化数据与 GEO** | `58 / 58` 可见 `<details>` FAQ | `0` 隐藏 `FAQPage` Schema，支持首页 `SearchAction` 与品牌筛选联动 |
| **全站静态搜索引擎** | Pagefind `143` 页 | 纯静态客户端分片检索，零外部检索服务依赖 |

---

## 目录结构

```text
jiediantuijian.biz/
├── data/                         # 单源结构化核心数据库（Single Source of Truth）
│   ├── brands/                   # 33 家机场品牌套餐、协议、政策与实测索引
│   ├── clients/                  # 客户端实体与平台兼容矩阵
│   ├── keywords/                 # 192 条关键词、意图与主题簇映射
│   ├── nodes/                    # 14 地区节点路由、延迟与海缆特征
│   ├── routes/                   # IEPL / IPLC / BGP / 原生 IP 线路资料
│   └── tests/                    # 24 份实测原图 Manifest 与多网样本数据
├── docs/                         # VitePress 文档与可视化交互站点源码
│   ├── .vitepress/
│   │   ├── components/           # 动态拓扑、地区地图、测速面板、交互工具与 FAQ 组件
│   │   ├── theme/                # 自定义主题 Layout、Design Tokens 与样式
│   │   ├── config.ts             # 站点路由、JSON-LD 生成器与外链 nofollow 钩子
│   │   └── site-verification.ts  # 环境变量驱动的搜索引擎站长验证配置入口
│   ├── about/                    # 关于本站、评测方法论、商业披露与 142 页 HTML 网站地图
│   ├── brands/                   # 33 家品牌独立档案页 + 数据库总览
│   ├── clients/                  # 全平台代理客户端选型与软件百科
│   ├── nodes/ & regions/         # 节点知识支柱与 14 大地区专题
│   ├── performance/ & streaming/ # Dark Observatory 实测归档与 AI/流媒体矩阵
│   ├── protocols/ & routes/      # 传输协议百科与跨境线路技术实验室
│   ├── recommend/ & pricing/     # 消费决策榜单与光速云套餐价格精算
│   ├── reviews/                  # 重点机场独立深度评测（含 10,000+ 字旗舰报告）
│   ├── tools/                    # 节点选择、套餐比较、流量与带宽换算工作台
│   ├── tutorials/ & troubleshooting/ # 客户端教程中心与网络故障诊断手册
│   └── public/                   # 静态资源（_headers、_redirects、.htaccess、robots.txt、WebP 原图）
├── scripts/                      # 自动化校验、构建与 V5.0 发布前门禁脚本
│   ├── data-validation/          # /data/ 与图片资产单源强校验
│   ├── sitemap/                  # 按源码 updatedAt/verifiedAt 生成真实 XML Sitemap
│   ├── pagefind/                 # Pagefind 全站静态索引生成
│   ├── seo-audit/                # 构建产物基础死链与外链核查
│   └── audit-prelaunch-seo.mjs   # V5.0 上线前四重门槛全量自动化验收
└── reports/                      # 审计报告、URL 清单、内容深度与发布门槛进度档案
```

---

## 快速开始与常用脚本

### 环境要求

- **Node.js**：`>= 20.x`（推荐 Node 20 LTS / 22 / 24）
- **包管理器**：`npm`

### 安装与本地开发

```bash
# 1. 安装依赖
npm install

# 2. 启动 VitePress 本地开发服务器
npm run dev

# 3. 执行完整生产构建（数据校验 + SSG 构建 + 动态 Sitemap + Pagefind + SEO 审计）
npm run build

# 4. 运行 V5.0 上线前四重门槛验收
npm run audit:prelaunch

# 5. 本地预览静态构建产物（默认 http://localhost:4173）
npm run preview
```

### NPM 脚本一览

| 命令 | 用途 |
| :--- | :--- |
| `npm run dev` | 启动 `vitepress dev docs` 本地热更新预览 |
| `npm run validate` | 校验 `data/` 单源数据完整性、图片存在性并导出 `docs/seo/keyword-map.csv` |
| `npm run build:vp` | 执行 VitePress 静态站点打包输出至 `docs/.vitepress/dist` |
| `npm run sitemap` | 基于页面真实 `updatedAt` / `verifiedAt` 生成 `sitemap.xml` |
| `npm run pagefind` | 为静态产物生成 Pagefind 全站中文检索索引 |
| `npm run audit` | 校验唯一 Title/Description、Canonical、内链、图片与推广 `rel` 属性 |
| `npm run audit:prelaunch` | 执行全站 SEO/GEO/AEO/内链/正文厚度/部署文件四重发布门槛检测 |
| `npm run build` | 一键串联 `validate → build:vp → sitemap → pagefind → audit` |

---

## Cloudflare Pages 部署说明

仓库已内置 [docs/public/_headers](docs/public/_headers) 与 [docs/public/_redirects](docs/public/_redirects)（同时保留 Apache [docs/public/.htaccess](docs/public/.htaccess)），可在 Cloudflare Pages 中零改造接入 Git 自动构建部署：

- **构建命令（Build command）**：`npm run build`
- **构建输出目录（Build output directory）**：`docs/.vitepress/dist`
- **Node.js 环境变量**：`NODE_VERSION=20`（或更高版本）
- **可选站长验证环境变量**（在 Cloudflare Pages → Settings → Environment variables 中按需配置，未配置时不输出空占位标签）：
  - `SITE_VERIFY_GOOGLE` — Google Search Console 验证码
  - `SITE_VERIFY_BING` — Bing Webmaster Tools (`msvalidate.01`) 验证码
  - `SITE_VERIFY_BAIDU` — 百度搜索资源平台验证码
  - `SITE_VERIFY_SHENMA` — 神马站长平台验证码（以官方控制台实际提供字段为准）

> **注意**：请绑定正式主域 `jiediantuijian.biz` 与 `www.jiediantuijian.biz`，并在 SSL/TLS 中启用 **Full (strict)** 与 **Always Use HTTPS**。详细公网核查与四大搜索平台提交步骤见 [`reports/search-platform-setup.md`](reports/search-platform-setup.md)。

---

## 编辑透明与免责声明

1. **商业推广披露**：本站部分指向外部服务商的跳转链接包含推广参数，全部标注 `rel="nofollow sponsored noopener"`。商业展示顺位与客观测速、协议支持及异常样本保留完全独立。
2. **技术合规边界**：本站内容仅面向网络工程原理科普、科研文献检索、开发运维与个人设备软件配置学习，不直接提供任何代理服务器节点或账号服务。使用相关技术与软件时，请严格遵守所在地法律法规及对应平台服务条款。

---

<div align="center">
  <sub>© 2026 NODE ATLAS｜节点推荐 (<a href="https://jiediantuijian.biz">jiediantuijian.biz</a>) · Built with VitePress &amp; Vue 3</sub>
</div>
