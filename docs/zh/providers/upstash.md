# Upstash 免费额度指南（Serverless Redis / QStash / Vector）

> **中文** | [English](../../en/providers/upstash.md)

[Upstash](https://upstash.com/) 是专为无服务器（Serverless）与边缘计算环境设计的云数据平台，核心特点是**原生支持 HTTP/REST API**，非常适合在 Cloudflare Workers、Vercel Functions 等无长连接环境中使用 Redis 缓存、限流、消息队列与向量检索。

> **说明**
> - 官方定价与文档：[Upstash Pricing](https://upstash.com/pricing) · [官方文档首页](https://upstash.com/docs/introduction)
> - 无需绑定信用卡即可开通免费套餐，超额不会产生意外费用。

---

## 1. 各产品免费额度明细

| 服务 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **[Upstash Redis](https://upstash.com/docs/redis/overall/getstarted)** | 每账号 **1 个**免费数据库；每月 **500,000 次命令（Commands）**；最大存储 **256 MB**；每月 **10 GB** 带宽；同时支持标准 Redis TCP 与 REST API | [Redis 定价](https://upstash.com/pricing/redis) · [限制](https://upstash.com/docs/redis/overall/pricing) |
| **[Upstash QStash](https://upstash.com/docs/qstash/overall/getstarted)**（HTTP 消息队列 & 定时任务） | 每天 **500 条消息**（支持延迟消息、自动重试、Cron 定时触发，完美补充 Vercel Hobby 的 Cron 限制） | [QStash 定价](https://upstash.com/pricing/qstash) · [文档](https://upstash.com/docs/qstash/overall/pricing) |
| **[Upstash Vector](https://upstash.com/docs/vector/overall/getstarted)**（Serverless 向量库） | 每天 **10,000 次查询与更新**；支持小规模免费向量索引与内置 Embedding 模型 | [Vector 定价](https://upstash.com/pricing/vector) · [文档](https://upstash.com/docs/vector/overall/pricing) |
| **[Upstash Workflow](https://upstash.com/docs/workflow/getstarted)** | 基于 QStash 的持久化工作流引擎，共享 QStash 免费消息额度 | [Workflow 文档](https://upstash.com/docs/workflow/getstarted) |

---

## 2. 使用注意事项

1. **边缘限流神器**：Upstash 官方维护了 [`@upstash/ratelimit`](https://upstash.com/docs/redis/sdks/ratelimit-ts/overview) SDK，配合免费 Redis 非常适合给 Next.js API 或 AI 接口加防刷限流。
2. **闲置数据清理**：免费版 Redis 数据库如果连续较长时间（通常为 14 天）无任何读写活动，可能会被归档或删除（官方会提前发邮件通知），长期运行项目建议配置定时心跳或升级按量付费。
3. **按量付费门槛低**：升级 Pay-as-you-go 后无最低月费，可设置每月消费上限（Budget Cap）防止账单失控。
