# Sentry Free Tier Guide (Developer Plan)

> [中文](../../zh/providers/sentry.md) | **English**

[Sentry](https://sentry.io/) is one of the most popular open-source application monitoring and error-tracking platforms for developers, covering frontend, backend, and mobile apps with exception stack-trace symbolication (Source Maps), performance tracing (Tracing), log collection, and user session replay (Session Replay).

> **Notes**
> - Official pricing and docs: [Sentry Pricing](https://sentry.io/pricing/) · [Quota Management Docs](https://docs.sentry.io/pricing/quotas/)
> - **Developer Plan ($0/month)**: No credit card required; designed specifically for solo developers and personal projects.

---

## 1. Developer Plan Quota Breakdown

| Service / Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Team Seats (Users)** | Limited to **1 user** (must upgrade to the Team plan for multi-user collaboration) | [Pricing](https://sentry.io/pricing/) |
| **[Error Monitoring (Errors)](https://docs.sentry.io/product/issues/)** | **5,000 error events/month** | [Pricing](https://sentry.io/pricing/) |
| **[Performance Tracing (Tracing / Spans)](https://docs.sentry.io/product/insights/)** | **5 million spans/month** | [Pricing](https://sentry.io/pricing/) |
| **[Logs](https://docs.sentry.io/product/explore/logs/)** | **5 GB/month** | [Pricing](https://sentry.io/pricing/) |
| **[Session Replay](https://docs.sentry.io/product/explore/session-replay/)** | **50 replays/month** | [Session Replay Docs](https://docs.sentry.io/product/explore/session-replay/) |
| **[Cron & Uptime Monitors (Monitors)](https://docs.sentry.io/product/crons/)** | **1** Cron monitor + **1** Uptime monitor | [Crons Docs](https://docs.sentry.io/product/crons/) |
| **Data Retention** | **30-day** historical data query window | [Pricing](https://sentry.io/pricing/) |

---

## 2. Important Notes

1. **Strictly single-user**: The Developer plan allows only 1 account to log in to the console; inviting a 2nd member requires upgrading to the Team plan (starting at $26/month).
2. **Configure sample rates carefully**: In production environments, lower `tracesSampleRate` (e.g., `0.1`) and `replaysSessionSampleRate` (enable only `replaysOnErrorSampleRate: 1.0`) to avoid exhausting your 50 session replays or span quota at the start of the month.
3. **Self-hosted option available**: If your team needs unlimited members or higher quotas, Sentry also offers an official [Self-Hosted open-source deployment option](https://develop.sentry.dev/self-hosted/).
