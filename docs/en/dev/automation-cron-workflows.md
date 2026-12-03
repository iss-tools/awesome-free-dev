# Scheduled Tasks (Cron), Async Queues & Automation Workflows Guide

> [中文](../../zh/dev/automation-cron-workflows.md) | **English**

In serverless architectures (such as Vercel Hobby or Cloudflare Workers), the two most common bottlenecks are **restricted high-frequency cron triggers** and **function timeouts on long-running jobs**. Evaluated across **granularity, max timeout, concurrency, and card gates**, this guide organizes free options and security templates.

---

## 1. Async & Scheduled Task Decision Flowchart

```mermaid
flowchart TD
    TASK["What type of background task do you have?"] --> CRON["Simple scheduled triggers (minute/hour intervals)"]
    TASK --> LONG["Multi-step long-running / AI Agent background jobs"]
    TASK --> QUEUE["High-concurrency async peak-shaving queues"]
    TASK --> NOCODE["Cross-SaaS visual data workflows"]

    CRON --> HTTP_CRON["HTTP endpoints → cron-job.org / Upstash QStash / Cloudflare Cron"]
    CRON --> SCRIPT_CRON["Scripts & backups → GitHub Actions schedule + Healthchecks.io"]

    LONG --> CODE_HOST["Zero-timeout cloud heavy dependencies → Trigger.dev ($5/mo)"]
    LONG --> EDGE_STEP["Step callbacks to your Next.js / Workers → Inngest / Cloudflare Workflows"]

    QUEUE --> CLOUD_Q["AWS SQS (1M/mo) / GCP Pub/Sub / Cloudflare Queues"]
    NOCODE --> SAAS_AUTO["Make (1,000 ops/mo) / Pipedream / Self-hosted n8n"]
```

---

## 2. High-Frequency Cron Multi-Dimensional Comparison

