# Mistral AI Free Quota Guide (Experiment Free Tier)

> [中文](../../zh/providers/mistral.md) | **English**

[Mistral AI](https://mistral.ai/) is a leading European LLM provider offering general chat models (Mistral Small / Ministral), code-specialized models (Codestral), and document OCR models. Its API platform, **La Plateforme**, provides a credit-card-free **Experiment free tier**.

> **Notes**
> - Official console & docs: [La Plateforme Console](https://console.mistral.ai/) · [Pricing Overview](https://mistral.ai/pricing) · [Official API Docs](https://docs.mistral.ai/)
> - Usually requires only phone number verification to activate the Experiment free tier. Check the `Limits` page in the console for your exact dynamic quotas.

---

## 1. Experiment Free Tier Quotas & Rate Limits

| Dimension | Free Quota / Limit Reference | Official Docs |
| :--- | :--- | :--- |
| **Requests Per Minute (RPM)** | Strictly capped at ~**2 RPM** (suitable for low-frequency personal testing and batch scripts, not concurrent production apps) | [API Docs](https://docs.mistral.ai/) |
| **Tokens Per Minute (TPM)** | ~**500,000 TPM** (varies dynamically by model) | [API Docs](https://docs.mistral.ai/) |
| **Monthly Token Quota** | Generous monthly free pool for personal experimentation (now displayed dynamically per account in the Admin Console) | [Console](https://console.mistral.ai/) |
| **Available Models** | Covers mainstream small/mid-size models such as Ministral, Mistral Small, and Codestral; some latest flagship models may be restricted on the free tier and require topping up for pay-as-you-go access | [Models Overview](https://docs.mistral.ai/getting-started/models/models_overview/) |

---

## 2. Important Notes

1. **Data training policy (Important)**: The Experiment free tier requires opting in to allow Mistral to use your requests and responses for model training and improvement. If you handle user privacy data or proprietary code, upgrade to a paid tier (paid tiers are excluded from training by default).
2. **2 RPM low-concurrency constraint**: Implement client-side request queuing and exponential backoff retries to avoid frequent `429` rate-limit errors.
