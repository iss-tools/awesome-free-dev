# Zero-Cost Full-Stack Web App Architecture Guide

> [中文](../../zh/dev/zero-cost-fullstack.md) | **English**

Tailored to different project stages and compliance needs, this guide presents **4 battle-tested zero-cost full-stack architectures**, request traffic topologies, and a smooth upgrade path from **$0 to $5–$25/month**—all built using our [Provider Free-Tier Catalog](../providers/).

---

## 1. Typical Zero-Cost Full-Stack Request Topology

```mermaid
flowchart LR
    U["User Browser / App"] --> CF["Cloudflare DNS / CDN / Turnstile"]
    CF --> WEB["Frontend & API (Cloudflare Pages / Vercel)"]
    WEB --> AUTH["Authentication (Clerk / Auth0)"]
    WEB --> DB["Primary Database (Neon / Turso / D1)"]
    WEB --> CACHE["Cache & Rate Limiting (Upstash Redis)"]
    WEB --> OBJ["Files & Media (R2 / Backblaze B2 / UploadThing)"]
    WEB --> JOB["Async Jobs & Email (Inngest / Trigger.dev + Resend)"]
    WEB --> OBS["Monitoring & Logs (PostHog + Axiom + Better Stack)"]
```

---

## 2. Four Scenario-Based Full-Stack Blueprints

### Blueprint 1: Personal Projects & Non-Commercial MVPs (Best DX)

Ideal for open-source demos, hackathons, personal productivity tools, and early prototypes (**Note: Vercel Hobby strictly prohibits commercial monetization**).

| Layer | Recommended Pick | Free Tier Highlights | Gotcha |
| :--- | :--- | :--- | :--- |
| **Frontend & Full-Stack API** | [Vercel](../providers/vercel.md) | 100 GB bandwidth + Fluid Compute 1M invocations | **Strictly non-commercial** |
| **Primary Database** | [Neon](../providers/neon.md) or [Turso](../providers/turso.md) | Neon: 100 CU-hrs auto-wake, never deletes DB; Turso: 500M row reads, zero cold start | Avoid Render's 30-day expiring DB |
| **Authentication** | [Clerk](../providers/clerk.md) | 50,000 MRU, minutes to integrate in Next.js | Shows Clerk branding, no MFA |
| **File Upload & Storage** | [UploadThing](../providers/uploadthing.md) or [Backblaze B2](../providers/backblaze.md) | UploadThing: 2 GB quick setup; B2: 10 GB, no card required | UploadThing free files are public by default |
| **Cache, Rate Limit & Cron** | [Upstash](../providers/upstash.md) | Redis 500k commands/mo + QStash 500 messages/day | Workaround for Vercel Hobby's 1/day Cron limit |
| **Long Async Jobs** | [Inngest](../providers/inngest.md) or [Trigger.dev](../providers/trigger-dev.md) | Inngest: 50k runs/mo; Trigger.dev: $5/mo credit, no timeout | Coarsen `step.run` steps to save quota |
| **Transactional Email** | [Resend](../providers/resend.md) | 3,000 emails/mo, native React Email support | Hard cap of 100 emails/day |
| **Analytics, Logs & Uptime** | [PostHog](../providers/posthog.md) + [Axiom](../providers/axiom.md) + [Better Stack](../providers/better-stack.md) | 1M events + 500 GB logs + 10 uptime monitors | Proxy PostHog to bypass ad blockers |

### Blueprint 2: Commercial-Ready, Low-Risk Edge Full-Stack (Strongly Recommended)

Built for indie SaaS products, global micro-tools, and commercial web apps—featuring **commercial permission, zero egress fees, and ultra-low upgrade costs**.

| Layer | Recommended Pick | Free Tier Highlights | Upgrade Threshold |
| :--- | :--- | :--- | :--- |
| **DNS / CDN / Security** | [Cloudflare](../providers/cloudflare.md) | Unlimited CDN traffic, DDoS protection, Turnstile CAPTCHA | Free tier suffices long-term |
| **Frontend & Edge Compute** | [Cloudflare Pages & Workers](../providers/cloudflare.md) | Unlimited static bandwidth + Workers 100k req/day | Workers Paid is just $5/mo |
| **Database & Object Storage** | [Cloudflare D1 + R2](../providers/cloudflare.md) (or [TiDB Cloud](../providers/tidb-cloud.md) / [Turso](../providers/turso.md)) | D1: 5 GB / 5M row reads/day; R2: 10 GB with $0 egress | Add aggressive caching on R2 to prevent abuse |
| **Authentication** | [Auth0](../providers/auth0.md) or open-source Better Auth (on D1/Neon) | Auth0: 25,000 MAU including 1 enterprise SSO | Self-hosted auth incurs $0 MAU bills |
| **Email Delivery** | [Brevo](../providers/brevo.md) or [Resend](../providers/resend.md) | Brevo: 300 emails/day (~9,000/mo) | Always configure SPF/DKIM/DMARC |
| **Headless CMS** | [Sanity](../providers/sanity.md) | 1M CDN requests + 100 GB storage/bandwidth | Enable `useCdn: true` |

