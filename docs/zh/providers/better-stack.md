# Better Stack 免费额度指南（Free Plan）

> **中文** | [English](../../en/providers/better-stack.md)

[Better Stack](https://betterstack.com/) 整合了**网站存活监控（Uptime）、对外状态页（Status Page）、日志管理、分布式链路追踪与错误追踪**，以高颜值 UI 和慷慨的免费层深受独立开发者欢迎。

> **说明**
> - 官方定价与文档：[Better Stack Pricing](https://betterstack.com/pricing) · [官方帮助文档](https://betterstack.com/docs/)
> - 无需绑定信用卡即可使用基础监控与日志功能。

---

## 1. Free 计划额度明细

| 模块 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **[Uptime 存活监控](https://betterstack.com/uptime)** | **10 个**监控点（HTTP/Ping/心跳）；每 **3 分钟**检测一次；支持邮件与 Slack 告警 | [Uptime 定价](https://betterstack.com/pricing) |
| **公开状态页（Status Page）** | **1 个**公开状态页（含 Better Stack 品牌标识） | [状态页文档](https://betterstack.com/docs/uptime/getting-started-with-status-pages/) |
| **[Logs 日志管理](https://betterstack.com/logs)** | 每月 **3 GB** 日志摄取，保留 **3 天** | [Logs 文档](https://betterstack.com/docs/logs/) |
| **Traces / Errors / Replays** | 每月 **3 GB** 链路追踪（保留 3 天）；**100,000 条**异常追踪；**5,000 次**会话回放 | [定价对比](https://betterstack.com/pricing) |

---

## 2. 使用注意事项

1. **轻量站点的理想状态页**：对个人 SaaS 与开源项目而言，10 个监控点 + 1 个对外状态页 + 邮件/Slack 告警已足够覆盖核心 API、前端站点与数据库存活探活。
2. **日志保留期较短**：免费版日志仅保留 3 天；如果需要 14 天保留期与更大 50 GB/月 日志量，可对比使用 [Grafana Cloud](./grafana-cloud.md)。
