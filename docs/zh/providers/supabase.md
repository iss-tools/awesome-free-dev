# Supabase 免费额度指南（Free Plan）

> **中文** | [English](../../en/providers/supabase.md)

[Supabase](https://supabase.com/) 是开源的 Firebase 替代方案，基于 **PostgreSQL** 构建，一站式提供数据库、用户认证（Auth）、文件存储（Storage）、实时订阅（Realtime）和边缘函数（Edge Functions）。

> **说明**
> - 官方定价与说明：[Supabase Pricing](https://supabase.com/pricing) · [计费与套餐文档](https://supabase.com/docs/guides/platform/billing-on-supabase)
> - Free 计划无需绑卡，超额不会自动扣费，非常适合个人项目与 MVP 开发。

---

## 1. Free 计划额度明细

| 服务 / 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **活跃项目数** | 最多 **2 个**活跃项目（无组织数量硬限制，但免费活跃项目受限） | [定价](https://supabase.com/pricing) |
| **[PostgreSQL 数据库](https://supabase.com/docs/guides/database/overview)** | 每项目 **500 MB** 存储空间；Nano 实例（共享 CPU / 500 MB RAM）；支持 `pgvector` 等常用扩展 | [数据库概览](https://supabase.com/docs/guides/database/overview) |
| **[Authentication（用户认证）](https://supabase.com/docs/guides/auth)** | **50,000 MAU**（月活跃用户）；支持邮箱、OAuth 社交登录与魔法链接 | [Auth 文档](https://supabase.com/docs/guides/auth) |
| **[Storage（文件存储）](https://supabase.com/docs/guides/storage)** | **1 GB** 存储空间；单文件上传上限 **50 MB** | [Storage 文档](https://supabase.com/docs/guides/storage) |
| **[Edge Functions](https://supabase.com/docs/guides/functions)** | **500,000 次调用/月**（基于 Deno 运行时） | [Edge Functions 文档](https://supabase.com/docs/guides/functions) |
| **[Realtime（实时推送）](https://supabase.com/docs/guides/realtime)** | **200 万条消息/月**；峰值 **200 个**并发连接 | [Realtime 限制](https://supabase.com/docs/guides/realtime/limits) |
| **出站流量（Egress）** | **5 GB/月**（另含 5 GB Cached Egress） | [流量管理](https://supabase.com/docs/guides/platform/manage-your-usage/egress) |

---

## 2. 使用注意事项

1. **7 天无活动自动暂停**：Free 计划下的项目如果连续 **7 天没有数据库活动**，会被自动暂停（Pause），需登录控制台手动点击恢复；长期未恢复的项目存在被归档风险。
2. **不支持自动每日备份**：Free 计划不包含自动每日备份与时间点恢复（PITR），重要数据建议自行通过 `pg_dump` 定期导出。
3. **升级门槛**：Pro 计划为 **$25/月**起（含 $10 计算抵扣金，支持无限不休眠项目、8 GB 数据库与每日自动备份）。
