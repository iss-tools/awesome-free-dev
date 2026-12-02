# cron-job.org Free Tier Guide

> [中文](../../zh/providers/cron-job-org.md) | **English**

[cron-job.org](https://cron-job.org/) is a **100% free cloud HTTP cron scheduling service** sustained by open-source community donations. Supporting triggers up to **once per minute**, it is an ideal tool to complement Vercel Hobby (limited to 1 Cron per day) or keep sleeping services awake.

> **Notes**
> - Official Site & Docs: [cron-job.org Website](https://cron-job.org/en/) · [Official Docs](https://docs.cron-job.org/)
> - No paywall, no credit card required, completely free (subject to fair use).

---

## 1. Free Capabilities & Limits

| Dimension | Free Capabilities / Limits | Official Docs |
| :--- | :--- | :--- |
| **Minimum Trigger Interval** | Up to **once per minute** (60 times/hour), with standard Cron expressions and custom timezones | [Official Docs](https://docs.cron-job.org/) |
| **Job Count** | No strict paid-tier limit (subject to Fair Use policy) | [FAQ](https://cron-job.org/en/faq/) |
| **HTTP Timeout & Response** | **30-second** request timeout; **64 KB** response read limit; supports custom HTTP methods, headers, bodies, and Basic Auth | [Official Docs](https://docs.cron-job.org/) |
| **Execution History & Alerts** | Retains the last **50** execution logs (including response bodies); sends email alerts on consecutive job failures | [Official Docs](https://docs.cron-job.org/) |

---

## 2. Important Notes

1. **Always authenticate your endpoints**: When calling your own Webhook or Serverless API from cron-job.org, pass a secret token via custom headers (e.g., `Authorization: Bearer <SECRET>`) to prevent unauthorized triggers on public URLs.
2. **Auto-disable on consecutive failures**: If the target endpoint fails repeatedly, cron-job.org automatically pauses the job and sends an email notification—remember to re-enable it manually after fixing the endpoint.
