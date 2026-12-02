# Railway Free Quota Guide (Trial / Free Plan)

> [中文](../../zh/providers/railway.md) | **English**

[Railway](https://railway.com/) is a cloud application and database PaaS focused on top-tier developer experience, supporting one-click deployment of full-stack services, PostgreSQL, Redis, cron jobs, and more from GitHub repositories or Docker images.

> **Notes**
> - Official Pricing & Docs: [Railway Pricing](https://railway.com/pricing) · [Free Plan Docs](https://docs.railway.com/reference/pricing/plans)
> - Railway uses a **per-second metering + monthly credit grant** model; on the free tier, services pause automatically once the credit limit is reached without charging you.

---

## 1. Free Tiers & Credit Quotas

| Plan Stage | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Trial (First 30 Days)** | No credit card required; one-time **$5 trial credit**; up to 2 vCPU / 1 GB RAM per service | [Plan Overview](https://docs.railway.com/reference/pricing/plans) |
| **Free Plan (Ongoing Free)** | Automatically transitions to the Free plan ($0/month) after the 30-day trial, granting **$1/month in usage credits** (deducted based on actual vCPU, RAM, volume storage, and egress) | [Billing & Usage](https://docs.railway.com/reference/pricing/plans) |
| **Billing Dimensions** | Billed per second: memory, vCPU, persistent Volume storage, and outbound network traffic are deducted from your monthly credits on demand | [Pricing Details](https://railway.com/pricing) |

---

## 2. Important Notes

1. **$1/month Fits Ultra-Light or Sleeping Services**: The ongoing $1 credit on the Free plan is not enough to keep a high-memory service running 24/7 at full load. Enable **Serverless (App Sleeping)** so idle containers sleep automatically and stretch your free usage.
2. **High-Value Hobby Upgrade**: If you need multiple always-on backend services and databases, the Hobby plan is **$5/month** (including $5/month in resource credits), which covers most personal full-stack projects.
3. **No-Card Trial Restrictions**: Unverified accounts in the Trial stage are limited to deploying official templates or verified repositories; verifying an active GitHub history unlocks full deployment capabilities.
