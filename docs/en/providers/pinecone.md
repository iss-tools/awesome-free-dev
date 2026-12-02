# Pinecone Free Quota Guide (Starter Plan)

> [中文](../../zh/providers/pinecone.md) | **English**

[Pinecone](https://www.pinecone.io/) is a fully managed, cloud-native vector database built for AI retrieval-augmented generation (RAG), semantic search, and recommendation systems. Its **Starter Plan** runs on a serverless architecture that is free forever and ready to use out of the box.

> **Notes**
> - Official Pricing & Docs: [Pinecone Pricing](https://www.pinecone.io/pricing/) · [Official Limits Docs](https://docs.pinecone.io/reference/api/database-limits)
> - No credit card required; well suited for building small-to-medium RAG knowledge bases and long-term memory for AI agents.

---

## 1. Starter Free Plan Quotas

| Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Storage Capacity** | Up to **2 GB** (stores roughly ~300,000 1536-dimensional vectors, depending on dimensionality and metadata size) | [Pricing](https://www.pinecone.io/pricing/) |
| **Read Units** | **1,000,000 RU/month** (roughly ~100,000 typical vector queries) | [Pricing](https://www.pinecone.io/pricing/) |
| **Write Units** | **2,000,000 WU/month** (roughly ~300,000 writes) | [Pricing](https://www.pinecone.io/pricing/) |
| **Indexes & Namespaces** | Up to **5** Serverless indexes (free tier is limited to the AWS `us-east-1` region); up to **100** Namespaces per index | [Starter Limits](https://docs.pinecone.io/reference/api/database-limits) |
| **Built-in Inference Embedding** | **5,000,000 Tokens/month** per model for hosted embeddings; 1 GB/month outbound data transfer | [Pinecone Inference](https://docs.pinecone.io/guides/inference/understanding-inference) |

---

## 2. Important Notes

1. **Fixed Region Limitation**: Free Starter indexes can only be created in AWS `us-east-1`. If your main application is deployed in Asia-Pacific, factor in cross-ocean query latency; for low-latency edge queries, compare with [Cloudflare Vectorize](./cloudflare.md) or [Upstash Vector](./upstash.md).
2. **Comparison with Integrated Relational Databases**: If your project already uses PostgreSQL, you can enable the `pgvector` extension directly on [Neon](./neon.md) or [Supabase](./supabase.md) to reduce the number of moving parts in your architecture.
