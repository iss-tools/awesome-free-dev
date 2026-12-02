# Upstash Free Tier Guide (Serverless Redis / QStash / Vector)

> [中文](../../zh/providers/upstash.md) | **English**

[Upstash](https://upstash.com/) is a cloud data platform purpose-built for serverless and edge computing environments. Its core strength is **native HTTP/REST API support**, making it ideal for Redis caching, rate limiting, message queues, and vector search in connectionless environments like Cloudflare Workers and Vercel Functions.

> **Notes**
> - Official pricing & docs: [Upstash Pricing](https://upstash.com/pricing) · [Official Docs Home](https://upstash.com/docs/introduction)
> - No credit card required to start on the free tier, and exceeding limits will not incur unexpected charges.

---

## 1. Free Quota Breakdown by Product

| Service | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **[Upstash Redis](https://upstash.com/docs/redis/overall/getstarted)** | **1** free database per account; **500,000 Commands** per month; **256 MB** max storage; **10 GB** bandwidth per month; supports both standard Redis TCP and REST API | [Redis Pricing](https://upstash.com/pricing/redis) · [Limits](https://upstash.com/docs/redis/overall/pricing) |
| **[Upstash QStash](https://upstash.com/docs/qstash/overall/getstarted)** (HTTP Message Queue & Schedules) | **500 messages** per day (supports delayed messages, automatic retries, and Cron triggers—a great complement to Vercel Hobby's Cron limits) | [QStash Pricing](https://upstash.com/pricing/qstash) · [Docs](https://upstash.com/docs/qstash/overall/pricing) |
| **[Upstash Vector](https://upstash.com/docs/vector/overall/getstarted)** (Serverless Vector DB) | **10,000 queries & updates** per day; supports small free vector indexes and built-in embedding models | [Vector Pricing](https://upstash.com/pricing/vector) · [Docs](https://upstash.com/docs/vector/overall/pricing) |
| **[Upstash Workflow](https://upstash.com/docs/workflow/getstarted)** | Durable workflow engine built on QStash; shares QStash's free message quota | [Workflow Docs](https://upstash.com/docs/workflow/getstarted) |

---

## 2. Important Notes

1. **Great for edge rate limiting**: Upstash maintains the [`@upstash/ratelimit`](https://upstash.com/docs/redis/sdks/ratelimit-ts/overview) SDK, which pairs cleanly with free Redis to protect Next.js APIs or AI endpoints from abuse.
2. **Idle database cleanup**: Free Redis databases with no read/write activity for an extended period (typically 14 days) may be archived or deleted (email notifications are sent beforehand). For long-running projects, schedule a periodic heartbeat or switch to Pay-as-you-go.
3. **Low Pay-as-you-go threshold**: Upgrading to Pay-as-you-go has no minimum monthly fee, and you can set a monthly Budget Cap to prevent runaway bills.
