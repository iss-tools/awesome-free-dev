# Turso Free Tier Guide (Free Plan)

> [中文](../../zh/providers/turso.md) | **English**

[Turso](https://turso.tech/) is an edge-distributed serverless database built on **libSQL** (an open-source fork of SQLite), supporting ultra-low-latency edge read replicas, multi-tenant database-per-tenant architectures, and embedded local replica synchronization.

> **Notes**
> - Official pricing & docs: [Turso Pricing](https://turso.tech/pricing) · [Official Quickstart Docs](https://docs.turso.tech/introduction)
> - No credit card required, uses hard limits, and free databases **do not sleep or suffer cold starts after prolonged inactivity**.

---

## 1. Free Plan Quota Breakdown

| Service / Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Databases** | Up to **100** databases | [Pricing](https://turso.tech/pricing) |
| **Total Storage** | **5 GB** | [Pricing](https://turso.tech/pricing) |
| **Row Reads** | **500 million rows/month** | [Pricing](https://turso.tech/pricing) |
| **Row Writes** | **10 million rows/month** | [Pricing](https://turso.tech/pricing) |
| **Data Sync / Replication** | **3 GB/month** (for Embedded Replicas synchronization) | [Embedded Replicas Docs](https://docs.turso.tech/features/embedded-replicas/introduction) |
| **Point-in-Time Recovery (PITR)** | **1-day** point-in-time recovery retention | [PITR Docs](https://docs.turso.tech/features/point-in-time-recovery) |

---

## 2. Important Notes

1. **No sleeping, no cold starts**: Unlike some free Postgres platforms (e.g., pausing after 7 days or deleting after 30 days), Turso free databases stay online with fast response times, making them great for low-traffic personal tools and edge apps.
2. **Watch out for full-table scans burning row reads**: Billing is measured by "rows scanned (Row Reads)" rather than "request count." Be sure to add SQL indexes for frequent query predicates so a single full-table scan doesn't quickly exhaust your monthly read quota.
3. **HTTP & edge runtime compatible**: Ships with the `@libsql/client` SDK, which works directly over HTTP in Cloudflare Workers, Vercel Edge Functions, and Deno Deploy.
