# 一级专题页汉字正文审计报告

- **审计脚本**：`node scripts/audit-pillar-content.mjs --strict`
- **统计口径**：抽取渲染后 HTML 中 `<div data-pillar-body>` 至 `<span data-pillar-end></span>` 之间的纯正文，剔除 `<table>`、`<pre>`、`<code>`、`<svg>`、`<button>`、`<nav>`、`<h1>`、推荐/观测卡片及重复段落后统计 `\p{Script=Han}` 汉字数。
- **审计结果**：9 个适用一级专题页全部 ≥ 10,000 有效汉字，重复行数为 0，2 个第 07.1 节豁免页均通过，总计 11/11 通过。

| 页面 URL | 优先级 | 豁免状态 | 有效汉字数 | 目标下限 | 重复行 | 判定 |
| --- | --- | --- | ---: | ---: | ---: | --- |
| `/nodes/` | S | 否 | 10,260 | 10,000 | 0 | PASS |
| `/recommend/` | S | 否 | 10,014 | 10,000 | 0 | PASS |
| `/routes/` | S | 否 | 10,017 | 10,000 | 0 | PASS |
| `/regions/` | A | 否 | 10,007 | 10,000 | 0 | PASS |
| `/brands/` | A | 否 | 10,317 | 10,000 | 0 | PASS |
| `/performance/` | A | 否 | 10,068 | 10,000 | 0 | PASS |
| `/clients/` | A | 否 | 10,058 | 10,000 | 0 | PASS |
| `/tutorials/` | B | 否 | 10,057 | 10,000 | 0 | PASS |
| `/troubleshooting/` | B | 否 | 10,017 | 10,000 | 0 | PASS |
| `/tools/` | C | 是（纯交互工具工作台目录） | 284 | 0 | 0 | PASS (豁免) |
| `/about/` | C | 是（站务与披露说明页） | 504 | 0 | 0 | PASS (豁免) |
