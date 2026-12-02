# Convex 免费额度指南（Free Plan）

> **中文** | [English](../../en/providers/convex.md)

[Convex](https://www.convex.dev/) 是新一代 **TypeScript 原生实时响应式后端与数据库平台**，将数据库、云函数、实时订阅、定时任务（Cron）、文件存储与向量检索合为一体，前端数据变更自动实时推送刷新，开发体验极佳。

> **说明**
> - 官方定价与文档：[Convex Pricing](https://www.convex.dev/pricing) · [官方限额文档](https://docs.convex.dev/production/state/limits)
> - 无需绑定信用卡，Free 计划采用硬限额保护（超额限制调用而不自动扣费）。

---

## 1. Free 计划额度明细

| 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **函数调用（Function Calls）** | 每月 **1,000,000 次** | [定价对比](https://www.convex.dev/pricing) |
| **Action 计算时长** | 每月 **20 GB-小时** | [定价对比](https://www.convex.dev/pricing) |
| **数据库存储与带宽** | **0.5 GB** 数据库存储；每月 **1 GB** 数据库带宽（I/O） | [限制文档](https://docs.convex.dev/production/state/limits) |
| **文件存储与带宽** | **1 GB** 文件存储；每月 **1 GB** 文件带宽 | [定价对比](https://www.convex.dev/pricing) |
| **部署与团队成员** | 最多 **40 个**部署环境；最多 **6 名**开发者 | [定价对比](https://www.convex.dev/pricing) |

---

## 2. 使用注意事项

1. **自带实时同步**：Convex 查询默认具备响应式订阅能力，非常适合构建实时协同文档、聊天室、AI 对话应用与多人仪表盘，无需再额外接入 Pusher 或 WebSocket 服务。
2. **注意 1 GB/月 数据库带宽**：由于实时订阅会在关联表更新时自动重新推送结果，高频更新大表时应精准建索引并缩小查询返回字段，避免过早耗尽 1 GB 数据库 I/O 额度。
