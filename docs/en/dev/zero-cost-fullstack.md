# Zero-Cost Full-Stack Web App Architecture Guide

> [中文](../../zh/dev/zero-cost-fullstack.md) | **English**

Tailored to different project stages and compliance needs, this guide presents **4 battle-tested zero-cost full-stack architectures**, an executive comparison matrix across blueprints, request traffic topologies, and a smooth upgrade path from **$0 to $5–$25/month**—all built using our [Provider Free-Tier Catalog](../providers/) with direct official pricing links.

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

## 2. Executive Comparison Across the 4 Blueprints

| Dimension | Blueprint 1: Non-Commercial MVP | Blueprint 2: Commercial Edge Stack (Top Pick) | Blueprint 3: China-Accessible Stack | Blueprint 4: Self-Hosted Containers / VPS |
| :--- | :--- | :--- | :--- | :--- |
| **Commercial License** | **Prohibited** (bound by Vercel Hobby) | **Allowed** (all core layers permit SaaS) | **Allowed** (requires ICP & real-name KYC) | **Allowed** (self-hosted or compliant cloud) |
| **Card / KYC Requirement** | Mostly card-free (except R2) | Card required for R2; most others card-free | Tencent / Alibaba Cloud **require KYC** | Card required for Oracle / GCP / Azure / Fly |
| **Mainland China Latency** | Fair (overseas Vercel routes fluctuate) | Good globally (Cloudflare Pages; no China PoPs) | **Best** (EdgeOne + FC domestic nodes) | Fair (overseas VM regions) |
| **Cold-Start / Sleep Risk** | Low (Neon wakes in ms; no 7-day pause) | **Minimal** (Workers / D1 / Turso never sleep) | Low (FC scales fast from cold start) | Medium (Fly / Cloud Run scale-to-zero) |
| **Migration Portability** | High (standard Postgres / Next.js) | Low–Medium (Workers / D1 adapters) | High (standard containers / HTTP handlers) | **Highest** (portable Docker Compose) |
| **First Paid Upgrade** | Vercel Pro **$20/mo** | Workers Paid **$5/mo** | Pay-as-you-go / resource packs | Fly / Zeabur / VPS **$5/mo** |

---

## 3. Four Scenario-Based Full-Stack Blueprints

### Blueprint 1: Personal Projects & Non-Commercial MVPs (Best DX)

Ideal for open-source demos, hackathons, personal productivity tools, and early prototypes (**Note: Vercel Hobby strictly prohibits commercial monetization**).

