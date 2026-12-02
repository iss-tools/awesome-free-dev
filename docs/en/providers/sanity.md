# Sanity Free Quota Guide (Free Plan)

> [中文](../../zh/providers/sanity.md) | **English**

[Sanity](https://www.sanity.io/) is a developer-favorite modern Headless CMS known for its highly customizable React editing interface (Sanity Studio), flexible GROQ query language, and generous forever-free CDN and storage quotas.

> **Notes**
> - Official Pricing & Docs: [Sanity Pricing](https://www.sanity.io/pricing) · [Official Limits Docs](https://www.sanity.io/docs/technical-limits)
> - No credit card required; the Free plan enforces hard caps so overages are blocked without unexpected bills.

---

## 1. Free Plan Quotas

| Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Team Seats (Users)** | Up to **20 users** (with 2 roles: Admin and Viewer) | [Pricing Comparison](https://www.sanity.io/pricing) |
| **Documents** | Up to **10,000** structured documents | [Pricing Comparison](https://www.sanity.io/pricing) |
| **Datasets** | Up to **2 public datasets** per project (useful for separating staging/production) | [Technical Limits](https://www.sanity.io/docs/technical-limits) |
| **API Requests** | **250,000/month** uncached API requests; **1,000,000/month API CDN requests** | [Pricing Comparison](https://www.sanity.io/pricing) |
| **Media Storage & Bandwidth** | **100 GB** asset storage + **100 GB/month** CDN bandwidth (includes real-time image cropping and optimization) | [Pricing Comparison](https://www.sanity.io/pricing) |

---

## 2. Important Notes

1. **Prefer the API CDN**: Set `useCdn: true` in your client configuration when reading published content in production to leverage the **1,000,000/month** CDN request quota without prematurely exhausting the 250,000 direct API request quota.
2. **Free Datasets Are Publicly Readable**: Datasets on the Free plan are Public (anyone with your Project ID and Dataset name can query published content)—never store private or sensitive data in a free dataset.
