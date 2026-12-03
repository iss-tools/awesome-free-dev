# 免费云数据库与缓存选型方案

> **中文** | [English](../../en/dev/database-selection.md)

免费数据库最大的坑往往不是容量不够，而是**休眠唤醒延迟、7 天自动停机、30 天强制删库**或**无 Serverless 驱动导致边缘运行时连不上**。本文提供选型决策树、多维度横向对比矩阵以及零成本自动备份脚本。

---

## 1. 快速选型决策树

```mermaid
flowchart TD
    START["需要什么类型的数据库？"] --> SQL["关系型 SQL"]
    START --> NOSQL["NoSQL / 实时全栈"]
    START --> CACHE["缓存 / 限流 / KV"]
    START --> VEC["AI 向量检索 (RAG)"]

    SQL --> PG["PostgreSQL → 首选 Neon / BaaS 选 Supabase"]
    SQL --> MY["MySQL → 首选 TiDB Cloud / 原版选 Aiven"]
    SQL --> LT["边缘 SQLite → Cloudflare D1 / Turso"]
    SQL --> MSSQL["SQL Server → Azure SQL Free (32 GB)"]

    NOSQL --> DOC["文档型 → MongoDB Atlas M0 / Firestore"]
    NOSQL --> RT["TS 实时响应式 → Convex"]

    CACHE --> EDGE["Serverless 边缘限流 → Upstash Redis / Workers KV"]
    CACHE --> TCP["传统长连接缓存 → Aiven Valkey (1 GB)"]

    VEC --> PGV["已有 PG → Neon + pgvector"]
    VEC --> DED["独立向量库 → Pinecone Starter / Qdrant Cloud / Vectorize"]
```

---

## 2. 关系型数据库多维横向对比