| Layer | Recommended Pick | Free Tier Highlights | Card & Commercial Policy | Gotcha | Docs & Official Links |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Frontend & Full-Stack API** | **Vercel** | 100 GB bandwidth + Fluid Compute 1M invocations | No card; **non-commercial only** | Hard cap pauses site cleanly | [Guide](../providers/vercel.md) · [Pricing](https://vercel.com/pricing) |
| **Primary Database** | **Neon** / **Turso** | Neon: 100 CU-hrs; Turso: 500M row reads, 0 cold start | Card-free; commercial OK | Avoid Render's 30-day expiring DB | [Neon](../providers/neon.md) ([Site](https://neon.com/pricing)) · [Turso](../providers/turso.md) ([Site](https://turso.tech/pricing)) |
| **Authentication** | **Clerk** | 50,000 MRU, minutes to integrate in Next.js | Card-free; commercial OK | Shows Clerk branding, no MFA | [Guide](../providers/clerk.md) · [Pricing](https://clerk.com/pricing) |
| **File Upload & Storage** | **UploadThing** / **Backblaze B2** | UploadThing: 2 GB DX; B2: 10 GB | Both card-free | UploadThing free files are public by default | [UploadThing](../providers/uploadthing.md) ([Site](https://uploadthing.com/pricing)) · [B2](../providers/backblaze.md) |
| **Cache & Light Cron** | **Upstash** | Redis 500k commands/mo + QStash 500 msgs/day | Card-free | Bypasses Vercel Hobby's 1/day Cron cap | [Guide](../providers/upstash.md) · [Pricing](https://upstash.com/pricing) |
| **Long Async Jobs** | **Inngest** / **Trigger.dev** | Inngest: 50k runs/mo; Trigger.dev: $5/mo credit | Card-free | Coarsen `step.run` steps to save quota | [Inngest](../providers/inngest.md) · [Trigger.dev](../providers/trigger-dev.md) |
| **Transactional Email** | **Resend** | 3,000 emails/mo, native React Email | Card-free | Hard cap of 100 emails/day | [Guide](../providers/resend.md) · [Pricing](https://resend.com/pricing) |
| **Analytics, Logs & Uptime** | **PostHog** + **Axiom** + **Better Stack** | 1M events + 500 GB logs + 10 monitors | Card-free | Proxy PostHog to bypass ad blockers | [PostHog](../providers/posthog.md) · [Axiom](../providers/axiom.md) · [Better Stack](../providers/better-stack.md) |

### Blueprint 2: Commercial-Ready, Low-Risk Edge Full-Stack (Strongly Recommended)

Built for indie SaaS products, global micro-tools, and commercial web apps—featuring **commercial permission, zero egress fees, and ultra-low upgrade costs**.

| Layer | Recommended Pick | Free Tier Highlights | Card Requirement | Upgrade Threshold | Docs & Official Links |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **DNS / CDN / Security** | **Cloudflare** | Unlimited CDN traffic, DDoS protection, Turnstile | Card-free base plan | Free tier suffices long-term | [Guide](../providers/cloudflare.md) · [Plans](https://www.cloudflare.com/plans/) |
| **Frontend & Edge Compute** | **Cloudflare Pages & Workers** | Unlimited static bandwidth + Workers 100k req/day | Card-free | Workers Paid is just $5/mo | [Guide](../providers/cloudflare.md) · [Pricing](https://www.cloudflare.com/plans/developer-platform/) |
| **Database & Object Storage** | **D1 + R2** (or **TiDB** / **Turso**) | D1: 5 GB / 5M reads/day; R2: 10 GB $0 egress | Card for R2; TiDB/Turso card-free | Add aggressive caching on R2 | [Cloudflare](../providers/cloudflare.md) · [TiDB](../providers/tidb-cloud.md) |
| **Authentication** | **Auth0** (or self-hosted Better Auth) | Auth0: 25,000 MAU including 1 enterprise SSO | Card-free | Self-hosted auth incurs $0 MAU bills | [Guide](../providers/auth0.md) · [Pricing](https://auth0.com/pricing) |
| **Email Delivery** | **Brevo** or **Resend** | Brevo: 300 emails/day (~9,000/mo) | Card-free | Always configure SPF/DKIM/DMARC | [Brevo](../providers/brevo.md) ([Pricing](https://www.brevo.com/pricing/)) |
| **Headless CMS** | **Sanity** | 1M CDN requests + 100 GB storage/bandwidth | Card-free | Enable `useCdn: true` | [Guide](../providers/sanity.md) · [Pricing](https://www.sanity.io/pricing) |

### Blueprint 3: China-Accessible Stack

For visitors in Mainland China, direct overseas connections suffer high latency and instability. Recommended pairings:

- **ICP-Filed Domains**: [Tencent Cloud EdgeOne Free](../providers/tencent-cloud.md) ([Site](https://edgeone.ai/), domestic edge acceleration + Pages) + [Alibaba Cloud Function Compute (FC)](../providers/aliyun.md) ([Free Tier](https://free.aliyun.com/), 1M free invocations/mo) + [SiliconFlow](../providers/siliconflow.md) ([Docs](https://docs.siliconflow.cn/docs/userguide/introduction)) / [Zhipu BigModel](../providers/zhipu-bigmodel.md) ([Site](https://open.bigmodel.cn/)) / [Alibaba Cloud Bailian](../providers/aliyun.md) ([Console](https://bailian.console.aliyun.com/)).
- **Non-ICP Domains (Global / APAC Acceleration)**: [Cloudflare Pages](../providers/cloudflare.md) or [Alibaba Cloud ESA International](../providers/aliyun.md) / [Zeabur APAC Nodes](../providers/zeabur.md) ([Pricing](https://zeabur.com/pricing)).

### Blueprint 4: Traditional Containers / Self-Hosted Stack

For developers preferring Docker Compose, long-lived Go / Java / Python backends, or full control over databases and background workers:

- **Compute Host**: [Oracle Cloud ARM VM](../providers/oracle.md) ([Free Tier](https://www.oracle.com/cloud/free/), 10 TB/mo egress + 200 GB block storage), or auto-scaling [Fly.io](../providers/fly-io.md) ([Pricing](https://fly.io/pricing)) / [Google Cloud Run](../providers/google.md) ([Free Tier](https://cloud.google.com/free)) / [Azure Container Apps](../providers/azure.md) ([Free Services](https://azure.microsoft.com/en-us/pricing/free-services)).
- **Tunneling & Ops**: Expose public web apps via [Cloudflare Tunnel](../providers/cloudflare.md); manage private SSH / DB access via [Tailscale](../providers/tailscale.md) ([Pricing](https://tailscale.com/pricing)).
- **Full-Stack Observability**: Push host & container metrics/logs to [Grafana Cloud](../providers/grafana-cloud.md) ([Pricing](https://grafana.com/pricing/)), public uptime probes to [Better Stack](../providers/better-stack.md) / [UptimeRobot](../providers/uptimerobot.md) ([Pricing](https://uptimerobot.com/pricing/)), and backup heartbeats to [Healthchecks.io](../providers/healthchecks.md) ([Pricing](https://healthchecks.io/pricing/)).

---

## 4. Smooth Upgrade Path From $0 to Commercial Scale

Once a project is validated, a tiny budget solves 90% of scaling bottlenecks:

1. **Stage 1 ($0/mo · Validation)**: Run strictly on Blueprint 1 or 2 to validate retention and willingness to pay.
2. **Stage 2 ($5/mo · First Paying Users)**: Upgrade to **[Cloudflare Workers Paid ($5/mo)](../providers/cloudflare.md)** (unlocks 10M+ requests, 25B D1 row reads, and extended CPU time) or **[Railway Hobby / Zeabur Dev ($5/mo)](../providers/railway.md)** to keep backend services always-on without sleeping.
3. **Stage 3 ($20–$30/mo · Steady Revenue)**: Upgrade selectively at real bottlenecks—Vercel Pro ($20/mo) for commercial Next.js hosting, or Neon / Supabase paid tiers for automated daily snapshots and high-concurrency connection pooling.

---

## 5. Universal Pitfalls Checklist

1. **Distinguish Hard Caps from Pay-As-You-Go Overages**: For services that allow overage billing (Cloudflare R2, AWS, GCP, Azure, Fly.io, Alibaba Cloud Bailian), configure **budget alerts** or **hard spend caps** on day one.
2. **Watch Database Auto-Pause Policies**: [Supabase](../providers/supabase.md) and [Appwrite](../providers/appwrite.md) pause projects after 7 days of inactivity; [Render Free Postgres](../providers/render.md) expires and deletes databases after 30 days. For unattended long-running apps, prefer [Neon](../providers/neon.md), [Turso](../providers/turso.md), [TiDB Cloud](../providers/tidb-cloud.md), or [Cloudflare D1](../providers/cloudflare.md).
3. **Decouple Heavy Static Assets From App Bandwidth**: Never serve images, videos, or installers directly through Vercel (100 GB) or Netlify (20 Credits/GB) bandwidth—offload them to zero-egress object storage.

---

## 6. Referenced Providers & Official Links

| Provider | Handbook Doc | Official Site & Pricing | Official Docs |
| :--- | :--- | :--- | :--- |
| **Cloudflare** | [cloudflare.md](../providers/cloudflare.md) | [Plans](https://www.cloudflare.com/plans/) | [Developer Platform](https://www.cloudflare.com/plans/developer-platform/) |
| **Vercel** | [vercel.md](../providers/vercel.md) | [Pricing](https://vercel.com/pricing) | [Hobby Plan Docs](https://vercel.com/docs/plans/hobby) |
| **Neon** | [neon.md](../providers/neon.md) | [Pricing](https://neon.com/pricing) | [Plans Docs](https://neon.com/docs/introduction/plans) |
| **Turso** | [turso.md](../providers/turso.md) | [Pricing](https://turso.tech/pricing) | [Turso Docs](https://docs.turso.tech/introduction) |
| **TiDB Cloud** | [tidb-cloud.md](../providers/tidb-cloud.md) | [Pricing](https://www.pingcap.com/tidb-cloud-pricing-details/) | [Cluster Tiers Docs](https://docs.pingcap.com/tidbcloud/select-cluster-tier/) |
| **Clerk / Auth0** | [clerk.md](../providers/clerk.md) · [auth0.md](../providers/auth0.md) | [Clerk](https://clerk.com/pricing) · [Auth0](https://auth0.com/pricing) | [Clerk Docs](https://clerk.com/docs) · [Auth0 Docs](https://auth0.com/docs) |
| **Upstash / Inngest / Trigger.dev** | [upstash.md](../providers/upstash.md) · [inngest.md](../providers/inngest.md) · [trigger-dev.md](../providers/trigger-dev.md) | [Upstash](https://upstash.com/pricing) · [Inngest](https://www.inngest.com/pricing) · [Trigger.dev](https://trigger.dev/pricing) | [Upstash Docs](https://upstash.com/docs/introduction) · [Trigger Limits](https://trigger.dev/docs/limits) |
| **Resend / Brevo** | [resend.md](../providers/resend.md) · [brevo.md](../providers/brevo.md) | [Resend](https://resend.com/pricing) · [Brevo](https://www.brevo.com/pricing/) | [Resend Docs](https://resend.com/docs/introduction) · [Brevo Docs](https://developers.brevo.com/) |
| **PostHog / Axiom / Better Stack** | [posthog.md](../providers/posthog.md) · [axiom.md](../providers/axiom.md) · [better-stack.md](../providers/better-stack.md) | [PostHog](https://posthog.com/pricing) · [Axiom](https://axiom.co/pricing) · [Better Stack](https://betterstack.com/pricing) | [PostHog Docs](https://posthog.com/docs) · [Axiom Limits](https://axiom.co/docs/reference/limits) |
| **Tencent / Alibaba / Oracle / Fly.io** | [tencent-cloud.md](../providers/tencent-cloud.md) · [aliyun.md](../providers/aliyun.md) · [oracle.md](../providers/oracle.md) · [fly-io.md](../providers/fly-io.md) | [EdgeOne](https://edgeone.ai/) · [Aliyun Free](https://free.aliyun.com/) · [OCI](https://www.oracle.com/cloud/free/) · [Fly](https://fly.io/pricing) | [OCI Always Free](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Fly Pricing Docs](https://fly.io/docs/about/pricing/) |

---

## Related Guides
- [Free Cloud Databases & Caching Selection Guide](./database-selection.md)
- [Serverless Functions, Container Hosting & Free VPS Guide](./serverless-containers.md)
- [Zero-Cost Image Hosting & Media Acceleration Guide](./free-image-hosting.md)
- [Zero-Cost User Authentication & Transactional Email Guide](./auth-and-email.md)
