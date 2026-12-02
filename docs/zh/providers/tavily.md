# Tavily 免费额度指南（Researcher Plan）

> **中文** | [English](../../en/providers/tavily.md)

[Tavily](https://tavily.com/) 是专为 **AI Agent 与 RAG** 设计的实时联网搜索与网页内容提取 API，原生集成于 LangChain、LlamaIndex、Dify 与 MCP 工具生态，返回经过清洗、低噪音的结构化摘要与来源链接。

> **说明**
> - 官方定价与文档：[Tavily Pricing](https://tavily.com/#pricing) · [官方 API 文档](https://docs.tavily.com/)
> - **Researcher 免费计划**无需绑定信用卡，每月自动重置 1,000 Credits。

---

## 1. Researcher 免费计划额度明细

| 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **月度免费积分** | **1,000 API Credits / 月**（每月刷新） | [计费与积分文档](https://docs.tavily.com/documentation/api-credits) |
| **积分消耗规则** | 基础搜索（Basic Search）：**1 Credit/次**；深度搜索（Advanced Search）：**2 Credits/次**；网页正文提取（Basic Extract）：约 **1 Credit / 5 个成功 URL** | [积分消耗说明](https://docs.tavily.com/documentation/api-credits) |
| **速率限制（Rate Limit）** | 开发免费层最高约 **100 次请求/分钟** | [速率限制文档](https://docs.tavily.com/documentation/rate-limits) |

---

## 2. 使用注意事项

1. **省积分小技巧**：默认使用 `search_depth="basic"`（仅耗 1 Credit，每月可查 1,000 次），仅在复杂研究类任务中按需切换为 `advanced`。
2. **与 Jina / Firecrawl 组合**：可用 Tavily 负责精准联网检索，遇到需要完整长网页转 Markdown 时再配合 [Jina AI Reader](./jina-ai.md) 或 [Firecrawl](./firecrawl.md) 提取正文。
