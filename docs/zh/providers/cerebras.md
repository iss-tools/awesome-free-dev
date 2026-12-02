# Cerebras 免费额度指南（Free Inference Tier）

> **中文** | [English](../../en/providers/cerebras.md)

[Cerebras](https://www.cerebras.ai/) 凭借自研晶圆级芯片（Wafer-Scale Engine），提供高达每秒数千 Token 的超高速大模型推理 API（兼容 OpenAI SDK），其开发者免费层每天赠送 **100 万 Token**，非常适合对响应速度要求极高的 AI Agent、实时补全与个人工具。

> **说明**
> - 官方入口与文档：[Cerebras Cloud](https://cloud.cerebras.ai/) · [定价总览](https://www.cerebras.ai/pricing) · [官方推理文档](https://inference-docs.cerebras.ai/)
> - **无需绑定信用卡**即可领取免费 API Key，额度每 24 小时自动刷新，超额限流不扣费。

---

## 1. Free 层额度明细

| 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **每日 Token 额度（TPD）** | **1,000,000 Tokens/天**（每 24 小时自动刷新） | [速率限制文档](https://inference-docs.cerebras.ai/support/rate-limits) |
| **每分钟限速（RPM / TPM）** | 典型限速约 **30 次请求/分钟**、**60,000 – 150,000 Tokens/分钟**（随具体模型动态调整） | [速率限制文档](https://inference-docs.cerebras.ai/support/rate-limits) |
| **支持模型** | 主流开源大模型（如 Llama / Qwen / GPT-OSS 等，以官网支持列表为准） | [支持模型列表](https://inference-docs.cerebras.ai/models/overview) |
| **上下文窗口限制** | 免费层部分模型单次请求上下文窗口可能受限（如 8,192 Tokens 起，付费层解锁完整上下文） | [模型文档](https://inference-docs.cerebras.ai/models/overview) |

---

## 2. 使用注意事项

1. **与 Groq 搭配使用**：Cerebras（100 万 Tokens/天，高 TPM）与 [Groq](./groq.md) 均为超低延迟开源模型推理服务，两者均兼容 OpenAI SDK 格式（`https://api.cerebras.ai/v1`），互为极佳备选。
2. **关注实时配额与上下文**：具体可用模型与窗口上限更新较快，接入前建议核对 [Cerebras Inference Models](https://inference-docs.cerebras.ai/models/overview) 与控制台配额页。
