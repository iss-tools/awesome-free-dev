# Groq Free Tier Guide (Free API Tier)

> [中文](../../zh/providers/groq.md) | **English**

[Groq](https://groq.com/) leverages its custom LPU (Language Processing Unit) inference chips to deliver ultra-low-latency, high-throughput open-weight LLM APIs (OpenAI SDK-compatible), covering open-source series like Llama, Qwen, and GPT-OSS as well as ultra-fast Whisper speech-to-text.

> **Notes**
> - Official Console & Docs: [GroqCloud Console](https://console.groq.com/) · [Pricing Overview](https://groq.com/pricing) · [Official Rate Limits Docs](https://console.groq.com/docs/rate-limits)
> - **No credit card required** to register and obtain an API key. The free tier uses hard rate limits (returning HTTP `429` when exceeded without incurring any charges).

---

## 1. Free Tier Rate Limits Overview

Groq enforces limits per **Organization** and per **model** across **RPM** (Requests Per Minute), **RPD** (Requests Per Day), **TPM** (Tokens Per Minute), and **TPD** (Tokens Per Day). Below are typical free-tier ranges for flagship models (check `Settings -> Limits` in the console for live exact figures):

| Model Category | Typical Free Quota Reference | Official Docs |
| :--- | :--- | :--- |
| **Text / Chat Models** (e.g., Llama / Qwen / GPT-OSS open-source models) | **RPM**: ~30 req/min<br>**RPD**: ~1,000 req/day<br>**TPM**: ~6,000 – 12,000 Tokens/min<br>**TPD**: ~100,000 – 500,000 Tokens/day (lightweight models usually have higher limits) | [Supported Models](https://console.groq.com/docs/models) · [Rate Limits](https://console.groq.com/docs/rate-limits) |
| **Speech-to-Text (Whisper Large v3 / Turbo)** | **RPM**: ~20 req/min<br>**RPD**: ~2,000 req/day<br>**Audio Duration**: ~7,200 seconds/hour (per-file size limit applies) | [Speech-to-Text Docs](https://console.groq.com/docs/speech-to-text) · [Rate Limits](https://console.groq.com/docs/rate-limits) |

---

## 2. Important Notes

1. **Watch the TPM Cap**: Free-tier Tokens Per Minute (TPM) limits are relatively tight (only 6k–12k TPM on some flagship models). Sending very long contexts or system prompts in a single request can easily trigger `413` or `429` rate-limit errors—trim context or switch to lighter models as needed.
2. **Organization-Wide Shared Limits**: All API keys created under the same account **share** the same organization-level quota; creating multiple keys does not stack free limits.
3. **OpenAI-Compatible Integration**: Simply point the OpenAI SDK's `baseURL` to `https://api.groq.com/openai/v1` for a drop-in integration.
