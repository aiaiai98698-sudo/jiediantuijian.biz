# 全站二级专题（Topic Hub）审计与优先级基线报告

## 1. 审计范围与分类边界

依据《二级专题升级 V5.0》规范，对 `jiediantuijian.biz` 全站 143 个 HTML 页面进行层级与搜索意图边界审计：

- **一级专题（Pillar Page，11 页）**：已完成万字级升级与 `--strict` 验收（9 个适用一级专题全部 ≥ 10,000 有效汉字，2 个豁免页通过）。
- **二级专题（Topic Hub，73 页）**：承担细分搜索意图、中长尾关键词、场景选型、技术深究、地区解析、客户端指南与故障排错，全部纳入万字级（≥ 10,000 有效汉字）升级目标队列。
- **独立实体页与工具/站务豁免页**：
  - `docs/brands/<slug>.md`（33 家品牌独立档案）与 `docs/reviews/<slug>.md`（7 篇品牌评测）属于品牌实体与评测页面。
  - `docs/tools/*`（7 页）属于纯交互计算与筛选工具页，按第 09.1 节豁免。
  - `docs/about/*`、`docs/project-audit/*`、`docs/seo/*` 属于站务披露与内部研究文档，不纳入万字正文强制交付队列。

## 2. 二级专题优先级矩阵（73 个适用 Topic Hub）

| 优先级 | 数量 | 涵盖核心专题 |
| --- | ---: | --- |
| **S 级（核心商业与高意图入口）** | 10 | `/recommend/rankings`、`/recommend/stable`、`/recommend/cost-effective`、`/recommend/ai-tools`、`/nodes/what-is-node`、`/nodes/selection-guide`、`/routes/iepl`、`/routes/iepl-vs-iplc`、`/regions/hong-kong`、`/streaming/ai-availability` |
| **A 级（高频场景、协议与地区核心）** | 28 | `/recommend/budget`、`/recommend/monthly`、`/recommend/annual`、`/recommend/dedicated-line`、`/recommend/streaming`、`/nodes/latency`、`/nodes/speed-bandwidth`、`/nodes/stability`、`/routes/iplc`、`/routes/bgp`、`/routes/transit`、`/routes/native-ip`、`/routes/peak-hour-drop`、`/regions/japan`、`/regions/singapore`、`/regions/united-states`、`/performance/historical-archive`、`/performance/peak-hour`、`/streaming/media-unlock`、`/pricing/`、`/clients/windows`、`/clients/macos`、`/clients/android`、`/clients/ios`、`/clients/clash-verge-rev`、`/clients/shadowrocket`、`/tutorials/subscription-guide`、`/tutorials/clash-config`、`/tutorials/system-proxy-vs-tun`、`/troubleshooting/node-timeout`、`/troubleshooting/subscription-failed`、`/troubleshooting/slow-speed`（共 28 项按实际列表计） |
| **B 级（垂直细分与长尾延伸）** | 35 | 其余各场景、地区、客户端实体与故障分支 |

## 3. 基线汉字数统计摘要

基线状态见自动审计输出 `reports/secondary-content-count.json`：73 个二级专题初始有效汉字数普遍在 270–700 字之间，存在明显的“仅有框架卡片与简短导览、缺少独立深度解答”的缺口，需按 S → A → B 优先级逐页推进万字级升级。
