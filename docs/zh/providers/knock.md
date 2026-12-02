# Knock 免费额度指南（Free Plan）

> **中文** | [English](../../en/providers/knock.md)

[Knock](https://knock.app/) 是面向 SaaS 产品团队打造的企业级**通知编排与站内信基础设施**，支持多渠道路由（站内信 Feed、邮件、Push、Slack、Webhook）、批处理合并（Batching）、延时防打扰以及细粒度用户偏好控制。

> **说明**
> - 官方定价与文档：[Knock Pricing](https://knock.app/pricing) · [官方开发者文档](https://docs.knock.app/)
> - 无需绑定信用卡即可开通 Free 计划，适合快速为 SaaS 产品搭建专业级通知中心。

---

## 1. Free 计划额度明细

| 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **消息发送量（Messages Sent）** | 每月 **10,000 条消息**（按「通道 × 接收者」计费，例如一次触发向 1 名用户同时发邮件 + 站内信计为 2 条消息） | [定价对比](https://knock.app/pricing) |
| **应用内引导（Guides）** | 每月 **500 名**活跃接收者 | [定价对比](https://knock.app/pricing) |
| **支持渠道** | 完整支持 In-App Feed、Email、Push、SMS、Slack / Teams 与 Webhook | [渠道文档](https://docs.knock.app/integrations/overview) |
| **预制组件与 SDK** | 提供 React / Next.js / iOS / Android 通知流组件与实时 WebSocket 同步 | [In-App UI 文档](https://docs.knock.app/in-app-ui/overview) |

---

## 2. 使用注意事项

1. **免费额度与付费起跳门槛**：Knock 超出 10,000 条/月免费额度不会立刻强行断服，但付费 Starter 套餐起价较高（约 $250/月起）。对于追求低成本平滑升级的个人开发者，建议对比 [Novu](./novu.md) 或直接使用 [Resend](./resend.md) + 自建通知表。
2. **善用 Batching 省条数**：在工作流中开启批处理合并（例如 5 分钟内收到 10 条评论合并发 1 封汇总邮件），可显著节省每月 10,000 条消息额度并提升用户体验。
