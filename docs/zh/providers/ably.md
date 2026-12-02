# Ably 免费额度指南（Free Package）

> **中文** | [English](../../en/providers/ably.md)

[Ably](https://ably.com/) 是面向高可靠实时协作、直播弹幕、实时看板与 AI 流式输出打造的全球边缘 Pub/Sub 实时消息基础设施，原生支持 WebSocket、SSE、MQTT 与消息历史回溯。

> **说明**
> - 官方定价与文档：[Ably Pricing](https://ably.com/pricing) · [官方限额文档](https://ably.com/docs/platform/pricing/limits)
> - Free 套餐永久免费且无需绑定信用卡，适合实时聊天、协同白板与多端状态同步。

---

## 1. Free 套餐额度明细

| 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **月度消息数（Messages）** | 每月 **6,000,000 条消息** | [定价与套餐](https://ably.com/pricing) |
| **月活跃用户（MAU）** | **500 MAU/月** | [限额文档](https://ably.com/docs/platform/pricing/limits) |
| **峰值并发连接（Peak Connections）** | 最高 **200 个**并发连接（超额新连接会被拒绝直至连接数回落） | [限额文档](https://ably.com/docs/platform/pricing/limits) |
| **并发频道数（Peak Channels）** | 最多 **500 个**并发频道 | [限额文档](https://ably.com/docs/platform/pricing/limits) |
| **协议与集成** | 支持 WebSockets、SSE、MQTT、Webhooks 与实时在线状态（Presence） | [Ably 文档](https://ably.com/docs) |

---

## 2. 使用注意事项

1. **超额平滑限流而非扣费**：Free 套餐在达到月度消息或速率阈值后会进行限速/降级保护，不会产生意外账单。
2. **多协议互通优势**：Ably 原生支持 **MQTT 协议**，不仅可用于 Web/App 实时通信，还非常适合物联网（IoT）设备与后端之间的零成本双向消息通道。
