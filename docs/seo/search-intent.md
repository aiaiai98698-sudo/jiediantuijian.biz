# Search Intent｜搜索意图分层矩阵

| 搜索意图 | 用户特征 | 内容结构策略 (Answer-First) | 代表页面 |
|---|---|---|---|
| **Informational** | 查概念、排查故障、看协议或客户端教程 | 首段直接给出明确结论与原因树，辅以结构化对照表与可执行步骤 | `/nodes/latency`、`/routes/iepl-vs-iplc`、`/troubleshooting/node-timeout` |
| **Commercial** | 比较不同机场、查看实测数据、找适合 AI/Clash 的推荐 | 严格区分商业展示顺位与客观测速证据，嵌入可交互比较器 | `/recommend/`、`/reviews/guangsuyun`、`/streaming/ai-availability` |
| **Transactional** | 查询特定品牌套餐价目、优惠码与注册入口 | 单源呈现实际付款金额、周期限制、优惠码及透明推广披露 | `/pricing/guangsuyun-plans`、`/brands/<slug>` |
| **Navigational** | 直达全库筛选或特定工具工作台 | 提供即时搜索、多维筛选与无结果重置状态 | `/brands/`、`/clients/`、`/tools/` |
