# Free Cloud Databases & Caching Selection Guide

> [中文](../../zh/dev/database-selection.md) | **English**

The biggest pitfalls with free databases are rarely storage limits—they are **cold-start wake-up latency, 7-day inactivity pauses, 30-day hard deletions**, or **lacking a serverless driver for edge runtimes**. This guide provides a selection decision tree, multi-dimensional comparison tables, and a zero-cost automated backup script.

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

## 2. Relational Databases Multi-Dimensional Comparison

| Database Type | Recommended Provider | Core Free Quota | Sleep / Expiration Policy (Critical!) | Edge/HTTP & Branching/Backup | Card Required | Docs & Official Links |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **PostgreSQL** | **Neon** | 100 projects, 1 GB/project (20 GB total), 100 CU-hrs/mo | Suspends after 5 min idle; **auto-wakes in ms, never deletes data** | Native HTTP/WS · DB branching · 6h PITR | No card | [Guide](../providers/neon.md) · [Pricing](https://neon.com/pricing) |
| **PostgreSQL (Full-Stack BaaS)** | **Supabase** | 2 active projects, 500 MB + 50k MAU Auth + Storage | **Auto-pauses after 7 consecutive days idle** (manual resume) | REST / PostgREST · No automated daily backups on Free | No card | [Guide](../providers/supabase.md) · [Pricing](https://supabase.com/pricing) |
| **PostgreSQL / MySQL** | **Aiven** | Single node 1 vCPU / 1 GB RAM / **5 GB disk** | May sleep after prolonged inactivity | Standard TCP · No managed PITR | No card | [Guide](../providers/aiven.md) · [Pricing](https://aiven.io/pricing) |
| **MySQL (Distributed)** | **TiDB Cloud Starter** | Up to **5 clusters**, **5 GiB row + 5 GiB col + 50M RU/mo** each | Auto-scales down; **never deletes data** | Native Serverless HTTP · Branching supported | No card | [Guide](../providers/tidb-cloud.md) · [Pricing](https://www.pingcap.com/tidb-cloud-pricing-details/) |
| **SQL Server** | **Azure SQL Database** | Up to **10 DBs**, **32 GB + 100k vCore-sec/mo** each | Optional **auto-pause at limit ($0 overages)** | Standard TDS | Card required | [Guide](../providers/azure.md) · [Free Services](https://azure.microsoft.com/en-us/pricing/free-services) |
| **SQLite (Edge)** | **Turso** | 100 DBs, 5 GB, **500M reads + 10M writes/mo** | **No sleep, no cold starts** | Native HTTP (`@libsql/client`) · Embedded replicas | No card | [Guide](../providers/turso.md) · [Pricing](https://turso.tech/pricing) |
| **SQLite (Edge)** | **Cloudflare D1** | 10 DBs, 5 GB total, **5M reads + 100k writes/day** | **No sleep, no cold starts** | Native Workers Binding · 30-day Time Travel | No card | [Guide](../providers/cloudflare.md) · [Plans](https://www.cloudflare.com/plans/developer-platform/) |
| **PostgreSQL (Testing Only)** | **Render Postgres** | 1 DB, 1 GB storage | **Expires and permanently deletes after 30 days** | Standard TCP · Hard deletion at day 30 | No card | [Guide](../providers/render.md) · [Pricing](https://render.com/pricing) |

---

## 3. NoSQL, Real-Time Backends, Caching & Vector Databases

| Category | Recommended Provider | Core Free Quota | Sleep / Retention Policy | Protocol & SDK Support | Card Required | Docs & Official Links |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Document DB** | **MongoDB Atlas (M0)** | 512 MB, 3-node replica set, 3 search indexes | Pauses after 60 days without connections | MongoDB drivers + Data API | No card | [Guide](../providers/mongodb.md) · [Pricing](https://www.mongodb.com/pricing) |
| **Serverless NoSQL** | **AWS DynamoDB** / **Firestore** | DynamoDB: 25 GB + 25 WCU/RCU; Firestore: 1 GiB + 50k reads/day | Always-on, no sleep | AWS SDK / Firebase SDK | AWS card / Firebase base no-card | [AWS](../providers/aws.md) · [Google](../providers/google.md) |
| **Real-Time Reactive Backend** | **Convex** | 1M function calls/mo, 0.5 GB storage, 20 GB-hr Actions | No 7-day pause | Native TypeScript live queries | No card | [Guide](../providers/convex.md) · [Pricing](https://www.convex.dev/pricing) |
| **Full-Stack BaaS** | **Appwrite Cloud** | 2 projects, 75k MAU, 500k reads + 250k writes/mo | **Pauses after 7 days idle** | REST / GraphQL / multi-platform SDKs | No card | [Guide](../providers/appwrite.md) · [Pricing](https://appwrite.io/pricing) |
| **Redis / Caching & Rate Limiting** | **Upstash Redis** / **Aiven Valkey** | Upstash: 500k commands/mo; Aiven: 1 GB RAM VM | Upstash may archive on zero activity | Upstash REST API; Aiven native TCP | Both card-free | [Upstash](../providers/upstash.md) ([Pricing](https://upstash.com/pricing)) · [Aiven](../providers/aiven.md) |
| **Read-Heavy Edge KV** | **Cloudflare Workers KV** | 100k reads/day, 1,000 writes/day, 1 GB | Persistent | Workers Binding / REST | No card | [Guide](../providers/cloudflare.md) · [Plans](https://www.cloudflare.com/plans/developer-platform/) |
| **Vector DB (RAG)** | **Pinecone** / **Qdrant Cloud** / **Vectorize** | Pinecone: 2 GB; Qdrant: 1 GB RAM; Vectorize: 5M dimensions | Pinecone: no sleep; Qdrant: 1-week idle suspend | HTTP REST / gRPC / Workers Binding | Card-free start | [Pinecone](../providers/pinecone.md) · [Qdrant](../providers/qdrant-cloud.md) |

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

## 6. Referenced Providers & Official Links

| Provider | Handbook Doc | Official Site & Pricing | Docs & Limits |
| :--- | :--- | :--- | :--- |
| **Neon** | [neon.md](../providers/neon.md) | [Pricing](https://neon.com/pricing) | [Free Plan Docs](https://neon.com/docs/introduction/plans#free-plan) |
| **Supabase** | [supabase.md](../providers/supabase.md) | [Pricing](https://supabase.com/pricing) | [Billing & Pausing](https://supabase.com/docs/guides/platform/billing-on-supabase) |
| **TiDB Cloud** | [tidb-cloud.md](../providers/tidb-cloud.md) | [Pricing](https://www.pingcap.com/tidb-cloud-pricing-details/) | [Cluster Tiers](https://docs.pingcap.com/tidbcloud/select-cluster-tier/) |
| **Turso** | [turso.md](../providers/turso.md) | [Pricing](https://turso.tech/pricing) | [Turso Docs](https://docs.turso.tech/introduction) |
| **Aiven** | [aiven.md](../providers/aiven.md) | [Pricing](https://aiven.io/pricing) | [Free Plan Docs](https://aiven.io/docs/platform/concepts/free-plan) |
| **MongoDB Atlas** | [mongodb.md](../providers/mongodb.md) | [Pricing](https://www.mongodb.com/pricing) | [M0 Limitations](https://www.mongodb.com/docs/atlas/reference/free-shared-limitations/) |
| **Convex / Appwrite** | [convex.md](../providers/convex.md) · [appwrite.md](../providers/appwrite.md) | [Convex](https://www.convex.dev/pricing) · [Appwrite](https://appwrite.io/pricing) | [Convex Limits](https://docs.convex.dev/production/state/limits) · [Appwrite Docs](https://appwrite.io/docs) |
| **Upstash / Pinecone / Qdrant** | [upstash.md](../providers/upstash.md) · [pinecone.md](../providers/pinecone.md) · [qdrant-cloud.md](../providers/qdrant-cloud.md) | [Upstash](https://upstash.com/pricing) · [Pinecone](https://www.pinecone.io/pricing/) · [Qdrant](https://qdrant.tech/pricing/) | [Upstash](https://upstash.com/docs/introduction) · [Pinecone Limits](https://docs.pinecone.io/reference/api/database-limits) · [Qdrant Docs](https://qdrant.tech/documentation/cloud/cluster-scaling/) |

---

## Related Guides
- [Zero-Cost Full-Stack Web App Architecture Guide](./zero-cost-fullstack.md)
- [Free LLM API Selection & Multi-Provider Fallback Guide](./free-ai-api-guide.md)
- [Scheduled Tasks (Cron), Async Queues & Automation Workflows Guide](./automation-cron-workflows.md)
