# LiveKit Cloud 免费额度指南（Build Plan）

> **中文** | [English](../../en/providers/livekit.md)

[LiveKit](https://livekit.io/) 是开源实时音视频（WebRTC）与**实时语音/视频 AI Agent** 基础设施。其托管服务 **LiveKit Cloud** 的免费 **Build 计划**免绑信用卡，直接附带 WebRTC 通话分钟数、AI Agent 运行时长与推理抵扣金。

> **说明**
> - 官方定价与文档：[LiveKit Cloud Pricing](https://livekit.io/pricing) · [官方开发者文档](https://docs.livekit.io/)
> - Build 计划采用**硬限额保护**（超额后拒绝新请求而不自动扣费），同时也支持完整开源自托管。

---

## 1. Build 免费计划额度明细（每月刷新）

| 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **WebRTC 参与者时长** | 每月 **5,000 分钟** | [定价对比](https://livekit.io/pricing) |
| **AI Agent 会话时长** | 每月 **1,000 分钟**（语音/多模态 AI Agent） | [Agents 文档](https://docs.livekit.io/agents/) |
| **并发连接数与流量** | 最高 **100 个并发连接**；每月 **50 GB** 数据传输 | [定价对比](https://livekit.io/pricing) |
| **录制与推理抵扣金** | 每月 **1,000 分钟**云端录制 + **$2.50** LiveKit Inference 抵扣金（STT/LLM/TTS） | [定价对比](https://livekit.io/pricing) |

---

## 2. 使用注意事项

1. **实时语音 AI Agent 首选**：LiveKit Agents 框架天然解决打断检测（VAD）、低延迟流式音频与回声消除问题，配合每月 1,000 分钟免费 Agent 时长非常适合构建实时语音助手原型。
2. **无缝自托管**：LiveKit 核心服务器完全开源（Apache 2.0），成长后可迁移至自有服务器部署。
