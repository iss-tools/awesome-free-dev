# 免费云数据库与缓存选型方案

> **中文** | [English](../../en/dev/database-selection.md)

免费数据库最大的坑往往不是容量不够，而是**休眠唤醒延迟、7 天自动停机、30 天强制删库**或**无 Serverless 驱动导致边缘运行时连不上**。本文提供选型决策树、全类型横向对比以及零成本自动备份脚本。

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

## 2. 关系型数据库横向对比

| 数据库类型 | 推荐厂商 | 核心免费额度 | 休眠 / 过期策略（关键！） | 边缘/HTTP 支持 | 详细文档 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **PostgreSQL** | **Neon** | 100 项目、1 GB/项目（共 20 GB）、100 CU-小时/月 | 闲置 5 分钟挂起，**新请求毫秒级自动唤醒，不删库** | 原生 HTTP/WS 驱动 | [neon.md](../providers/neon.md) |
| **PostgreSQL（全栈 BaaS）** | **Supabase** | 2 活跃项目、500 MB、附带 Auth 5 万 MAU + Storage | 连续 **7 天无活动自动暂停**（需手动唤醒） | REST / PostgREST | [supabase.md](../providers/supabase.md) |
| **PostgreSQL / MySQL** | **Aiven** | 免绑卡单节点 1 vCPU / 1 GB RAM / **5 GB 磁盘** | 长期无连接可能休眠 | 标准 TCP | [aiven.md](../providers/aiven.md) |
| **MySQL（分布式）** | **TiDB Cloud Starter** | 最多 **5 个实例**，单库 **5 GiB 行存 + 5 GiB 列存 + 5,000 万 RU/月** | 自动缩容，**不删库** | 原生 Serverless HTTP 驱动 | [tidb-cloud.md](../providers/tidb-cloud.md) |
| **SQL Server** | **Azure SQL Database** | 最多 **10 个库**，单库 **32 GB 存储 + 10 万 vCore-秒/月** | 可选**超额自动暂停不扣费** | 标准 TDS | [azure.md](../providers/azure.md) |
| **SQLite（边缘）** | **Turso** | 100 库、5 GB、**5 亿行读 + 1,000 万行写/月** | **无休眠、无冷启动** | 原生 HTTP (`@libsql/client`) | [turso.md](../providers/turso.md) |
| **SQLite（边缘）** | **Cloudflare D1** | 10 库、总计 5 GB、**500 万行读 + 10 万行写/天** | **无休眠、无冷启动** | Workers 原生 Binding | [cloudflare.md](../providers/cloudflare.md) |
| **PostgreSQL（短期测试）** | **Render Postgres** | 1 个库、1 GB 存储 | **30 天后自动过期删除**（仅限短期测试） | 标准 TCP | [render.md](../providers/render.md) |

---

## 3. NoSQL、实时后端、缓存与向量数据库

| 类型 | 推荐厂商 | 核心免费额度 | 典型适用场景 | 详细文档 |
| :--- | :--- | :--- | :--- | :--- |
| **文档数据库** | **MongoDB Atlas（M0）** | 512 MB、3 节点副本集、3 个检索索引（60 天无连接暂停） | Node.js / 灵活 Schema 文档型应用 | [mongodb.md](../providers/mongodb.md) |
| **Serverless NoSQL** | **AWS DynamoDB** / **Firestore** | DynamoDB 25 GB + 25 WCU/RCU；Firestore 1 GiB + 5 万读/天 | 高并发键值/文档业务、移动端 BaaS | [aws.md](../providers/aws.md) · [google.md](../providers/google.md) |
| **实时响应式后端** | **Convex** | 100 万函数调用/月、0.5 GB 存储、原生实时订阅 | TypeScript 全栈、实时协同与 AI 聊天应用 | [convex.md](../providers/convex.md) |
| **全栈 BaaS** | **Appwrite Cloud** | 2 项目、75k MAU、50 万次读 + 25 万次写/月（7 天无活动暂停） | 跨端移动 App 与开源可自托管 BaaS | [appwrite.md](../providers/appwrite.md) |
| **Redis / 缓存与限流** | **Upstash Redis** / **Aiven Valkey** | Upstash 50 万命令/月 + REST API；Aiven 1 GB RAM 独立 VM | Serverless 边缘限流用 Upstash；长连接后端用 Aiven | [upstash.md](../providers/upstash.md) · [aiven.md](../providers/aiven.md) |
| **边缘键值读多写少** | **Cloudflare Workers KV** | 10 万次读/天、1,000 次写/天、1 GB | 全球配置项、短链接映射、静态缓存 | [cloudflare.md](../providers/cloudflare.md) |
| **向量数据库（RAG）** | **Pinecone** / **Qdrant Cloud** / **Cloudflare Vectorize** | Pinecone 2 GB（免休眠）；Qdrant 1 GB RAM（1 周闲置挂起）；Vectorize 500 万存储维度 | 轻量 RAG 优先 `Neon + pgvector` 或 Pinecone；边缘低延迟选 Vectorize | [pinecone.md](../providers/pinecone.md) · [qdrant-cloud.md](../providers/qdrant-cloud.md) |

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

## 相关专题方案
- [零成本全栈 Web 应用架构选型指南](./zero-cost-fullstack.md)
- [免费大模型 API 选型与多源容灾指南](./free-ai-api-guide.md)
- [定时任务（Cron）、异步队列与自动化工作流方案](./automation-cron-workflows.md)
