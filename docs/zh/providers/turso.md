# Turso 免费额度指南（Free Plan）

> **中文** | [English](../../en/providers/turso.md)

[Turso](https://turso.tech/) 是基于 **libSQL**（SQLite 开源分支）打造的边缘分布式 Serverless 数据库，支持超低延迟边缘读副本、多租户按用户分库（Database-per-Tenant）以及内嵌本地副本同步。

> **说明**
> - 官方定价与文档：[Turso Pricing](https://turso.tech/pricing) · [官方快速入门文档](https://docs.turso.tech/introduction)
> - 无需绑定信用卡，采用硬限额，且免费数据库**不会因长时间闲置而休眠或冷启动**。

---

## 1. Free 计划额度明细

| 服务 / 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **数据库数量** | 最多 **100 个**数据库 | [定价](https://turso.tech/pricing) |
| **总存储空间** | **5 GB** | [定价](https://turso.tech/pricing) |
| **行读取（Row Reads）** | **5 亿行/月** | [定价](https://turso.tech/pricing) |
| **行写入（Row Writes）** | **1,000 万行/月** | [定价](https://turso.tech/pricing) |
| **数据同步 / 复制（Sync）** | **3 GB/月**（用于嵌入式本地副本 Embedded Replicas 同步） | [Embedded Replicas 文档](https://docs.turso.tech/features/embedded-replicas/introduction) |
| **时间点恢复（PITR）** | 保留 **1 天**时间点恢复备份 | [时间点恢复文档](https://docs.turso.tech/features/point-in-time-recovery) |

---

## 2. 使用注意事项

1. **无休眠、无冷启动**：相比部分免费 Postgres 平台（如 7 天停机或 30 天删库），Turso 免费库长期在线响应极快，非常适合低频个人工具与边缘应用。
2. **注意全表扫描消耗行读取**：计费指标是「扫描的行数（Row Reads）」而非「请求次数」，务必为高频查询条件建立 SQL 索引，避免单次全表扫描迅速消耗月度读取额度。
3. **兼容 HTTP 与边缘运行时**：提供 `@libsql/client` SDK，可直接通过 HTTP 协议在 Cloudflare Workers、Vercel Edge Functions、Deno Deploy 中使用。
