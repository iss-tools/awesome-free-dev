# Algolia 免费额度指南（Build Plan）

> **中文** | [English](../../en/providers/algolia.md)

[Algolia](https://www.algolia.com/) 是全球领先的毫秒级托管全文搜索引擎，提供拼音/拼写容错、分面过滤（Faceting）与开箱即用的 InstantSearch 前端组件，广泛用于文档站、博客和电商搜索。

> **说明**
> - 官方定价与文档：[Algolia Pricing](https://www.algolia.com/pricing/) · [官方开发者文档](https://www.algolia.com/doc/)
> - **Build 计划永久免费**（无需绑定信用卡，采用硬限额机制）。开源文档站还可申请完全免费的 **[Algolia DocSearch](https://docsearch.algolia.com/)**。

---

## 1. Build 免费计划额度明细

| 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **搜索请求数（Search Requests）** | **10,000 次/月** | [定价对比](https://www.algolia.com/pricing/) |
| **索引记录数（Records）** | **50,000 条**（总索引容量上限 **1 GB**，最多 10 个索引） | [定价对比](https://www.algolia.com/pricing/) |
| **AI 推荐（Recommend）** | **5,000 次请求/月** | [定价对比](https://www.algolia.com/pricing/) |
| **网页爬虫（Crawler）** | 每月 **5,000 次**爬取页面 | [定价对比](https://www.algolia.com/pricing/) |
| **开源文档免费通道（DocSearch）** | 符合开源项目要求的公开技术文档站点可免费接入 DocSearch，由官方托管定时爬取并免受常规 Build 限额约束 | [DocSearch 官网](https://docsearch.algolia.com/) |

---

## 2. 使用注意事项

1. **防输入防抖（Debounce）省请求**：默认“每敲一个字符触发一次搜索”会成倍消耗 10,000 次/月搜索额度，建议在前端搜索框加 `200–300ms` 防抖或仅在回车/输入满 2 字时触发查询。
2. **要求保留 Algolia 标识**：使用 Build 免费计划与 DocSearch 需在搜索框内保留官方 "Search by Algolia" 标识。
