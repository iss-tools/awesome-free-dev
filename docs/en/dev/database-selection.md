# Free Cloud Databases & Caching Selection Guide

> [中文](../../zh/dev/database-selection.md) | **English**

The biggest pitfalls with free databases are rarely storage limits—they are **cold-start wake-up latency, 7-day inactivity pauses, 30-day hard deletions**, or **lacking a serverless driver for edge runtimes**. This guide provides a selection decision tree, cross-type comparisons, and a zero-cost automated backup script.

---

## 1. Quick Selection Decision Tree

```mermaid
flowchart TD
    START["What type of database do you need?"] --> SQL["Relational SQL"]
    START --> NOSQL["NoSQL / Real-time Full-stack"]
    START --> CACHE["Cache / Rate Limiting / KV"]
    START --> VEC["AI Vector Search (RAG)"]

    SQL --> PG["PostgreSQL → Neon (Top pick) / Supabase (BaaS)"]
    SQL --> MY["MySQL → TiDB Cloud (Top pick) / Aiven (Vanilla)"]
    SQL --> LT["Edge SQLite → Cloudflare D1 / Turso"]
    SQL --> MSSQL["SQL Server → Azure SQL Free (32 GB)"]

    NOSQL --> DOC["Document → MongoDB Atlas M0 / Firestore"]
    NOSQL --> RT["TS Real-time Reactive → Convex"]

    CACHE --> EDGE["Serverless edge rate limiting → Upstash Redis / Workers KV"]
    CACHE --> TCP["Traditional persistent connections → Aiven Valkey (1 GB)"]

    VEC --> PGV["Existing PG → Neon + pgvector"]
    VEC --> DED["Dedicated Vector DB → Pinecone Starter / Qdrant Cloud / Vectorize"]
```

---

## 2. Relational Databases Comparison

| Database Type | Recommended Provider | Core Free Quota | Sleep / Expiration Policy (Critical!) | Edge / HTTP Support | Details |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **PostgreSQL** | **Neon** | 100 projects, 1 GB/project (20 GB total), 100 CU-hours/mo | Scales to zero after 5 min idle; **auto-wakes in milliseconds on request, never deletes data** | Native HTTP/WS driver | [neon.md](../providers/neon.md) |
| **PostgreSQL (Full-Stack BaaS)** | **Supabase** | 2 active projects, 500 MB, includes 50k MAU Auth + Storage | **Auto-pauses after 7 consecutive days of inactivity** (requires manual resume) | REST / PostgREST | [supabase.md](../providers/supabase.md) |
| **PostgreSQL / MySQL** | **Aiven** | No-credit-card single node: 1 vCPU / 1 GB RAM / **5 GB disk** | May sleep after prolonged inactivity | Standard TCP | [aiven.md](../providers/aiven.md) |
| **MySQL (Distributed)** | **TiDB Cloud Starter** | Up to **5 clusters**, **5 GiB row + 5 GiB columnar storage + 50M RU/mo** per cluster | Auto-scales down; **never deletes data** | Native Serverless HTTP driver | [tidb-cloud.md](../providers/tidb-cloud.md) |
| **SQL Server** | **Azure SQL Database** | Up to **10 databases**, **32 GB storage + 100k vCore-sec/mo** per DB | Optional **auto-pause when quota is reached (zero charges)** | Standard TDS | [azure.md](../providers/azure.md) |
| **SQLite (Edge)** | **Turso** | 100 DBs, 5 GB, **500M row reads + 10M row writes/mo** | **No sleep, no cold starts** | Native HTTP (`@libsql/client`) | [turso.md](../providers/turso.md) |
| **SQLite (Edge)** | **Cloudflare D1** | 10 DBs, 5 GB total, **5M row reads + 100k row writes/day** | **No sleep, no cold starts** | Native Workers Binding | [cloudflare.md](../providers/cloudflare.md) |
| **PostgreSQL (Short-Term Testing)** | **Render Postgres** | 1 DB, 1 GB storage | **Expires and permanently deletes after 30 days** (testing only) | Standard TCP | [render.md](../providers/render.md) |

---

## 3. NoSQL, Real-Time Backends, Caching & Vector Databases

