# Source Inventory｜原始资料清单与归档审计

核实日期：2026-12-04  
审计范围：NODE ATLAS（`jiediantuijian.biz`）项目初始化阶段的全部可用文本、压缩包与实测图片资料。

---

## 一、核心文本资料（`c:\Users\Pro User\Desktop\机场品牌信息\`）

| 序号 | 文件名 | 大小 | 用途与定位 | 数据状态 |
|---|---|---:|---|---|
| 1 | `推广机场品牌清单.txt` | 66,714 bytes | 33 家机场品牌档案总库（含商业展示顺序、套餐表、历史测速、AI/流媒体记录、推广链接、复核备注） | `User Provided` / 部分 `Historical` |
| 2 | `主推光速云品牌信息.txt` | 4,837 bytes | 第一主推「光速云」核心简介、4 档重点套餐详情、优惠码 `AMM` 与注册入口 | `Vendor Data` / `User Provided` |
| 3 | `第三方代理客户端.txt` | 5,863 bytes | V7.0 第三方代理客户端全平台清单（Windows / Android / iOS / macOS / Linux / OpenWrt）与维护风险备注 | `Verified`（项目存在性需结合仓库持续核查） |
| 4 | `机场品牌图表样式.txt` | 9,133 bytes | Dark Network Observatory 测速图、AI/流媒体矩阵与拓扑图视觉规范（明确旧版模拟数字仅作参考） | `Verified`（设计规范） |
| 5 | `内容矩阵.txt` | 5,549 bytes | 品牌库内容矩阵、SEO/GEO 表达规范、内部链接与 QA 验收框架（原针对 Astro，已迁移至 VitePress 工程实现） | `Verified`（内容策划规范） |

---

## 二、测速实测资料包（`机场测速实测资料包_2026-08-11_发布整理版_V2.zip`）

- 压缩包 SHA-256（来自包内 `README_16个机场测速实测资料_最新版.txt` 记载原始包）：`22BBBCDF4AE9F2D82DADAD9EFCBB55DBFEE6681720B0032EB31BB92C66F0D9D4`
- 包内文本说明：`README_16个机场测速实测资料_最新版.txt`、`speedtest-manifest.json`
- 包内实测截图：**共 19 张图片**，已全部原图无裁剪归档至 `docs/public/images/tests/batch-2026-08-11/`：
  - Manifest 正式登记 16 张（1122×1402 PNG）：SOGO云、U1S1、二猫云、飞猫云、光年梯、光速云、极连云、可信云、快狸、灵猫网络、全球云、速界、唯兔云、星岛梦、一翻云、宇宙云。
  - Manifest 未登记但压缩包实际包含的 3 张图：`breezenet-2026-08-11-unlisted.png`（`微风-节点测速实测.png`）、`wuyou-link-unlisted-1.jpg`（`无忧链接.jpg`）、`wuyou-link-unlisted-2.jpg`（`无忧链接2.jpg`）。

---

## 三、光速云多运营商实测图（`c:\Users\Pro User\Desktop\光速云测试图解锁图\`）

共 5 张 JPG 截图，已原图归档至 `docs/public/images/tests/guangsuyun-2026-08-19/`：

| 归档文件名 | 原始文件名 | 截图显示测试端与网络 | 概要与协议 |
|---|---|---|---|
| `gsy-changsha-ct-2gbps.jpg` | `photo_2026-08-19_12-13-01.jpg` | MiaoKo `*.dev-7385` / 喵速 `SC-2.3.1 (A-长沙电信@2Gbps)` / 6线程 | 62/62 节点，Shadowsocks，平均速度降序 + 5 项流媒体/AI |
| `gsy-guangxi-cmcc-2gbps.jpg` | `photo_2026-08-19_12-13-50.jpg` | MiaoKo `*.dev-5782` / 喵速 `SC-2.3.1 (A-广西移动@2Gbps)` / 6线程 | 62/62 节点，Shadowsocks，平均速度降序 + 5 项流媒体/AI |
| `gsy-hebei-cu-2gbps.jpg` | `photo_2026-08-19_12-13-58.jpg` | MiaoKo `*.dev-2003` / 喵速 `SC-2.3.1 (河北联通@2Gbps)` / 6线程 | 62/62 节点，Shadowsocks，平均速度降序 + 5 项流媒体/AI |
| `gsy-zhuhai-cu-9gbps-unlock.jpg` | `photo_2026-08-19_12-18-40.jpg` | MiaoKo `^*^.com-1937` / 喵速 `4.7.0 ([A14-1] 珠海联通 9Gbps单线程)` | 70/70 节点，VLESS + AnyTLS，基础流媒体 + OpenAI + Steam |
| `gsy-zhuhai-cu-9gbps-speed.jpg` | `photo_2026-08-19_12-20-10.jpg` | MiaoKo `^.com-5975` / 喵速 `4.7.0 ([A14-1] 珠海联通 9Gbps单线程)` | 60/70 节点测速列表，VLESS，含 1 个美国02 仅 1.60KB 异常样本 |

---

## 四、明确排除的无关/敏感文件

- `光速云内部资料.docx`：包含外部站点后台凭据与无关内部账户信息，**严格排除**，禁止读取其私密字段入库或进入任何公开文档。
- `机场名字.docx`：仅为百机场泛用标题词库，缺乏套餐/线路/实测事实依据，不作为品牌事实数据库来源，仅作 SEO 行业词参考。
