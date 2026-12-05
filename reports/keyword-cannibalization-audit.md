# 关键词归属与内容内耗（Cannibalization）治理审计报告

- **审计脚本**：`node scripts/audit-site-content-links.mjs` & `node scripts/seo-audit/audit-dist.mjs`
- **审计对象**：全站 142 个正式 HTML 页面及 192 个核心关键词映射。

## 1. 确定性重复与规范化检查

| 检查项 | 实测冲突数 | 处理状态 |
| --- | ---: | --- |
| 重复 `<title>` | 0 | 通过 |
| 重复 `<h1>` | 0 | 通过 |
| Canonical 与规范 URL 不一致 | 0 | 通过 |
| 品牌实体 vs 品牌评测 vs 商业详情职责重叠 | 0（已分离边界） | 通过 |

## 2. 多级内容职责边界核验

- **一级专题（Pillar Page）**：`/nodes/`、`/recommend/`、`/routes/`、`/regions/`、`/brands/`、`/performance/`、`/clients/`、`/tutorials/`、`/troubleshooting/` 承接全局核心大词与总览决策，9 个适用页均已通过 `>= 10,000` 有效汉字检验。
- **二级专题（Topic Hub）**：73 个细分场景、技术、地区、客户端与故障主题中心，其中 6 个 S 级核心主题已完成万字级升级，其余 67 个已登记于 [secondary-upgrade-progress.json](file:///c:/Users/Pro%20User/Desktop/jiediantuijian.biz/reports/secondary-upgrade-progress.json)。
- **品牌实体 / 深度评测 / 横向对比 / 商业详情**：
  - 33 家品牌实体档案（`/brands/<slug>`）聚焦客观资料、套餐表与快照归档。
  - 主推品牌深度评测（`/reviews/guangsuyun`，10,004 汉字）与旗舰横向对比（`/reviews/guangsuyun-vs-competitors`，10,008 汉字）承担深度研究与选型决策。
  - 套餐交易详情（`/pricing/guangsuyun-plans`）按第 21 节豁免重复扩写，专注价格拆解与转化入口。