| Category | Recommended Provider | Core Free Quota | Typical Use Cases | Details |
| :--- | :--- | :--- | :--- | :--- |
| **Document DB** | **MongoDB Atlas (M0)** | 512 MB, 3-node replica set, 3 search indexes (pauses after 60 days without connections) | Node.js / flexible-schema document apps | [mongodb.md](../providers/mongodb.md) |
| **Serverless NoSQL** | **AWS DynamoDB** / **Firestore** | DynamoDB: 25 GB + 25 WCU/RCU; Firestore: 1 GiB + 50k reads/day | High-concurrency KV/document workloads, mobile BaaS | [aws.md](../providers/aws.md) · [google.md](../providers/google.md) |
| **Real-Time Reactive Backend** | **Convex** | 1M function calls/mo, 0.5 GB storage, native live subscriptions | TypeScript full-stack, real-time collaboration, AI chat apps | [convex.md](../providers/convex.md) |
| **Full-Stack BaaS** | **Appwrite Cloud** | 2 projects, 75k MAU, 500k reads + 250k writes/mo (7-day inactivity pause) | Cross-platform mobile apps & open-source self-hostable BaaS | [appwrite.md](../providers/appwrite.md) |
| **Redis / Caching & Rate Limiting** | **Upstash Redis** / **Aiven Valkey** | Upstash: 500k commands/mo + REST API; Aiven: 1 GB RAM dedicated VM | Upstash for serverless edge rate limiting; Aiven for persistent TCP backends | [upstash.md](../providers/upstash.md) · [aiven.md](../providers/aiven.md) |
| **Read-Heavy Edge KV** | **Cloudflare Workers KV** | 100k reads/day, 1,000 writes/day, 1 GB | Global config flags, short-link mappings, static caches | [cloudflare.md](../providers/cloudflare.md) |
| **Vector DB (RAG)** | **Pinecone** / **Qdrant Cloud** / **Cloudflare Vectorize** | Pinecone: 2 GB (no sleep); Qdrant: 1 GB RAM (suspends after 1 week idle); Vectorize: 5M stored dimensions | Use `Neon + pgvector` or Pinecone for lightweight RAG; Vectorize for low-latency edge | [pinecone.md](../providers/pinecone.md) · [qdrant-cloud.md](../providers/qdrant-cloud.md) |

---

## 4. Data-Loss Prevention: Zero-Cost Automated Daily Backups

Most free database tiers **do not include automated daily backups or only offer minimal point-in-time recovery**. Use [GitHub Actions](../providers/github.md) to dump, compress, and upload your database daily to [Cloudflare R2](../providers/cloudflare.md) or [Backblaze B2](../providers/backblaze.md), then ping [Healthchecks.io](../providers/healthchecks.md) to verify completion:

```yaml
name: Daily Postgres Backup to R2/B2
on:
  schedule:
    - cron: "0 19 * * *" # Daily at 19:00 UTC (03:00 UTC+8)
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

## 5. Critical Pitfall Reminders

1. **Edge connection pooling**: Cloudflare Workers and Vercel Edge cannot maintain traditional persistent TCP connections. Use `@neondatabase/serverless` or [Cloudflare Hyperdrive](../providers/cloudflare.md) (100k free accelerated pooled queries/day) when connecting to PostgreSQL.
2. **Watch out for full-table scans on row-read/RU-metered DBs**: [Turso](../providers/turso.md), [Cloudflare D1](../providers/cloudflare.md), and [TiDB Cloud](../providers/tidb-cloud.md) meter free quotas by rows read or Request Units—always index columns used in `WHERE` and `ORDER BY` clauses.
3. **Guard against 7-day inactivity pauses**: If you run a low-traffic personal site on [Supabase](../providers/supabase.md), [Appwrite](../providers/appwrite.md), or [Qdrant Cloud](../providers/qdrant-cloud.md), watch out for idle suspension policies. For critical production databases where manual wake-ups are unacceptable, prefer Neon, Turso, or D1.

---

## Related Guides
- [Zero-Cost Full-Stack Web App Architecture Guide](./zero-cost-fullstack.md)
- [Free LLM API Selection & Multi-Provider Fallback Guide](./free-ai-api-guide.md)
- [Scheduled Tasks (Cron), Async Queues & Automation Workflows Guide](./automation-cron-workflows.md)
