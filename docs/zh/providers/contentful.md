# Contentful 免费额度指南（Free Plan）

> **中文** | [English](../../en/providers/contentful.md)

[Contentful](https://www.contentful.com/) 是老牌企业级 Headless CMS，提供完善的可视化内容建模、GraphQL / REST 内容分发 API 与丰富生态插件。

> **说明**
> - 官方定价与文档：[Contentful Pricing](https://www.contentful.com/pricing/) · [技术限制文档](https://www.contentful.com/developers/docs/technical-limits/)
> - 无需绑定信用卡，但 Free 计划**仅限学习、测试与非商用原型**。

---

## 1. Free 计划额度明细

| 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **API 调用次数** | 每月 **100,000 次**（CDA、CPA、CMA 合计） | [定价对比](https://www.contentful.com/pricing/) |
| **资源带宽（Asset Bandwidth）** | **50 GB/月** | [定价对比](https://www.contentful.com/pricing/) |
| **空间与内容模型** | **1 个** Starter Space；最多 **25 个**内容类型（Content Types）；最多 **2 个**环境（`master` + 1） | [技术限制](https://www.contentful.com/developers/docs/technical-limits/) |
| **多语言（Locales）** | 最多 **2 种**语言区域 | [定价对比](https://www.contentful.com/pricing/) |
| **团队成员与角色** | 最多 **10 名用户**（含 Admin / Editor 两种默认角色） | [定价对比](https://www.contentful.com/pricing/) |

---

## 2. 使用注意事项

1. **升级断层较陡峭**：Contentful 付费 Lite 档起价较高（约 $300/月起）；如果项目未来计划低成本平滑商业化，建议优先对比 [Sanity](./sanity.md) 或自托管开源 CMS（如 Payload / Strapi）。
2. **配合静态生成（SSG / ISR）省调用**：配合 Next.js / Astro 静态构建与增量再生成（ISR），可大幅减少实时 Contentful API 调用量。
