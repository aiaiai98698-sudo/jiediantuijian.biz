# Cannibalization Audit｜关键词内耗审计

为防止多页面竞争同一核心词，严格划定以下边界：

1. **`节点推荐` vs `机场推荐`**：`/nodes/` 主攻知识型与选型方法论词（节点推荐、节点怎么选）；`/recommend/` 主攻消费场景词（机场推荐、稳定机场、性价比机场）。
2. **`/brands/<slug>` vs `/reviews/<slug>`**：`/brands/<slug>` 承接品牌档案、官网入口、套餐价目表与参数查询；`/reviews/<slug>` 承接深度评测、多网实测剖析与横向对比决策（如 `光速云评测` 主指 `/reviews/guangsuyun`，`光速云套餐价格` 主指 `/pricing/guangsuyun-plans`）。
3. **`/clients/<os>` vs `/clients/<app>`**：平台页承接系统维度合集词（Windows 机场客户端、iOS 代理客户端）；独立实体页承接具体软件词（Clash Verge Rev、Shadowrocket、v2rayN）。
4. **`/tools/brand-filter` vs `/brands/`**：主索引排名权重集中于 `/brands/`，`/tools/brand-filter` 作为工具工作台入口指向同一品牌库组件。
