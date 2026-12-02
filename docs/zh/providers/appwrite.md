# Appwrite Cloud 免费额度指南（Free Plan）

> **中文** | [English](../../en/providers/appwrite.md)

[Appwrite](https://appwrite.io/) 是一款开源全栈后端即服务（BaaS）平台，提供与 Firebase / Supabase 类似的一站式后端能力，涵盖用户认证、文档/关系型数据库、文件存储、云函数、实时订阅以及多语言 SDK（Web、Flutter、iOS、Android 等）。

> **说明**
> - 官方定价与文档：[Appwrite Pricing](https://appwrite.io/pricing) · [官方开发者文档](https://appwrite.io/docs)
> - Free 计划无需绑卡，适合个人全栈项目与跨端移动应用开发；同时也支持完整 Docker 自托管。

---

## 1. Free 计划额度明细

| 服务 / 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **项目数量** | 每组织最多 **2 个**项目 | [定价](https://appwrite.io/pricing) |
| **[Authentication（用户认证）](https://appwrite.io/docs/products/auth)** | **75,000 MAU**（月活跃用户）；支持邮箱、OAuth 社交登录、匿名登录与团队权限 | [Auth 文档](https://appwrite.io/docs/products/auth) |
| **[Databases（数据库）](https://appwrite.io/docs/products/databases)** | 每月 **500,000 次读取**与 **250,000 次写入** | [Databases 文档](https://appwrite.io/docs/products/databases) |
| **[Storage（文件存储）](https://appwrite.io/docs/products/storage)** | **2 GB** 存储空间（含内置图片预览与裁剪） | [Storage 文档](https://appwrite.io/docs/products/storage) |
| **[Functions（云函数）](https://appwrite.io/docs/products/functions)** | 每项目最多 **2 个**函数；每月 **750,000 次**执行；支持 Node.js、Python、Dart、Go、PHP 等多运行时 | [Functions 文档](https://appwrite.io/docs/products/functions) |
| **[Realtime（实时推送）](https://appwrite.io/docs/apis/realtime)** | **200 万条消息/月**；最多 **250 个**并发连接 | [Realtime 文档](https://appwrite.io/docs/apis/realtime) |
| **网络带宽** | **5 GB/月** | [定价](https://appwrite.io/pricing) |

---

## 2. 使用注意事项

1. **7 天无活动自动暂停**：与 Supabase 类似，Free 计划下的项目如果连续 **7 天无任何活动**会自动暂停（Paused），需要登录控制台手动唤醒。
2. **硬限额不扣费**：达到任意资源上限后项目会被临时冻结至下个周期或手动升级至 Pro 计划（$25/月起），不会产生意外账单。
3. **支持零锁定迁移至自托管**：由于 Appwrite 核心完全开源，项目成长后可选择迁移至自己的 VPS（如 [Oracle Cloud](./oracle.md)）自建运行。
