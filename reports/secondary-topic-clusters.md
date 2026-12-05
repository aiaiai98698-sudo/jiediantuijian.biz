# 二级专题三级内容集群规划（S / A 级核心示范矩阵）

本文件记录核心二级专题（Topic Hub）向三级长尾文章集群（Long-tail Content）延伸的规划边界，防止二级与三级内容出现关键词内耗。

## 1. `/recommend/rankings`（机场排行榜与综合评测体系）
- **集群 A（横向评估方法）**：晚高峰 20:00–23:00 跨网测速口径、为什么商业推广位与客观榜分开、如何看穿裁剪测速图。
- **集群 B（品牌横向对标）**：[光速云 vs 同价位竞品横向对比](/reviews/guangsuyun-vs-competitors)、[光速云深度评测](/reviews/guangsuyun)、[暮光加速深度评测](/reviews/twilight)、[飞猫云深度评测](/reviews/flycat)。

## 2. `/recommend/stable`（稳定机场选购与专线冗余指南）
- **集群 A（稳定性技术判据）**：三网 BGP 入口对晚高峰丢包的影响、IEPL/IPLC 过境抗干扰原理、为什么需要“主力 + 永久按量冷备”。
- **集群 B（运维透明度排查）**：工单响应与公告透明度核查、域名防失联机制、老牌运营时间核实。

## 3. `/recommend/ai-tools` & `/streaming/ai-availability`（AI 工具与解锁专题）
- **集群 A（平台地区与风控）**：ChatGPT / Claude / Gemini 地区限制差异（为何香港 OpenAI 仅限 APP）、Cloudflare Turnstile 降智成因。
- **集群 B（规则分流落地方案）**：Clash 本地 Merge 覆写锁定新加坡/日本出口、避免多区横跳封号习惯。

## 4. `/routes/iepl` & `/routes/iepl-vs-iplc`（专线技术专题）
- **集群 A（物理链路拆解）**：IEPL（以太网专线）与 IPLC（电路专线）协议层与底层架构差异、端到端不过公网防 QoS 机制。
- **集群 B（真假专线甄别）**：如何从晚高峰三网 RTT 与 24 小时丢包曲线反推是否真专线。

## 5. `/nodes/what-is-node` & `/nodes/selection-guide`（节点基础与选择专题）
- **集群 A（概念与指标）**：入口 IP vs 落地 IP、节点倍率（0.5x/1x/2x/5x）扣费原理、TCPing 与 HTTPing 延迟误区。
- **集群 B（场景匹配）**：科研/办公/4K 观影/游戏联机的地区与协议选型矩阵。
