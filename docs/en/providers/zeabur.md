# Zeabur Free Tier Guide (Free Plan)

> [中文](../../zh/providers/zeabur.md) | **English**

[Zeabur](https://zeabur.com/) is an all-in-one full-stack application and container hosting platform for developers. It automatically detects frontend and backend frameworks (Next.js, Node.js, Python, Go, Java, Docker, etc.) and supports one-click deployment of open-source templates and managed databases, with a developer-friendly experience.

> **Notes**
> - Official pricing & docs: [Zeabur Pricing](https://zeabur.com/pricing) · [Official Billing Docs](https://zeabur.com/docs/billing/plans)
> - The Free Plan requires **no credit card** to get started and is well suited for personal learning, demos, and lightweight tools.

---

## 1. Free Plan Quota Breakdown

| Service / Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Compute Resources** | Free trial tier provides up to ~**1 vCPU / 512 MB RAM** of lightweight compute (shared restricted nodes; certain resource-heavy services and databases require an upgrade) | [Plan Comparison](https://zeabur.com/docs/billing/plans) |
| **Persistent Storage** | Up to **1 GB** persistent storage | [Plan Comparison](https://zeabur.com/docs/billing/plans) |
| **Network Bandwidth** | ~**100 GB/month** free bandwidth (subject to current console display) | [Pricing](https://zeabur.com/pricing) |
| **Custom Domains & HTTPS** | Supports custom domain binding with automatic free SSL certificates | [Domain Binding Docs](https://zeabur.com/docs/deploy/domain-binding) |
| **Template Marketplace** | One-click deployment for numerous open-source projects (blogs, utility apps, AI dashboards, etc.) | [Template Marketplace](https://zeabur.com/templates) |

---

## 2. Important Notes

1. **Service restrictions on the free tier**: Some prebuilt database services (such as standalone MySQL / PostgreSQL) or memory-intensive open-source images may be restricted on the Free Plan; it is best suited for frontends and lightweight stateless backends.
2. **Developer Plan value**: If you need a full backend + database stack, the Developer Plan is **$5/month** (including $5 in monthly usage credits), billed by actual resource consumption.
3. **Region selection**: When creating a project, you can choose Asia-Pacific (e.g., Hong Kong, Tokyo, Singapore) or US/EU cluster nodes closest to your users to reduce latency.
