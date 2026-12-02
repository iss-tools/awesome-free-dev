# Free Logging, Error Tracking, Uptime Monitoring & Observability Guide

> [中文](../../zh/dev/observability-monitoring.md) | **English**

The biggest risks in production are silent failures: services going down unnoticed, errors occurring with no stack context, and scheduled backups failing silently. By combining the free observability tools below, you can build a zero-cost, production-grade monitoring stack covering **frontend error tracking, backend logs, metrics & traces, public uptime probes, and cron heartbeats**.

---

## 1. Full-Stack Zero-Cost Observability Topology

```mermaid
flowchart LR
    FE["Frontend Browser"] --> PH["PostHog / Sentry (Stack Traces + Replay + Analytics)"]
    API["Serverless / Backend Services"] --> AX["Axiom (500 GB/mo Persistent Log Search)"]
    VPS["VPS / Docker Host (Grafana Alloy)"] --> GC["Grafana Cloud (10k Metrics + 50 GB Logs/Traces)"]
    CRON["Scheduled Backups / Batch Scripts"] --> HC["Healthchecks.io (20 Dead-Man's Switch Heartbeats)"]
    EXT["Public Health Checks"] --> UP["Better Stack / UptimeRobot (Status Page + Uptime Probes)"]

    AX & GC & HC & UP --> NOTIFY["Alert Delivery (Bark / Telegram / Feishu / Email)"]
```

---

## 2. Selection Matrix Across 5 Monitoring Dimensions

| Dimension | Top Free Picks | Core Free Quota | Key Gotchas | Details |
| :--- | :--- | :--- | :--- | :--- |
| **Full-Stack Error Tracking** | **PostHog** / **Sentry** | PostHog: **100k exceptions/mo** (unlimited seats); Sentry: 5,000 errors + 5M spans (1 user) | Pick Sentry if you rely heavily on solo source-map stack traces; pick PostHog for multi-person teams | [posthog.md](../providers/posthog.md) · [sentry.md](../providers/sentry.md) |
| **High-Volume Application Logs** | **Axiom** | **500 GB/mo ingest**, 30-day retention, 25 GB storage, APL queries | Limited to 3 Datasets and max 256 fields per Dataset | [axiom.md](../providers/axiom.md) |
| **Metrics & Distributed Traces** | **Grafana Cloud** | **10,000 active metric series** + **50 GB logs** + **50 GB traces** + **50 GB profiles** (14 days) | Never put `user_id` or `request_id` into Prometheus labels—it causes cardinality explosion | [grafana-cloud.md](../providers/grafana-cloud.md) |
| **Uptime Probing & Status Pages** | **Better Stack** / **UptimeRobot** | Better Stack: 10 monitors (3-min interval + Slack); UptimeRobot: **50 monitors** (5-min interval, email only) | Pick Better Stack for polished status pages and Slack alerts; pick UptimeRobot for higher monitor count | [better-stack.md](../providers/better-stack.md) · [uptimerobot.md](../providers/uptimerobot.md) |
| **Cron & Backup Heartbeats** | **Healthchecks.io** | **20 checks**, free Slack / Telegram / ntfy / Feishu & DingTalk webhooks | Ideal for catching silent crashes in private backup scripts (passive ping waiting) | [healthchecks.md](../providers/healthchecks.md) |

---

## 3. Two Proven Zero-Cost Monitoring Stacks

### Stack A: Modern Serverless / Web SaaS Suite
- **Product Analytics + Session Replay + Error Tracking**: [PostHog](../providers/posthog.md) (1M events + 5,000 replays + 100k errors, unlimited team members).
- **Persistent Logs for Vercel / Cloudflare**: [Axiom](../providers/axiom.md) (500 GB/mo + 30-day retention).
- **External Uptime Probing + Public Status Page**: [Better Stack](../providers/better-stack.md) (auto-alerts to Slack / Email on downtime).

### Stack B: Self-Hosted VPS / Docker / Microservices Suite
- **Host Metrics + Docker Logs + OTLP Traces**: Run lightweight **Grafana Alloy** on an [Oracle Cloud ARM VM](../providers/oracle.md) and push directly to [Grafana Cloud](../providers/grafana-cloud.md) (avoids self-hosting memory-heavy Prometheus + Loki).
- **Database Backups & Cron Heartbeats**: `curl` [Healthchecks.io](../providers/healthchecks.md) at the end of each script; missed pings trigger immediate alerts via [Bark](../providers/bark.md) / [Telegram Bot](../providers/telegram-bot.md) / [Feishu & DingTalk Bots](../providers/feishu-dingtalk.md).
- **Bulk Endpoint Uptime Checks**: [UptimeRobot](../providers/uptimerobot.md) (up to 50 domains/ports).

---

## 4. Quota-Saving Configuration Snippets

### A. Sentry Sampling Config (Stay Within 50 Replays/mo)
```ts
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 0.1,          // Sample only 10% of performance traces
  replaysSessionSampleRate: 0,    // Do not record normal sessions to save the 50 free replays/mo
  replaysOnErrorSampleRate: 1.0,  // Record session replay only when an error occurs
});
```

### B. Same-Origin Reverse Proxy for PostHog in Next.js (Bypass Ad Blockers)
Add rewrites in `next.config.ts` and point the frontend SDK's `api_host` to `/ingest` to bypass most ad-blocker rules:
```ts
export default {
  async rewrites() {
    return [
      { source: "/ingest/static/:path*", destination: "https://us-assets.i.posthog.com/static/:path*" },
      { source: "/ingest/:path*", destination: "https://us.i.posthog.com/:path*" },
    ];
  },
};
```

---

## 5. Practical Pitfalls to Avoid

1. **Filter Log Levels Before Ingestion**: In production, ship only `WARN` / `ERROR` and critical audit logs by default. High-frequency `DEBUG` logs and `/health` check noise can quickly exhaust Axiom's 256-field cap or Grafana Cloud's 50 GB limit.
2. **Watch Out for Sleep-Preventing Uptime Probes**: Pinging [Render Free](../providers/render.md) or [Fly.io](../providers/fly-io.md) every 5 minutes with UptimeRobot prevents instances from sleeping, rapidly burning through your 750 hours or $5 monthly compute credit—reserve frequent probing for critical always-on services.

---

## Related Guides
- [Zero-Cost Messaging, Real-Time Communication & RTC Guide](./messaging-push-rtc.md)
- [Cron Jobs, Async Queues & Workflow Automation Guide](./automation-cron-workflows.md)
- [Serverless Functions, Container Hosting & Free VPS Guide](./serverless-containers.md)
