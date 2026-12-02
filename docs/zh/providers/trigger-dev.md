# Trigger.dev 免费额度指南（Free Plan）

> **中文** | [English](../../en/providers/trigger-dev.md)

[Trigger.dev](https://trigger.dev/) 是面向 **TypeScript / Python** 的开源持久化后台任务与 AI Agent 工作流执行平台，支持**无超时限制的长任务执行**（可运行数小时甚至数天）、自动断点重试、队列限流与原生 Cron 调度。

> **说明**
> - 官方定价与文档：[Trigger.dev Pricing](https://trigger.dev/pricing) · [官方限额文档](https://trigger.dev/docs/limits)
> - **Free 计划永久免费**且无需绑定信用卡，每月赠送 $5 计算抵扣金，同时支持完整开源自托管。

---

## 1. Free 计划额度明细

| 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **月度免费算力额度** | 每月 **$5 免费 Compute Credits** | [定价页面](https://trigger.dev/pricing) |
| **并发运行数（Concurrency）** | 生产环境 **20 个并发运行**（Staging 10 / Preview 10 / Dev 25） | [限额文档](https://trigger.dev/docs/limits) |
| **任务、定时调度与席位** | **无限任务定义**；最多 **10 个**定时任务（Schedules）；最多 **5 名**团队成员 | [定价页面](https://trigger.dev/pricing) |
| **执行时长与日志保留** | **无单次执行超时上限**（持久化执行）；运行日志保留 **1 天** | [限额文档](https://trigger.dev/docs/limits) |

---

## 2. 使用注意事项

1. **与 Inngest 对比**：[Inngest](./inngest.md) 擅长将事件路由回你自己的 Serverless 端点执行（5 万次执行/月）；Trigger.dev 直接在其云端容器内运行你的长任务代码（无超时、可装 FFmpeg / Playwright / 大依赖），两者对 AI Agent 多步工作流都非常友好。
2. **开源自托管**：如果免费日志保留（1 天）或算力不够用，可将开源版本部署到自己的服务器。
