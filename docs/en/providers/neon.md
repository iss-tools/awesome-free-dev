# Neon Free Tier Guide (Free Plan)

> [中文](../../zh/providers/neon.md) | **English**

[Neon](https://neon.com/) is a **Serverless PostgreSQL** cloud database built for modern serverless architectures, featuring **separation of storage and compute, automatic Scale to Zero, and Git-style Database Branching**. It is also one of the most popular Postgres options on the Vercel Marketplace.

> **Notes**
> - Official pricing and docs: [Neon Pricing](https://neon.com/pricing) · [Free Plan Overview](https://neon.com/docs/introduction/plans#free-plan)
> - No credit card required to get started, with zero risk of overage charges.

---

## 1. Free Plan Quota Details

| Service / Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Projects & Branches** | Up to **100 projects**; up to **10 Branches** per project | [Plans Comparison](https://neon.com/docs/introduction/plans) |
| **Storage Capacity** | **1 GB** per project (**20 GB** total cap across all projects in an account) | [Plans Comparison](https://neon.com/docs/introduction/plans) |
| **Compute Hours** | **100 CU-hours** per project per month (Capacity Unit hours) | [Compute Billing Docs](https://neon.com/docs/introduction/manage-billing) |
| **Autoscaling** | Scales automatically up to **2 CU (~8 GB RAM)** when active | [Autoscaling Docs](https://neon.com/docs/introduction/autoscaling) |
| **Scale to Zero** | Suspends automatically after **5 minutes of inactivity** to save compute hours; wakes in milliseconds to hundreds of milliseconds on new connections | [Scale to Zero Docs](https://neon.com/docs/introduction/scale-to-zero) |
| **Public Data Transfer** | **5 GB** per project per month | [Plans Comparison](https://neon.com/docs/introduction/plans) |
| **Point-in-Time Restore History** | Retains **6 hours** of instant restore history (up to 1 GB of data changes) | [Point-in-Time Restore Docs](https://neon.com/docs/introduction/point-in-time-restore) |

---

## 2. Important Notes

1. **How CU-hours are calculated**: 1 CU ≈ 1 vCPU + 4 GB RAM. If you set the autoscaling cap lower (e.g., 0.25 CU), 100 CU-hours can sustain around **400 hours** of active runtime. Combined with 5-minute auto-suspend, this is more than enough for most personal projects.
2. **`pgvector` and serverless driver support**: Includes the `pgvector` extension out of the box and provides the HTTP/WebSocket-based [`@neondatabase/serverless`](https://neon.com/docs/serverless/serverless-driver) driver, which runs directly in non-TCP environments such as Cloudflare Workers and Vercel Edge.
3. **No deletion anxiety from idle timeouts**: Unlike Render Free Postgres (expires after 30 days) or Supabase (pauses after 7 days and requires manual wake-up), Neon only suspends compute nodes when idle and wakes seamlessly on incoming requests.