### Blueprint 3: China-Accessible Stack

For visitors in Mainland China, direct overseas connections suffer high latency and instability. Recommended pairings:

- **ICP-Filed Domains**: [Tencent Cloud EdgeOne Free](../providers/tencent-cloud.md) (domestic edge acceleration + Pages) + [Alibaba Cloud Function Compute (FC)](../providers/aliyun.md) (1M free invocations/mo) + [SiliconFlow](../providers/siliconflow.md) / [Zhipu BigModel](../providers/zhipu-bigmodel.md) / [Alibaba Cloud Bailian](../providers/aliyun.md) (China-direct AI APIs).
- **Non-ICP Domains (Global / APAC Acceleration)**: [Cloudflare Pages](../providers/cloudflare.md) or [Alibaba Cloud ESA International](../providers/aliyun.md) / [Zeabur APAC Nodes](../providers/zeabur.md).

### Blueprint 4: Traditional Containers / Self-Hosted Stack

For developers preferring Docker Compose, long-lived Go / Java / Python backends, or full control over databases and background workers:

- **Compute Host**: [Oracle Cloud ARM VM](../providers/oracle.md) (10 TB/mo egress + 200 GB block storage), or auto-scaling [Fly.io](../providers/fly-io.md) / [Google Cloud Run](../providers/google.md) / [Azure Container Apps](../providers/azure.md).
- **Tunneling & Ops**: Expose public web apps via [Cloudflare Tunnel](../providers/cloudflare.md); manage private SSH / DB access via [Tailscale](../providers/tailscale.md).
- **Full-Stack Observability**: Push host & container metrics/logs to [Grafana Cloud](../providers/grafana-cloud.md) (50 GB logs + 10k metrics), public uptime probes to [Better Stack](../providers/better-stack.md) / [UptimeRobot](../providers/uptimerobot.md), and backup heartbeats to [Healthchecks.io](../providers/healthchecks.md).

---

## 3. Smooth Upgrade Path From $0 to Commercial Scale

Once a project is validated, a tiny budget solves 90% of scaling bottlenecks:

1. **Stage 1 ($0/mo · Validation)**: Run strictly on Blueprint 1 or 2 to validate retention and willingness to pay.
2. **Stage 2 ($5/mo · First Paying Users)**: Upgrade to **[Cloudflare Workers Paid ($5/mo)](../providers/cloudflare.md)** (unlocks 10M+ requests, 25B D1 row reads, and extended CPU time) or **[Railway Hobby / Zeabur Dev ($5/mo)](../providers/railway.md)** to keep backend services always-on without sleeping.
3. **Stage 3 ($20–$30/mo · Steady Revenue)**: Upgrade selectively at real bottlenecks—Vercel Pro ($20/mo) for commercial Next.js hosting, or Neon / Supabase paid tiers for automated daily snapshots and high-concurrency connection pooling.

---

## 4. Universal Pitfalls Checklist

1. **Distinguish Hard Caps from Pay-As-You-Go Overages**: For services that allow overage billing (Cloudflare R2, AWS, GCP, Azure, Fly.io, Alibaba Cloud Bailian), configure **budget alerts** or **hard spend caps** on day one.
2. **Watch Database Auto-Pause Policies**: [Supabase](../providers/supabase.md) and [Appwrite](../providers/appwrite.md) pause projects after 7 days of inactivity; [Render Free Postgres](../providers/render.md) expires and deletes databases after 30 days. For unattended long-running apps, prefer [Neon](../providers/neon.md), [Turso](../providers/turso.md), [TiDB Cloud](../providers/tidb-cloud.md), or [Cloudflare D1](../providers/cloudflare.md).
3. **Decouple Heavy Static Assets From App Bandwidth**: Never serve images, videos, or installers directly through Vercel (100 GB) or Netlify (20 Credits/GB) bandwidth—offload them to zero-egress object storage.

---

## Related Guides
- [Free Cloud Database & Cache Selection Guide](./database-selection.md)
- [Serverless Functions, Container Hosting & Free VPS Guide](./serverless-containers.md)
- [Zero-Cost Image Hosting & Media Acceleration Guide](./free-image-hosting.md)
- [Zero-Cost User Authentication & Transactional Email Guide](./auth-and-email.md)
