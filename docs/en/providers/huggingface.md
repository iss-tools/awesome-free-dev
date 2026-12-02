# Hugging Face Free Tier Guide (Free Plan)

> [中文](../../zh/providers/huggingface.md) | **English**

[Hugging Face](https://huggingface.co/) is the "GitHub" of the open-source AI community, offering free hosting for open-source model weights and datasets, interactive demo hosting (Spaces), and shared ZeroGPU trial quotas.

> **Notes**
> - Official Pricing & Docs: [Hugging Face Pricing](https://huggingface.co/pricing) · [Spaces Hardware Overview](https://huggingface.co/docs/hub/spaces-overview)
> - **Billing & Credit Card**: No credit card required to sign up; public model and dataset repositories are free long-term, making it ideal for AI developers hosting open-source weights and showcasing app demos.

---

## 1. Hub & Spaces Free Quota Breakdown

| Service / Category | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **[Models & Datasets Hosting](https://huggingface.co/docs/hub/repositories)** | Unlimited public and private model/dataset repositories (Git LFS-based; account free storage and bandwidth are subject to [Hub Storage Limits](https://huggingface.co/docs/hub/storage-limits)) | [Storage Limits Docs](https://huggingface.co/docs/hub/storage-limits) |
| **[Hugging Face Spaces](https://huggingface.co/docs/hub/spaces-overview)** (App Hosting) | Free **CPU Basic** instance: **2 vCPU / 16 GB RAM** (supports static sites and basic apps; no free dedicated GPU; free Spaces automatically sleep after ~48 hours of inactivity) | [Spaces Hardware Docs](https://huggingface.co/docs/hub/spaces-gpus) |
| **[ZeroGPU](https://huggingface.co/docs/hub/spaces-zerogpu)** (Shared GPU Quota) | Logged-in free users receive a small daily shared GPU inference allowance (~**5 minutes/day**, dynamically adjusted, for trying community ZeroGPU Spaces) | [ZeroGPU Docs](https://huggingface.co/docs/hub/spaces-zerogpu) |
| **[Hub API](https://huggingface.co/docs/hub/api)** | Model downloads, metadata queries, and repo operations are free under standard rate limits (~1,000 requests per 5 minutes) | [Rate Limits](https://huggingface.co/docs/hub/rate-limits) |

---

## 2. Policy Changes & Important Notes

1. **Tighter Inference Providers Quotas**: The earlier general-purpose free Serverless Inference API has been tightened and consolidated into [Inference Providers](https://huggingface.co/docs/inference-providers/index). Free accounts include only minimal trial credits; high-frequency or production model API calls require a PRO subscription ($9/month, including monthly inference credits) or prepaid Credits.
2. **Spaces SDK & Resource Limits**: Free CPU Basic instances automatically enter Sleep mode after 48 consecutive hours of inactivity, and dynamic Spaces (Gradio / Docker) on free accounts are subject to stricter quotas and security review policies.
3. **Pure Free LLM API Alternatives**: If you only need free open-source LLM inference APIs, consider pairing with [Groq](./groq.md), [Cloudflare Workers AI](./cloudflare.md), or [Google Gemini API](./google.md).
