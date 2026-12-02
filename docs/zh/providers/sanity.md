# Sanity 免费额度指南（Free Plan）

> **中文** | [English](../../en/providers/sanity.md)

[Sanity](https://www.sanity.io/) 是开发者口碑极佳的现代 Headless CMS（无头内容管理系统），以高度可定制的 React 编辑后台（Sanity Studio）、灵活的 GROQ 查询语言与慷慨的永久免费 CDN/存储额度著称。

> **说明**
> - 官方定价与文档：[Sanity Pricing](https://www.sanity.io/pricing) · [官方限额文档](https://www.sanity.io/docs/technical-limits)
> - 无需绑定信用卡，Free 计划采用硬限额（超额拦截不产生意外账单）。

---

## 1. Free 计划额度明细

| 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **团队成员席位（Users）** | 最多 **20 名成员**（含管理员与查看者 2 种角色） | [定价对比](https://www.sanity.io/pricing) |
| **文档数（Documents）** | 最多 **10,000 篇**结构化文档 | [定价对比](https://www.sanity.io/pricing) |
| **数据集（Datasets）** | 每项目最多 **2 个公开数据集**（可用于测试/生产分离） | [技术限制](https://www.sanity.io/docs/technical-limits) |
| **API 请求数** | 非缓存 API 请求 **250,000 次/月**；**API CDN 请求 1,000,000 次/月** | [定价对比](https://www.sanity.io/pricing) |
| **媒体存储与流量** | **100 GB** 资源存储 + **100 GB/月** CDN 带宽（含实时图片裁剪与优化） | [定价对比](https://www.sanity.io/pricing) |

---

## 2. 使用注意事项

1. **优先走 API CDN**：线上读取内容时将客户端配置 `useCdn: true`，即可享受 **100 万次/月**的高额 CDN 免费请求，而不会过早耗尽 25 万次的直连 API 额度。
2. **免费数据集仅限公开可读**：Free 计划的数据集为 Public（拥有 Project ID 与 Dataset 名称即可查询已发布内容），切勿在免费数据集中存放私密敏感数据。
