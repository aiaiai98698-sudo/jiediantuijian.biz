# 全站内部链接质量审计报告

- **审计脚本**：`node scripts/audit-site-content-links.mjs`
- **资产清单**：[site-url-inventory.csv](file:///c:/Users/Pro%20User/Desktop/jiediantuijian.biz/reports/site-url-inventory.csv)（142 页）
- **链接边明细**：[internal-link-edges.csv](file:///c:/Users/Pro%20User/Desktop/jiediantuijian.biz/reports/internal-link-edges.csv)（15,578 条边）

## 1. 链接图统计明细

| 边类型 / 检查项 | 实测数量 | 说明 |
| --- | ---: | --- |
| 全部链接边总数 | 15,578 | 含站内、站外与静态原图引用 |
| 站内 HTML 链接边 | 14,941 | 全部解析至真实可访问规范 URL |
| 静态原图资源链接边 | 63 | 指向 `/images/tests/...` 实测原图，全部存在 |
| 站外链接边 | 574 | 含 117 条推广链接，全部通过 `rel="nofollow sponsored noopener"` 审计 |
| 失效内部链接（404 / 死链） | 0 | 通过 |
| 失效页面锚点（`#fragment`） | 0 | 通过 |

## 2. 结论

全站站内链接与原图资源链接 100% 有效，无死链、无失效锚点、无非规范地址指向错误，商业推广链接属性完整合规。
