# Healthchecks.io Free Tier Guide (Hobbyist Plan)

> [中文](../../zh/providers/healthchecks.md) | **English**

[Healthchecks.io](https://healthchecks.io/) is an open-source **dead man's switch heartbeat monitoring service** for cron jobs and background scripts. Simply send an HTTP `curl` ping at the end of a database backup, cron job, or sync script—if the script silently crashes and fails to check in on schedule, an alert fires immediately.

> **Notes**
> - Official Pricing & Docs: [Healthchecks.io Pricing](https://healthchecks.io/pricing/) · [Official Docs](https://healthchecks.io/docs/) · [GitHub Repository](https://github.com/healthchecks/healthchecks)
> - The **Hobbyist free plan** requires no credit card, includes rich alerting integrations, and can also be completely self-hosted for free.

---

## 1. Hobbyist Free Plan Quota Breakdown

| Category | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Heartbeat Checks** | Up to **20** cron / background job checks | [Pricing Comparison](https://healthchecks.io/pricing/) |
| **Team Members** | Up to **3** members | [Pricing Comparison](https://healthchecks.io/pricing/) |
| **Alert Channels** | Free support for 20+ integrations including **Email, Slack, Discord, Telegram, ntfy, Webhook, DingTalk / Feishu** | [Integrations Docs](https://healthchecks.io/docs/) |
| **Ping Log Retention** | Retains the last **100** ping logs per check (or ~7 days of history) | [Pricing Comparison](https://healthchecks.io/pricing/) |

---

## 2. Important Notes

1. **Passive Listening vs. Active Probing**: Healthchecks.io specifically solves the problem of internal backup scripts or cron jobs dying silently unnoticed (passively waiting for your script to ping) rather than actively probing external HTTP endpoints. For external uptime monitoring, pair it with [UptimeRobot](./uptimerobot.md) or [Better Stack](./better-stack.md).
2. **Duration & Failure Reporting**: You can ping `/start` when a job begins and `/fail` on error to monitor execution duration and catch early failures.
