# Neon 免费额度指南（Free Plan）

> **中文** | [English](../../en/providers/neon.md)

[Neon](https://neon.com/) 是面向现代无服务器架构的 **Serverless PostgreSQL** 云数据库，主打**存算分离、自动缩容至零（Scale to Zero）与 Git 风格的数据库分支（Database Branching）**，也是 Vercel Marketplace 最常用的 Postgres 搭档之一。

> **说明**
> - 官方定价与文档：[Neon Pricing](https://neon.com/pricing) · [Free Plan 说明](https://neon.com/docs/introduction/plans#free-plan)
> - 无需绑定信用卡即可开通，不会产生超额账单。

---

## 1. Free 计划额度明细

| 服务 / 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **项目与分支数量** | 最多 **100 个项目**；每项目最多 **10 个分支（Branches）** | [套餐对比](https://neon.com/docs/introduction/plans) |
| **存储容量** | 每项目 **1 GB**（单账号所有项目合计上限 **20 GB**） | [套餐对比](https://neon.com/docs/introduction/plans) |
| **计算时长（Compute）** | 每项目每月 **100 CU-小时**（Capacity Unit hours） | [计算计费说明](https://neon.com/docs/introduction/manage-billing) |
| **自动扩缩容（Autoscaling）** | 活跃时支持最高自动扩容至 **2 CU（约 8 GB RAM）** | [Autoscaling 文档](https://neon.com/docs/introduction/autoscaling) |
| **自动休眠（Scale to Zero）** | 连续 **5 分钟无活动** 自动挂起释放计算时长，新连接到来时毫秒至数百毫秒级唤醒 | [Scale to Zero 文档](https://neon.com/docs/introduction/scale-to-zero) |
| **公网传输流量** | 每项目每月 **5 GB** | [套餐对比](https://neon.com/docs/introduction/plans) |
| **时间点恢复（Restore History）** | 保留 **6 小时** 即时恢复历史（数据变更上限 1 GB） | [即时恢复文档](https://neon.com/docs/introduction/point-in-time-restore) |

---

## 2. 使用注意事项

1. **CU-小时计算方式**：1 CU ≈ 1 vCPU + 4 GB RAM。如果将自动扩容上限设低（例如 0.25 CU），100 CU-小时可支撑约 **400 小时**的活跃运行时间；配合 5 分钟自动休眠，对绝大多数个人项目绰绰有余。
2. **支持 `pgvector` 与无服务器驱动**：内置 `pgvector` 扩展，且提供基于 HTTP/WebSocket 的 [`@neondatabase/serverless`](https://neon.com/docs/serverless/serverless-driver) 驱动，可直接运行在 Cloudflare Workers、Vercel Edge 等无 TCP 环境中。
3. **无长期休眠删库焦虑**：与 Render Free Postgres（30 天过期）或 Supabase（7 天停机需手动唤醒）不同，Neon 仅在空闲时自动挂起计算节点，有请求时会自动无缝唤醒。
