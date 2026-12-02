# Trigger.dev Free Tier Guide (Free Plan)

> [中文](../../zh/providers/trigger-dev.md) | **English**

[Trigger.dev](https://trigger.dev/) is an open-source durable background jobs and AI agent workflow execution platform for **TypeScript / Python**, featuring **long-running execution with no timeout limits** (able to run for hours or even days), automatic checkpoint retries, queue concurrency/rate limiting, and native Cron scheduling.

> **Notes**
> - Official pricing & docs: [Trigger.dev Pricing](https://trigger.dev/pricing) · [Official Limits Docs](https://trigger.dev/docs/limits)
> - The **Free Plan is forever free** with no credit card required, includes $5/month in compute credits, and supports full open-source self-hosting.

---

## 1. Free Plan Quota Breakdown

| Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Monthly Free Compute** | **$5 free Compute Credits** per month | [Pricing](https://trigger.dev/pricing) |
| **Concurrency** | **20 concurrent runs** in Production (Staging 10 / Preview 10 / Dev 25) | [Limits Docs](https://trigger.dev/docs/limits) |
| **Tasks, Schedules & Seats** | **Unlimited task definitions**; up to **10** Cron schedules; up to **5** team members | [Pricing](https://trigger.dev/pricing) |
| **Execution Duration & Log Retention** | **No single-run timeout limit** (durable execution); run logs retained for **1 day** | [Limits Docs](https://trigger.dev/docs/limits) |

---

## 2. Important Notes

1. **Comparison with Inngest**: [Inngest](./inngest.md) excels at routing events back to your own serverless endpoints for execution (50,000 executions/month); Trigger.dev runs your long-running task code directly in its cloud containers (no timeouts, and you can install FFmpeg, Playwright, or large dependencies). Both work great for multi-step AI agent workflows.
2. **Open-source self-hosting**: If the free log retention (1 day) or compute credits aren't enough, you can deploy the open-source version on your own servers.
