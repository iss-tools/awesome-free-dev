# Axiom Free Tier Guide (Personal Plan)

> [中文](../../zh/providers/axiom.md) | **English**

[Axiom](https://axiom.co/) is a high-performance serverless log management, event tracking, and OpenTelemetry observability platform. Its standout **Always-Free Personal plan** includes up to **500 GB/month** of log ingestion, with one-click integrations for Vercel, Cloudflare Workers, AWS, and Docker.

> **Note**
> - Official Pricing & Docs: [Axiom Pricing](https://axiom.co/pricing) · [Limits Documentation](https://axiom.co/docs/reference/limits)
> - No credit card required; the Personal plan is permanently free.

---

## 1. Personal Free Plan Quota Details

| Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Monthly Data Ingest** | **500 GB / month** | [Pricing Page](https://axiom.co/pricing) |
| **Retention & Storage** | **30-day** retention (**25 GB** storage cap) | [Pricing Page](https://axiom.co/pricing) |
| **Query Compute** | **10 GB-hours** of query compute per month | [Pricing Page](https://axiom.co/pricing) |
| **Dataset & Field Limits** | Up to **3** Datasets; max **256** fields per Dataset | [Limits Docs](https://axiom.co/docs/reference/limits) |

---

## 2. Important Notes

1. **Best Companion for Free Vercel / Cloudflare Log Persistence**: Native logs on Vercel Hobby and Cloudflare Workers Free are either real-time-only or retained very briefly. Shipping logs via Log Drain / Worker integration to Axiom gives you **30-day searchable history + SQL-like APL queries + alerting** for free.
2. **Control Your Field Count**: Each Dataset has a 256-field limit. When ingesting unstructured JSON logs, avoid using dynamic IDs as JSON keys, which can cause field-count explosion.
