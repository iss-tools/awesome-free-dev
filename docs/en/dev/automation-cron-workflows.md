# Scheduled Tasks (Cron), Async Queues & Automation Workflows Guide

> [中文](../../zh/dev/automation-cron-workflows.md) | **English**

In serverless architectures (such as Vercel Hobby or Cloudflare Workers), the two most common bottlenecks are **restricted high-frequency cron triggers** and **function timeouts on long-running jobs**. This guide organizes free options by workload type, along with signature verification and dead-man's-switch monitoring templates.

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

## 2. Free High-Frequency Cron Solutions

| Platform | Free Trigger Capability | Highlights & Use Cases | Details |
| :--- | :--- | :--- | :--- |
| **cron-job.org** | **100% free, up to once per minute** (30s timeout per run) | External cron hitting any HTTP webhook/API; bypasses Vercel Hobby's 1-cron/day limit | [cron-job-org.md](../providers/cron-job-org.md) |
| **Upstash QStash** | **500 messages/day** (cron expressions + delayed jobs + auto-retries + request signing) | Top choice for serverless HTTP message queues and secure scheduled triggers | [upstash.md](../providers/upstash.md) |
| **Cloudflare Cron Triggers** | Shares Workers' 100,000 daily request quota | Triggers scheduled handlers directly inside Cloudflare Workers with zero external network overhead | [cloudflare.md](../providers/cloudflare.md) |
| **GitHub Actions `schedule`** | **Unlimited free for public repos**; 2,000 mins/mo for private repos | Scheduled Python/Node scrapers, DB backups, and daily reports (expect a few minutes of drift at peak hours) | [github.md](../providers/github.md) |

---

## 3. Durable Long-Running Jobs & Event-Driven Workflows (Breaking Timeout Limits)

| Platform | Free Quota | Architectural Differences & Use Cases | Details |
| :--- | :--- | :--- | :--- |
| **Trigger.dev** | **$5/mo free compute**, 20 concurrent runs, 10 schedules, **no execution timeout** | Runs your code in Trigger's managed cloud containers; ideal for multi-step AI Agents, video/PDF processing, and heavy dependencies | [trigger-dev.md](../providers/trigger-dev.md) |
| **Inngest** | **50,000 executions/mo**, 500k events, 5 concurrent steps | Calls back into your own Next.js / Workers endpoints step by step; minimal setup, supports step retries and `step.sleep` | [inngest.md](../providers/inngest.md) |
| **Cloudflare Workflows** | Shares Workers daily requests, 1 GB-month state storage, 3-day retention | Native durable workflows when your stack is already built on Cloudflare Workers | [cloudflare.md](../providers/cloudflare.md) |

---

## 4. Message Queues & Visual SaaS Automation

| Category / Platform | Free Quota | Best For | Details |
| :--- | :--- | :--- | :--- |
| **AWS SQS / SNS** | Always Free **1M requests/mo** each | Cloud-native async decoupling and traffic peak shaving | [aws.md](../providers/aws.md) |
| **Google Cloud Pub/Sub** | Always Free **10 GiB/mo** message volume | High-throughput distributed event bus | [google.md](../providers/google.md) |
| **Cloudflare Queues** | **10,000 operations/day** (24-hour retention) | Lightweight async consumer queues in the Workers ecosystem | [cloudflare.md](../providers/cloudflare.md) |
| **Make (formerly Integromat)** | **1,000 ops/mo**, 2 active scenarios | No-code glue connecting Notion, Lark/Feishu, email, RSS, and AI APIs | [make.md](../providers/make.md) |
| **Pipedream** | Daily free credits, code steps + Pipedream Connect OAuth | Lightweight code workflows calling third-party OAuth SaaS APIs | [pipedream.md](../providers/pipedream.md) |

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

## Related Guides
- [Free Logging, Error Tracking, Uptime Monitoring & Observability Guide](./observability-monitoring.md)
- [Serverless Functions, Container Hosting & Free VPS Deployment Guide](./serverless-containers.md)
- [Free LLM API Selection & Multi-Provider Fallback Guide](./free-ai-api-guide.md)
