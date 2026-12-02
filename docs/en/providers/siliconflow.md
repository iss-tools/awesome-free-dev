# SiliconFlow (SiliconCloud) Free Tier Guide

> [中文](../../zh/providers/siliconflow.md) | **English**

[SiliconFlow](https://www.siliconflow.cn/) is a high-performance cloud inference platform for open-source LLMs widely used by developers in mainland China. It supports direct domestic network access without a proxy, is fully compatible with the OpenAI API format, and provides several **permanently free open-source chat, embedding, and reranker models**.

> **Notes**
> - Official platform and docs: [SiliconCloud Console](https://cloud.siliconflow.cn/) · [Official Documentation Center](https://docs.siliconflow.cn/docs/userguide/introduction) · [Model Hub](https://cloud.siliconflow.cn/models)
> - You can use the free open-source models right after registering and completing real-name verification (new users also typically receive a small trial credit bonus for testing paid flagship models).

---

## 1. Free Open-Source Models & Rate Limits

Platform rate limits are enforced **per user account** (multiple API keys under the same account share the quota):

| Model Category | Free Quota & Typical Rate Limits | Common Free Model Examples | Official Docs |
| :--- | :--- | :--- | :--- |
| **Free Chat Models (Chat / LLM)** | Unlimited free calls, fixed rate limits: **1,000 RPM** (requests/minute), **50,000 TPM** (tokens/minute) | Qwen (e.g., 7B / 8B lightweight open-source series), lightweight GLM editions, distilled lightweight DeepSeek editions, etc. (see the "Free" tag in the Model Hub) | [Official Docs Center](https://docs.siliconflow.cn/docs/userguide/introduction) |
| **Free Embedding & Reranker Models** | Free calls, typical rate limits around **2,000+ RPM**, **500,000 TPM** | BGE (e.g., `BAAI/bge-m3`, `bge-large-zh-v1.5`), `BAAI/bge-reranker-v2-m3`, etc. | [Model Hub](https://cloud.siliconflow.cn/models) |

---

## 2. Important Notes

1. **Strong Chinese RAG ecosystem**: Free access to `BAAI/bge-m3` embeddings and `bge-reranker-v2-m3` reranking with low-latency direct access from mainland China makes it ideal for building personal Chinese knowledge bases (e.g., paired with Dify, FastGPT, RAGFlow, Cherry Studio, etc.).
2. **Watch out for TPM rate limits on batch imports**: When batch-chunking and embedding with LangChain / LlamaIndex, high concurrency can easily hit the 500k TPM or Chat 50k TPM cap and return `429`. Control `batch_size` in your code and add retry logic on failure.
3. **Distinguish free versions from `Pro/` paid versions**: Models with a `Pro/` prefix under the same name are paid tiers with higher rate limits. For free usage, look for model IDs without the `Pro/` prefix that are marked as free in the console.
