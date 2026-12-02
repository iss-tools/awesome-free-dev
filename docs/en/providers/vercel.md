# Vercel Free Tier Guide (Hobby Plan)

> [中文](../../zh/providers/vercel.md) | **English**

[Vercel](https://vercel.com/) is the modern frontend and full-stack deployment platform created by the team behind Next.js. Its **Hobby Plan ($0/month)** is built for personal and non-commercial projects, with native Git auto-deployments, Preview Deployments, a global edge network, and **Fluid Compute** serverless execution.

> **Notes**
> - Official plans & limits: [Vercel Pricing](https://vercel.com/pricing) · [Hobby Plan Docs](https://vercel.com/docs/plans/hobby) · [Platform Limits Overview](https://vercel.com/docs/limits)
> - **Card & commercial use**: No credit card required to sign up; the Hobby Plan is **strictly limited to personal, non-commercial use**. Commercial websites or revenue-generating projects must upgrade to the Pro Plan (starting at $20/user/month).

---

## 1. Hosting, Networking & Builds

| Service / Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **[Fast Data Transfer (Bandwidth)](https://vercel.com/docs/pricing/networking)** | **100 GB/month** (no pay-as-you-go overage purchase; exceeding the limit may trigger pause/throttling) | [Networking Pricing](https://vercel.com/docs/pricing/networking) |
| **[Edge Requests](https://vercel.com/docs/pricing/networking)** | **1 million/month** | [Networking Pricing](https://vercel.com/docs/pricing/networking) |
| **[Builds & Deployments](https://vercel.com/docs/deployments/builds)** | Up to **45 minutes** per build; ~**100 hours** total/month; **1 concurrent build** (queued); up to 100 deployments/day | [Platform Limits](https://vercel.com/docs/limits) |
| **Projects & Custom Domains** | Up to **200 projects**; custom domains and automatic HTTPS certificates supported per project | [Hobby Plan](https://vercel.com/docs/plans/hobby) |
| **[Image Optimization](https://vercel.com/docs/image-optimization)** | **5,000 image transformations/month** | [Image Optimization Pricing](https://vercel.com/docs/image-optimization/limits-and-pricing) |

---

## 2. Serverless Compute (Functions & Fluid Compute)

Vercel Functions run on the **[Fluid Compute](https://vercel.com/docs/fluid-compute)** runtime by default, billing only for actual CPU compute time (I/O wait time for databases or external APIs does not consume Active CPU).

| Service / Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **[Vercel Functions Invocations](https://vercel.com/docs/functions)** | **1 million/month** | [Fluid Compute Pricing](https://vercel.com/docs/fluid-compute/pricing) |
| **Active CPU Time** | **4 CPU hours/month** (excludes I/O wait time) | [Fluid Compute Pricing](https://vercel.com/docs/fluid-compute/pricing) |
| **Provisioned Memory** | **360 GB-hours/month** (up to **2 GB RAM / 1 vCPU** per function) | [Fluid Compute Pricing](https://vercel.com/docs/fluid-compute/pricing) |
| **Max Execution Duration** | Default and max up to **300 seconds (5 minutes)** (with Fluid Compute enabled) | [Function Duration Config](https://vercel.com/docs/functions/configuring-functions/duration) |
| **[Cron Jobs](https://vercel.com/docs/cron-jobs)** | Up to **100** cron jobs, but triggered **at most once per day** (high-frequency minute-level schedules are not supported on Hobby) | [Cron Jobs Usage & Pricing](https://vercel.com/docs/cron-jobs/usage-and-pricing) |

---

## 3. Storage, Config & Observability

| Service / Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **[Vercel Blob](https://vercel.com/docs/vercel-blob)** (Object Storage) | **1 GB/month** storage; **10,000** simple operations/month (reads, etc.); **2,000** advanced operations/month (`put`/`list`/`copy`, etc.); **10 GB/month** data transfer | [Blob Usage & Pricing](https://vercel.com/docs/vercel-blob/usage-and-pricing) |
| **[Edge Config](https://vercel.com/docs/edge-config)** | Up to **1** store, max size **8 KB**; **100,000 reads/month** | [Edge Config Limits](https://vercel.com/docs/edge-config/edge-config-limits) |
| **[Web Analytics](https://vercel.com/docs/analytics)** | **50,000 events/month** | [Analytics Limits](https://vercel.com/docs/analytics/limits-and-pricing) |
| **[Speed Insights](https://vercel.com/docs/speed-insights)** | **10,000 data points/month** | [Speed Insights Limits](https://vercel.com/docs/speed-insights/limits-and-pricing) |

---

## 4. Important Notes

1. **No commercial use**: The Hobby Plan is strictly for personal hobby projects, open-source demos, and learning. Company websites, client work, or sites with monetization/ads/e-commerce require Pro or higher.
2. **Database ecosystem changes**: Vercel has consolidated its first-party database offerings into the [Vercel Marketplace](https://vercel.com/marketplace) (e.g., Neon Postgres, Upstash Redis, Supabase). Free quotas for each database follow the respective third-party provider's rules.
3. **Hard-limit overage protection**: The Hobby Plan enforces hard limits—exhausting your quota will not automatically charge your card, though your site or functions may be paused until the next billing cycle.
