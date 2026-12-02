# Pinecone 免费额度指南（Starter Plan）

> **中文** | [English](../../en/providers/pinecone.md)

[Pinecone](https://www.pinecone.io/) 是专注于 AI 检索增强生成（RAG）、语义搜索与推荐系统的全托管云原生向量数据库，其 **Starter 计划**采用 Serverless 架构，永久免费且开箱即用。

> **说明**
> - 官方定价与文档：[Pinecone Pricing](https://www.pinecone.io/pricing/) · [官方限额文档](https://docs.pinecone.io/reference/api/database-limits)
> - 无需绑定信用卡，适合构建中小型 RAG 知识库与 AI Agent 长期记忆。

---

## 1. Starter 免费计划额度明细

| 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **存储容量（Storage）** | 最多 **2 GB**（视向量维度与元数据大小，约可存 30 万条左右 1536 维向量） | [定价](https://www.pinecone.io/pricing/) |
| **读单位（Read Units）** | **1,000,000 RU/月**（约合 10 万次左右常规向量查询） | [定价](https://www.pinecone.io/pricing/) |
| **写单位（Write Units）** | **2,000,000 WU/月**（约合 30 万次左右写入） | [定价](https://www.pinecone.io/pricing/) |
| **索引与命名空间** | 最多 **5 个** Serverless 索引（免费版仅限 AWS `us-east-1` 区域）；每索引最多 **100 个** Namespaces | [Starter 限制](https://docs.pinecone.io/reference/api/database-limits) |
| **内置推理 Embedding** | 每模型每月 **5,000,000 Tokens** 托管 Embedding 额度；每月 1 GB 出站流量 | [Pinecone Inference](https://docs.pinecone.io/guides/inference/understanding-inference) |

---

## 2. 使用注意事项

1. **区域固定限制**：Starter 免费索引固定创建在 AWS `us-east-1`，若主应用部署在亚太区域需留意跨洋检索延迟；追求边缘低延迟可对比 [Cloudflare Vectorize](./cloudflare.md) 或 [Upstash Vector](./upstash.md)。
2. **与关系库一体方案对比**：如果项目本来就使用 PostgreSQL，也可直接启用 [Neon](./neon.md) 或 [Supabase](./supabase.md) 的 `pgvector` 扩展，减少架构组件数。
