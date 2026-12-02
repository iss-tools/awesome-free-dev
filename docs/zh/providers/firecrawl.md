# Firecrawl 免费额度指南（Free Plan）

> **中文** | [English](../../en/providers/firecrawl.md)

[Firecrawl](https://www.firecrawl.dev/) 是面向 AI 与 LLM 数据管道打造的开源网页抓取与整站爬取 API，可将动态渲染（JavaScript/SPA）的网页一键转换为干净的 **Markdown** 或按 JSON Schema 提取结构化数据。

> **说明**
> - 官方定价与文档：[Firecrawl Pricing](https://www.firecrawl.dev/pricing) · [官方文档](https://docs.firecrawl.dev/) · [GitHub 开源仓库](https://github.com/mendableai/firecrawl)
> - 无需绑定信用卡即可注册使用 Free 计划，同时也支持自行部署开源版本。

---

## 1. Free 计划额度明细

| 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **免费积分** | 每月 **1,000 Credits**（具体是否按月刷新或一次性池请以控制台当前计划页为准） | [定价页面](https://www.firecrawl.dev/pricing) |
| **积分消耗规则** | 单页抓取（Scrape）与整站爬取（Crawl）：**1 Credit / 页**；站点地图（Map）：**1 Credit / 次**；联网搜索（Search）：**2 Credits / 10 条结果**；JSON 结构化提取额外消耗积分 | [定价与积分](https://www.firecrawl.dev/pricing) |
| **并发与速率限制** | 免费层最多 **2 个并发请求**；单端点限速约 **10 次/分钟** | [速率限制文档](https://docs.firecrawl.dev/rate-limits) |

---

## 2. 使用注意事项

1. **谨慎调用整站 `crawl`**：`crawl` 会递归抓遍整个网站的子页面，如果不设置 `limit` 参数，一次爬取就会瞬间清空全部免费 Credits；务必显式传入 `limit` 与 `includePaths` 白名单。
2. **简单单页优先用 Jina Reader**：对于无复杂反爬的常规文章页，可优先用 [Jina AI Reader](./jina-ai.md)（1,000 万免费 Token），把 Firecrawl 额度留给需要浏览器渲染或结构化提取的复杂网页。
