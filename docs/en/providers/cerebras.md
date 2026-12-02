# Cerebras Free Tier Guide (Free Inference Tier)

> [中文](../../zh/providers/cerebras.md) | **English**

[Cerebras](https://www.cerebras.ai/) leverages its custom Wafer-Scale Engine chips to deliver ultra-fast LLM inference APIs (OpenAI SDK compatible) at thousands of tokens per second. Its developer free tier grants **1 million tokens per day**, making it ideal for latency-sensitive AI agents, real-time completions, and personal tools.

> **Notes**
> - Official portal & docs: [Cerebras Cloud](https://cloud.cerebras.ai/) · [Pricing Overview](https://www.cerebras.ai/pricing) · [Official Inference Docs](https://inference-docs.cerebras.ai/)
> - **No credit card required** to get a free API Key; quota automatically refreshes every 24 hours, and exceeding limits results in rate limiting with no charges.

---

## 1. Free Tier Quota Breakdown

| Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Daily Token Quota (TPD)** | **1,000,000 Tokens/day** (automatically refreshes every 24 hours) | [Rate Limits Docs](https://inference-docs.cerebras.ai/support/rate-limits) |
| **Per-Minute Rate Limits (RPM / TPM)** | Typical limits around **30 requests/minute** and **60,000 – 150,000 Tokens/minute** (dynamically adjusted by model) | [Rate Limits Docs](https://inference-docs.cerebras.ai/support/rate-limits) |
| **Supported Models** | Popular open-source LLMs (such as Llama / Qwen / GPT-OSS, etc., subject to the official supported list) | [Supported Models](https://inference-docs.cerebras.ai/models/overview) |
| **Context Window Limits** | Some models on the free tier may have capped per-request context windows (e.g., starting from 8,192 Tokens; paid tiers unlock full context) | [Models Docs](https://inference-docs.cerebras.ai/models/overview) |

---

## 2. Important Notes

1. **Pairing with Groq**: Both Cerebras (1M Tokens/day, high TPM) and [Groq](./groq.md) offer ultra-low-latency open-source model inference and support the OpenAI SDK format (`https://api.cerebras.ai/v1`), making them great mutual fallbacks.
2. **Check Live Quotas & Context Windows**: Available models and context limits change frequently; verify [Cerebras Inference Models](https://inference-docs.cerebras.ai/models/overview) and the console quota page before integrating.
