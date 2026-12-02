# Volcengine Ark (Doubao) Free Tier Guide

> [中文](../../zh/providers/volcengine-ark.md) | **English**

[Volcengine ModelArk (火山方舟)](https://www.volcengine.com/product/ark) is ByteDance Volcengine's all-in-one LLM service platform. It aggregates the proprietary **Doubao (豆包) model family** alongside leading open-source and proprietary models such as DeepSeek and Kimi, offering generous free inference token quotas to verified individual developers.

> **Notes**
> - Official portal & docs: [Volcengine Ark Product Page](https://www.volcengine.com/product/ark) · [Official Help Docs](https://www.volcengine.com/docs/82379)
> - Compatible with the OpenAI SDK format with fast direct access in Mainland China; free quotas are typically distributed via "New User Free Quotas" or the "Model Collaboration Reward Program."

---

## 1. Free Inference Quota Breakdown

| Plan / Benefit | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Per-Model Free Inference Quota** | After identity-verified developers activate a model service in the Ark console, they typically receive **500,000 free tokens per model independently** (covering Doubao general, vision, embedding, and select third-party partner models) | [Ark Billing & Free Quotas](https://www.volcengine.com/docs/82379) |
| **Collaboration Reward Program (Daily Refresh)** | By opting into the console's "Collaboration Reward Program," eligible Doubao and coding models grant **500,000 to several million free tokens per day** (subject to current console campaign rules) | [Volcengine Ark Website](https://www.volcengine.com/product/ark) |
| **Scope** | Applies mainly to online inference APIs (Chat / Completions / Embedding); fine-tuning and dedicated hosting are excluded | [Ark Docs](https://www.volcengine.com/docs/82379) |

---

## 2. Important Notes

1. **Data terms for the Collaboration Program**: Opting into the "Collaboration Reward Program" for high daily free token quotas generally requires agreeing that partially anonymized request data may be used for model optimization. **Never** send sensitive personal privacy data or enterprise confidential data when using collaboration free quotas.
2. **Check console quota switches**: Once free quotas are exhausted, usage may default to pay-as-you-go billing. Enable quota alerts or configure spending limits in the console as needed.
