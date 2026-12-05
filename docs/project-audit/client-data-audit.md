# Client Data Audit｜第三方代理客户端数据核查报告

核实日期：2026-12-04  
参考基线：`第三方代理客户端.txt`（V7.0）

---

## 一、核查重点与风险提示
1. **跨平台单实体模型**：同一客户端（如 `Clash Verge Rev`、`FlClash`、`v2rayN`、`Hiddify`、`Karing`、`Clash Mi`）在不同操作系统平台共享唯一 `clientId`，不制造重复档案。
2. **风险与维护状态必须显式标注**：
   - **Mihomo Party / Clash Party**：文档提示应单独关注项目维护状态，不宜未经核实就标为持续更新的首选客户端。
   - **NekoBox for Android**：官方项目曾提示维护资源有限，且明确警告不要安装 Google Play 上已被第三方控制的同名版本，必须从 GitHub 官方发布渠道核实安装。
   - **Clash for Windows**：已停止维护的历史概念词仅用于搜索意图承接与迁移指引（引导用户转向 Clash Verge Rev / FlClash）。
   - **OpenWrt 客户端**：`Nikki` 明确要求 OpenWrt 24.10 及以上版本；`OpenClash`、`PassWall2`、`HomeProxy` 需检查防火墙（nftables/fw4 vs iptables）与 CPU 架构（x86_64 / arm64 / mips）。
   - **iOS 付费与地区差异**：`Shadowrocket`、`Stash`、`Quantumult X`、`Surge 5` 在美区等 App Store 属付费或含内购应用，严禁将其标为免费工具，并需提醒用户准备非国区 Apple ID 与注意仿冒应用。

## 二、核心覆盖清单（共 22 个统一客户端实体）
- **Desktop / Cross-platform**：Clash Verge Rev、v2rayN、FlClash、Clash Nyanpasu、Hiddify、Karing、Clash Mi、Mihomo Party、sing-box (SFA/SFI/SFM/Desktop)、v2rayA
- **Android 专有**：v2rayNG、Clash Meta for Android、NekoBox for Android
- **iOS / macOS 专有**：Shadowrocket、Stash、Quantumult X、Surge 5 / Surge Mac、Streisand、Potatso、OneClick
- **OpenWrt / Router**：OpenClash、PassWall2、Nikki、HomeProxy
