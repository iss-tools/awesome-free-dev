# Pusher 免费额度指南（Sandbox Plan）

> **中文** | [English](../../en/providers/pusher.md)

[Pusher](https://pusher.com/) 是老牌全托管实时通信平台，提供两大独立产品：**Channels**（面向 Web / 移动端的实时 WebSocket 发布订阅、在线状态 Presence 与聊天）与 **Beams**（面向 iOS / Android / Web 的程序化推送通知）。

> **说明**
> - 官方定价与文档：[Channels Pricing](https://pusher.com/channels/pricing/) · [Beams Pricing](https://pusher.com/beams/pricing/) · [官方开发者文档](https://pusher.com/docs/)
> - Sandbox 免费计划无需绑定信用卡，非常适合在 Vercel / Cloudflare 等无状态 Serverless 架构上补齐实时 WebSocket 推送能力。

---

## 1. Sandbox 免费计划额度明细

| 产品 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **[Pusher Channels](https://pusher.com/channels/)**（实时 WebSocket） | 每天 **200,000 条消息**（约 600 万条/月）；最高 **100 个并发连接**；无限频道数（支持 Private / Presence 频道） | [Channels 定价](https://pusher.com/channels/pricing/) |
| **[Pusher Beams](https://pusher.com/beams/)**（移动/Web 推送） | 最多 **1,000 名订阅者（设备/用户）**；不限通知发送次数 | [Beams 定价](https://pusher.com/beams/pricing/) |

---

## 2. 使用注意事项

1. **广播消息乘数计费**：Pusher Channels 会同时统计「API 发布」与「向每个订阅客户端下发」的消息数——例如向 50 个在线用户广播 1 条消息，会计为 **51 条消息**。大群广播场景需留意 20 万条/天上限。
2. **与 Ably / Supabase Realtime 对比**：如果需要更高并发连接数（200 并发）与更丰富的全球多活保障，可对比 [Ably](./ably.md)；如果已在用 Supabase 数据库，也可直接用其内置 200 并发的 [Supabase Realtime](./supabase.md)。
