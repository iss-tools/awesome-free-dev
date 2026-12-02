# OpenRouter Free Tier Guide (`:free` Model Tier)

> [中文](../../zh/providers/openrouter.md) | **English**

[OpenRouter](https://openrouter.ai/) is a leading unified LLM API aggregation gateway (fully compatible with the OpenAI SDK). With a single API key, you can call models from hundreds of upstream providers, including a long-standing selection of free open-source and experimental models suffixed with `:free`.

> **Notes**
> - Official model list and docs: [Free Models List](https://openrouter.ai/models?max_price=0) · [Official Rate Limits Docs](https://openrouter.ai/docs/api-reference/limits)
> - No credit card required to register and use `:free` models; daily quotas reset at **UTC 00:00**.

---

## 1. `:free` Model Free Call Quotas

| Account Status | Rate Limit (RPM) | Daily Request Limit (RPD) | Notes | Official Docs |
| :--- | :--- | :--- | :--- | :--- |
| **Pure Free Account** (total top-up < $10) | **20 req/min** | **50 req/day** | Usable directly without a card; failed requests generally do not count toward the daily limit | [Rate Limits Docs](https://openrouter.ai/docs/api-reference/limits) |
| **High-Quota Account** (lifetime top-up ≥ $10) | **20 req/min** | **1,000 req/day** | $10 is a one-time cumulative top-up threshold; calling `:free` models does not deduct from your balance | [Rate Limits Docs](https://openrouter.ai/docs/api-reference/limits) |
| **Token Limits** | Platform mainly limits by request count | No additional platform-wide daily token cap | Per-request context window and max output depend on the respective upstream model's specs | [Free Models Directory](https://openrouter.ai/models?max_price=0) |

---

## 2. Important Notes

1. **Privacy toggles and data logging**: Some upstream free inference providers require enabling prompt logging/training in `Settings -> Privacy` in the OpenRouter dashboard before routing to their free nodes. Do not send sensitive personal or proprietary data to `:free` models.
2. **Upstream congestion and fallback routing**: Free models may experience upstream congestion or occasional `429` errors during peak hours. Configure a `models` fallback list (Model Fallbacks) in your requests, or pair with [Groq](./groq.md) and [Cerebras](./cerebras.md) for multi-provider redundancy.
3. **Zero-change OpenAI SDK integration**: Set `baseURL` to `https://openrouter.ai/api/v1` and pick any model ID ending with `:free`.
