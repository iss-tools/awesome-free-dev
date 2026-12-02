# Inngest Free Quota Guide (Free Plan)

> [中文](../../zh/providers/inngest.md) | **English**

[Inngest](https://www.inngest.com/) is an event-driven workflow and background job queue platform built for serverless applications. Without self-hosting Redis or RabbitMQ, you can implement **reliable async queues, multi-step durable retries, sleep delays, and Cron scheduled jobs** directly in Next.js, Vercel, or Cloudflare apps.

> **Notes**
> - Official pricing & docs: [Inngest Pricing](https://www.inngest.com/pricing) · [Official Usage Limits Docs](https://www.inngest.com/docs/usage-limits/inngest)
> - No credit card required. Execution pauses rather than auto-charging if you exceed the limit.

---

## 1. Free Plan Quota Breakdown

| Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Monthly Executions** | **50,000/month** (Note: 1 function trigger + each `step.run` inside it each count as 1 execution) | [Pricing](https://www.inngest.com/pricing) |
| **Concurrency** | Up to **5** concurrent steps | [Usage Limits Docs](https://www.inngest.com/docs/usage-limits/inngest) |
| **Event Ingestion** | **500,000 events/month** (max 256 KiB per event) | [Usage Limits Docs](https://www.inngest.com/docs/usage-limits/inngest) |
| **Apps & Team Seats** | Up to **5 users**, 3 workspaces, 5 apps per workspace (up to 100 functions per app) | [Usage Limits Docs](https://www.inngest.com/docs/usage-limits/inngest) |
| **Logs & Trace Retention** | **24-hour** retention | [Pricing](https://www.inngest.com/pricing) |

---

## 2. Important Notes

1. **Bypass serverless function timeouts**: On platforms with per-invocation timeout limits such as Vercel Hobby, use Inngest to split long-running tasks into multiple `step.run` calls—each step executes independently with automatic failure retries.
2. **Choose step granularity wisely**: Because each `step` consumes 1 Execution, avoid wrapping every tiny item inside a loop in its own `step.run`. Batch items together to conserve your 50,000 monthly execution quota.
