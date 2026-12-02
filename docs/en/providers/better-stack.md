# Better Stack Free Tier Guide (Free Plan)

> [中文](../../zh/providers/better-stack.md) | **English**

[Better Stack](https://betterstack.com/) combines **uptime monitoring, public status pages, log management, distributed tracing, and error tracking**, and is popular among indie developers for its polished UI and generous free tier.

> **Notes**
> - Official pricing & docs: [Better Stack Pricing](https://betterstack.com/pricing) · [Official Docs](https://betterstack.com/docs/)
> - No credit card required to use basic monitoring and logging features.

---

## 1. Free Plan Quota Breakdown

| Module | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **[Uptime Monitoring](https://betterstack.com/uptime)** | **10** monitors (HTTP/Ping/Heartbeat); **3-minute** check interval; supports email and Slack alerts | [Uptime Pricing](https://betterstack.com/pricing) |
| **Public Status Page** | **1** public status page (includes Better Stack branding) | [Status Page Docs](https://betterstack.com/docs/uptime/getting-started-with-status-pages/) |
| **[Logs Management](https://betterstack.com/logs)** | **3 GB/month** log ingestion, **3-day** retention | [Logs Docs](https://betterstack.com/docs/logs/) |
| **Traces / Errors / Replays** | **3 GB/month** distributed tracing (3-day retention); **100,000** exception traces; **5,000** session replays | [Pricing Comparison](https://betterstack.com/pricing) |

---

## 2. Important Notes

1. **Ideal Status Page for Lightweight Sites**: For personal SaaS and open-source projects, 10 monitors + 1 public status page + email/Slack alerts are sufficient to cover core APIs, frontend sites, and database uptime checks.
2. **Short Log Retention**: Free-tier logs are retained for only 3 days; if you need 14-day retention and a larger 50 GB/month log volume, consider comparing with [Grafana Cloud](./grafana-cloud.md).
