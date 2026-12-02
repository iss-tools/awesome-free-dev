# OpenRouter 免费额度指南（`:free` 模型层）

> **中文** | [English](../../en/providers/openrouter.md)

[OpenRouter](https://openrouter.ai/) 是全球主流的统一大模型 API 聚合网关（完全兼容 OpenAI SDK），通过一个 API Key 即可调用数百家上游供应商的模型，并长期提供一批带 `:free` 后缀的免费开源与实验模型。

> **说明**
> - 官方模型列表与文档：[免费模型列表](https://openrouter.ai/models?max_price=0) · [速率限制官方文档](https://openrouter.ai/docs/api-reference/limits)
> - 无需绑定信用卡即可注册使用 `:free` 模型，每日配额于 **UTC 00:00** 重置。

---

## 1. `:free` 模型免费调用额度

| 账号状态 | 每分钟限速（RPM） | 每日请求上限（RPD） | 说明 | 官方文档 |
| :--- | :--- | :--- | :--- | :--- |
| **纯免费账号**（累计充值 < $10） | **20 次/分钟** | **50 次/天** | 免绑卡直接调用；失败请求通常不计入每日限额 | [速率限制文档](https://openrouter.ai/docs/api-reference/limits) |
| **解锁高配额账号**（历史累计充值 ≥ $10） | **20 次/分钟** | **1,000 次/天** | $10 为一次性累计充值门槛，调用 `:free` 模型不会扣除余额 | [速率限制文档](https://openrouter.ai/docs/api-reference/limits) |
| **Token 限制** | 平台侧主要按请求数限制 | 不额外设平台总 Token 日限 | 具体单次上下文与最大输出受对应上游模型自身规格限制 | [免费模型广场](https://openrouter.ai/models?max_price=0) |

---

## 2. 使用注意事项

1. **隐私开关与数据日志**：部分上游免费推理提供商要求用户在 OpenRouter 后台 `Settings -> Privacy` 中开启允许提示词用于改进/记录，才可路由到对应免费节点；请勿向 `:free` 模型发送敏感隐私或商业机密数据。
2. **上游波动与降级路由**：免费模型在高峰期可能出现上游拥堵或偶发 `429`，建议在请求中配置 `models` 备选列表（Model Fallbacks）或配合 [Groq](./groq.md)、[Cerebras](./cerebras.md) 做多源容灾。
3. **OpenAI SDK 零改动接入**：将 `baseURL` 设为 `https://openrouter.ai/api/v1`，模型 ID 选用末尾带 `:free` 的名称即可。