| 数据库类型 | 推荐厂商 | 核心免费额度 | 休眠 / 过期策略（关键！） | 边缘/HTTP 与分支备份 | 绑卡要求 | 详评与官方直链 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **PostgreSQL** | **Neon** | 100 项目、1 GB/项目（共 20 GB）、100 CU-小时/月 | 闲置 5 分钟挂起，**新请求毫秒级唤醒，不删库** | 原生 HTTP/WS · 支持 DB 分支 · 6 小时 PITR | 免绑卡 | [详评](../providers/neon.md) · [官方定价](https://neon.com/pricing) |
| **PostgreSQL（全栈 BaaS）** | **Supabase** | 2 活跃项目、500 MB、附带 Auth 5 万 MAU + Storage | 连续 **7 天无活动自动暂停**（需手动唤醒） | REST / PostgREST · 免费层无每日自动备份 | 免绑卡 | [详评](../providers/supabase.md) · [官方定价](https://supabase.com/pricing) |
| **PostgreSQL / MySQL** | **Aiven** | 单节点 1 vCPU / 1 GB RAM / **5 GB 磁盘** | 长期无连接可能休眠 | 标准 TCP 连接 · 无高级 PITR | 免绑卡 | [详评](../providers/aiven.md) · [官方定价](https://aiven.io/pricing) |
| **MySQL（分布式）** | **TiDB Cloud Starter** | 最多 **5 个实例**，单库 **5 GiB 行存 + 5 GiB 列存 + 5,000 万 RU/月** | 自动缩容，**不删库** | 原生 Serverless HTTP · 支持分支 | 免绑卡 | [详评](../providers/tidb-cloud.md) · [官方定价](https://www.pingcap.com/tidb-cloud-pricing-details/) |
| **SQL Server** | **Azure SQL Database** | 最多 **10 个库**，单库 **32 GB + 10 万 vCore-秒/月** | 可选**超额自动暂停不扣费** | 标准 TDS 连接 | 需绑卡 | [详评](../providers/azure.md) · [官方免费层](https://azure.microsoft.com/en-us/pricing/free-services) |
| **SQLite（边缘）** | **Turso** | 100 库、5 GB、**5 亿行读 + 1,000 万行写/月** | **无休眠、无冷启动** | 原生 HTTP (`@libsql/client`) · 嵌入式副本 | 免绑卡 | [详评](../providers/turso.md) · [官方定价](https://turso.tech/pricing) |
| **SQLite（边缘）** | **Cloudflare D1** | 10 库、总计 5 GB、**500 万行读 + 10 万行写/天** | **无休眠、无冷启动** | Workers 原生 Binding · 30 天 Time Travel 恢复 | 免绑卡 | [详评](../providers/cloudflare.md) · [官方定价](https://www.cloudflare.com/plans/developer-platform/) |
| **PostgreSQL（短期测试）** | **Render Postgres** | 1 个库、1 GB 存储 | **30 天后自动过期删除**（仅限短期测试） | 标准 TCP · 到期销毁 | 免绑卡 | [详评](../providers/render.md) · [官方定价](https://render.com/pricing) |

---

## 3. NoSQL、实时后端、缓存与向量数据库

| 类型 | 推荐厂商 | 核心免费额度 | 休眠 / 保留策略 | 协议与 SDK 支持 | 绑卡要求 | 详评与官方直链 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **文档数据库** | **MongoDB Atlas（M0）** | 512 MB、3 节点副本集、3 个全文/向量索引 | 连续 60 天无连接暂停 | MongoDB 驱动 + Data API | 免绑卡 | [详评](../providers/mongodb.md) · [官方定价](https://www.mongodb.com/pricing) |
| **Serverless NoSQL** | **AWS DynamoDB** / **Firestore** | DynamoDB 25 GB + 25 WCU/RCU；Firestore 1 GiB + 5 万读/天 | 永久在线，无休眠 | AWS SDK / Firebase SDK | AWS 需卡 / Firebase 基础免卡 | [AWS](../providers/aws.md) · [Google](../providers/google.md) |
| **实时响应式后端** | **Convex** | 100 万函数调用/月、0.5 GB 存储、20 GB-时 Action | 无 7 天停机 | TypeScript 原生实时订阅 | 免绑卡 | [详评](../providers/convex.md) · [官方定价](https://www.convex.dev/pricing) |
| **全栈 BaaS** | **Appwrite Cloud** | 2 项目、75k MAU、50 万次读 + 25 万次写/月 | 连续 **7 天无活动暂停** | REST / GraphQL / 多端 SDK | 免绑卡 | [详评](../providers/appwrite.md) · [官方定价](https://appwrite.io/pricing) |
| **Redis / 缓存与限流** | **Upstash Redis** / **Aiven Valkey** | Upstash 50 万命令/月；Aiven 1 GB RAM 独立 VM | Upstash 长期零读写可能归档 | Upstash REST API；Aiven 原生 TCP | 均免绑卡 | [Upstash](../providers/upstash.md)（[定价](https://upstash.com/pricing)）· [Aiven](../providers/aiven.md) |
| **边缘键值读多写少** | **Cloudflare Workers KV** | 10 万次读/天、1,000 次写/天、1 GB | 永久保留 | Workers Binding / REST | 免绑卡 | [详评](../providers/cloudflare.md) · [官网](https://www.cloudflare.com/plans/developer-platform/) |
| **向量数据库（RAG）** | **Pinecone** / **Qdrant Cloud** / **Vectorize** | Pinecone 2 GB；Qdrant 1 GB RAM；Vectorize 500 万维度 | Pinecone 免休眠；Qdrant 1 周闲置挂起 | HTTP REST / gRPC / Workers Binding | 均免卡起步 | [Pinecone](../providers/pinecone.md) · [Qdrant](../providers/qdrant-cloud.md) |

---

## 4. 免费数据库防丢实战：零成本定时自动备份

绝大多数免费数据库套餐**不包含自动每日备份或仅保留极短时间点恢复**。强烈建议使用 [GitHub Actions](../providers/github.md) 每日定时导出压缩并上传至 [Cloudflare R2](../providers/cloudflare.md) 或 [Backblaze B2](../providers/backblaze.md)，末尾再 Ping 一次 [Healthchecks.io](../providers/healthchecks.md) 确认备份成功：

```yaml
name: Daily Postgres Backup to R2/B2
on:
  schedule:
    - cron: "0 19 * * *" # 每天北京时间 03:00
  workflow_dispatch:
jobs:
  backup:
    runs-on: ubuntu-latest
    steps:
      - name: Install PostgreSQL client & AWS CLI
        run: sudo apt-get update && sudo apt-get install -y postgresql-client awscli
      - name: Dump and upload compressed backup
        env:
          DATABASE_URL: ${{ secrets.DATABASE_URL }}
          AWS_ACCESS_KEY_ID: ${{ secrets.R2_ACCESS_KEY_ID }}
          AWS_SECRET_ACCESS_KEY: ${{ secrets.R2_SECRET_ACCESS_KEY }}
          R2_ENDPOINT: ${{ secrets.R2_ENDPOINT }}
        run: |
          FILE="backup-$(date +%Y%m%d).sql.gz"
          pg_dump "$DATABASE_URL" | gzip > "$FILE"
          aws s3 cp "$FILE" "s3://my-db-backups/$FILE" --endpoint-url "$R2_ENDPOINT"
      - name: Notify Healthchecks.io on success
        run: curl -fsS -m 10 --retry 3 "${{ secrets.HEALTHCHECKS_PING_URL }}"
```

---

## 5. 关键避坑提醒

1. **边缘计算连接池问题**：Cloudflare Workers 与 Vercel Edge 无法维持传统 TCP 长连接；连接 PostgreSQL 优先用 `@neondatabase/serverless` 或 [Cloudflare Hyperdrive](../providers/cloudflare.md)（每天 10 万次免费查询加速与连接池复用）。
2. **警惕行读/RU 型数据库全表扫描**：[Turso](../providers/turso.md)、[Cloudflare D1](../providers/cloudflare.md) 与 [TiDB Cloud](../providers/tidb-cloud.md) 均按「扫描行数 / 请求单位」消耗免费额度，务必为 `WHERE` / `ORDER BY` 字段建好索引。
3. **防止 7 天无活动休眠**：若使用 [Supabase](../providers/supabase.md) / [Appwrite](../providers/appwrite.md) / [Qdrant Cloud](../providers/qdrant-cloud.md) 做长期低频个人站点，需留意平台闲置暂停策略，重要生产库建议优先选用无手动唤醒焦虑的 Neon、Turso 或 D1。

---

## 6. 涉及厂商官方文档速查

| 厂商 | 站内详评 | 官方网站 / 定价 | 官方文档与限制 |
| :--- | :--- | :--- | :--- |
| **Neon** | [neon.md](../providers/neon.md) | [官网与定价](https://neon.com/pricing) | [Plans 与免费配额](https://neon.com/docs/introduction/plans#free-plan) |
| **Supabase** | [supabase.md](../providers/supabase.md) | [官网与定价](https://supabase.com/pricing) | [计费与暂停说明](https://supabase.com/docs/guides/platform/billing-on-supabase) |
| **TiDB Cloud** | [tidb-cloud.md](../providers/tidb-cloud.md) | [官网与定价](https://www.pingcap.com/tidb-cloud-pricing-details/) | [Cluster Tier 文档](https://docs.pingcap.com/tidbcloud/select-cluster-tier/) |
| **Turso** | [turso.md](../providers/turso.md) | [官网与定价](https://turso.tech/pricing) | [官方文档](https://docs.turso.tech/introduction) |
| **Aiven** | [aiven.md](../providers/aiven.md) | [官网与定价](https://aiven.io/pricing) | [Free Plan 文档](https://aiven.io/docs/platform/concepts/free-plan) |
| **MongoDB Atlas** | [mongodb.md](../providers/mongodb.md) | [官网与定价](https://www.mongodb.com/pricing) | [M0 免费集群限制](https://www.mongodb.com/docs/atlas/reference/free-shared-limitations/) |
| **Convex / Appwrite** | [convex.md](../providers/convex.md) · [appwrite.md](../providers/appwrite.md) | [Convex](https://www.convex.dev/pricing) · [Appwrite](https://appwrite.io/pricing) | [Convex 限额](https://docs.convex.dev/production/state/limits) · [Appwrite 文档](https://appwrite.io/docs) |
| **Upstash / Pinecone / Qdrant** | [upstash.md](../providers/upstash.md) · [pinecone.md](../providers/pinecone.md) · [qdrant-cloud.md](../providers/qdrant-cloud.md) | [Upstash](https://upstash.com/pricing) · [Pinecone](https://www.pinecone.io/pricing/) · [Qdrant](https://qdrant.tech/pricing/) | [Upstash](https://upstash.com/docs/introduction) · [Pinecone 限额](https://docs.pinecone.io/reference/api/database-limits) · [Qdrant 文档](https://qdrant.tech/documentation/cloud/cluster-scaling/) |

---

## 相关专题方案
- [零成本全栈 Web 应用架构选型指南](./zero-cost-fullstack.md)
- [免费大模型 API 选型与多源容灾指南](./free-ai-api-guide.md)
- [定时任务（Cron）、异步队列与自动化工作流方案](./automation-cron-workflows.md)
