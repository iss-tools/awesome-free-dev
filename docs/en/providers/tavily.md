# Tavily Free Tier Guide (Researcher Plan)

> [中文](../../zh/providers/tavily.md) | **English**

[Tavily](https://tavily.com/) is a real-time web search and page content extraction API built specifically for **AI Agents and RAG**. It integrates natively with LangChain, LlamaIndex, Dify, and the MCP tool ecosystem, returning cleaned, low-noise structured summaries and source links.

> **Notes**
> - Official pricing and docs: [Tavily Pricing](https://tavily.com/#pricing) · [Official API Docs](https://docs.tavily.com/)
> - The **Researcher free plan** requires no credit card and automatically resets 1,000 Credits every month.

---

## 1. Researcher Free Plan Quota Breakdown

| Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Monthly Free Credits** | **1,000 API Credits / month** (refreshed monthly) | [Billing & Credits Docs](https://docs.tavily.com/documentation/api-credits) |
| **Credit Consumption Rules** | Basic Search: **1 Credit/request**; Advanced Search: **2 Credits/request**; Web Content Extraction (Basic Extract): approx. **1 Credit / 5 successful URLs** | [Credit Usage Guide](https://docs.tavily.com/documentation/api-credits) |
| **Rate Limit** | Up to approx. **100 requests/minute** on the free developer tier | [Rate Limits Docs](https://docs.tavily.com/documentation/rate-limits) |

---

## 2. Important Notes

1. **Credit-saving tip**: Use `search_depth="basic"` by default (costs only 1 Credit, allowing 1,000 searches/month), and switch to `advanced` only when needed for complex research tasks.
2. **Pairing with Jina / Firecrawl**: Use Tavily for accurate live web search, and pair it with [Jina AI Reader](./jina-ai.md) or [Firecrawl](./firecrawl.md) when you need to convert full long web pages into Markdown.