| Platform | Free Trigger Quota | Granularity & Max Timeout | Auth & Card Policy | Use Case | Docs & Official Links |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **cron-job.org** | **100% free**, up to 60 jobs | **Every 1 minute**; **30s HTTP timeout** | Custom headers · **No card** | External HTTP webhook pings; bypasses Vercel Hobby 1/day cap | [Guide](../providers/cron-job-org.md) · [Official Site](https://cron-job.org/en/) |
| **Upstash QStash** | **500 messages/day** | Cron + exact delayed jobs + auto-retries | Cryptographic `Upstash-Signature` · **No card** | Secure serverless cron and async webhook fanout | [Guide](../providers/upstash.md) · [Pricing](https://upstash.com/pricing) |
| **Cloudflare Cron Triggers** | Shares Workers 100k req/day | Minute cron granularity; Workers CPU limits | Internal trigger (no public URL needed) · **No card** | Native Workers cleanup, syncing & cache warming | [Guide](../providers/cloudflare.md) · [Plans](https://www.cloudflare.com/plans/developer-platform/) |
| **GitHub Actions `schedule`** | **Unlimited public repos**; 2,000 min/mo private | Min 5m (3–15m drift at peaks); **6h max/job** | Native GitHub Secrets · **No card** | Scheduled Python/Node scrapers, DB dumps & static rebuilds | [Guide](../providers/github.md) · [Pricing](https://github.com/pricing) |

---

## 3. Durable Long-Running Jobs & Event-Driven Workflows

| Platform | Free Quota | Concurrency & Timeout Caps | Architecture & Card Policy | Best Fit | Docs & Official Links |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Trigger.dev** | **$5/mo free compute**, 10 schedules | **20 concurrent runs**, **no execution timeout** | Runs your code in Trigger managed cloud containers · **No card** | Multi-step AI Agents, PDF/video processing, heavy libs | [Guide](../providers/trigger-dev.md) · [Pricing](https://trigger.dev/pricing) |
| **Inngest** | **50,000 executions/mo**, 500k events | **5 concurrent steps**; bounded per step by host timeout | Calls back to your Next.js / Workers endpoints · **No card** | Minimal setup, `step.sleep`, and per-step retries | [Guide](../providers/inngest.md) · [Pricing](https://www.inngest.com/pricing) |
| **Cloudflare Workflows** | Shares Workers reqs, 1 GB-mo state | Multi-day/week sleeps (3-day history retention) | Native Workers durable execution · **No card** | Multi-step durable pipelines built natively on Workers | [Guide](../providers/cloudflare.md) · [Plans](https://www.cloudflare.com/plans/developer-platform/) |

---

## 4. Message Queues & Visual SaaS Automation

| Category / Platform | Free Quota | Retention / Limits | Card & Best Fit | Docs & Official Links |
| :--- | :--- | :--- | :--- | :--- |
| **AWS SQS / SNS** | Always Free **1M req/mo** each | SQS message retention up to 14 days | Card required; cloud-native async peak shaving | [Guide](../providers/aws.md) · [AWS Free](https://aws.amazon.com/free/) |
| **Google Cloud Pub/Sub** | Always Free **10 GiB/mo** | Up to 7-day retention | Card required; high-throughput event bus | [Guide](../providers/google.md) · [GCP Free](https://cloud.google.com/free) |
| **Cloudflare Queues** | **10,000 operations/day** | 24-hour message retention | No card; lightweight Workers queues | [Guide](../providers/cloudflare.md) · [Plans](https://www.cloudflare.com/plans/developer-platform/) |
| **Make (formerly Integromat)** | **1,000 ops/mo**, 2 active scenarios | Min 15-min polling interval | No card; no-code Notion / Feishu / email / RSS glue | [Guide](../providers/make.md) · [Pricing](https://www.make.com/en/pricing) |
| **Pipedream** | Daily free credits + Pipedream Connect OAuth | 3 active workflows | No card; code workflows calling OAuth SaaS APIs | [Guide](../providers/pipedream.md) · [Pricing](https://pipedream.com/pricing) |

---

## 5. Production Templates: Secure Cron Auth + Dead-Man's-Switch Heartbeat

### A. Unified Serverless Cron Endpoint Auth (Prevent Unauthorized Triggers)
```ts
export async function POST(req: Request) {
  const auth = req.headers.get("authorization");
  if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return new Response("Unauthorized", { status: 401 });
  }
  // Execute scheduled business logic...
  return Response.json({ ok: true });
}
```

### B. Linux Cron Script with Healthchecks.io (Track Duration & Failures)
```bash
#!/usr/bin/env bash
set -euo pipefail
PING_URL="https://hc-ping.com/YOUR-UUID"

curl -fsS -m 10 --retry 3 "${PING_URL}/start" > /dev/null
if /usr/local/bin/run-nightly-job.sh; then
  curl -fsS -m 10 --retry 3 "${PING_URL}" > /dev/null
else
  curl -fsS -m 10 --retry 3 "${PING_URL}/fail" > /dev/null
  exit 1
fi
```

---

## 6. Pitfall Prevention Tips

1. **Always authenticate HTTP cron endpoints**: Whether using cron-job.org or QStash, verify a `Bearer Token` or QStash's cryptographic signature (`Upstash-Signature`) on the server.
2. **Batch Inngest steps sensibly**: Every `step.run` consumes 1 Execution against your quota. When processing hundreds of items in a loop, batch them into fewer steps so you don't burn through the 50k/mo free limit.
3. **Self-host n8n for heavy visual workflows**: If Make's 1,000 ops/mo isn't enough, deploy open-source **n8n** via Docker on a free [Oracle Cloud ARM VM](../providers/oracle.md) to eliminate per-operation billing entirely.

---

## 7. Referenced Providers & Official Links

| Provider | Handbook Doc | Official Site & Pricing | Docs & Limits |
| :--- | :--- | :--- | :--- |
| **cron-job.org** | [cron-job-org.md](../providers/cron-job-org.md) | [Official Site](https://cron-job.org/en/) | [Cron-Job Docs](https://docs.cron-job.org/) |
| **Upstash QStash** | [upstash.md](../providers/upstash.md) | [Pricing](https://upstash.com/pricing) | [Upstash Docs](https://upstash.com/docs/introduction) |
| **Trigger.dev / Inngest** | [trigger-dev.md](../providers/trigger-dev.md) · [inngest.md](../providers/inngest.md) | [Trigger.dev](https://trigger.dev/pricing) · [Inngest](https://www.inngest.com/pricing) | [Trigger Limits](https://trigger.dev/docs/limits) · [Inngest Limits](https://www.inngest.com/docs/usage-limits/inngest) |
| **Cloudflare / GitHub** | [cloudflare.md](../providers/cloudflare.md) · [github.md](../providers/github.md) | [Cloudflare](https://www.cloudflare.com/plans/developer-platform/) · [GitHub](https://github.com/pricing) | [GitHub Docs](https://docs.github.com/) |
| **Make / Pipedream** | [make.md](../providers/make.md) · [pipedream.md](../providers/pipedream.md) | [Make](https://www.make.com/en/pricing) · [Pipedream](https://pipedream.com/pricing) | [Make Help](https://www.make.com/en/help/home) · [Pipedream Limits](https://pipedream.com/docs/limits/) |

---

## Related Guides
- [Free Logging, Error Tracking, Uptime Monitoring & Observability Guide](./observability-monitoring.md)
- [Serverless Functions, Container Hosting & Free VPS Deployment Guide](./serverless-containers.md)
- [Free LLM API Selection & Multi-Provider Fallback Guide](./free-ai-api-guide.md)
