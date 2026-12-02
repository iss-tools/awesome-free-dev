# Giscus 免费额度指南（基于 GitHub Discussions 评论系统）

> **中文** | [English](../../en/providers/giscus.md)

[Giscus](https://giscus.app/) 是个人技术博客、开源文档站（VitePress / Docusaurus / Astro / Hugo）最受欢迎的**完全免费、无广告、零数据库开源评论系统**，底层直接复用 **GitHub Discussions** 存储评论与表情互动。

> **说明**
> - 官方配置页与源码：[Giscus 官网配置生成器](https://giscus.app/zh-CN) · [GitHub 开源仓库](https://github.com/giscus/giscus)
> - **绑卡与费用**：无需绑卡、**100% 永久免费、无套餐分级、无需后端服务器与数据库**（仅需一个公开 GitHub 仓库）。

---

## 1. 免费能力与平台限制明细

| 维度 | 免费能力 / 平台限制 | 官方文档 |
| :--- | :--- | :--- |
| **费用与评论条数** | **完全免费、不限评论数量与站点流量**（由 GitHub Discussions 承载） | [Giscus 官网](https://giscus.app/zh-CN) |
| **API 速率限制** | 底层调用 GitHub GraphQL API，受 GitHub 标准限速约束（每认证用户/Token 每小时 **5,000 点查询额度**，正常博客极难触发） | [GitHub 源码文档](https://github.com/giscus/giscus) |
| **分类数量与嵌套层级** | 单仓库最多 **25 个** Discussion 分类；支持单层回复嵌套与 GitHub 原生 Reaction 表情回应 | [Giscus 官网](https://giscus.app/zh-CN) |
| **仓库可见性要求** | 关联的 GitHub 仓库**必须设为公开（Public）**并开启 Discussions 功能，访客才能免登录浏览评论 | [Giscus 配置页](https://giscus.app/zh-CN) |

---

## 2. 使用注意事项

1. **评论需 GitHub 账号**：访客阅读评论无需登录，但发表评论或点赞必须登录 GitHub 账号，因此非常适合面向开发者的技术博客与开源文档站（面向大众非技术读者时门槛偏高）。
2. **支持自定义主题与自托管**：内置亮色/暗色及多套常见文档站主题，也支持自行部署 Giscus 实例。
