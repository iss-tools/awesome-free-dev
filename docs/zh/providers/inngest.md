# Inngest 免费额度指南（Free Plan）

> **中文** | [English](../../en/providers/inngest.md)

[Inngest](https://www.inngest.com/) 是面向无服务器（Serverless）应用的事件驱动工作流与后台任务队列平台，无需自建 Redis/RabbitMQ 即可在 Next.js / Vercel / Cloudflare 应用中实现**可靠异步队列、多步骤断点重试、休眠延时与 Cron 定时任务**。

> **说明**
> - 官方定价与文档：[Inngest Pricing](https://www.inngest.com/pricing) · [官方限额文档](https://www.inngest.com/docs/usage-limits/inngest)
> - 无需绑定信用卡，超额后暂停执行而非自动扣费。

---

## 1. Free 计划额度明细

| 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **月度执行次数（Executions）** | **50,000 次/月**（注意：1 次函数触发 + 内部每个 `step.run` 均各计 1 次执行） | [定价](https://www.inngest.com/pricing) |
| **并发步骤数（Concurrency）** | 最多 **5 个**并发步骤 | [限额文档](https://www.inngest.com/docs/usage-limits/inngest) |
| **事件摄取量（Events）** | **500,000 条事件/月**（单条事件上限 256 KiB） | [限额文档](https://www.inngest.com/docs/usage-limits/inngest) |
| **应用与团队席位** | 最多 **5 名用户**、3 个工作区、每工作区 5 个应用（每应用最多 100 个函数） | [限额文档](https://www.inngest.com/docs/usage-limits/inngest) |
| **运行日志与追踪保留** | 保留 **24 小时** | [定价](https://www.inngest.com/pricing) |

---

## 2. 使用注意事项

1. **突破无服务器函数超时限制**：在 Vercel Hobby 等存在单次超时限制的平台上，利用 Inngest 将长任务拆分成多个 `step.run`，每一步可独立执行并自动失败重试。
2. **合理划分 Step 粒度**：因为每个 `step` 都消耗 1 次 Execution 额度，避免在循环中为每条微小记录都包一层 `step.run`，可按批次合并处理以节省月度 5 万次配额。
