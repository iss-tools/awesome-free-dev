# Groq 免费额度指南（Free API Tier）

> **中文** | [English](../../en/providers/groq.md)

[Groq](https://groq.com/) 依托自研 LPU（Language Processing Unit）推理芯片，提供业内极低延迟、超高生成速度的开源大模型 API（兼容 OpenAI SDK 格式），包括 Llama、Qwen、GPT-OSS 开源系列以及超高速 Whisper 语音转文字。

> **说明**
> - 官方控制台与文档：[GroqCloud Console](https://console.groq.com/) · [定价总览](https://groq.com/pricing) · [速率限制官方文档](https://console.groq.com/docs/rate-limits)
> - **无需绑定信用卡**即可注册获取 API Key，免费层采用硬限流（超额返回 HTTP `429`，不会产生任何费用）。

---

## 1. Free 层速率限制概览

Groq 按**组织（Organization）**维度及**具体模型**分别限制 **RPM**（每分钟请求数）、**RPD**（每日请求数）、**TPM**（每分钟 Token 数）与 **TPD**（每日 Token 数）。以下为常见主力模型的典型免费额度范围（实际实时数值请以控制台 `Settings -> Limits` 为准）：

| 模型类别 | 典型免费额度参考 | 官方文档 |
| :--- | :--- | :--- |
| **文本对话模型**（如 Llama / Qwen / GPT-OSS 等主力开源模型） | **RPM**：约 30 次/分钟<br>**RPD**：约 1,000 次/天<br>**TPM**：约 6,000 – 12,000 Tokens/分钟<br>**TPD**：约 100,000 – 500,000 Tokens/天（轻量模型通常额度更高） | [支持模型列表](https://console.groq.com/docs/models) · [速率限制](https://console.groq.com/docs/rate-limits) |
| **语音转文字（Whisper Large v3 / Turbo）** | **RPM**：约 20 次/分钟<br>**RPD**：约 2,000 次/天<br>**音频时长**：约 7,200 秒/小时（单文件有大小上限） | [语音转文字文档](https://console.groq.com/docs/speech-to-text) · [速率限制](https://console.groq.com/docs/rate-limits) |

---

## 2. 使用注意事项

1. **留意 TPM 上限**：免费层单分钟 Token 数（TPM）相对偏紧（部分旗舰模型仅 6k–12k TPM），如果单次请求携带很长的上下文或系统提示词，很容易触发 `413` 或 `429` 限流错误，建议精简上下文或按需切换至轻量模型。
2. **账号级共享限流**：同一账号下创建的所有 API Key **共享**同一个组织级配额，新建多个 Key 无法叠加免费额度。
3. **OpenAI 兼容接入**：直接将 OpenAI SDK 的 `baseURL` 指向 `https://api.groq.com/openai/v1` 即可零改造成本接入。
