# Jina AI Free Quota Guide (Reader / Embeddings / Reranker)

> [中文](../../zh/providers/jina-ai.md) | **English**

[Jina AI](https://jina.ai/) offers the **Jina Reader API**—widely favored by AI agent developers (simply prepend `https://r.jina.ai/` to any URL to convert it into clean, LLM-friendly Markdown)—alongside high-accuracy multilingual Embeddings, Reranker, and web search APIs.

> **Notes**
> - Official portal & docs: [Jina Reader](https://jina.ai/reader/) · [API Pricing & Quotas](https://jina.ai/api-dashboard/)
> - Try it right away without an API key or credit card, or sign up for a free API key preloaded with **10 million free tokens**.

---

## 1. Free Quota & Rate Limit Breakdown

| Usage / Module | Free Quota / Rate Limit | Official Docs |
| :--- | :--- | :--- |
| **Free API Key Shared Token Pool** | Free sign-up includes **10,000,000 (10M) Tokens** (non-commercial experimental tier), shared across Reader, Search, Embeddings, and Reranker | [Jina Reader](https://jina.ai/reader/) |
| **Reader API (`r.jina.ai/{URL}`) Rate Limit** | **Without API Key**: 20 RPM (requests per minute); **With Free API Key**: up to **500 RPM** (~2 concurrent requests) | [Reader Docs](https://jina.ai/reader/) |
| **Search API (`s.jina.ai/{Query}`)** | Returns search results formatted directly as Markdown; shares the free token pool (API key required) | [Jina AI Website](https://jina.ai/) |

---

## 2. Important Notes

1. **Zero-code quick testing**: No SDK installation is needed—just open a URL in your browser or run `curl https://r.jina.ai/https://example.com` to convert any webpage into Markdown ready for LLM consumption.
2. **Non-commercial license terms**: The free 10 million tokens fall under a non-commercial experimental license (CC-BY-NC). For commercial production workloads, purchase an official pay-as-you-go token pack (no monthly subscription fee).
