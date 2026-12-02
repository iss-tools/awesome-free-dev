# Cloudflare Free Tier Guide

> [中文](../../zh/providers/cloudflare.md) | **English**

[Cloudflare](https://www.cloudflare.com/) offers one of the broadest free tiers in the industry, spanning CDN/DNS, security protection, serverless compute, storage/databases, AI inference, and Zero Trust networking—with **zero egress fees** across the vast majority of its developer products.

> **Notes**
> - Official pricing & plans overview: [General Plans](https://www.cloudflare.com/plans/) · [Developer Platform Plans](https://www.cloudflare.com/plans/developer-platform/) · [Zero Trust Plans](https://www.cloudflare.com/plans/zero-trust-services/)
> - Daily free quotas typically reset at **00:00 UTC** (08:00 Beijing Time).
> - Quotas and rules are subject to official updates; always refer to each service's official documentation before use.

---

## 1. Core Networking & Security

| Service | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **[DNS](https://developers.cloudflare.com/dns/) & [CDN](https://developers.cloudflare.com/cache/)** | Global edge acceleration and authoritative DNS; unlimited bandwidth (subject to Terms of Service; primarily for web pages and static assets, not suited for large-scale pure video/large-file distribution) | [DNS](https://developers.cloudflare.com/dns/) · [Cache](https://developers.cloudflare.com/cache/) |
| **[DDoS Protection](https://developers.cloudflare.com/ddos-protection/)** | Unmetered automatic L3/L4/L7 DDoS mitigation | [DDoS Docs](https://developers.cloudflare.com/ddos-protection/) |
| **[SSL/TLS](https://developers.cloudflare.com/ssl/)** | Free Universal SSL certificates and Origin CA certificates (valid up to 15 years) | [SSL/TLS Docs](https://developers.cloudflare.com/ssl/) |
| **[WAF Custom Rules](https://developers.cloudflare.com/waf/custom-rules/)** | **5** custom rules per zone (supports `Block`, `Managed Challenge`, `Skip`, etc.; regex `matches` not supported) | [WAF Rules Docs](https://developers.cloudflare.com/waf/custom-rules/) |
| **[Turnstile](https://developers.cloudflare.com/turnstile/)** (CAPTCHA alternative) | **Unlimited verifications**; up to 20 widgets per account, up to 10 hostnames per widget; 7-day analytics retention | [Plans](https://developers.cloudflare.com/turnstile/plans/) |
| **[Web Analytics](https://developers.cloudflare.com/web-analytics/)** | Free privacy-first traffic analytics (unlimited sites and visits; custom include/exclude rules not available on free plan) | [Limits](https://developers.cloudflare.com/web-analytics/limits/) |

---

## 2. Compute & Site Hosting

| Service | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **[Cloudflare Pages](https://developers.cloudflare.com/pages/)** | **Unlimited bandwidth and requests for static assets**; **500 builds/month**; up to 20,000 files per deployment, max 25 MiB per file | [Limits](https://developers.cloudflare.com/pages/platform/limits/) |
| **[Workers](https://developers.cloudflare.com/workers/) / Pages Functions** | **100,000 requests/day**; **10 ms CPU time** per invocation; 128 MB memory; max 50 external subrequests per invocation; up to 100 scripts | [Pricing](https://developers.cloudflare.com/workers/platform/pricing/) · [Limits](https://developers.cloudflare.com/workers/platform/limits/) |
| **[Durable Objects](https://developers.cloudflare.com/durable-objects/)** | **100,000 requests/day**; **13,000 GB-s compute duration/day** (SQLite-backed) | [Pricing](https://developers.cloudflare.com/durable-objects/platform/pricing/) · [Limits](https://developers.cloudflare.com/durable-objects/platform/limits/) |
| **[Workflows](https://developers.cloudflare.com/workflows/)** | Shares Workers daily request quota; **1 GB-month** state storage; **3-day** instance state retention; 10 ms CPU time per step | [Pricing](https://developers.cloudflare.com/workflows/reference/pricing/) · [Limits](https://developers.cloudflare.com/workflows/reference/limits/) |
| **[Browser Run](https://developers.cloudflare.com/browser-run/)** (formerly Browser Rendering) | **10 minutes/day** of headless browser runtime; up to **3 concurrent browsers** | [Pricing](https://developers.cloudflare.com/browser-run/pricing/) · [Limits](https://developers.cloudflare.com/browser-run/limits/) |

---

## 3. Storage, Databases & Queues

| Service | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **[R2](https://developers.cloudflare.com/r2/)** (Object Storage) | **10 GB/month** Standard storage; **1 million/month** Class A operations (writes/lists, etc.); **10 million/month** Class B operations (reads, etc.); **zero egress fees** | [Pricing](https://developers.cloudflare.com/r2/pricing/) · [Limits](https://developers.cloudflare.com/r2/platform/limits/) |
| **[D1](https://developers.cloudflare.com/d1/)** (SQLite Database) | **5 million rows read/day**; **100,000 rows written/day**; **5 GB** total account storage (max 500 MB per DB, up to 10 DBs) | [Pricing](https://developers.cloudflare.com/d1/platform/pricing/) · [Limits](https://developers.cloudflare.com/d1/platform/limits/) |
| **[Workers KV](https://developers.cloudflare.com/kv/)** (Key-Value Store) | **100,000 reads/day**; **1,000/day** each for writes / deletes / lists; **1 GB** storage; up to 1,000 namespaces | [Pricing](https://developers.cloudflare.com/kv/platform/pricing/) · [Limits](https://developers.cloudflare.com/kv/platform/limits/) |
| **[Queues](https://developers.cloudflare.com/queues/)** (Message Queue) | **10,000 operations/day** (combined read/write/delete); max 128 KB per message; fixed **24-hour** message retention; up to 10,000 queues | [Pricing](https://developers.cloudflare.com/queues/platform/pricing/) · [Limits](https://developers.cloudflare.com/queues/platform/limits/) |
| **[Hyperdrive](https://developers.cloudflare.com/hyperdrive/)** (Database Accelerator) | **100,000 queries/day**; up to 10 database configs; max origin connection pool size of 20 | [Pricing](https://developers.cloudflare.com/hyperdrive/platform/pricing/) · [Limits](https://developers.cloudflare.com/hyperdrive/platform/limits/) |
| **[Vectorize](https://developers.cloudflare.com/vectorize/)** (Vector Database) | **30 million queried dimensions/month**; **5 million stored dimensions**; up to 100 indexes; zero egress fees | [Pricing](https://developers.cloudflare.com/vectorize/platform/pricing/) · [Limits](https://developers.cloudflare.com/vectorize/platform/limits/) |

---

## 4. AI Services

| Service | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **[Workers AI](https://developers.cloudflare.com/workers-ai/)** | **10,000 Neurons/day** (supports open-source text generation, embeddings, image generation, speech recognition, etc.) | [Pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/) · [Limits](https://developers.cloudflare.com/workers-ai/platform/limits/) |
| **[AI Gateway](https://developers.cloudflare.com/ai-gateway/)** | Free caching, rate limiting, and analytics; up to **10 gateways**; **100,000 stored logs** total on Free plan; max 25 MB per cacheable request | [Pricing](https://developers.cloudflare.com/ai-gateway/reference/pricing/) · [Limits](https://developers.cloudflare.com/ai-gateway/reference/limits/) |

---

## 5. Zero Trust & Tunneling

| Service | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **[Zero Trust](https://developers.cloudflare.com/cloudflare-one/)** (Access / Gateway) | Up to **50 users free**; includes WARP client, identity-based access control (ZTNA), DNS/HTTP security filtering (SWG); **24-hour** log retention | [Plans Comparison](https://www.cloudflare.com/plans/zero-trust-services/) · [Account Limits](https://developers.cloudflare.com/cloudflare-one/account-limits/) |
| **[Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/)** | Free private network tunneling (no public IP or open inbound ports needed); up to **1,000 Tunnels** per account, 50,000 routes, max 25 replicas per Tunnel | [Tunnel Docs](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/) · [Account Limits](https://developers.cloudflare.com/cloudflare-one/account-limits/) |

---

## 6. Email, Realtime & Image Processing

| Service | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **[Email Routing / Email Service](https://developers.cloudflare.com/email-service/)** | **Unlimited** inbound emails and forwarding rules; max 25 MiB per email; supports processing with Email Workers (free-tier outbound sending is limited to verified destination addresses in your account) | [Limits](https://developers.cloudflare.com/email-service/platform/limits/) |
| **[Realtime (WebRTC SFU / TURN)](https://developers.cloudflare.com/realtime/)** | All inbound traffic free; **1,000 GB (1 TB)/month** shared free outbound traffic across SFU and managed TURN ($0.05/GB overage) | [Realtime Pricing](https://developers.cloudflare.com/realtime/pricing/) |
| **[Images](https://developers.cloudflare.com/images/)** (Image Transformations) | **5,000 unique transformations/month** (crop, resize, and format conversion for images in R2 or external origins; rejects new transformations upon hitting limit instead of auto-charging; hosted storage requires a paid plan) | [Pricing](https://developers.cloudflare.com/images/pricing/) · [Transformations Docs](https://developers.cloudflare.com/images/optimization/transformations/url/) |

---

## 7. Important Notes

1. **Payment Method Verification**: Certain products such as R2, Zero Trust, and Queues require linking a credit card or PayPal account for verification even for free-tier usage (no charges unless you exceed free limits).
2. **Overage Behavior Differences**:
   - **Hard Limits (No Auto-Billing)**: Workers, D1, KV, Browser Run, and Images free transformations return rate-limit/error responses once quotas are reached, preventing surprise bills.
   - **Pay-As-You-Go (Monitor Usage)**: Once enabled, **R2** automatically bills usage beyond the monthly free tier; pair it with CDN caching or rate-limiting rules for public traffic.
3. **Smooth Upgrade Path**: If a personal or small project exceeds the free tier, the [Workers Paid plan](https://developers.cloudflare.com/workers/platform/pricing/) starts at **$5/month**, substantially increasing quotas for Workers, D1, KV, Durable Objects, Workflows, and more.
