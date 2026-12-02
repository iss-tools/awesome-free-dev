# Jina AI 免费额度指南（Reader / Embeddings / Reranker）

> **中文** | [English](../../en/providers/jina-ai.md)

[Jina AI](https://jina.ai/) 提供广受 AI Agent 开发者喜爱的 **Jina Reader API**（任意网址前加 `https://r.jina.ai/` 即可秒转干净的 LLM 友好 Markdown），同时提供高精度多语言 Embeddings、Reranker 与联网搜索 API。

> **说明**
> - 官方入口与文档：[Jina Reader](https://jina.ai/reader/) · [API 定价与额度](https://jina.ai/api-dashboard/)
> - 无需绑定信用卡即可免 Key 直接体验或领取含 **1,000 万免费 Token** 的免费 API Key。

---

## 1. 免费额度与速率限制明细

| 使用方式 / 模块 | 免费额度 / 限速 | 官方文档 |
| :--- | :--- | :--- |
| **免费 API Key 公共 Token 池** | 免费注册赠送 **10,000,000（1,000 万）Tokens**（非商用实验层），统一通用于 Reader、Search、Embeddings 与 Reranker | [Jina Reader](https://jina.ai/reader/) |
| **Reader API（`r.jina.ai/{URL}`）限速** | **无 API Key**：20 RPM（每分钟请求数）；**携带免费 API Key**：最高 **500 RPM**（约 2 并发） | [Reader 文档](https://jina.ai/reader/) |
| **Search API（`s.jina.ai/{Query}`）** | 支持将搜索结果直接整理为 Markdown 返回，共享免费 Token 池（需携带 API Key） | [Jina AI 官网](https://jina.ai/) |

---

## 2. 使用注意事项

1. **零代码测试极简**：无需安装 SDK，浏览器或 `curl https://r.jina.ai/https://example.com` 即可直接把网页转为 Markdown，非常适合快速喂给大模型阅读文档。
2. **注意非商用条款**：免费的 1,000 万 Token 归属非商用实验许可（CC-BY-NC），用于商业化生产环境请购买官方 Token 包（按量付费且无月费）。
