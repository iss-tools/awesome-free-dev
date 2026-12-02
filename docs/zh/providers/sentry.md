# Sentry 免费额度指南（Developer Plan）

> **中文** | [English](../../en/providers/sentry.md)

[Sentry](https://sentry.io/) 是开发者最常用的开源应用监控与错误追踪平台，覆盖前端、后端与移动端，提供异常堆栈还原（Source Maps）、性能追踪（Tracing）、日志收集与用户会话回放（Session Replay）。

> **说明**
> - 官方定价与文档：[Sentry Pricing](https://sentry.io/pricing/) · [配额管理文档](https://docs.sentry.io/pricing/quotas/)
> - **Developer 计划（$0/月）** 无需绑卡，专为独立开发者与个人项目设计。

---

## 1. Developer 计划额度明细

| 服务 / 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **团队席位（Users）** | 仅限 **1 名用户**（如需多人协作必须升级至 Team 计划） | [定价](https://sentry.io/pricing/) |
| **[错误监控（Errors）](https://docs.sentry.io/product/issues/)** | **5,000 条错误事件/月** | [定价](https://sentry.io/pricing/) |
| **[性能追踪（Tracing / Spans）](https://docs.sentry.io/product/insights/)** | **500 万个 Spans/月** | [定价](https://sentry.io/pricing/) |
| **[日志（Logs）](https://docs.sentry.io/product/explore/logs/)** | **5 GB/月** | [定价](https://sentry.io/pricing/) |
| **[会话回放（Session Replay）](https://docs.sentry.io/product/explore/session-replay/)** | **50 次回放/月** | [Session Replay 文档](https://docs.sentry.io/product/explore/session-replay/) |
| **[定时与在线监控（Monitors）](https://docs.sentry.io/product/crons/)** | **1 个** Cron 定时任务监控 + **1 个** Uptime 存活监控 | [Crons 文档](https://docs.sentry.io/product/crons/) |
| **数据保留期** | **30 天**历史数据查询窗口 | [定价](https://sentry.io/pricing/) |

---

## 2. 使用注意事项

1. **严格单人使用**：Developer 计划仅限 1 个账号登录控制台；一旦邀请第 2 位成员，需要升级至 Team 计划（$26/月起）。
2. **合理设置采样率**：生产环境中建议调低 `tracesSampleRate`（例如 `0.1`）与 `replaysSessionSampleRate`（仅开启 `replaysOnErrorSampleRate: 1.0`），避免月初就耗尽 50 次会话回放或 Spans 额度。
3. **支持自托管（Self-Hosted）**：如果团队需要无限成员或更高额度，Sentry 也提供官方 [Self-Hosted 开源部署方案](https://develop.sentry.dev/self-hosted/)。
