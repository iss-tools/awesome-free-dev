# Contentful Free Tier Guide (Free Plan)

> [中文](../../zh/providers/contentful.md) | **English**

[Contentful](https://www.contentful.com/) is an established enterprise headless CMS offering visual content modeling, GraphQL / REST content delivery APIs, and a rich plugin ecosystem.

> **Notes**
> - Official Pricing & Docs: [Contentful Pricing](https://www.contentful.com/pricing/) · [Technical Limits](https://www.contentful.com/developers/docs/technical-limits/)
> - No credit card required, but the Free plan is **for learning, testing, and non-commercial prototypes only**.

---

## 1. Free Plan Quota Breakdown

| Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **API Calls** | **100,000 calls/month** (combined across CDA, CPA, and CMA) | [Pricing Comparison](https://www.contentful.com/pricing/) |
| **Asset Bandwidth** | **50 GB/month** | [Pricing Comparison](https://www.contentful.com/pricing/) |
| **Spaces & Content Model** | **1** Starter Space; up to **25** Content Types; up to **2** environments (`master` + 1) | [Technical Limits](https://www.contentful.com/developers/docs/technical-limits/) |
| **Locales** | Up to **2** locales | [Pricing Comparison](https://www.contentful.com/pricing/) |
| **Team Members & Roles** | Up to **10 users** (with 2 default roles: Admin / Editor) | [Pricing Comparison](https://www.contentful.com/pricing/) |

---

## 2. Important Notes

1. **Steep upgrade jump**: Contentful's paid Lite tier starts at a relatively high price (from around $300/month). If you plan to commercialize your project smoothly at low cost in the future, consider comparing [Sanity](./sanity.md) or self-hosted open-source CMS options (such as Payload or Strapi) first.
2. **Save API calls with SSG / ISR**: Pairing Contentful with Next.js or Astro static builds and Incremental Static Regeneration (ISR) can significantly reduce real-time Contentful API usage.
