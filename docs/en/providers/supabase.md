# Supabase Free Tier Guide (Free Plan)

> [中文](../../zh/providers/supabase.md) | **English**

[Supabase](https://supabase.com/) is an open-source Firebase alternative built on **PostgreSQL**, offering an all-in-one platform for database, authentication (Auth), file storage (Storage), real-time subscriptions (Realtime), and Edge Functions.

> **Notes**
> - Official pricing and details: [Supabase Pricing](https://supabase.com/pricing) · [Billing & Plans Docs](https://supabase.com/docs/guides/platform/billing-on-supabase)
> - The Free plan requires no credit card and will not auto-charge on overages, making it ideal for personal projects and MVP development.

---

## 1. Free Plan Quota Breakdown

| Service / Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Active Projects** | Up to **2** active projects (no hard limit on organizations, but free active projects are capped) | [Pricing](https://supabase.com/pricing) |
| **[PostgreSQL Database](https://supabase.com/docs/guides/database/overview)** | **500 MB** storage per project; Nano instance (shared CPU / 500 MB RAM); supports common extensions such as `pgvector` | [Database Overview](https://supabase.com/docs/guides/database/overview) |
| **[Authentication](https://supabase.com/docs/guides/auth)** | **50,000 MAU** (Monthly Active Users); supports email, OAuth social login, and magic links | [Auth Docs](https://supabase.com/docs/guides/auth) |
| **[Storage](https://supabase.com/docs/guides/storage)** | **1 GB** storage space; **50 MB** max file upload size | [Storage Docs](https://supabase.com/docs/guides/storage) |
| **[Edge Functions](https://supabase.com/docs/guides/functions)** | **500,000 invocations/month** (Deno runtime) | [Edge Functions Docs](https://supabase.com/docs/guides/functions) |
| **[Realtime](https://supabase.com/docs/guides/realtime)** | **2 million messages/month**; peak **200** concurrent connections | [Realtime Limits](https://supabase.com/docs/guides/realtime/limits) |
| **Egress** | **5 GB/month** (plus 5 GB Cached Egress) | [Managing Usage](https://supabase.com/docs/guides/platform/manage-your-usage/egress) |

---

## 2. Important Notes

1. **Auto-pause after 7 days of inactivity**: Projects on the Free plan are automatically paused if there is no database activity for **7 consecutive days**, requiring a manual resume in the console; projects left unresumed for a long time risk being archived.
2. **No automated daily backups**: The Free plan does not include automated daily backups or Point-in-Time Recovery (PITR). For important data, export backups periodically via `pg_dump`.
3. **Upgrade threshold**: The Pro plan starts at **$25/month** (includes $10 in compute credits, unlimited non-pausing projects, 8 GB database storage, and daily automated backups).
